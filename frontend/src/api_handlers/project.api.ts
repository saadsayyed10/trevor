import axios from "axios";
import { apiUrl } from "./apiUrl";

export const createProjectAPI = async (
  token: string,
  name: string,
  description: string,
  links: string[],
  images: string[],
) => {
  return axios.post(
    `${apiUrl}/project/create`,
    { name, description, links, images },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const fetchAllProjectsAPI = async (token: string) => {
  return axios.get(`${apiUrl}/project/all`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteProjectAPI = async (token: string, projectId: string) => {
  return axios.delete(`${apiUrl}/project/delete/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
