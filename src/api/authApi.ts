import apiClient from "./apiClient";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    // add more fields if backend returns them
  };
}

export const loginUser = async (data: LoginPayload): Promise<AuthResponse> => {
  const res = await apiClient.post<AuthResponse>("/auth/login", data);
  return res.data;
};

export const registerUser = async (
  data: RegisterPayload
): Promise<AuthResponse> => {
  const res = await apiClient.post<AuthResponse>("/auth/register", data);
  return res.data;
};
