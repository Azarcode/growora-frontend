import { api } from '@/lib/api';
import { User } from '@/types';
import { CreateAdminInput, UpdateAdminInput } from './schemas';

// GET /api/admin/me
export async function getEmployee(): Promise<User> {
  return api.get<User>('/admin/me');
}

// GET /api/admin
export async function getAdmins(): Promise<User[]> {
  return api.get<User[]>('/admin');
}

// POST /api/auth/register (Admin registration available from Settings)
export async function createAdmin(
  input: CreateAdminInput,
): Promise<{ message: string; user: User }> {
  return api.post<{ message: string; user: User }>('/auth/register', input);
}

// PATCH /api/admin/:id
export async function updateAdmin(
  id: string,
  input: UpdateAdminInput,
): Promise<{ message: string; user: User }> {
  return api.patch<{ message: string; user: User }>(`/admin/${id}`, input);
}

// DELETE /api/admin/:id
export async function deleteAdmin(id: string): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/admin/${id}`);
}

export interface AdminNotification {
  id: string;
  type: 'USER_CREATED' | 'COMPANY_CREATED';
  title: string;
  message: string;
  accountId: string;
  accountType: 'individual' | 'company';
  name: string;
  email: string;
  phone?: string | null;
  createdAt: string;
  read?: boolean;
  link: string;
}

export interface NotificationsResponse {
  notifications: AdminNotification[];
  unreadCount: number;
  ttlDays: number;
}

// GET /api/admin/notifications
export async function getAdminNotifications(): Promise<NotificationsResponse> {
  return api.get<NotificationsResponse>('/admin/notifications');
}

// PATCH /api/admin/notifications/mark-read
export async function markNotificationsAsRead(): Promise<{ success: boolean }> {
  return api.patch<{ success: boolean }>('/admin/notifications/mark-read', {});
}

// DELETE /api/admin/notifications
export async function clearAdminNotifications(): Promise<{ success: boolean }> {
  return api.delete<{ success: boolean }>('/admin/notifications');
}
