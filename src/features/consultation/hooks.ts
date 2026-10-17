import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  submitConsultation,
  getConsultations,
  updateConsultationStatus,
  deleteConsultation,
} from './api';
import {
  ConsultationInput,
  ConsultationResponse,
  ConsultationRecord,
} from './types';

export const CONSULTATIONS_QUERY_KEY = ['consultations'];

export function useSubmitConsultation() {
  const queryClient = useQueryClient();
  return useMutation<ConsultationResponse, Error, ConsultationInput>({
    mutationFn: (data: ConsultationInput) => submitConsultation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONSULTATIONS_QUERY_KEY });
    },
  });
}

export function useConsultations() {
  return useQuery<ConsultationRecord[]>({
    queryKey: CONSULTATIONS_QUERY_KEY,
    queryFn: getConsultations,
  });
}

export function useUpdateConsultationStatus() {
  const queryClient = useQueryClient();
  return useMutation<
    { id: string; status: string },
    Error,
    { id: string; status: string },
    { previous?: ConsultationRecord[] }
  >({
    mutationFn: ({ id, status }) => updateConsultationStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: CONSULTATIONS_QUERY_KEY });
      const previous = queryClient.getQueryData<ConsultationRecord[]>(CONSULTATIONS_QUERY_KEY);

      if (previous) {
        queryClient.setQueryData<ConsultationRecord[]>(
          CONSULTATIONS_QUERY_KEY,
          previous.map((item) =>
            item.id === id
              ? { ...item, status, updatedAt: new Date().toISOString() }
              : item,
          ),
        );
      }

      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(CONSULTATIONS_QUERY_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: CONSULTATIONS_QUERY_KEY });
    },
  });
}

export function useDeleteConsultation() {
  const queryClient = useQueryClient();
  return useMutation<
    { message: string },
    Error,
    string,
    { previous?: ConsultationRecord[] }
  >({
    mutationFn: (id: string) => deleteConsultation(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: CONSULTATIONS_QUERY_KEY });
      const previous = queryClient.getQueryData<ConsultationRecord[]>(CONSULTATIONS_QUERY_KEY);

      if (previous) {
        queryClient.setQueryData<ConsultationRecord[]>(
          CONSULTATIONS_QUERY_KEY,
          previous.filter((item) => item.id !== id),
        );
      }

      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(CONSULTATIONS_QUERY_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: CONSULTATIONS_QUERY_KEY });
    },
  });
}
