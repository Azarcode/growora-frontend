import { api } from '@/lib/api';
import {
  ConsultationInput,
  ConsultationResponse,
  ConsultationRecord,
} from './types';

export async function submitConsultation(
  input: ConsultationInput,
): Promise<ConsultationResponse> {
  return api.post<ConsultationResponse>('/consultations', input);
}

export async function getConsultations(): Promise<ConsultationRecord[]> {
  return api.get<ConsultationRecord[]>('/consultations');
}

export async function updateConsultationStatus(
  id: string,
  status: string,
): Promise<{ id: string; status: string }> {
  return api.patch<{ id: string; status: string }>(`/consultations/${id}/status`, {
    status,
  });
}

export async function deleteConsultation(
  id: string,
): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/consultations/${id}`);
}
