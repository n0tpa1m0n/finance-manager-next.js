import prisma from "../../../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { convertCurrency } from "../../../lib/currency";

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response("Unauthorized", { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const period = searchParams.get("period") || "month";
    const category = searchParams.get("category") || "all";
    const top = parseInt(searchParams.get("top")) || 5;

    const transactions = await prisma.transaction.findMany({
      where: {
        userId: session.user.id,
        ...(category !== "all" && { category }),
        date: {
          gte: new Date(new Date().getFullYear() - 1, 0, 1),
          lt: new Date(),
        },
      },
      select: {
        amount: true,
        type: true,
        category: true,
        date: true,
      },
    });

    const processData = () => {
      if (searchParams.get("type") === "pie") {
        const categoryData = transactions
          .filter((t) => t.type === "EXPENSE")
          .reduce((acc, t) => {
            const amount = Math.abs(t.amount.toNumber());
            acc[t.category] = (acc[t.category] || 0) + amount;
            return acc;
          }, {});

        return Object.entries(categoryData)
          .sort((a, b) => b[1] - a[1])
          .slice(0, top)
          .map(([name, value]) => ({
            name,
            value: value || 0,
          }));
      }

      const monthlyData = transactions.reduce((acc, t) => {
        const month = t.date.toLocaleString("ru", { month: "long" });
        if (!acc[month]) acc[month] = { month, income: 0, expense: 0 };

        const amount = t.amount.toNumber();
        if (t.type === "INCOME") {
          acc[month].income += amount;
        } else {
          acc[month].expense += Math.abs(amount);
        }
        return acc;
      }, {});

      return Object.values(monthlyData).map((item) => ({
        ...item,
        income: item.income || 0,
        expense: item.expense || 0,
      }));
    };

    return new Response(JSON.stringify(processData()), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: "Ошибка сервера",
        details: error.message,
      }),
      { status: 500 }
    );
  }
}
