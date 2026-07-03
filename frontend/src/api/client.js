import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 8000
});

api.interceptors.request.use((config) => {
  const state = JSON.parse(localStorage.getItem("foodfleet-auth") || "{}");
  const token = state?.state?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function extractError(error) {
  return error?.response?.data?.message || error.message || "Something went wrong";
}
