import prisma from "../../../../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PUT(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { id } = params;
    const body = await req.json();

    const updatedGoal = await prisma.goal.update({
      where: { id, userId: session.user.id },
      data: {
        ...body,
        targetAmount: body.targetAmount
          ? parseFloat(body.targetAmount)
          : undefined,
        currentAmount: body.currentAmount
          ? parseFloat(body.currentAmount)
          : undefined,
        deadline: body.deadline ? new Date(body.deadline) : undefined,
      },
    });

    return new Response(
      JSON.stringify({
        ...updatedGoal,
        targetAmount: Number(updatedGoal.targetAmount),
        currentAmount: Number(updatedGoal.currentAmount),
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("PUT Goal Error:", error);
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

export async function DELETE(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { id } = params;

    await prisma.goal.delete({
      where: { id, userId: session.user.id },
    });

    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("DELETE Goal Error:", error);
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
