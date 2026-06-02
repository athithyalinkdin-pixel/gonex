"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const data = [
  { name: "01", value: 400 },
  { name: "05", value: 300 },
  { name: "10", value: 600 },
  { name: "15", value: 800 },
  { name: "20", value: 1200 },
  { name: "25", value: 1800 },
  { name: "30", value: 2400 },
];

export default function DashboardChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#98D028" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#98D028" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis
          dataKey="name"
          stroke="rgba(255,255,255,0.2)"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 700 }}
          dy={10}
        />
        <YAxis
          stroke="rgba(255,255,255,0.2)"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 700 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#071210",
            color: "#fff",
            borderRadius: "16px",
            border: "1px solid rgba(152,208,40,0.2)",
            backdropFilter: "blur(10px)",
            padding: "12px"
          }}
          itemStyle={{ color: "#98D028", fontWeight: 800 }}
          labelStyle={{ color: "rgba(255,255,255,0.4)", marginBottom: "4px", fontSize: "10px", fontWeight: 700, textTransform: "uppercase" }}
          cursor={{ stroke: "rgba(152,208,40,0.2)", strokeWidth: 2 }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#98D028"
          strokeWidth={4}
          fillOpacity={1}
          fill="url(#colorValue)"
          animationDuration={2000}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
