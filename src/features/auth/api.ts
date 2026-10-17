import { api } from '@/lib/api';
import { AuthResponse, User } from '@/types';
import { LoginInput } from './schemas';

// POST /api/auth/login
export async function loginUser(input: LoginInput): Promise<AuthResponse> {
  return api.post<AuthResponse>('/auth/login', input);
}

// POST /api/auth/logout
export async function logoutUser(): Promise<{ message: string }> {
  return api.post<{ message: string }>('/auth/logout');
}

// GET /api/auth/me
export async function getMe(): Promise<User> {
  return api.get<User>('/auth/me');
}
