"use client";
import { useState } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useSession } from "next-auth/react";
import { convertCurrency, getCurrencySymbol } from "../../lib/currency";

const categoryLabels = {
  FOOD: "Еда",
  TRANSPORT: "Транспорт",
  HOUSING: "Жилье",
  ENTERTAINMENT: "Развлечения",
  HEALTH: "Здоровье",
  EDUCATION: "Образование",
  OTHER: "Другое",
};

export default function TransactionTable({
  transactions = [],
  showAll = false,
}) {
  const { data: session } = useSession();
  const [filterType, setFilterType] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const currency = session?.user?.currency || "RUB";

  const filteredTransactions = transactions
    .filter((t) => (filterType === "ALL" ? true : t.type === filterType))
    .filter((t) => {
      const search = searchQuery.toLowerCase();
      return (
        t.description?.toLowerCase().includes(search) ||
        categoryLabels[t.category]?.toLowerCase().includes(search)
      );
    });

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), "dd.MM.yyyy", { locale: ru });
    } catch {
      return "Некорректная дата";
    }
  };

  const formatAmount = (amount, type) => {
    try {
      const converted = convertCurrency(amount, "RUB", currency);
      return `${type === "INCOME" ? "+" : "-"}${parseFloat(
        converted
      ).toLocaleString("ru-RU")} ${getCurrencySymbol(currency)}`;
    } catch {
      return `0 ${getCurrencySymbol(currency)}`;
    }
  };

  return (
    <div className="space-y-4">
      {showAll && (
        <div className="flex gap-4 mb-4">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="p-2 border rounded-lg"
          >
            <option value="ALL">Все</option>
            <option value="INCOME">Доходы</option>
            <option value="EXPENSE">Расходы</option>
          </select>

          <input
            type="text"
            placeholder="Поиск..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="p-2 border rounded-lg flex-grow"
          />
        </div>
      )}

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
                Дата
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
                Категория
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
                Сумма
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
                Описание
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-600">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  {categoryLabels[transaction.category]}
                </td>
                <td
                  className={`px-4 py-3 text-sm font-medium ${
                    transaction.type === "INCOME"
                      ? "text-emerald-600"
                      : "text-red-500"
                  }`}
                >
                  {formatAmount(transaction.amount, transaction.type)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {transaction.description || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
