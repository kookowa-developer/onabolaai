"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { riskTrajectory, firstSignalDayIndex } from "@/lib/mock-data";

export function RiskTrajectoryChart({
  data = riskTrajectory,
  signalIndex = firstSignalDayIndex,
  height = 220,
}: {
  data?: typeof riskTrajectory;
  signalIndex?: number;
  height?: number;
}) {
  const signalOffset = `${(signalIndex / (data.length - 1)) * 100}%`;

  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 18, right: 12, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="riskLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset={signalOffset} stopColor="#22c55e" />
              <stop offset={signalOffset} stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <linearGradient id="riskAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 8" />
          <XAxis
            dataKey="day"
            tickFormatter={(v) => `${v}-kun`}
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
            interval={1}
          />
          <YAxis hide domain={[0, 100]} />
          <Tooltip
            cursor={{ stroke: "var(--ob-purple)", strokeDasharray: "4 4" }}
            contentStyle={{
              borderRadius: 16,
              border: "1px solid var(--border)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              fontSize: 12,
            }}
            labelFormatter={(v) => `${v}-kun`}
            formatter={(value) => [`${value}`, "Xavf darajasi"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="url(#riskLineGrad)"
            strokeWidth={3}
            fill="url(#riskAreaGrad)"
            animationDuration={1200}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
          />
          <ReferenceDot
            x={data[signalIndex]?.day}
            y={data[signalIndex]?.value}
            r={6}
            fill="#f59e0b"
            stroke="#fff"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
