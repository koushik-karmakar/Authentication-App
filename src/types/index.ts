export type AuthView = "login" | "register";

export interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  avatar?: {
    url: string;
    localPath: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T = unknown> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}

export interface Toast {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}
