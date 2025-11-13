"use client";
import { useState, useEffect } from "react";
import { Button } from "../../../components/ui/Button";
import { Progress } from "../../../components/ui/Progress";
import { useSession } from "next-auth/react";

const validCategories = [
  "FOOD",
  "TRANSPORT",
  "HOUSING",
  "ENTERTAINMENT",
  "HEALTH",
  "EDUCATION",
  "OTHER",
];

const categoryLabels = {
  FOOD: "Еда",
  TRANSPORT: "Транспорт",
  HOUSING: "Жилье",
  ENTERTAINMENT: "Развлечения",
  HEALTH: "Здоровье",
  EDUCATION: "Образование",
  OTHER: "Другое",
};

export default function BudgetPage() {
  const { data: session } = useSession();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [newLimit, setNewLimit] = useState("");

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/budget?month=${month}&year=${year}`);
      if (!res.ok) throw new Error("Ошибка загрузки бюджета");
      const data = await res.json();
      setBudgets(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user) fetchBudgets();
  }, [month, year, session]);

  const handleSubmitCategory = async (e) => {
    e.preventDefault();

    if (!validCategories.includes(newCategory)) {
      setError("Выберите категорию из списка");
      return;
    }

    if (!newLimit || isNaN(newLimit)) {
      setError("Введите корректную сумму");
      return;
    }

    try {
      const res = await fetch("/api/budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: newCategory,
          limit: parseFloat(newLimit),
          month,
          year,
        }),
      });

      if (!res.ok) throw new Error(await res.text());

      setShowAddModal(false);
      fetchBudgets();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!session)
    return <div className="p-4 text-red-500">Требуется авторизация</div>;
  if (loading) return <div className="p-4 text-gray-600">Загрузка...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-emerald-600">
          Управление бюджетом
        </h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-2">
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="p-2 border rounded-lg text-sm"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(0, i).toLocaleString("ru", { month: "long" })}
                </option>
              ))}
            </select>

            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="p-2 border rounded-lg w-28 text-sm"
            />
          </div>

          <Button
            onClick={() => setShowAddModal(true)}
            className="text-sm px-4 py-2"
          >
            + Категория
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {budgets.map((budget) => (
          <div
            key={budget.id}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-200/30"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold text-emerald-600">
                {categoryLabels[budget.category]}
              </h3>
              <span className="text-sm text-gray-500">
                {budget.spent.toLocaleString()} /{" "}
                {budget.limit.toLocaleString()} ₽
              </span>
            </div>

            <Progress
              value={(budget.spent / budget.limit) * 100}
              className="h-2 mb-2"
            />

            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                Осталось: {(budget.limit - budget.spent).toLocaleString()} ₽
              </span>
              <span
                className={
                  budget.spent > budget.limit
                    ? "text-red-500"
                    : "text-emerald-500"
                }
              >
                {Math.round((budget.spent / budget.limit) * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {budgets.length === 0 && !loading && (
        <div className="text-center text-gray-500 mt-8">
          Нет данных о бюджете за выбранный период
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Добавить категорию</h3>

            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
            >
              <option value="">Выберите категорию</option>
              {validCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat]}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Лимит (руб)"
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
            />

            <div className="flex gap-2 justify-end">
              <Button onClick={() => setShowAddModal(false)} variant="outline">
                Отмена
              </Button>
              <Button onClick={handleSubmitCategory}>Сохранить</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
