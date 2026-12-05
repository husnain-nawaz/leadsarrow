import type { DataSource } from 'typeorm';
import { getDataSource, getPrimaryDataSource, getSecondaryDataSource, getTertiaryDataSource } from './dataSource.ts';

const customer = `COALESCE(u.is_super_admin, 0) = 0 AND COALESCE(u.role, '') <> 'superadmin'
  AND u.email NOT IN ('alex@leadsarrow.io', 'alex@nexuslead.io')`;

export async function getCustomerActivity() {
  const db = await getDataSource();
  const [summary] = await db.query(`
    SELECT DATE_FORMAT(CURRENT_DATE, '%Y-%m-%d') AS today,
      COUNT(*) AS customers,
      COUNT(CASE WHEN u.payment_status = 'paid' THEN 1 END) AS paid,
      COUNT(CASE WHEN u.payment_status = 'paid' AND u.is_deactivated = 0 THEN 1 END) AS subscriptions,
      COALESCE(SUM(CASE WHEN u.payment_status = 'paid' AND u.is_deactivated = 0 THEN u.amount_paid END), 0) AS mrr,
      COALESCE(SUM(u.credits_used_today), 0) AS credits
    FROM users u WHERE ${customer}`);

  // Anchor every series to the same MySQL calendar day, including across midnight.
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(summary.today + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() - 6 + i);
    return { day: date.toISOString().slice(0, 10), signups: 0, logins: 0, customersSignedIn: 0, paymentsUsd: 0 };
  });
  const range = [days[0].day, summary.today];
  const [registrations, sessions, payments] = await Promise.all([
    db.query(`SELECT DATE_FORMAT(u.created_at, '%Y-%m-%d') AS day, COUNT(*) AS signups
      FROM users u WHERE ${customer} AND u.created_at >= ? AND u.created_at < DATE_ADD(?, INTERVAL 1 DAY)
      GROUP BY day`, range),
    db.query(`SELECT DATE_FORMAT(l.timestamp, '%Y-%m-%d') AS day, COUNT(*) AS logins,
        COUNT(DISTINCT l.user_id) AS customersSignedIn
      FROM user_logins l JOIN users u ON u.id = l.user_id WHERE ${customer}
        AND l.timestamp >= ? AND l.timestamp < DATE_ADD(?, INTERVAL 1 DAY) GROUP BY day`, range),
    db.query(`SELECT DATE_FORMAT(p.date, '%Y-%m-%d') AS day, SUM(p.amount) AS paymentsUsd
      FROM user_purchases p JOIN users u ON u.id = p.user_id WHERE ${customer}
        AND p.status = 'Completed' AND p.currency = 'USD'
        AND p.date >= ? AND p.date < DATE_ADD(?, INTERVAL 1 DAY) GROUP BY day`, range)
  ]);
  for (const day of days) {
    const sessionsOnDay = sessions.find((r: { day: string }) => r.day === day.day);
    day.signups = Number(registrations.find((r: { day: string }) => r.day === day.day)?.signups ?? 0);
    day.logins = Number(sessionsOnDay?.logins ?? 0);
    day.customersSignedIn = Number(sessionsOnDay?.customersSignedIn ?? 0);
    day.paymentsUsd = Number(payments.find((r: { day: string }) => r.day === day.day)?.paymentsUsd ?? 0);
  }
  return {
    updatedAt: new Date().toISOString(), days,
    totalUsers: Number(summary.customers), paidUsers: Number(summary.paid),
    freeUsers: Number(summary.customers) - Number(summary.paid),
    activeSubscriptions: Number(summary.subscriptions), totalRevenue: Number(summary.mrr),
    totalCreditsUsedToday: Number(summary.credits)
  };
}

async function countRows(db: DataSource | null, table: 'leads' | 'custom_leads') {
  if (!db) return null;
  try {
    const [row] = await db.query(`SELECT COUNT(*) AS records FROM ${table}`);
    return Number(row.records);
  } catch {
    return null;
  }
}

async function measureCluster() {
  const appDb = await getDataSource();
  const [db1, db2, db3, db4, db4Custom] = await Promise.all([
    getPrimaryDataSource().then(db => countRows(db, 'leads')),
    getSecondaryDataSource().then(db => countRows(db, 'leads')),
    getTertiaryDataSource().then(db => countRows(db, 'leads')),
    countRows(appDb, 'leads'),
    countRows(appDb, 'custom_leads')
  ]);
  const total = db1 === null || db2 === null || db3 === null || db4 === null ? null : db1 + db2 + db3 + db4;
  return { countedAt: new Date().toISOString(), totalDatabaseLeads: total, customImportedLeads: db4Custom,
    clusterNodes: { db1, db2, db3, db4, db4Custom, total } };
}

let clusterSnapshot: Awaited<ReturnType<typeof measureCluster>> | undefined;
let pendingCount: ReturnType<typeof measureCluster> | undefined;

export async function getClusterVolume() {
  if (clusterSnapshot && Date.now() - Date.parse(clusterSnapshot.countedAt) < 60_000) return clusterSnapshot;
  if (!pendingCount) {
    pendingCount = measureCluster().then(snapshot => {
      clusterSnapshot = snapshot;
      return snapshot;
    }).finally(() => { pendingCount = undefined; });
  }
  return pendingCount;
}
