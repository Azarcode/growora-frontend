export type Role = 'ADMIN' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt?: string;
}

export interface AuthResponse {
  user: User;
  accessToken?: string;
}

export interface ApiErrorResponse {
  statusCode?: number;
  message: string | string[];
  error?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface News {
  id: string;
  heading: string;
  description: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Blog {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface UploadResponse {
  url: string;
  public_id?: string;
  width?: number;
  height?: number;
  format?: string;
}
