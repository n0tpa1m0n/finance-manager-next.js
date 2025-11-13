import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import TransactionTable from "@/components/transactions/TransactionTable";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

async function getTransactions(userId) {
  return await prisma.transaction.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    select: {
      id: true,
      amount: true,
      type: true,
      category: true,
      description: true,
      date: true,
    },
  });
}

export default async function TransactionsPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const transactions = await getTransactions(session.user.id).then((txs) =>
    txs.map((t) => ({
      ...t,
      amount: t.amount.toNumber(),
      date: t.date.toISOString(),
    }))
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-emerald-600">Все транзакции</h1>
        <a
          href="/dashboard/transactions/add"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          Добавить транзакцию
        </a>
      </div>
      <TransactionTable transactions={transactions} showAll />
    </div>
  );
}
