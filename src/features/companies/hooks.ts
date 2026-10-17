'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getCompanies,
  getCompany,
  updateCompany,
  deleteCompany,
  getCompanyMe,
  updateCompanyEmployee,
  changeCompanyPassword,
} from './api';
import { UpdateCompanyInput } from './schemas';

export const COMPANY_QUERY_KEYS = {
  list: ['companies', 'list'] as const,
  detail: (id: string) => ['companies', 'detail', id] as const,
  me: ['companies', 'me'] as const,
};

export function useCompanies() {
  return useQuery({
    queryKey: COMPANY_QUERY_KEYS.list,
    queryFn: getCompanies,
  });
}

export function useCompany(id: string) {
  return useQuery({
    queryKey: COMPANY_QUERY_KEYS.detail(id),
    queryFn: () => getCompany(id),
    enabled: Boolean(id),
  });
}

export function useCompanyMe() {
  return useQuery({
    queryKey: COMPANY_QUERY_KEYS.me,
    queryFn: getCompanyMe,
    retry: false,
  });
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCompanyInput }) =>
      updateCompany(id, input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: COMPANY_QUERY_KEYS.list });
      queryClient.invalidateQueries({
        queryKey: COMPANY_QUERY_KEYS.detail(variables.id),
      });
    },
  });
}

export function useUpdateCompanyEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateCompanyInput) => updateCompanyEmployee(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMPANY_QUERY_KEYS.me });
    },
  });
}

export function useDeleteCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCompany(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMPANY_QUERY_KEYS.list });
    },
  });
}

export function useChangeCompanyPassword() {
  return useMutation({
    mutationFn: (data: { currentPassword: string; newPassword: string }) =>
      changeCompanyPassword(data),
  });
}

