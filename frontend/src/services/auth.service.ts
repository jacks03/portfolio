
import api from "./api";

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

export const loginUser = async (
  credentials: LoginInput
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>(
    "/auth/login",
    credentials
  );

  return response.data;
};

export const getCurrentUser = async (): Promise<AuthUser> => {
  const response = await api.get<{
    success: boolean;
    message: string;
    data: AuthUser;
  }>("/auth/me");

  return response.data.data;
};

export const logoutUser = async (): Promise<void> => {
  await api.post("/auth/logout");
};
