import bcrypt from "bcryptjs";
import prisma from "../lib/orm";

export const registerUserService = async (email: string, password: string) => {
  const existingUser = await prisma.users.findUnique({
    where: {
      email,
    },
  });
  if (existingUser) throw new Error("User with this email already exists");

  const hashPassword = await bcrypt.hash(password, 10);

  await prisma.users.create({
    data: {
      email,
      password: hashPassword,
    },
  });
};
