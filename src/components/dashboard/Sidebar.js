import Link from "next/link";
import { Home, Wallet, Target, PieChart, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      <nav className="space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Home className="h-5 w-5 mr-3" />
          Главная
        </Link>
        <Link
          href="/dashboard/transactions"
          className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Wallet className="h-5 w-5 mr-3" />
          Транзакции
        </Link>
        <Link
          href="/dashboard/budget"
          className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <PieChart className="h-5 w-5 mr-3" />
          Бюджет
        </Link>
        <Link
          href="/dashboard/goals"
          className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Target className="h-5 w-5 mr-3" />
          Цели
        </Link>
        <Link
          href="/dashboard/reports"
          className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <PieChart className="h-5 w-5 mr-3" />
          Отчеты
        </Link>
        <Link
          href="/dashboard/settings"
          className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Settings className="h-5 w-5 mr-3" />
          Настройки
        </Link>
      </nav>
    </div>
  );
}
