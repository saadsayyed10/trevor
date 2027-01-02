import prisma from "../lib/orm";

export const createProjectService = async (
  userId: string,
  name: string,
  description: string,
  links: string[],
  images: string[],
) => {
  const key = name.toLocaleLowerCase().replace(" ", "_").trim();

  const existingProject = await prisma.projects.findUnique({
    where: {
      key,
    },
  });
  if (existingProject)
    throw new Error("Project already exists in the database");

  await prisma.projects.create({
    data: {
      name,
      key,
      description,
      links,
      images,
      userId,
    },
  });
};

export const fetchProjectService = async (userId: string) => {
  return await prisma.projects.findMany({
    where: {
      userId,
    },
  });
};

export const deleteProjectService = async (projectId: string) => {
  await prisma.projects.delete({
    where: {
      id: projectId,
    },
  });
};
