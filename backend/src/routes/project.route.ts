import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware";
import {
  createProjectController,
  fetchProjectController,
} from "../controllers/project.controller";

const projectRouter = Router();

projectRouter.post("/create", protectRoute, createProjectController);

projectRouter.get("/all", protectRoute, fetchProjectController);

export default projectRouter;
