"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";

/**
 * Recharts pieces for the dashboard preview — loaded lazily.
 * Emphasis encoding: Qualified = signal orange (highlight), Leads = gray context.
 */
const AXIS = { stroke: "#2B2722", tick: { fill: "#A39E94", fontSize: 12 }, tickLine: false };

function ChartTooltip({ active, payload, label }: Partial<TooltipContentProps<number, string>>) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line-dark bg-ink-3 px-3 py-2 text-[13px] shadow-xl">
      <p className="mb-1 font-mono text-[11px] text-muted-dark-2">{label}</p>
      {payload.map((p) => (
        <p key={String(p.dataKey)} className="flex items-center gap-2 text-white">
          <span className="size-2 rotate-45" style={{ background: p.color }} />
          <span className="text-muted-dark">{p.name}</span>
          <span className="ml-auto pl-4 font-mono">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

export function LeadsChart({ data }: { data: { day: string; leads: number; qualified: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="q-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF4F1F" stopOpacity={0.28} />
            <stop offset="1" stopColor="#FF4F1F" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#1E1B17" />
        <XAxis dataKey="day" {...AXIS} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
        <YAxis {...AXIS} axisLine={false} width={44} />
        <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#57524A", strokeDasharray: "3 3" }} />
        <Area type="monotone" dataKey="leads" name="Leads" stroke="#A39E94" strokeWidth={2} fill="transparent" dot={false} activeDot={{ r: 4, stroke: "#14120F", strokeWidth: 2 }} isAnimationActive={false} />
        <Area type="monotone" dataKey="qualified" name="Qualified" stroke="#FF4F1F" strokeWidth={2} fill="url(#q-fill)" dot={false} activeDot={{ r: 4, stroke: "#14120F", strokeWidth: 2 }} animationDuration={700} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SimpleBars({ data, name }: { data: { label: string; value: number }[]; name: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }} barCategoryGap="22%">
        <CartesianGrid vertical={false} stroke="#1E1B17" />
        <XAxis dataKey="label" {...AXIS} axisLine={false} interval={0} />
        <YAxis {...AXIS} axisLine={false} width={44} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
        <Bar dataKey="value" name={name} fill="#FF4F1F" radius={[4, 4, 0, 0]} animationDuration={700} />
      </BarChart>
    </ResponsiveContainer>
  );
}
