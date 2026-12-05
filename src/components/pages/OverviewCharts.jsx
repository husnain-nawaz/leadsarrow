import React, { useId, useState } from 'react';

const count = new Intl.NumberFormat();
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const compact = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 });
const dateFormat = options => new Intl.DateTimeFormat(undefined, { ...options, timeZone: 'UTC' });
const weekday = dateFormat({ weekday: 'short' });
const fullDate = dateFormat({ weekday: 'short', month: 'short', day: 'numeric' });
const dateOf = day => new Date(day + 'T00:00:00Z');
const series = [
  { key: 'logins', label: 'Sign-ins', color: '#ea580c' },
  { key: 'customersSignedIn', label: 'Unique customers', color: '#0284c7' },
  { key: 'signups', label: 'New accounts', color: '#0d9488' },
  { key: 'paymentsUsd', label: 'Payments', color: '#7c3aed' }
];

export function ActivityChart({ days }) {
  const [metric, setMetric] = useState(series[0]);
  const [selectedDay, setSelectedDay] = useState(null);
  const fill = useId();
  if (!days.length) return null;
  const active = days.find(d => d.day === selectedDay) ?? days[days.length - 1];
  const currency = metric.key === 'paymentsUsd';
  const format = currency ? usd : count;
  const peak = Math.max(...days.map(d => d[metric.key]));
  const unit = 10 ** Math.floor(Math.log10(Math.max(peak, currency ? 0.02 : 2)));
  const step = Math.max(currency ? 0.01 : 1, Math.ceil(peak / (2 * unit)) * unit);
  const maximum = 2 * step;
  const x = i => 100 * (i + 0.5) / days.length;
  const y = d => 100 * (1 - d[metric.key] / maximum);
  const line = days.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d)}`).join(' ');
  const axis = value => (currency ? '$' : '') + (value >= 1000 ? compact.format(value) : count.format(value));

  return (
    <div className="mt-5">
      <div role="group" aria-label="Activity metric" className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
        {series.map(item => (
          <button key={item.key} type="button" aria-pressed={metric.key === item.key}
            onClick={() => setMetric(item)}
            className={`min-h-9 flex-1 whitespace-nowrap rounded-lg px-2 text-xs font-semibold transition-colors ${metric.key === item.key
              ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-700 dark:text-white'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
        <strong className="font-display text-3xl tabular-nums">{format.format(active[metric.key])}</strong>
        <span className="text-sm text-slate-500 dark:text-slate-400">{metric.label} · {fullDate.format(dateOf(active.day))}</span>
      </div>
      <div className="mt-6 flex gap-2" style={{ color: metric.color }}>
        <div aria-hidden="true" className="relative h-40 text-right text-[10px] text-slate-500 dark:text-slate-400">
          {[maximum, step, 0].map((v, i) => <div key={i} className="relative -translate-y-1/2 leading-none" style={{ top: `calc(${i * 50}% - ${i}em)` }}>{axis(v)}</div>)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="relative h-40">
            {[0, 50, 100].map(top => <div key={top} aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-slate-200 dark:border-slate-700" style={{ top: top + '%' }} />)}
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              <defs><linearGradient id={fill} x1="0" x2="0" y1="0" y2="1"><stop stopColor="currentColor" stopOpacity=".24" /><stop offset="1" stopColor="currentColor" stopOpacity=".02" /></linearGradient></defs>
              <path d={`${line} L${x(days.length - 1)},100 L${x(0)},100 Z`} fill={`url(#${fill})`} />
              <path d={line} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="absolute inset-0 flex">
              {days.map(day => (
                <button type="button" key={day.day} aria-pressed={day.day === active.day}
                  aria-label={`${fullDate.format(dateOf(day.day))}, ${metric.label}: ${format.format(day[metric.key])}`}
                  onPointerEnter={() => setSelectedDay(day.day)} onFocus={() => setSelectedDay(day.day)} onClick={() => setSelectedDay(day.day)}
                  className="relative min-w-0 flex-1 cursor-crosshair rounded focus-visible:outline-2 focus-visible:outline-current">
                  {day.day === active.day && <span className="absolute inset-y-0 left-1/2 border-l border-dashed border-current opacity-50" />}
                  <span className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-current ${day.day === active.day ? 'size-3 bg-current' : 'size-2 bg-white dark:bg-slate-950'}`} style={{ top: y(day) + '%' }} />
                </button>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="mt-3 flex text-center text-[11px] text-slate-500 dark:text-slate-400">
            {days.map(d => <span key={d.day} className="flex-1">{weekday.format(dateOf(d.day))}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

const nodes = [
  { key: 'db1', label: 'DB1', color: '#7c3aed' },
  { key: 'db2', label: 'DB2', color: '#0284c7' },
  { key: 'db3', label: 'DB3', color: '#0d9488' },
  { key: 'db4', label: 'DB4', color: '#ea580c' }
];

export function VolumeChart({ volume }) {
  const [selected, setSelected] = useState(null);
  const total = volume.totalDatabaseLeads;
  const value = selected ? volume.clusterNodes[selected] : total;
  const choose = key => setSelected(current => current === key ? null : key);
  let offset = 0;
  const slices = nodes.map(node => {
    const fraction = total > 0 ? volume.clusterNodes[node.key] / total : 0;
    const start = offset;
    offset += fraction;
    return { ...node, start, fraction };
  });

  return (
    <div className="mt-4">
      <div className="relative mx-auto size-40">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="size-full -rotate-90">
          <circle cx="60" cy="60" r="49" fill="none" strokeWidth="13" className="stroke-slate-100 dark:stroke-slate-800" />
          {slices.filter(s => s.fraction > 0).map(s => (
            <circle key={s.key} cx="60" cy="60" r="49" fill="none" pathLength="100" stroke={s.color}
              strokeWidth={selected === s.key ? 16 : 13} strokeDasharray={`${100 * s.fraction} ${100 * (1 - s.fraction)}`}
              strokeDashoffset={-100 * s.start} opacity={selected && selected !== s.key ? 0.25 : 1}
              pointerEvents="visibleStroke" className="cursor-pointer transition-opacity" onClick={() => choose(s.key)} />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <strong title={value == null ? undefined : count.format(value)} className="font-display text-2xl font-bold">{value == null ? '—' : compact.format(value)}</strong>
          <span className="text-xs text-slate-500 dark:text-slate-400">{selected ? selected.toUpperCase() + ' leads' : 'Total leads'}</span>
        </div>
      </div>
      <div role="group" aria-label="Inspect database" className="mt-3 space-y-1">
        {slices.map(s => (
          <button key={s.key} type="button" aria-pressed={selected === s.key} onClick={() => choose(s.key)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-100 aria-pressed:bg-slate-100 dark:hover:bg-slate-800 dark:aria-pressed:bg-slate-800">
            <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: s.color }} />
            <span>{s.label}</span>
            <span className="ml-auto font-semibold tabular-nums">{volume.clusterNodes[s.key] == null ? 'Unavailable' : count.format(volume.clusterNodes[s.key])}</span>
            {total > 0 && <span className="w-12 text-right text-xs text-slate-500 dark:text-slate-400">{(100 * s.fraction).toFixed(1)}%</span>}
          </button>
        ))}
      </div>
      <p className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
        {total == null ? 'Cluster total unavailable' : `Cluster total · ${count.format(total)}`}
      </p>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Private custom leads (separate) · {volume.customImportedLeads == null ? 'Unavailable' : count.format(volume.customImportedLeads)}</p>
    </div>
  );
}
