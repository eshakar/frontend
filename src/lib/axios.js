import axios from "axios";
import { getToken } from "./auth";

const BASE_URL = "https://backend-swart-tau-89.vercel.app/api";
const api = axios.create({
  baseURL: BASE_URL
});

api.interceptors.request.use((cfg) => {
  const t = getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export default api;
