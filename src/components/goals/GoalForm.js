"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

const goalSchema = z.object({
  title: z.string().min(2, "Минимум 2 символа"),
  targetAmount: z.number().min(1, "Минимум 1 рубль"),
  deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Формат ГГГГ-ММ-ДД"),
  category: z.enum([
    "TRAVEL",
    "EDUCATION",
    "CAR",
    "HOUSE",
    "EMERGENCY",
    "OTHER",
  ]),
  description: z.string().optional(),
});

export default function GoalForm({ onSuccess, editingGoal, setEditingGoal }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
  } = useForm({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      category: "OTHER",
      deadline: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    if (editingGoal) {
      setValue("title", editingGoal.title);
      setValue("description", editingGoal.description);
      setValue("targetAmount", editingGoal.targetAmount);
      setValue("deadline", editingGoal.deadline.split("T")[0]);
      setValue("category", editingGoal.category);
    }
  }, [editingGoal, setValue]);

  const onSubmit = async (data) => {
    try {
      const url = editingGoal ? `/api/goals/${editingGoal.id}` : "/api/goals";
      const method = editingGoal ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Ошибка сохранения");

      reset();
      onSuccess();
      if (editingGoal) setEditingGoal(null);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-3">
        {editingGoal ? "Редактировать цель" : "Новая цель"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <Input
            {...register("title")}
            placeholder="Название цели"
            error={errors.title}
          />
        </div>

        <div>
          <Input
            type="number"
            step="0.01"
            {...register("targetAmount", { valueAsNumber: true })}
            placeholder="Целевая сумма"
            error={errors.targetAmount}
          />
        </div>

        <div>
          <Input
            type="date"
            {...register("deadline")}
            error={errors.deadline}
          />
        </div>

        <div>
          <select
            {...register("category")}
            className="w-full p-2 border rounded-lg text-sm"
          >
            <option value="TRAVEL">Путешествия</option>
            <option value="EDUCATION">Образование</option>
            <option value="CAR">Автомобиль</option>
            <option value="HOUSE">Жилье</option>
            <option value="EMERGENCY">Резерв</option>
            <option value="OTHER">Другое</option>
          </select>
        </div>

        <div>
          <Input
            {...register("description")}
            placeholder="Описание (необязательно)"
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
}
