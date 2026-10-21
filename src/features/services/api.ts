import { api } from '@/lib/api';
import { Service } from '@/types';
import { CreateServiceInput, UpdateServiceInput } from './schemas';

export type { Service };

export async function getServices(): Promise<Service[]> {
  return api.get<Service[]>('/services');
}

export async function getService(id: string): Promise<Service> {
  return api.get<Service>(`/services/${id}`);
}

export async function createService(input: CreateServiceInput): Promise<Service> {
  return api.post<Service>('/services', input);
}

export async function updateService(
  id: string,
  input: UpdateServiceInput,
): Promise<Service> {
  return api.patch<Service>(`/services/${id}`, input);
}

export async function deleteService(id: string): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/services/${id}`);
}

export async function reorderServices(
  orderedIds: string[],
): Promise<{ success: boolean; message: string }> {
  return api.patch<{ success: boolean; message: string }>('/services/reorder', {
    orderedIds,
  });
}
