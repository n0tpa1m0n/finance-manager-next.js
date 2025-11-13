"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
const ReportsChart = dynamic(
  () => import("../../../components/reports/ReportsChart"),
  { ssr: false }
);

export default function ReportsPage() {
  const [filters, setFilters] = useState({
    period: "month",
    category: "all",
  });

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-emerald-600">Аналитика</h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select
            className="p-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-emerald-500"
            value={filters.period}
            onChange={(e) => setFilters({ ...filters, period: e.target.value })}
          >
            <option value="month">Последние 12 месяцев</option>
            <option value="year">Последние 3 года</option>
          </select>
          <select
            className="p-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-emerald-500"
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
          >
            <option value="all">Все категории</option>
            <option value="FOOD">Еда</option>
            <option value="TRANSPORT">Транспорт</option>
            <option value="HOUSING">Жилье</option>
            <option value="ENTERTAINMENT">Развлечения</option>
            <option value="HEALTH">Здоровье</option>
            <option value="EDUCATION">Образование</option>
            <option value="OTHER">Другое</option>
          </select>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">
            Динамика доходов/расходов
          </h3>
          <div className="h-[400px] mb-8">
            <ReportsChart type="line" filters={filters} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="mb-4">
              <h3 className="text-lg font-semibold">Все расходы</h3>
              <p className="text-sm text-gray-500">
                Полное распределение по категориям
              </p>
            </div>
            <div className="h-[400px]">
              <ReportsChart type="pie" filters={{ ...filters, top: 7 }} />
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="mb-4">
              <h3 className="text-lg font-semibold">Основные траты</h3>
              <p className="text-sm text-gray-500">Топ-3 категории расходов</p>
            </div>
            <div className="h-[300px]">
              <ReportsChart
                type="pie"
                filters={{ ...filters, top: 3 }}
                compact
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
