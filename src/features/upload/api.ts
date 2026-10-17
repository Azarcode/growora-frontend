import { api } from '@/lib/api';
import { UploadResponse } from '@/types';

export async function uploadImageFile(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);
  return api.post<UploadResponse>('/upload', formData);
}
