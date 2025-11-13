"use client";
import { useState, useEffect } from "react";
import GoalForm from "../../../components/goals/GoalForm";
import GoalCard from "../../../components/goals/GoalCard";

export default function GoalsPage() {
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState("");
  const [editingGoal, setEditingGoal] = useState(null);

  const fetchGoals = async () => {
    try {
      const res = await fetch("/api/goals");
      if (!res.ok) throw new Error("Ошибка загрузки целей");
      const data = await res.json();
      setGoals(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`/api/goals/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Ошибка удаления");
      fetchGoals();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddAmount = async (id, amount) => {
    try {
      const response = await fetch(`/api/goals/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentAmount:
            Number(goals.find((g) => g.id === id).currentAmount) +
            Number(amount),
        }),
      });
      if (!response.ok) throw new Error("Ошибка пополнения");
      fetchGoals();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
      <div className="mb-4 space-y-4">
        <h1 className="text-2xl font-bold text-emerald-600 text-center">
          Финансовые цели
        </h1>

        <div className="bg-white p-4 rounded-xl border border-gray-200/30 shadow-sm">
          <GoalForm
            onSuccess={fetchGoals}
            editingGoal={editingGoal}
            setEditingGoal={setEditingGoal}
          />
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid gap-3 md:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            onEdit={() => setEditingGoal(goal)}
            onDelete={handleDelete}
            onAddAmount={(amount) => handleAddAmount(goal.id, amount)}
            className="animate-fade-in-up"
          />
        ))}
      </div>
    </div>
  );
}
