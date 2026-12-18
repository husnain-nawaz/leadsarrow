import Typesense from 'typesense';
import type { CollectionCreateSchema } from 'typesense/lib/Typesense/Collections.js';
import { canonicalFacetValue, leadFacetFields, type LeadFacet } from './leadFilters.ts';

export type LeadShard = 1 | 2 | 3 | 4;
export type SearchHit = { id: string; leadId: string; shard: LeadShard };

const facetEntries = Object.entries(leadFacetFields) as [LeadFacet, (typeof leadFacetFields)[LeadFacet]][];
const textFields = ['companyName', 'domain', 'contactName', 'contactTitle', 'city', 'country', 'industry'];
const sortFields: Record<string, string> = {
  companyName: 'companyName', company_name: 'companyName',
  annualRevenueUsd: 'annualRevenueUsd', annual_revenue_usd: 'annualRevenueUsd',
  employeeCount: 'employeeCount', employee_count: 'employeeCount',
  buyingIntentScore: 'buyingIntentScore', buying_intent_score: 'buyingIntentScore',
  createdAt: 'createdAt', created_at: 'createdAt'
};
export const indexSelect = `id, company_name, domain, industry, employee_range, employee_count,
  revenue_range, annual_revenue_usd, country, city, contact_name, contact_title, seniority, department,
  verification_status, funding_stage, tech_stack, buying_intent_score, has_direct_phone, created_at`;

export function leadSearchAlias() {
  const alias = process.env.TYPESENSE_LEADS_ALIAS || 'leadsarrow_leads';
  if (!/^[a-zA-Z0-9_-]{1,40}$/.test(alias)) throw new Error('Invalid TYPESENSE_LEADS_ALIAS.');
  return alias;
}

export function leadSearchConfigured() {
  return Boolean(process.env.TYPESENSE_URL && process.env.TYPESENSE_SEARCH_API_KEY);
}

export function makeTypesenseClient(apiKey: string, timeout: number) {
  const url = new URL(process.env.TYPESENSE_URL || '');
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('TYPESENSE_URL must be an HTTP(S) endpoint.');
  }
  return new Typesense.Client({
    nodes: [{ host: url.hostname, port: Number(url.port) || (url.protocol === 'https:' ? 443 : 80),
      protocol: url.protocol === 'https:' ? 'https' : 'http', path: url.pathname.replace(/\/$/, '') }],
    apiKey,
    connectionTimeoutSeconds: timeout,
    numRetries: 0
  });
}

export function createLeadCollection(name: string): CollectionCreateSchema {
  return {
    name,
    fields: [
      { name: 'leadId', type: 'string', index: false },
      { name: 'shard', type: 'int32', index: false },
      { name: 'companyName', type: 'string', sort: true },
      { name: 'domain', type: 'string' },
      { name: 'contactName', type: 'string' },
      { name: 'contactTitle', type: 'string' },
      { name: 'city', type: 'string' },
      ...facetEntries.map(([, field]) => ({
        name: field, type: field === 'techStack' ? 'string[]' as const : 'string' as const,
        facet: true
      })),
      { name: 'employeeCount', type: 'int32' },
      { name: 'annualRevenueUsd', type: 'int64' },
      { name: 'buyingIntentScore', type: 'int32', range_index: true },
      { name: 'createdAt', type: 'int64' },
      { name: 'hasDirectPhone', type: 'bool' }
    ],
    default_sorting_field: 'buyingIntentScore'
  };
}

export function searchDocumentId(leadId: string) {
  return Buffer.from(leadId).toString('base64url');
}

function stringList(value: unknown) {
  if (typeof value === 'string') {
    try { value = JSON.parse(value); } catch { return []; }
  }
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

export function toSearchDocument(row: Record<string, unknown>, shard: LeadShard) {
  const str = (key: string) => String(row[key] ?? '');
  const int = (key: string) => Math.trunc(Number(row[key])) || 0;
  const leadId = str('id');
  return {
    id: searchDocumentId(leadId), leadId, shard,
    companyName: str('company_name'), domain: str('domain'), contactName: str('contact_name'),
    contactTitle: str('contact_title'), city: str('city'), industry: str('industry'),
    country: canonicalFacetValue('countries', str('country')),
    employeeRange: str('employee_range'), revenueRange: canonicalFacetValue('revenueRanges', str('revenue_range')),
    seniority: canonicalFacetValue('seniorities', str('seniority')), department: str('department'),
    verificationStatus: str('verification_status'), fundingStage: str('funding_stage'),
    techStack: stringList(row.tech_stack),
    employeeCount: int('employee_count'), annualRevenueUsd: int('annual_revenue_usd'),
    buyingIntentScore: int('buying_intent_score'), hasDirectPhone: int('has_direct_phone') === 1,
    createdAt: Math.floor(new Date(str('created_at')).getTime() / 1000) || 0
  };
}

type SearchInput = {
  query: string;
  filters: Record<LeadFacet, string[]>;
  minIntentScore: number;
  hasVerifiedEmail: boolean;
  hasDirectPhone: boolean;
  page: number;
  pageSize: number;
  sortBy: string;
  sortOrder: string;
};

let client: ReturnType<typeof makeTypesenseClient> | undefined;
let retryAfter = 0;

export async function searchLeadIndex(input: SearchInput) {
  if (!leadSearchConfigured() || retryAfter > Date.now()) return null;
  const entries = facetEntries.filter(([facet]) => input.filters[facet].length);
  // Fall back to MySQL for literals Typesense cannot represent inside a backtick-delimited value.
  if (entries.some(([facet]) => input.filters[facet].some((value) => /[`\x00-\x1f]/.test(value)))) return null;
  const filterBy = entries.map(([facet, field]) => {
    const values = [...new Set(input.filters[facet].map((value) => canonicalFacetValue(facet, value)))];
    return field + ':=[' + values.map((value) => '`' + value + '`').join(',') + ']';
  });
  if (input.minIntentScore > 0) filterBy.push('buyingIntentScore:>=' + Math.ceil(input.minIntentScore));
  if (input.hasVerifiedEmail) filterBy.push('verificationStatus:=Verified');
  if (input.hasDirectPhone) filterBy.push('hasDirectPhone:=true');

  const field = (Object.hasOwn(sortFields, input.sortBy) ? sortFields[input.sortBy] : undefined) || 'buyingIntentScore';
  const direction = input.sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';
  const relevance = Boolean(input.query) && input.sortBy === 'relevance';
  const sort = relevance ? '_text_match:desc,buyingIntentScore:desc' : field + ':' + direction;
  try {
    client ??= makeTypesenseClient(process.env.TYPESENSE_SEARCH_API_KEY!, 1.5);
    const result = await client.collections<SearchHit>(leadSearchAlias()).documents().search({
      q: input.query || '*',
      query_by: textFields,
      query_by_weights: [8, 7, 6, 4, 3, 2, 1],
      prefix: [true, true, true, true, true, true, true],
      num_typos: [2, 0, 2, 1, 1, 1, 1],
      drop_tokens_threshold: 0,
      sort_by: sort,
      filter_by: filterBy.length ? filterBy.join(' && ') : undefined,
      include_fields: 'id,leadId,shard',
      highlight_fields: 'none',
      facet_by: input.query || filterBy.length ? facetEntries.map(([, fieldName]) => fieldName) : undefined,
      max_facet_values: 20,
      page: input.page,
      per_page: input.pageSize,
      search_cutoff_ms: 850
    });
    if (result.search_cutoff) return null;
    const byField = new Map<string, { value: string; count: number }[]>(
      result.facet_counts?.map((facet) => [facet.field_name, facet.counts])
    );
    const facets = Object.fromEntries(facetEntries.map(([name, fieldName]) => [
      name, Object.fromEntries((byField.get(fieldName) ?? []).map(({ value, count }) => [value, count]))
    ]));
    return { hits: (result.hits ?? []).map(({ document }) => document), found: result.found, total: result.out_of, facets };
  } catch (error) {
    retryAfter = Date.now() + 15_000;
    const status = (error as { httpStatus?: number })?.httpStatus;
    console.warn('Typesense lead search unavailable. MySQL fallback active.', status ?? '');
    return null;
  }
}
