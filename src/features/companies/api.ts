import { api } from '@/lib/api';
import {
  CompanyRegistrationInput,
  VerifyOtpInput,
  CompanyLoginInput,
  ForgotPasswordInput,
  VerifyForgotPasswordOtpInput,
  ResetPasswordInput,
  UpdateCompanyInput,
} from './schemas';

export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string | null;
  emirate?: string | null;
  totalEmployees?: number | null;
  isVerified: boolean;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    employees: number;
    documents: number;
    employeeDocuments: number;
  };
  employees?: Array<{
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    position?: string | null;
    createdAt: string;
    _count?: { documents: number };
  }>;
  documents?: unknown[];
  employeeDocuments?: unknown[];
}

export interface RegisterCompanyResponse {
  message: string;
  email: string;
}

export interface VerifyOtpResponse {
  message: string;
  company: Company;
}

export interface CompanyLoginResponse {
  message: string;
  accessToken: string;
  company: Company;
}

// 1. Register Company
export async function registerCompany(
  data: Omit<CompanyRegistrationInput, 'confirmPassword'>,
  idempotencyKey?: string,
): Promise<RegisterCompanyResponse> {
  return api.post<RegisterCompanyResponse>('/companies/register', data, {
    idempotencyKey,
  });
}

// 2. Verify Registration OTP
export async function verifyCompanyOtp(
  data: VerifyOtpInput,
): Promise<VerifyOtpResponse> {
  return api.post<VerifyOtpResponse>('/companies/verify-otp', data);
}

// 3. Resend OTP
export async function resendCompanyOtp(
  email: string,
  type: 'REGISTRATION' | 'FORGOT_PASSWORD' = 'REGISTRATION',
): Promise<{ message: string }> {
  return api.post<{ message: string }>('/companies/resend-otp', { email, type });
}

// 4. Company Login
export async function loginCompany(
  data: CompanyLoginInput,
): Promise<CompanyLoginResponse> {
  return api.post<CompanyLoginResponse>('/companies/login', data);
}

// Company Logout
export async function logoutCompany(): Promise<{ message: string }> {
  return api.post<{ message: string }>('/companies/logout');
}

// 5. Forgot Password
export async function forgotCompanyPassword(
  data: ForgotPasswordInput,
): Promise<{ message: string; email: string }> {
  return api.post<{ message: string; email: string }>('/companies/forgot-password', data);
}

// 6. Verify Forgot Password OTP
export async function verifyForgotCompanyPasswordOtp(
  data: VerifyForgotPasswordOtpInput,
): Promise<{ message: string; verified: boolean }> {
  return api.post<{ message: string; verified: boolean }>(
    '/companies/verify-forgot-password-otp',
    data,
  );
}

// 7. Reset Password
export async function resetCompanyPassword(
  data: Omit<ResetPasswordInput, 'confirmPassword'>,
): Promise<{ message: string }> {
  return api.post<{ message: string }>('/companies/reset-password', data);
}

// 8. Get Company Me (current logged in company)
export async function getCompanyMe(): Promise<Company> {
  return api.get<Company>('/companies/me');
}

// Update Company Employee (self update)
export async function updateCompanyEmployee(
  data: UpdateCompanyInput,
): Promise<Company> {
  return api.patch<Company>('/companies/Employee', data);
}

// 9. Admin: Get all companies
export async function getCompanies(): Promise<Company[]> {
  return api.get<Company[]>('/companies');
}

// 10. Admin: Get company by id
export async function getCompany(id: string): Promise<Company> {
  return api.get<Company>(`/companies/${id}`);
}

// 11. Admin: Update company
export async function updateCompany(
  id: string,
  data: UpdateCompanyInput,
): Promise<Company> {
  return api.patch<Company>(`/companies/${id}`, data);
}

// 12. Admin: Delete company
export async function deleteCompany(id: string): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/companies/${id}`);
}

// 13. Company: Change Password
export async function changeCompanyPassword(data: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ message: string }> {
  return api.post<{ message: string }>('/companies/change-password', data);
}
