import prisma from "../../../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const goals = await prisma.goal.findMany({
      where: { userId: session.user.id },
      orderBy: { deadline: "asc" },
    });

    const transformedGoals = goals.map((goal) => ({
      ...goal,
      targetAmount: Number(goal.targetAmount),
      currentAmount: Number(goal.currentAmount),
    }));

    return new Response(JSON.stringify(transformedGoals), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("GET Goals Error:", error);
    return new Response(
      JSON.stringify({
        error: "Server Error",
        details: error.message,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json();

    if (!body.title || !body.targetAmount || !body.deadline) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: title, targetAmount, deadline",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const newGoal = await prisma.goal.create({
      data: {
        title: body.title,
        description: body.description || "",
        targetAmount: parseFloat(body.targetAmount),
        currentAmount: 0,
        deadline: new Date(body.deadline),
        category: body.category || "OTHER",
        user: { connect: { id: session.user.id } },
      },
    });

    return new Response(
      JSON.stringify({
        ...newGoal,
        targetAmount: Number(newGoal.targetAmount),
        currentAmount: Number(newGoal.currentAmount),
      }),
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("POST Goals Error:", error);
    return new Response(
      JSON.stringify({
        error: "Server Error",
        details: error.message,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
