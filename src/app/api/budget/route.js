import prisma from "../../../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

const validCategories = [
  "FOOD",
  "TRANSPORT",
  "HOUSING",
  "ENTERTAINMENT",
  "HEALTH",
  "EDUCATION",
  "OTHER",
];

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response("Unauthorized", { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const month = parseInt(searchParams.get("month"));
    const year = parseInt(searchParams.get("year"));

    const budgets = await prisma.budget.findMany({
      where: {
        userId: session.user.id,
        month,
        year,
      },
    });

    const transactions = await prisma.transaction.findMany({
      where: {
        userId: session.user.id,
        type: "EXPENSE",
        date: {
          gte: new Date(year, month - 1, 1),
          lt: new Date(year, month, 1),
        },
      },
    });

    const budgetsWithSpent = budgets.map((budget) => ({
      ...budget,
      limit: budget.limit.toNumber(),
      spent: transactions
        .filter((t) => t.category === budget.category)
        .reduce((sum, t) => sum + t.amount.toNumber(), 0),
    }));

    return new Response(JSON.stringify(budgetsWithSpent), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response("Unauthorized", { status: 401 });

  try {
    const { category, limit, month, year } = await req.json();

    if (!validCategories.includes(category)) {
      return new Response(JSON.stringify({ error: "Неверная категория" }), {
        status: 400,
      });
    }

    const existingBudget = await prisma.budget.findFirst({
      where: {
        userId: session.user.id,
        category,
        month: parseInt(month),
        year: parseInt(year),
      },
    });

    if (existingBudget) {
      return new Response(
        JSON.stringify({ error: "Категория уже существует" }),
        { status: 400 }
      );
    }

    const newBudget = await prisma.budget.create({
      data: {
        category,
        limit: parseFloat(limit),
        month: parseInt(month),
        year: parseInt(year),
        userId: session.user.id,
      },
    });

    return new Response(
      JSON.stringify({
        ...newBudget,
        limit: newBudget.limit.toNumber(),
      }),
      { status: 201 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
