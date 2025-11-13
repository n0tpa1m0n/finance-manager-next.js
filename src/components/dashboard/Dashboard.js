import Link from "next/link";
import { PlusCircle, TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import BalanceCard from "../ui/cards/BalanceCard";
import RecentTransactions from "../transactions/RecentTransactions";
import { LineChart, PieChart } from "../ui/charts/ClientCharts";

export default function Dashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fade-in">
      <BalanceCard />

      <div className="col-span-2 bg-white rounded-2xl p-6 border border-gray-200/30 shadow-sm hover:shadow-md transition-all">
        <h3 className="text-xl font-bold text-emerald-600 mb-4">
          Динамика доходов и расходов
        </h3>
        <LineChart />
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200/30 shadow-sm hover:shadow-md transition-all">
        <h3 className="text-xl font-bold text-emerald-600 mb-4">
          Расходы по категориям
        </h3>
        <PieChart />
      </div>

      <RecentTransactions />
    </div>
  );
}
