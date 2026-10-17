'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getIndividuals,
  getIndividual,
  updateIndividual,
  deleteIndividual,
  getIndividualMe,
  updateIndividualEmployee,
} from './api';
import {
  UpdateIndividualEmployeeInput,
  AdminUpdateIndividualInput,
} from './schemas';

export const INDIVIDUAL_QUERY_KEYS = {
  list: ['individuals', 'list'] as const,
  detail: (id: string) => ['individuals', 'detail', id] as const,
  me: ['individuals', 'me'] as const,
};

export function useIndividuals() {
  return useQuery({
    queryKey: INDIVIDUAL_QUERY_KEYS.list,
    queryFn: getIndividuals,
  });
}

export function useIndividual(id: string) {
  return useQuery({
    queryKey: INDIVIDUAL_QUERY_KEYS.detail(id),
    queryFn: () => getIndividual(id),
    enabled: Boolean(id),
  });
}

export function useIndividualMe() {
  return useQuery({
    queryKey: INDIVIDUAL_QUERY_KEYS.me,
    queryFn: getIndividualMe,
    retry: false,
  });
}

export function useUpdateIndividualEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateIndividualEmployeeInput) =>
      updateIndividualEmployee(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INDIVIDUAL_QUERY_KEYS.me });
    },
  });
}

export function useUpdateIndividual() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: AdminUpdateIndividualInput;
    }) => updateIndividual(id, input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: INDIVIDUAL_QUERY_KEYS.list });
      queryClient.invalidateQueries({
        queryKey: INDIVIDUAL_QUERY_KEYS.detail(variables.id),
      });
    },
  });
}

export function useDeleteIndividual() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteIndividual(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INDIVIDUAL_QUERY_KEYS.list });
    },
  });
}
