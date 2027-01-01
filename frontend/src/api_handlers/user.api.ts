import axios from "axios";
import { apiUrl } from "./apiUrl";

export const checkAccountExistenceAPI = async (email: string) => {
  return axios.get(`${apiUrl}/user/account/check`, {
    params: {
      email,
    },
  });
};

export const loginUserAPI = async (email: string, password: string) => {
  return axios.post(`${apiUrl}/user/login`, {
    email,
    password,
  });
};

export const fetchUserAccountAPI = async (token: string) => {
  return axios.get(`${apiUrl}/user/account`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
