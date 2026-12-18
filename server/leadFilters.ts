export const leadFacetFields = {
  industries: 'industry',
  employeeRanges: 'employeeRange',
  revenueRanges: 'revenueRange',
  countries: 'country',
  seniorities: 'seniority',
  departments: 'department',
  verificationStatuses: 'verificationStatus',
  fundingStages: 'fundingStage',
  techStack: 'techStack'
} as const;

export type LeadFacet = keyof typeof leadFacetFields;

const aliases: Partial<Record<LeadFacet, string[][]>> = {
  revenueRanges: [
    ['$0 - $1M', '$0 - 1M', '< $1M'],
    ['$1 - $10M', '$1 - 10M'],
    ['$10 - $50M', '$10 - 50M'],
    ['$50 - $100M', '$50 - 100M'],
    ['$100 - $250M', '$100 - 250M'],
    ['$250 - $500M', '$250 - 500M'],
    ['$500M - $1B', '$500M - 1B'],
    ['> $1B', '1B+', '> 1B']
  ],
  countries: [['USA', 'United States']],
  seniorities: [['C-Level / Founder', 'C-Level', 'Founder', 'Owner'], ['VP', 'Vice President']]
};

export function canonicalFacetValue(facet: LeadFacet, value: string) {
  return aliases[facet]?.find((group) => group.includes(value))?.[0] ?? value;
}

export function expandFacetValues(facet: LeadFacet, values: string[]) {
  return [...new Set(values.flatMap((value) => aliases[facet]?.find((group) => group.includes(value)) ?? [value]))];
}
