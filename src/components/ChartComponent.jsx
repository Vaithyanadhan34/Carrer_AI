import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

export default function ChartComponent({ type = "line", data = [], dataKeys = [], height = 300, colors = ["#2563EB", "#7C3AED", "#06B6D4"] }) {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 dark:bg-slate-950/95 border border-slate-700/50 backdrop-blur-md p-3 rounded-xl shadow-2xl text-xs space-y-1">
          <p className="font-bold text-slate-200">{label}</p>
          {payload.map((entry, idx) => (
            <p key={idx} style={{ color: entry.color }} className="font-semibold">
              {entry.name}: {entry.value}
              {entry.payload.quizName ? ` (${entry.payload.quizName})` : ""}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!data || data.length === 0) {
    return (
      <div style={{ height }} className="w-full flex items-center justify-center text-slate-400 font-medium">
        No tracking data available.
      </div>
    );
  }

  return (
    <div style={{ height, width: "100%" }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === "line" && (
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey={dataKeys[0]}
              name={dataKeys[0].toUpperCase()}
              stroke={colors[0]}
              strokeWidth={3}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        )}

        {type === "area" && (
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors[0]} stopOpacity={0.4} />
                <stop offset="95%" stopColor={colors[0]} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={dataKeys[0]}
              name={dataKeys[0].toUpperCase()}
              stroke={colors[0]}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#areaGlow)"
            />
          </AreaChart>
        )}

        {type === "bar" && (
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey={dataKeys[0]}
              name={dataKeys[0].toUpperCase()}
              fill={colors[1]}
              radius={[6, 6, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        )}

        {type === "radar" && (
          <RadarChart cx="50%" cy="50%" r="70%" data={data}>
            <PolarGrid stroke="#475569" opacity={0.3} />
            <PolarAngleAxis dataKey="skill" stroke="#94a3b8" fontSize={10} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" opacity={0.3} />
            <Radar
              name="Proficiency"
              dataKey="score"
              stroke={colors[0]}
              fill={colors[0]}
              fillOpacity={0.35}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
