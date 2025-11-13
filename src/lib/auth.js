import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import prisma from "./prisma";

export const signIn = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return false;
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
  cookies().set("token", token);
  return true;
};

export const getCurrentUser = async () => {
  const token = cookies().get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true },
    });
  } catch {
    return null;
  }
};
