import { Request, Response } from "express";
import * as projectServices from "../services/project.service";

export const createProjectController = async (req: Request, res: Response) => {
  const { name, description, links, images } = req.body;
  if (!name || !description || !links || !images) {
    return res.status(400).json({ error: "Required fields are missing" });
  }

  try {
    const userId = (req as any).user.id;
    if (!userId) {
      res
        .status(401)
        .json({ error: "Unauthorized: Please log in to fetch your profile" });
    }

    await projectServices.createProjectService(
      userId!,
      name,
      description,
      links,
      images,
    );
    res
      .status(200)
      .json({ message: `Created a new project (${name}) for you` });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};
