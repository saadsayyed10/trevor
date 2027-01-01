import bcrypt from "bcryptjs";
import prisma from "../lib/orm";
import { generateToken } from "../lib/token";

export const registerUserService = async (email: string, password: string) => {
  const existingUser = await prisma.users.findUnique({
    where: {
      email,
    },
  });
  if (existingUser) throw new Error("User with this account already exists");

  const hashPassword = await bcrypt.hash(password, 10);

  await prisma.users.create({
    data: {
      email,
      password: hashPassword,
    },
  });
};

export const loginUserService = async (email: string, password: string) => {
  const user = await prisma.users.findUnique({
    where: {
      email,
    },
  });
  if (!user) throw new Error("User with this account doesn't exists");

  const verifyPassword = await bcrypt.compare(password, user.password);
  if (!verifyPassword)
    throw new Error("Please enter a correct password to login");

  const token = generateToken(user.id);

  return token;
};

export const accountExistenceService = async (email: string) => {
  const existingUser = await prisma.users.findUnique({
    where: {
      email,
    },
  });
  if (existingUser) {
    return true;
  }

  return false;
};

export const getUserService = async (userId: string) => {
  return await prisma.users.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      email: true,
      createdAt: true,
    },
  });
};
