import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TransactionTable from "./TransactionTable";

export default function RecentTransactions({ transactions = [] }) {
  return (
    <div className="h-full bg-white rounded-2xl p-6 border border-gray-200/30 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-emerald-600">
          Последние транзакции
        </h3>
        <Link
          href="/dashboard/transactions"
          className="text-emerald-600 hover:text-emerald-700 flex items-center transition-all"
        >
          Смотреть все
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
      <div className="overflow-x-auto h-[calc(100%-4rem)]">
        <TransactionTable transactions={transactions} />
      </div>
    </div>
  );
}
