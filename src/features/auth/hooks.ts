'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { loginUser, logoutUser, getMe } from './api';
import { LoginInput } from './schemas';

export const AUTH_QUERY_KEYS = {
  me: ['auth', 'me'] as const,
};

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginInput) => loginUser(credentials),
    onSuccess: (data) => {
      // Set the active session user in TanStack Query cache
      queryClient.setQueryData(AUTH_QUERY_KEYS.me, data.user);
      router.push('/dashboard');
    },
  });
}

export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: user, isLoading, isError } = useQuery({
    queryKey: AUTH_QUERY_KEYS.me,
    queryFn: getMe,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSettled: () => {
      // Clear TanStack Query cache and redirect to login
      queryClient.setQueryData(AUTH_QUERY_KEYS.me, null);
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.me });
      queryClient.clear();
      router.replace('/admin/groworateam/login');
    },
  });

  return {
    user: user ?? null,
    isAuthenticated: Boolean(user) && !isError,
    isLoading,
    logout: () => logoutMutation.mutate(),
    isLoggingOut: logoutMutation.isPending,
  };
}
