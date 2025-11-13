import Link from "next/link";
import {
  WalletCards,
  PieChart as PieChartIcon,
  Target,
  BarChart3,
  BadgeDollarSign,
  CreditCard,
  Shield,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center animate-fade-in">
      <div className="max-w-3xl text-center mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl pt-7.5 font-bold mb-6 bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent animate-float">
          Управляйте финансами легко
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
          Профессиональный инструмент для контроля личных финансов и достижения
          целей
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth/register"
            className="bg-gradient-to-r from-emerald-500 to-emerald-400 text-white px-8 py-4 rounded-xl text-lg hover:from-emerald-600 hover:to-emerald-500 transition-all hover:shadow-lg flex items-center"
          >
            Начать бесплатно
            <ArrowRight className="ml-2 h-5 w-5 animate-pulse" />
          </Link>
          <Link
            href="/auth/login"
            className="border-2 border-emerald-500 text-emerald-600 dark:text-emerald-300 px-8 py-4 rounded-xl text-lg hover:bg-emerald-50/30 dark:hover:bg-emerald-900/20 transition-all flex items-center"
          >
            Войти в систему
          </Link>
        </div>
      </div>

      <FeatureGrid />
      <FinancialControlSection />
    </div>
  );
}

function FeatureGrid() {
  const features = [
    { icon: WalletCards, title: "Учет", text: "Полный контроль всех операций" },
    { icon: PieChartIcon, title: "Бюджет", text: "Планируйте расходы" },
    { icon: Target, title: "Цели", text: "Финансовые ориентиры" },
    { icon: BarChart3, title: "Анализ", text: "Детальная статистика" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200/30 dark:border-gray-700/30 hover:shadow-md transition-all group"
        >
          <div className="bg-emerald-100/50 dark:bg-emerald-900/20 rounded-xl w-14 h-14 flex items-center justify-center mb-4 transition-all group-hover:bg-emerald-200/30">
            <feature.icon className="h-8 w-8 text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500 transition-colors" />
          </div>
          <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
            {feature.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300">{feature.text}</p>
        </div>
      ))}
    </div>
  );
}

function FinancialControlSection() {
  return (
    <div className="w-full max-w-6xl mt-20 grid md:grid-cols-2 gap-10 items-center">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
          Полный финансовый контроль
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Интуитивная платформа для управления вашими деньгами с расширенной
          аналитикой
        </p>
        <FeatureList />
      </div>
      <TransactionExample />
    </div>
  );
}

function FeatureList() {
  const features = [
    { icon: BadgeDollarSign, text: "Автоматическая категоризация" },
    { icon: CreditCard, text: "Мультивалютность" },
    { icon: Shield, text: "Банковская безопасность" },
    { icon: Sparkles, text: "Умные уведомления" },
  ];

  return (
    <ul className="space-y-4">
      {features.map((item, index) => (
        <li
          key={index}
          className="flex items-start hover:bg-gray-100/30 dark:hover:bg-gray-700/30 p-3 rounded-xl transition-all"
        >
          <div className="bg-emerald-100/50 dark:bg-emerald-900/20 p-2 rounded-lg mr-3">
            <item.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span className="text-gray-600 dark:text-gray-300">{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

function TransactionExample() {
  const transactions = [
    { category: "Продукты", amount: -2500 },
    { category: "Зарплата", amount: 50000 },
    { category: "Транспорт", amount: -1200 },
  ];

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-400 blur-2xl opacity-20 rounded-3xl"></div>
      <div className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200/30 dark:border-gray-700/30 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            Операции
          </h3>
          <span className="text-sm text-emerald-500">Текущий месяц</span>
        </div>
        <div className="space-y-4">
          {transactions.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-3 rounded-lg bg-gray-100/30 dark:bg-gray-700/30 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <span>{item.category}</span>
              <span
                className={`font-medium ${
                  item.amount >= 0 ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {item.amount >= 0 ? "+" : ""}
                {item.amount}₽
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
