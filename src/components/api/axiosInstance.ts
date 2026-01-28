// src/api/axiosInstance.ts
import axios, { AxiosError, AxiosResponse } from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "api-key": import.meta.env.VITE_API_KEY || "kamdenugirgaushala123123123",
  },
});

/* ---------------- REQUEST INTERCEPTOR ---------------- */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      // Backend expects token in this header
      config.headers.token = token;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

/* ---------------- RESPONSE INTERCEPTOR ---------------- */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError<any>) => {
    const status = error.response?.status;

    if (status === 401 || status === 403 || status === 404) {
      console.log("Session expired or unauthorized");

      // Clear local storage
      localStorage.clear();

      // Redirect to signin
      window.location.href = "/signin";
    }

    return Promise.reject(error.response?.data || error.message);
  }
);

export default axiosInstance;
