"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { convertCurrency, getCurrencySymbol } from "@/lib/currency";
import {
  PieChart,
  LineChart,
  Pie,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = [
  "#059669",
  "#10b981",
  "#34d399",
  "#6ee7b7",
  "#a7f3d0",
  "#6b7280",
  "#f59e0b",
];

const CustomTooltip = ({ active, payload }) => {
  const { data: session } = useSession();
  const currency = session?.user?.currency || "RUB";

  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-md border border-gray-200 text-sm max-w-[200px]">
        {payload.map((entry, index) => {
          const value = entry.value || 0;
          const percent = entry.payload?.percent || 0;
          const convertedValue = convertCurrency(value, "RUB", currency);

          return (
            <div key={index} className="flex items-center mb-2 last:mb-0">
              <span
                className="w-3 h-3 mr-2 rounded-full shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <div className="flex-1">
                <p className="font-medium truncate">{entry.name}</p>
                <p className="text-emerald-600">
                  {convertedValue.toLocaleString("ru-RU")}{" "}
                  {getCurrencySymbol(currency)}
                </p>
                {!isNaN(percent) && (
                  <p className="text-gray-500 text-xs">
                    {Math.round(percent * 100)}%
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
};

export default function ReportsChart({ type, filters, compact }) {
  const { data: session } = useSession();
  const [data, setData] = useState([]);
  const currency = session?.user?.currency || "RUB";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = new URLSearchParams({
          ...filters,
          type: type === "pie" ? "pie" : "line",
        });

        const res = await fetch(`/api/reports?${params}`);
        const result = await res.json();

        const convertData = (data) =>
          data.map((item) => ({
            ...item,
            value: convertCurrency(item.value || 0, "RUB", currency),
            income: convertCurrency(item.income || 0, "RUB", currency),
            expense: convertCurrency(item.expense || 0, "RUB", currency),
          }));

        if (type === "pie") {
          const total = result.reduce(
            (sum, item) => sum + (item.value || 0),
            0
          );
          const processedData = result.map((item) => ({
            ...item,
            percent: total > 0 ? (item.value || 0) / total : 0,
            value: item.value || 0,
          }));
          setData(convertData(processedData));
        } else {
          setData(convertData(result));
        }
      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
        setData([]);
      }
    };
    fetchData();
  }, [filters, type, currency]);

  return (
    <ResponsiveContainer width="100%" height={compact ? 300 : 400}>
      {type === "pie" ? (
        <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={compact ? 70 : 90}
            innerRadius={compact ? 30 : 50}
            paddingAngle={2}
            isAnimationActive={false}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
                stroke="#fff"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            wrapperStyle={{
              paddingLeft: 20,
              fontSize: compact ? 12 : 14,
            }}
            formatter={(value) => (
              <span className="text-gray-600 truncate">{value}</span>
            )}
          />
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      ) : (
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            tick={{ fill: "#6b7280", fontSize: 12 }}
            tickLine={{ stroke: "#e5e7eb" }}
          />
          <YAxis
            tickFormatter={(value) =>
              `${(value / 1000).toFixed(0)}к ${getCurrencySymbol(currency)}`
            }
            tick={{ fill: "#6b7280", fontSize: 12 }}
            tickLine={{ stroke: "#e5e7eb" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="income"
            name="Доходы"
            stroke="#059669"
            strokeWidth={2}
            dot={{ fill: "#059669", strokeWidth: 1, r: 4 }}
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="expense"
            name="Расходы"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ fill: "#ef4444", strokeWidth: 1, r: 4 }}
            activeDot={{ r: 8 }}
          />
          <Legend
            wrapperStyle={{ paddingTop: 10 }}
            formatter={(value) => (
              <span className="text-gray-600 text-sm">{value}</span>
            )}
          />
        </LineChart>
      )}
    </ResponsiveContainer>
  );
}
