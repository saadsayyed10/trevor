import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware";
import { createProjectController } from "../controllers/project.controller";

const projectRouter = Router();

projectRouter.post("/create", protectRoute, createProjectController);

export default projectRouter;
