"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { ChevronDown } from "lucide-react";

const transactionSchema = z.object({
  amount: z
    .number({
      required_error: "Сумма обязательна",
      invalid_type_error: "Введите число",
    })
    .positive("Сумма должна быть положительной"),
  type: z.enum(["INCOME", "EXPENSE"], {
    required_error: "Выберите тип операции",
  }),
  category: z.enum(
    [
      "FOOD",
      "TRANSPORT",
      "HOUSING",
      "ENTERTAINMENT",
      "HEALTH",
      "EDUCATION",
      "OTHER",
    ],
    {
      required_error: "Выберите категорию",
    }
  ),
  description: z.string().max(255, "Максимум 255 символов").optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Формат: ГГГГ-ММ-ДД"),
});

export default function AddTransactionPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      type: "EXPENSE",
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          amount: parseFloat(data.amount.toFixed(2)),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Ошибка сохранения");
      }

      toast.success("Транзакция добавлена!");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error.message || "Ошибка сервера");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-emerald-600">
        Добавить транзакцию
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Тип операции
          </label>
          <select
            {...register("type")}
            className="w-full p-2 border rounded-lg bg-white"
          >
            <option value="INCOME">Доход</option>
            <option value="EXPENSE">Расход</option>
          </select>
          {errors.type && (
            <p className="text-red-500 text-sm">{errors.type.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Категория
          </label>
          <select
            {...register("category")}
            className="w-full p-2 border rounded-lg bg-white"
          >
            <option value="FOOD">Еда</option>
            <option value="TRANSPORT">Транспорт</option>
            <option value="HOUSING">Жилье</option>
            <option value="ENTERTAINMENT">Развлечения</option>
            <option value="HEALTH">Здоровье</option>
            <option value="EDUCATION">Образование</option>
            <option value="OTHER">Другое</option>
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm">{errors.category.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Сумма (₽)
          </label>
          <input
            type="number"
            step="0.01"
            {...register("amount", { valueAsNumber: true })}
            className="w-full p-2 border rounded-lg"
            placeholder="0.00"
          />
          {errors.amount && (
            <p className="text-red-500 text-sm">{errors.amount.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Дата
          </label>
          <input
            type="date"
            {...register("date")}
            className="w-full p-2 border rounded-lg"
          />
          {errors.date && (
            <p className="text-red-500 text-sm">{errors.date.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Описание
          </label>
          <textarea
            {...register("description")}
            className="w-full p-2 border rounded-lg"
            rows="3"
            placeholder="Комментарий..."
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Сохранение..." : "Сохранить транзакцию"}
        </button>
      </form>
    </div>
  );
}
