'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
  reorderServices,
} from './api';
import { CreateServiceInput, UpdateServiceInput } from './schemas';

export const SERVICE_QUERY_KEYS = {
  list: ['services', 'list'] as const,
  detail: (id: string) => ['services', 'detail', id] as const,
};

export function useServices() {
  return useQuery({
    queryKey: SERVICE_QUERY_KEYS.list,
    queryFn: getServices,
  });
}

export function useService(id: string) {
  return useQuery({
    queryKey: SERVICE_QUERY_KEYS.detail(id),
    queryFn: () => getService(id),
    enabled: Boolean(id),
  });
}

export function useCreateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateServiceInput) => createService(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SERVICE_QUERY_KEYS.list });
    },
  });
}

export function useUpdateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateServiceInput }) =>
      updateService(id, input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: SERVICE_QUERY_KEYS.list });
      queryClient.invalidateQueries({
        queryKey: SERVICE_QUERY_KEYS.detail(variables.id),
      });
    },
  });
}

export function useDeleteService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SERVICE_QUERY_KEYS.list });
    },
  });
}

export function useReorderServices() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderedIds: string[]) => reorderServices(orderedIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SERVICE_QUERY_KEYS.list });
    },
  });
}
