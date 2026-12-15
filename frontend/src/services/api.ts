import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.PROD ? "/api/v1" : import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const unsafeMethods = ["post", "put", "patch", "delete"];

  if (config.method && unsafeMethods.includes(config.method.toLowerCase())) {
    config.headers.set("X-CSRF-Protection", "1");
  }

  return config;
});

export default api;
