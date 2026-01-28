// src/api/auth.api.ts
import axiosInstance from "./axiosInstance";

/* ---------------- TYPES ---------------- */
export interface LoginPayload {
  // email: string;
  userName: string;
  password: string;
}

export interface LoginResponse {
  statusCode: number;
  message: string;
  result: {
    _id: string;
    userName: string;
    role: string;
    token: string;
  };
}

/* ---------------- API FUNCTIONS ---------------- */
export const login = (payload: LoginPayload): Promise<LoginResponse> => {
  console.log("Login payload:", payload);
  return axiosInstance.post("user/login", payload);
};
