"use client";
import { Progress } from "../ui/Progress";
import { Button } from "../ui/Button";
import { Pencil, Trash, Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { convertCurrency, getCurrencySymbol } from "@/lib/currency";

export default function GoalCard({
  goal,
  onEdit,
  onDelete,
  onAddAmount,
  className,
}) {
  const { data: session } = useSession();
  const currency = session?.user?.currency || "RUB";

  const formatCurrency = (amount) => {
    const converted = convertCurrency(amount, "RUB", currency);
    return `${parseFloat(converted).toLocaleString(
      "ru-RU"
    )} ${getCurrencySymbol(currency)}`;
  };

  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const daysLeft = Math.ceil(
    (new Date(goal.deadline) - Date.now()) / (1000 * 3600 * 24)
  );
  const categoryLabels = {
    TRAVEL: "Путешествия",
    EDUCATION: "Образование",
    CAR: "Автомобиль",
    HOUSE: "Жилье",
    EMERGENCY: "Резерв",
    OTHER: "Другое",
  };

  const handleAddAmount = async () => {
    const amount = parseFloat(prompt("Введите сумму для пополнения:"));
    if (!isNaN(amount) && amount > 0) {
      try {
        await onAddAmount(amount);
      } catch (error) {
        alert(`Ошибка: ${error.message}`);
      }
    } else {
      alert("Введите корректную сумму");
    }
  };

  return (
    <div
      className={`bg-white p-3 rounded-xl border border-gray-200/30 shadow-sm h-full flex flex-col ${className}`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-emerald-600 leading-tight">
            {goal.title}
          </h3>
          {goal.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {goal.description}
            </p>
          )}
        </div>
        <div className="flex gap-1 ml-2">
          <Button
            variant="ghost"
            size="xs"
            onClick={onEdit}
            className="p-1 hover:bg-gray-100 rounded-lg"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => onDelete(goal.id)}
            className="p-1 hover:bg-red-50 rounded-lg"
          >
            <Trash className="h-3.5 w-3.5 text-red-500" />
          </Button>
        </div>
      </div>

      <div className="mt-2 space-y-2 flex-1">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">Прогресс:</span>
            <span className="font-medium">{progress.toFixed(1)}%</span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-gray-600">Цель:</p>
            <p className="font-medium">{formatCurrency(goal.targetAmount)}</p>
          </div>
          <div>
            <p className="text-gray-600">Собрано:</p>
            <p className="font-medium">{formatCurrency(goal.currentAmount)}</p>
          </div>
          <div>
            <p className="text-gray-600">Категория:</p>
            <p className="font-medium">{categoryLabels[goal.category]}</p>
          </div>
          <div>
            <p className="text-gray-600">Дней осталось:</p>
            <p className="font-medium">{daysLeft}</p>
          </div>
        </div>

        <div className="pt-2 mt-auto">
          <Button
            variant="outline"
            className="w-full text-xs px-2 py-1.5 hover:bg-emerald-50 flex items-center justify-center gap-1.5"
            onClick={handleAddAmount}
          >
            <Plus className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="whitespace-nowrap">Пополнить</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
