import { api } from '@/lib/api';
import {
  IndividualRegistrationInput,
  VerifyIndividualOtpInput,
  IndividualLoginInput,
  UpdateIndividualEmployeeInput,
  AdminUpdateIndividualInput,
} from './schemas';

export interface Individual {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'USER' | 'ADMIN';
  isVerified: boolean;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    individualDocuments: number;
  };
  individualDocuments?: any[];
}

export interface RegisterIndividualResponse {
  message: string;
  email: string;
}

export interface VerifyIndividualOtpResponse {
  message: string;
  individual: Individual;
  token?: string;
}

export interface IndividualLoginResponse {
  message: string;
  individual: Individual;
  token?: string;
}

// 1. Register Individual
export async function registerIndividual(
  data: Omit<IndividualRegistrationInput, 'confirmPassword'>,
  idempotencyKey?: string,
): Promise<RegisterIndividualResponse> {
  return api.post<RegisterIndividualResponse>('/individuals/register', data, {
    idempotencyKey,
  });
}

// 2. Verify Registration OTP
export async function verifyIndividualOtp(
  data: VerifyIndividualOtpInput,
): Promise<VerifyIndividualOtpResponse> {
  return api.post<VerifyIndividualOtpResponse>('/individuals/verify-otp', data);
}

// 3. Resend OTP
export async function resendIndividualOtp(
  email: string,
): Promise<{ message: string }> {
  return api.post<{ message: string }>('/individuals/resend-otp', { email });
}

// 4. Individual Login
export async function loginIndividual(
  data: IndividualLoginInput,
): Promise<IndividualLoginResponse> {
  return api.post<IndividualLoginResponse>('/individuals/login', data);
}

// 5. Individual Logout
export async function logoutIndividual(): Promise<{ message: string }> {
  return api.post<{ message: string }>('/individuals/logout');
}

// 6. Get Current Authenticated Individual
export async function getIndividualMe(): Promise<Individual> {
  return api.get<Individual>('/individuals/me');
}

// 7. Update Individual Employee
export async function updateIndividualEmployee(
  data: UpdateIndividualEmployeeInput,
): Promise<Individual> {
  return api.patch<Individual>('/individuals/Employee', data);
}

// 8. Admin: Get all individuals
export async function getIndividuals(): Promise<Individual[]> {
  return api.get<Individual[]>('/individuals');
}

// 9. Admin: Get individual by id
export async function getIndividual(id: string): Promise<Individual> {
  return api.get<Individual>(`/individuals/${id}`);
}

// 10. Admin: Update individual
export async function updateIndividual(
  id: string,
  data: AdminUpdateIndividualInput,
): Promise<Individual> {
  return api.patch<Individual>(`/individuals/${id}`, data);
}

// 11. Admin: Delete individual
export async function deleteIndividual(id: string): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/individuals/${id}`);
}
