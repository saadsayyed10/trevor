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
