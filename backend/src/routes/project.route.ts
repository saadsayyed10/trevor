import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware";
import {
  createProjectController,
  deleteProjectController,
  fetchProjectController,
} from "../controllers/project.controller";

const projectRouter = Router();

projectRouter.post("/create", protectRoute, createProjectController);

projectRouter.get("/all", protectRoute, fetchProjectController);

projectRouter.delete(
  "/delete/:projectId",
  protectRoute,
  deleteProjectController,
);

export default projectRouter;
