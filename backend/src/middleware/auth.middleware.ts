import { Request, Response, NextFunction } from "express";
import { envConfig } from "../config/env.config";
import jwt from "jsonwebtoken";
import prisma from "../lib/orm";

export const protectRoute = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Unauthorized: Token not found" });
    }

    const decoded = jwt.verify(token, envConfig.JWT_SECRET) as {
      userId: string;
    };

    const user = await prisma.users.findUnique({
      where: {
        id: decoded.userId,
      },
    });
    if (!user) {
      return res.status(401).json({
        error: "Unauthorized: User data is not present in the payload",
      });
    }

    (req as any).user = user;

    next();
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};
