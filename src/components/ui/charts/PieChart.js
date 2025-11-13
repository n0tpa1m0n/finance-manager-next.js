"use client";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#10B981", "#059669", "#34D399", "#6EE7B7"];
const categoryLabels = {
  FOOD: "Еда",
  TRANSPORT: "Транспорт",
  HOUSING: "Жилье",
  ENTERTAINMENT: "Развлечения",
  HEALTH: "Здоровье",
  EDUCATION: "Образование",
  OTHER: "Другое",
};

export default function PieChart({ data = [] }) {
  if (!data.length)
    return (
      <div className="h-[300px] flex items-center justify-center text-gray-500">
        Нет данных для отображения
      </div>
    );

  return (
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            nameKey="category"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                stroke="#fff"
                strokeWidth={1}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${value} ₽`}
            contentStyle={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          />
          <Legend
            formatter={(value) => categoryLabels[value] || value}
            wrapperStyle={{ paddingTop: "20px" }}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}
