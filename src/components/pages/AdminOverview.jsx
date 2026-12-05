import React, { useEffect, useState } from 'react';
import { CreditCard, Database, DollarSign, Users, Zap } from 'lucide-react';
import { fetchAdminStatsApi } from '../../services/api.js';

const number = new Intl.NumberFormat();
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const shortDate = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
const panel = 'min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950 sm:p-5';
const muted = 'text-xs text-slate-500 dark:text-slate-400';

function usePolledAnalytics(scope, interval, refresh) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let timer;
    let pending = false;
    async function poll() {
      clearTimeout(timer);
      if (pending || document.hidden || controller.signal.aborted) return;
      pending = true;
      try {
        const snapshot = await fetchAdminStatsApi(scope, controller.signal);
        if (!controller.signal.aborted) {
          setData(snapshot);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        pending = false;
        if (!controller.signal.aborted && !document.hidden) timer = setTimeout(poll, interval);
      }
    }
    poll();
    document.addEventListener('visibilitychange', poll);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', poll);
    };
  }, [scope, interval, refresh]);
  return { data, failed };
}

function UpdateStatus({ timestamp, failed, cadence }) {
  return (
    <p className={failed ? 'text-xs text-amber-700 dark:text-amber-400' : muted}>
      {failed ? 'Refresh failed. Retrying automatically.' : cadence}
      {timestamp && <> · Last updated <time dateTime={timestamp}>{new Date(timestamp).toLocaleTimeString()}</time></>}
    </p>
  );
}

function Metric({ label, value, icon: Icon, color }) {
  return (
    <div className={panel}>
      <div className="flex items-start justify-between gap-2">
        <dt className="text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</dt>
        <Icon aria-hidden="true" className={`size-4 shrink-0 ${color}`} />
      </div>
      <dd className="mt-2 break-words font-display text-xl font-bold tabular-nums sm:text-2xl">{value}</dd>
    </div>
  );
}

export default function AdminOverview({ refresh }) {
  const activity = usePolledAnalytics('activity', 5000, refresh);
  const cluster = usePolledAnalytics('cluster', 60000, refresh);
  const stats = activity.data;
  const volume = cluster.data;
  const days = stats?.days || [];
  const peakLogins = Math.max(1, ...days.map(day => day.logins));
  const nodes = [
    ['DB1 leads', 'db1'], ['DB2 leads', 'db2'], ['DB3 leads', 'db3'], ['DB4 leads', 'db4'],
    ['Private custom leads (DB4)', 'db4Custom']
  ];

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <h2 className="font-display text-xl font-bold">Overview</h2>
        <UpdateStatus timestamp={stats?.updatedAt} failed={activity.failed} cadence="Customer activity refreshes every 5 seconds" />
      </header>
      {stats ? (
        <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Metric label="Customer accounts" value={number.format(stats.totalUsers)} icon={Users} color="text-blue-500" />
          <Metric label="Active paid subscriptions" value={number.format(stats.activeSubscriptions)} icon={CreditCard} color="text-emerald-500" />
          <Metric label="Estimated monthly recurring revenue" value={money.format(stats.totalRevenue)} icon={DollarSign} color="text-orange-500" />
          <Metric label="Credits used in current daily allowances" value={number.format(stats.totalCreditsUsedToday)} icon={Zap} color="text-amber-500" />
        </dl>
      ) : <p role="status" className={muted}>{activity.failed ? 'Customer totals are unavailable.' : 'Loading customer activity…'}</p>}

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className={panel}>
          <h3 className="font-display text-base font-bold">Customer activity</h3>
          <p className={`mt-1 ${muted}`}>Last 7 days by database date. Payments include completed USD purchases.</p>
          {stats && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-right text-sm tabular-nums">
                <thead className="text-xs text-slate-500 dark:text-slate-400">
                  <tr>
                    {['Day', 'New accounts', 'Sign-ins', 'Unique customers signed in', 'Payments'].map(label => (
                      <th scope="col" key={label} className="px-2 pb-2 align-bottom first:pl-0 first:text-left last:pr-0">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {days.map(day => (
                    <tr key={day.day} className="border-t border-slate-100 dark:border-slate-800">
                      <th scope="row" className="whitespace-nowrap py-2.5 pr-2 text-left font-medium">
                        <time dateTime={day.day}>{shortDate.format(new Date(day.day + 'T00:00:00Z'))}</time>
                      </th>
                      <td className="px-2">{number.format(day.signups)}</td>
                      <td className="px-2">
                        <div className="flex items-center justify-end gap-2">
                          <span aria-hidden="true" className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 sm:block">
                            <span className="block h-full rounded-full bg-orange-500" style={{ width: `${100 * day.logins / peakLogins}%` }} />
                          </span>
                          {number.format(day.logins)}
                        </div>
                      </td>
                      <td className="px-2">{number.format(day.customersSignedIn)}</td>
                      <td className="pl-2">{money.format(day.paymentsUsd)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className={panel}>
          <h3 className="flex items-center gap-2 font-display text-base font-bold"><Database className="size-4 text-purple-500" /> Lead database volume</h3>
          <div className="mt-1">
            <UpdateStatus timestamp={volume?.countedAt} failed={cluster.failed} cadence="Counts refresh every minute" />
          </div>
          {volume ? (
            <dl className="mt-4 space-y-2 text-sm tabular-nums">
              <div className="mb-3 border-b border-slate-200 pb-3 dark:border-slate-800">
                <dt className={muted}>Lead records across DB1–DB4</dt>
                <dd className="mt-1 font-display text-xl font-bold">{volume.totalDatabaseLeads == null ? 'Total unavailable' : number.format(volume.totalDatabaseLeads)}</dd>
              </div>
              {nodes.map(([label, key]) => (
                <div className="flex justify-between gap-2" key={key}>
                  <dt>{label}</dt>
                  <dd className="font-semibold">{volume.clusterNodes[key] == null ? 'Unavailable' : number.format(volume.clusterNodes[key])}</dd>
                </div>
              ))}
            </dl>
          ) : <p role="status" className={`mt-3 ${muted}`}>{cluster.failed ? 'Database counts are unavailable.' : 'Counting database records…'}</p>}
        </section>
      </div>
    </div>
  );
}
