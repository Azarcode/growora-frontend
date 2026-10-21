import { api } from '@/lib/api';
import { EmployeeInput } from './schemas';

export interface Employee {
  id: string;
  companyId: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  position?: string | null;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    documents: number;
  };
  documents?: EmployeeDocument[];
}

export interface IndividualDocument {
  id: string;
  userId: string;
  name?: string;
  title: string;
  description?: string | null;
  expiryDate?: string | null;
  expiryReminderSent?: boolean;
  documentType?: string | null;
  fileKey: string;
  filename: string;
  fileName?: string;
  fileSize: number;
  mimeType: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CompanyDocument {
  id: string;
  companyId: string;
  name?: string;
  title: string;
  description?: string | null;
  expiryDate?: string | null;
  expiryReminderSent?: boolean;
  documentType?: string | null;
  fileKey: string;
  filename: string;
  fileName?: string;
  fileSize: number;
  mimeType: string;
  createdAt: string;
  updatedAt?: string;
}

export interface EmployeeDocument {
  id: string;
  companyId: string;
  employeeId: string;
  name?: string;
  title: string;
  description?: string | null;
  expiryDate?: string | null;
  expiryReminderSent?: boolean;
  documentType?: string | null;
  fileKey: string;
  filename: string;
  fileName?: string;
  fileSize: number;
  mimeType: string;
  createdAt: string;
  updatedAt?: string;
  employee?: {
    id: string;
    name: string;
  };
  Employee?: {
    id: string;
    name: string;
    position?: string | null;
  };
}

export interface PresignedDownloadResponse {
  downloadUrl: string;
  filename: string;
  mimeType: string;
}

// ----------------- EMPLOYEES -----------------
export async function getCompanyEmployees(): Promise<Employee[]> {
  return api.get<Employee[]>('/documents/employees');
}

export async function createCompanyEmployee(
  data: EmployeeInput,
  idempotencyKey?: string,
): Promise<Employee> {
  return api.post<Employee>('/documents/employees', data, { idempotencyKey });
}

export async function registerCompanyEmployeeWithDocument(
  formData: FormData,
  idempotencyKey?: string,
): Promise<Employee> {
  return api.post<Employee>('/documents/employees/register', formData, {
    idempotencyKey,
  });
}

export async function updateCompanyEmployee(
  id: string,
  data: Partial<EmployeeInput>,
  idempotencyKey?: string,
): Promise<Employee> {
  return api.patch<Employee>(`/documents/employees/${id}`, data, {
    idempotencyKey,
  });
}

export async function deleteCompanyEmployee(
  id: string,
  idempotencyKey?: string,
): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/documents/employees/${id}`, {
    idempotencyKey,
  });
}

// ----------------- INDIVIDUAL DOCUMENTS -----------------
export async function getIndividualDocuments(): Promise<IndividualDocument[]> {
  return api.get<IndividualDocument[]>('/documents/individual');
}

export async function uploadIndividualDocument(
  formData: FormData,
  idempotencyKey?: string,
): Promise<IndividualDocument> {
  return api.post<IndividualDocument>('/documents/individual/upload', formData, {
    idempotencyKey,
  });
}

export async function getIndividualDocumentDownloadUrl(
  id: string,
): Promise<PresignedDownloadResponse> {
  return api.get<PresignedDownloadResponse>(`/documents/individual/${id}/presigned-download`);
}

export async function deleteIndividualDocument(
  id: string,
  idempotencyKey?: string,
): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/documents/individual/${id}`, {
    idempotencyKey,
  });
}

// ----------------- COMPANY DOCUMENTS -----------------
export async function getCompanyDocuments(): Promise<CompanyDocument[]> {
  return api.get<CompanyDocument[]>('/documents/company');
}

export async function getAllCompanyDocuments(): Promise<{
  companyDocuments: CompanyDocument[];
  employeeDocuments: EmployeeDocument[];
}> {
  return api.get<{
    companyDocuments: CompanyDocument[];
    employeeDocuments: EmployeeDocument[];
  }>('/documents/company/all');
}

export async function uploadCompanyDocument(
  formData: FormData,
  idempotencyKey?: string,
): Promise<CompanyDocument> {
  return api.post<CompanyDocument>('/documents/company/upload', formData, {
    idempotencyKey,
  });
}

export async function getCompanyDocumentDownloadUrl(
  id: string,
): Promise<PresignedDownloadResponse> {
  return api.get<PresignedDownloadResponse>(`/documents/company/${id}/presigned-download`);
}

export async function deleteCompanyDocument(
  id: string,
  idempotencyKey?: string,
): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/documents/company/${id}`, {
    idempotencyKey,
  });
}

// ----------------- EmployeeDOCUMENTS -----------------
export async function getEmployeeDocuments(employeeId: string): Promise<EmployeeDocument[]> {
  return api.get<EmployeeDocument[]>(`/documents/employees/${employeeId}/documents`);
}

export async function uploadEmployeeDocument(
  employeeId: string,
  formData: FormData,
  idempotencyKey?: string,
): Promise<EmployeeDocument> {
  return api.post<EmployeeDocument>(
    `/documents/employees/${employeeId}/documents/upload`,
    formData,
    { idempotencyKey },
  );
}

export async function replaceEmployeeDocument(
  documentId: string,
  formData: FormData,
  idempotencyKey?: string,
): Promise<EmployeeDocument> {
  return api.put<EmployeeDocument>(
    `/documents/employee-documents/${documentId}/replace`,
    formData,
    { idempotencyKey },
  );
}

export async function getEmployeeDocumentDownloadUrl(
  employeeId: string,
  id: string,
): Promise<PresignedDownloadResponse> {
  return api.get<PresignedDownloadResponse>(
    `/documents/employee-documents/${id}/presigned-download`,
  );
}

export async function getDirectEmployeeDocumentDownloadUrl(
  id: string,
): Promise<PresignedDownloadResponse> {
  return api.get<PresignedDownloadResponse>(
    `/documents/employee-documents/${id}/presigned-download`,
  );
}

export async function deleteEmployeeDocument(
  employeeId: string,
  id: string,
  idempotencyKey?: string,
): Promise<{ message: string }> {
  return api.delete<{ message: string }>(
    `/documents/employee-documents/${id}`,
    { idempotencyKey },
  );
}

export async function deleteEmployeeDocumentDirect(
  id: string,
  idempotencyKey?: string,
): Promise<{ message: string }> {
  return api.delete<{ message: string }>(
    `/documents/employee-documents/${id}`,
    { idempotencyKey },
  );
}

// ----------------- ADMIN DOCUMENTS -----------------
export async function getAdminIndividualDocuments(
  userId: string,
): Promise<IndividualDocument[]> {
  return api.get<IndividualDocument[]>(`/documents/admin/individual/${userId}`);
}

export async function getAdminCompanyDocuments(
  companyId: string,
): Promise<{ companyDocuments: CompanyDocument[]; employeeDocuments: EmployeeDocument[] }> {
  return api.get<{ companyDocuments: CompanyDocument[]; employeeDocuments: EmployeeDocument[] }>(
    `/documents/admin/company/${companyId}`,
  );
}

export interface UpdateDocumentMetadataPayload {
  type: 'INDIVIDUAL' | 'COMPANY' | 'EMPLOYEE';
  title?: string;
  description?: string;
  expiryDate?: string | null;
}

export async function getAdminDocumentDownloadUrl(
  id: string,
  type: 'INDIVIDUAL' | 'COMPANY' | 'EMPLOYEE' | 'individual' | 'company' | 'employee',
): Promise<PresignedDownloadResponse> {
  const normType = type.toLowerCase();
  return api.get<PresignedDownloadResponse>(
    `/documents/admin/presigned-download?id=${id}&type=${normType}`,
  );
}

export async function adminUpdateDocumentMetadata(
  id: string,
  data: UpdateDocumentMetadataPayload,
): Promise<any> {
  return api.patch(`/documents/admin/documents/${id}`, data);
}

export async function adminTriggerExpiryCheck(): Promise<{
  sentCount: number;
  details: Array<{ recipient: string; documentTitle: string; type: string }>;
}> {
  return api.post('/documents/admin/check-expiries');
}

export async function adminSendDocumentReminder(
  id: string,
  type: 'INDIVIDUAL' | 'COMPANY' | 'EMPLOYEE' = 'INDIVIDUAL',
): Promise<{ message: string; recipient: string; documentTitle: string }> {
  return api.post(`/documents/admin/documents/${id}/send-reminder?type=${type}`);
}


