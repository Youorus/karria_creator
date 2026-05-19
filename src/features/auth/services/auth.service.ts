import apiClient from "@/shared/services/api-client";
import { ensureCsrfCookie } from "@/shared/services/csrf";
import { LoginValues } from "../schemas/auth.schema";

export const authService = {
  login: async (values: LoginValues) => {
    await ensureCsrfCookie();
    const response = await apiClient.post("/auth/login", values);
    if (response.data.access_token) {
      if (typeof window !== 'undefined') {
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("refresh_token", response.data.refresh_token);
      }
    }
    return response.data;
  },
  logout: async () => {
    try {
      const response = await apiClient.post("/auth/logout");
      return response.data;
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
      }
    }
  },
  me: async () => {
    const response = await apiClient.get("/auth/me");
    return response.data;
  },
};
