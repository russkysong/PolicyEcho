'use client';

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts';
import { patterns } from '@/lib/patterns';

function getYear(dateStr: string): number {
  const matches = dateStr.match(/\b(19|20)\d{2}\b/g);
  return matches ? parseInt(matches[matches.length - 1], 10) : 0;
}

const yearCounts = patterns.reduce(
  (acc: Record<number, number>, p) => {
    const y = getYear(p.date);
    if (y > 0) acc[y] = (acc[y] || 0) + 1;
    return acc;
  },
  {}
);

const timelineData = Object.entries(yearCounts)
  .sort(([a], [b]) => Number(a) - Number(b))
  .map(([year, count]) => ({ year: Number(year), count }));

export function HistoricTimeline() {
  if (timelineData.length === 0) {
    return (
      <div className="text-ink-600 text-sm text-center py-8">
        No parseable years in date fields yet.
      </div>
    );
  }

  const maxCount = Math.max(...timelineData.map(d => d.count));

  return (
    <div className="w-full rounded-xl bg-vault-base/50 border border-ink-800/40 p-4"
      style={{ minHeight: 320 }}
    >
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={timelineData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <XAxis dataKey="year" stroke="#334155" fontSize={11} tick={{ fill: '#5e6e82' }} tickLine={false} axisLine={{ stroke: '#1e293b' }} />
          <YAxis allowDecimals={false} stroke="#334155" fontSize={11} tick={{ fill: '#5e6e82' }} tickLine={false} axisLine={false} />
          <Tooltip
            cursor={{ fill: 'rgba(56, 189, 248, 0.06)' }}
            contentStyle={{
              background: '#0b0f17',
              border: '1px solid #1e293b',
              borderRadius: '0.75rem',
              fontSize: '12px',
              color: '#f1f5f9',
            }}
            labelStyle={{ color: '#f1f5f9', fontWeight: 600 }}
            itemStyle={{ color: '#38bdf8' }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {timelineData.map((entry, i) => {
              const intensity = entry.count / maxCount;
              let fill = '#38bdf866';
              if (intensity >= 0.8) fill = '#38bdf8';
              else if (intensity >= 0.5) fill = '#38bdf8aa';
              else if (intensity >= 0.25) fill = '#38bdf888';
              return (
                <Cell key={i} fill={fill} />
              );
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
