'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getEmployee,
  getAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  getAdminNotifications,
  markNotificationsAsRead,
  clearAdminNotifications,
  NotificationsResponse,
} from './api';
import { CreateAdminInput, UpdateAdminInput } from './schemas';
import { AUTH_QUERY_KEYS } from '@/features/auth/hooks';

export const ADMIN_QUERY_KEYS = {
  Employee: ['admin', 'Employee'] as const,
  list: ['admin', 'list'] as const,
};

export function useEmployee() {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.Employee,
    queryFn: getEmployee,
  });
}

export function useAdmins() {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.list,
    queryFn: getAdmins,
  });
}

export function useCreateAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAdminInput) => createAdmin(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.list });
    },
  });
}

export function useUpdateAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAdminInput }) =>
      updateAdmin(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.list });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.Employee });
      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.me });
    },
  });
}

export function useDeleteAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.list });
    },
  });
}

export function useAdminNotifications() {
  return useQuery<NotificationsResponse>({
    queryKey: ['admin', 'notifications'],
    queryFn: getAdminNotifications,
    refetchInterval: 15000, // Poll every 15 seconds
  });
}

export function useMarkNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markNotificationsAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'notifications'] });
    },
  });
}

export function useClearNotifications() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clearAdminNotifications,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'notifications'] });
    },
  });
}
