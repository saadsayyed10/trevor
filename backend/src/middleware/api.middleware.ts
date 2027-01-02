import { Router } from "express";
import userRouter from "../routes/user.route";
import projectRouter from "../routes/project.route";

const mainRouter = Router();

mainRouter.use("/user", userRouter);
mainRouter.use("/project", projectRouter);

export default mainRouter;
