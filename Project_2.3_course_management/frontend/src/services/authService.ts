
import axios from "axios";
import type { AuthUser } from "../types/Auth";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

export const getCurrentUser = async (): Promise<AuthUser> => {
  const response = await api.get<AuthUser>("/me");
  return response.data;
};

export const logout = () => {
  window.location.href = "/logout";
};
