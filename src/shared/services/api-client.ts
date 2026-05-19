import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { toast } from "sonner";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (process.env.NODE_ENV === "development") {
      const isCorrectDomain = config.baseURL === "http://127.0.0.1:8000/api/v1" || config.baseURL?.includes("karria");
      if (!isCorrectDomain) {
         console.warn("[API Debug] Request is going to an unexpected domain:", config.baseURL);
      }
    }

    if (typeof window !== "undefined") {
      const token = localStorage.getItem("access_token");
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (process.env.NODE_ENV === "development") {
      console.error("[API Error Debug]", {
        url: error.config?.baseURL ? `${error.config.baseURL}${error.config.url}` : error.config?.url,
        method: error.config?.method,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
        headers: error.config?.headers,
        withCredentials: error.config?.withCredentials,
      });
    }

    if (error.response?.status === 403) {
      toast.error("Accès refusé. Vérifiez que votre session administrateur est bien active.");
    }

    return Promise.reject(error);
  }
);

export default apiClient;
