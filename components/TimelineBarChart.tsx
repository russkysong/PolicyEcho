'use client';

// Recharts is heavy (~250 kB). Isolated here so it can be lazy-loaded via
// next/dynamic — keeps it out of the /ledger first-load bundle.
import {
  Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell,
} from 'recharts';

export default function TimelineBarChart({ data }: { data: Array<{ year: number; count: number }> }) {
  if (data.length === 0) return null;
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data}>
        <XAxis dataKey="year" stroke="#475569" fontSize={12} tick={{ fill: '#64748b' }} />
        <YAxis allowDecimals={false} stroke="#475569" fontSize={12} tick={{ fill: '#64748b' }} />
        <Tooltip
          cursor={{ fill: 'rgba(56, 189, 248, 0.06)' }}
          contentStyle={{ background: '#0b0f17', border: '1px solid #1e293b', borderRadius: '0.75rem', fontSize: '13px' }}
          labelStyle={{ color: '#f1f5f9' }}
          itemStyle={{ color: '#38bdf8' }}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.year >= 2024 ? '#38bdf8' : entry.year >= 2020 ? '#38bdf8aa' : '#38bdf866'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
