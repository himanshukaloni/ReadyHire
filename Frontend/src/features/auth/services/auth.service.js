import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const register = (body) => api.post("/api/auth/register", body);
export const login = (body) => api.post("/api/auth/login", body);
export const logout = () => api.get("/api/auth/logout");
export const getMe = () => api.get("/api/auth/getme");