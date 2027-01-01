import { Router } from "express";
import {
  accountExistenceController,
  getUserController,
  loginUserController,
  registerUserController,
} from "../controllers/user.controller";
import { protectRoute } from "../middleware/auth.middleware";

const userRouter = Router();

userRouter.post("/register", registerUserController);
userRouter.post("/login", loginUserController);

userRouter.get("/account/check", accountExistenceController);
userRouter.get("/account", protectRoute, getUserController);

export default userRouter;
