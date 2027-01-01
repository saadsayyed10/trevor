import { Request, Response } from "express";
import * as userServices from "../services/user.service";

export const registerUserController = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email) {
    return res
      .status(400)
      .json({ error: "Please enter your email to register" });
  }

  if (!password || password.length < 8) {
    return res
      .status(400)
      .json({ error: "Please enter a strong password over 8 characters" });
  }

  try {
    await userServices.registerUserService(email, password);
    res.status(201).json({ message: "Your account has been created..." });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const loginUserController = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email) {
    return res
      .status(400)
      .json({ error: "Please enter your email to register" });
  }

  if (!password || password.length < 8) {
    return res.status(400).json({ error: "Please enter a valid password" });
  }

  try {
    const token = await userServices.loginUserService(email, password);
    res
      .status(200)
      .json({ message: "You have now logged in to your account...", token });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const accountExistenceController = async (
  req: Request,
  res: Response,
) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Please enter your email" });
  }

  try {
    const existingUser = await userServices.accountExistenceService(email);

    res
      .status(200)
      .json({
        message:
          existingUser === true
            ? "Account check: Passed"
            : "Your account doesn't exist in our servers",
      });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const getUserController = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    if (!userId) {
      res
        .status(401)
        .json({ error: "Unauthorized: Please log in to fetch your profile" });
    }

    const user = await userServices.getUserService(userId!);
    res.status(200).json({ user });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};
