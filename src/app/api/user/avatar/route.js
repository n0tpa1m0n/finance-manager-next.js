import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "../../auth/[...nextauth]/route";
import path from "path";
import fs from "fs";

export async function POST(request) {
  const session = await getServerSession(authOptions);
  console.log("API Avatar - Сессия:", session?.user?.id);

  if (!session) {
    console.error("Не авторизован");
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    console.log("Путь сохранения:", uploadDir);

    if (!fs.existsSync(uploadDir)) {
      console.log("Создаем директорию...");
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const formData = await request.formData();
    const file = formData.get("avatar");
    console.log("Получен файл:", file?.name, file?.type, file?.size);

    if (!file) {
      console.error("Файл не получен");
      return new Response(JSON.stringify({ error: "Файл не получен" }), {
        status: 400,
      });
    }

    const fileName = `avatar_${session.user.id}_${Date.now()}${path.extname(
      file.name
    )}`;
    const filePath = path.join(uploadDir, fileName);
    console.log("Полный путь файла:", filePath);

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.promises.writeFile(filePath, buffer);
    console.log("Файл сохранен!");

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: { image: `/uploads/${fileName}` },
      select: { image: true },
    });

    console.log("Обновленный пользователь:", updatedUser);

    return new Response(
      JSON.stringify({
        success: true,
        url: updatedUser.image,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Ошибка API:", error);
    return new Response(JSON.stringify({ error: "Ошибка сервера" }), {
      status: 500,
    });
  }
}
