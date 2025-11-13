"use client";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function IncomeExpenseChart({ data = [] }) {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data}>
          <XAxis dataKey="month" stroke="#6B7280" tick={{ fill: "#4B5563" }} />
          <YAxis
            stroke="#6B7280"
            tick={{ fill: "#4B5563" }}
            tickFormatter={(value) => `${value}₽`}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(255, 255, 255, 0.95)",
              border: "1px solid rgba(209, 213, 219, 0.3)",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
            }}
            formatter={(value) => `${value}₽`}
          />
          <Line
            type="monotone"
            dataKey="income"
            stroke="#059669"
            strokeWidth={2}
            dot={{ fill: "#059669", strokeWidth: 1 }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#EF4444"
            strokeWidth={2}
            dot={{ fill: "#EF4444", strokeWidth: 1 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
