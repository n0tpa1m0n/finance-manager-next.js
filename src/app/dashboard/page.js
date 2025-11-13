import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import BalanceCard from "@/components/ui/cards/BalanceCard";
import RecentTransactions from "@/components/transactions/RecentTransactions";
import {
  IncomeExpenseChart,
  PieChart,
} from "@/components/ui/charts/ClientCharts";
import prisma from "@/lib/prisma";

async function getRecentTransactions(userId) {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 5,
      select: {
        id: true,
        amount: true,
        type: true,
        category: true,
        description: true,
        date: true,
      },
    });

    return transactions.map((t) => ({
      ...t,
      amount: t.amount.toNumber(),
      date: t.date.toISOString(),
    }));
  } catch (error) {
    console.error("Error fetching recent transactions:", error);
    return [];
  }
}

async function getFinancialData(userId) {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId },
      select: {
        amount: true,
        type: true,
        category: true,
        date: true,
      },
    });

    const transformed = transactions.map((t) => ({
      ...t,
      amount: t.amount.toNumber(),
      month: new Date(t.date).toLocaleString("ru-RU", { month: "short" }),
    }));

    const expensesByCategory = transformed
      .filter((t) => t.type === "EXPENSE")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const monthlyData = transformed.reduce((acc, t) => {
      const month = t.month;
      if (!acc[month]) acc[month] = { income: 0, expenses: 0 };
      t.type === "INCOME"
        ? (acc[month].income += t.amount)
        : (acc[month].expenses += t.amount);
      return acc;
    }, {});

    return {
      balance:
        transformed
          .filter((t) => t.type === "INCOME")
          .reduce((sum, t) => sum + t.amount, 0) -
        transformed
          .filter((t) => t.type === "EXPENSE")
          .reduce((sum, t) => sum + t.amount, 0),
      income: transformed
        .filter((t) => t.type === "INCOME")
        .reduce((sum, t) => sum + t.amount, 0),
      expense: transformed
        .filter((t) => t.type === "EXPENSE")
        .reduce((sum, t) => sum + t.amount, 0),
      transactions: await getRecentTransactions(userId),
      pieData: Object.entries(expensesByCategory).map(([category, value]) => ({
        category,
        value,
      })),
      lineData: Object.values(monthlyData),
    };
  } catch (error) {
    console.error("Error fetching financial data:", error);
    return {
      balance: 0,
      income: 0,
      expense: 0,
      transactions: [],
      pieData: [],
      lineData: [],
    };
  }
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const financialData = await getFinancialData(session.user.id);
  const {
    balance = 0,
    income = 0,
    expense = 0,
    transactions = [],
    pieData = [],
    lineData = [],
  } = financialData;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 h-full">
      <BalanceCard balance={balance} income={income} expense={expense} />

      <div className="col-span-2 bg-white rounded-2xl p-6 border border-gray-200/30 shadow-sm flex flex-col">
        <h3 className="text-xl font-bold text-emerald-600 mb-4">
          Динамика доходов/расходов
        </h3>
        <div className="flex-1 min-h-[300px]">
          <IncomeExpenseChart data={lineData} />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200/30 shadow-sm flex flex-col">
        <h3 className="text-xl font-bold text-emerald-600 mb-4">
          Расходы по категориям
        </h3>
        <div className="flex-1 min-h-[300px]">
          <PieChart data={pieData} />
        </div>
      </div>

      <div className="lg:col-span-3 flex flex-col">
        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  );
}
