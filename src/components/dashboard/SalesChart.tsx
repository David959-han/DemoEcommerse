"use client";

import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";

const SALES_DATA = [
  { day: "Dush", revenue: 5200000, orders: 142 },
  { day: "Sesh", revenue: 6800000, orders: 189 },
  { day: "Chor", revenue: 4900000, orders: 121 },
  { day: "Pay", revenue: 8100000, orders: 223 },
  { day: "Jum", revenue: 9400000, orders: 267 },
  { day: "Shan", revenue: 11200000, orders: 312 },
  { day: "Yak", revenue: 7600000, orders: 198 },
];

const TOP_PRODUCTS = [
  { name: "Erkak ko'ylagi", revenue: 12250000 },
  { name: "Samsung Galaxy", revenue: 44500000 },
  { name: "Ayol sumkasi", revenue: 8900000 },
  { name: "Bosh kiyim", revenue: 4680000 },
  { name: "Parfyumeriya", revenue: 6700000 },
];

function formatRevenue(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return String(value);
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl border border-white/10 p-3 text-xs shadow-xl">
      <p className="text-surface-400 mb-1.5 font-medium">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.name === "revenue" ? "#f59e0b" : "#06b6d4" }} />
          <span className="text-white font-mono">{formatRevenue(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export function SalesLineChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={SALES_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="day" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={formatRevenue} />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#f59e0b"
          strokeWidth={2.5}
          dot={{ fill: "#f59e0b", strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5, fill: "#f59e0b", strokeWidth: 2, stroke: "#09090b" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function TopProductsChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={TOP_PRODUCTS} layout="vertical" margin={{ top: 0, right: 4, bottom: 0, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
        <XAxis type="number" tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={formatRevenue} />
        <YAxis type="category" dataKey="name" tick={{ fill: "#a1a1aa", fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="revenue" fill="#f59e0b" fillOpacity={0.85} radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
