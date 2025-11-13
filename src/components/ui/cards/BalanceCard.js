"use client";
import Link from "next/link";
import { PlusCircle, TrendingUp, TrendingDown } from "lucide-react";
import { useSession } from "next-auth/react";
import { convertCurrency, getCurrencySymbol } from "../../../lib/currency";

export default function BalanceCard({ balance, income, expense }) {
  const { data: session } = useSession();
  const currency = session?.user?.currency || "RUB";

  const formatCurrency = (amount) => {
    const converted = convertCurrency(amount, "RUB", currency);
    return `${parseFloat(converted).toLocaleString(
      "ru-RU"
    )} ${getCurrencySymbol(currency)}`;
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div
      className={`bg-${color}-50 p-4 rounded-xl border border-${color}-200/50 hover:shadow-sm transition-all`}
    >
      <div className="flex items-center gap-4">
        <div className={`bg-${color}-100 p-3 rounded-full`}>
          <Icon className={`h-6 w-6 text-${color}-600`} />
        </div>
        <div>
          <p className={`text-sm text-${color}-800`}>{title}</p>
          <p className={`text-xl font-bold text-${color}-600`}>{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-gray-200/30 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-emerald-600">Общий баланс</h2>
        <Link
          href="/dashboard/transactions/add"
          className="bg-gradient-to-r from-emerald-500 to-emerald-400 text-white px-4 py-2 rounded-xl flex items-center hover:from-emerald-600 hover:to-emerald-500 transition-all hover:shadow-lg"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Добавить транзакцию
        </Link>
      </div>

      <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent mb-8">
        {formatCurrency(balance)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          icon={TrendingUp}
          title="Доходы"
          value={formatCurrency(income)}
          color="emerald"
        />
        <StatCard
          icon={TrendingDown}
          title="Расходы"
          value={formatCurrency(expense)}
          color="red"
        />
      </div>
    </div>
  );
}
