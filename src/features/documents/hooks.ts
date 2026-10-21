'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getCompanyEmployees,
  createCompanyEmployee,
  registerCompanyEmployeeWithDocument,
  updateCompanyEmployee,
  deleteCompanyEmployee,
  getIndividualDocuments,
  uploadIndividualDocument,
  deleteIndividualDocument,
  getCompanyDocuments,
  getAllCompanyDocuments,
  uploadCompanyDocument,
  deleteCompanyDocument,
  getEmployeeDocuments,
  uploadEmployeeDocument,
  replaceEmployeeDocument,
  deleteEmployeeDocument,
  deleteEmployeeDocumentDirect,
  getAdminIndividualDocuments,
  getAdminCompanyDocuments,
  adminUpdateDocumentMetadata,
  adminTriggerExpiryCheck,
  adminSendDocumentReminder,
  UpdateDocumentMetadataPayload,
} from './api';
import { EmployeeInput } from './schemas';

export const DOCUMENT_QUERY_KEYS = {
  employees: ['documents', 'employees'] as const,
  individualDocs: ['documents', 'individual'] as const,
  companyDocs: ['documents', 'company'] as const,
  allCompanyDocs: ['documents', 'company', 'all'] as const,
  employeeDocs: (employeeId: string) => ['documents', 'employee', employeeId] as const,
  adminIndividualDocs: (userId: string) => ['documents', 'admin', 'individual', userId] as const,
  adminCompanyDocs: (companyId: string) => ['documents', 'admin', 'company', companyId] as const,
};

// ----------------- EMPLOYEES -----------------
export function useCompanyEmployees() {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.employees,
    queryFn: getCompanyEmployees,
  });
}

export function useCreateCompanyEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EmployeeInput) => createCompanyEmployee(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

export function useRegisterEmployeeWithDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => registerCompanyEmployeeWithDocument(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

export function useUpdateCompanyEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EmployeeInput> }) =>
      updateCompanyEmployee(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
    },
  });
}

export function useDeleteCompanyEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCompanyEmployee(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

// ----------------- INDIVIDUAL DOCUMENTS -----------------
export function useIndividualDocuments() {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.individualDocs,
    queryFn: getIndividualDocuments,
  });
}

export function useUploadIndividualDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => uploadIndividualDocument(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.individualDocs });
    },
  });
}

export function useDeleteIndividualDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteIndividualDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.individualDocs });
    },
  });
}

// ----------------- COMPANY DOCUMENTS -----------------
export function useCompanyDocuments() {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.companyDocs,
    queryFn: getCompanyDocuments,
  });
}

export function useAllCompanyDocuments() {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs,
    queryFn: getAllCompanyDocuments,
  });
}

export function useUploadCompanyDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => uploadCompanyDocument(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.companyDocs });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

export function useDeleteCompanyDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCompanyDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.companyDocs });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

// ----------------- EmployeeDOCUMENTS -----------------
export function useEmployeeDocuments(employeeId: string) {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.employeeDocs(employeeId),
    queryFn: () => getEmployeeDocuments(employeeId),
    enabled: Boolean(employeeId),
  });
}

export function useUploadEmployeeDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ employeeId, formData }: { employeeId: string; formData: FormData }) =>
      uploadEmployeeDocument(employeeId, formData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: DOCUMENT_QUERY_KEYS.employeeDocs(variables.employeeId),
      });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

export function useReplaceEmployeeDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ documentId, formData }: { documentId: string; formData: FormData }) =>
      replaceEmployeeDocument(documentId, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

export function useDeleteEmployeeDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ employeeId, id }: { employeeId: string; id: string }) =>
      deleteEmployeeDocument(employeeId, id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: DOCUMENT_QUERY_KEYS.employeeDocs(variables.employeeId),
      });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

export function useDeleteEmployeeDocumentDirect() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteEmployeeDocumentDirect(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.employees });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: ['companies', 'me'] });
    },
  });
}

// ----------------- ADMIN HOOKS -----------------
export function useAdminIndividualDocuments(userId: string) {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.adminIndividualDocs(userId),
    queryFn: () => getAdminIndividualDocuments(userId),
    enabled: Boolean(userId),
  });
}

export function useAdminCompanyDocuments(companyId: string) {
  return useQuery({
    queryKey: DOCUMENT_QUERY_KEYS.adminCompanyDocs(companyId),
    queryFn: () => getAdminCompanyDocuments(companyId),
    enabled: Boolean(companyId),
  });
}

export function useAdminUpdateDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateDocumentMetadataPayload;
    }) => adminUpdateDocumentMetadata(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents', 'admin'] });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.companyDocs });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.allCompanyDocs });
      queryClient.invalidateQueries({ queryKey: DOCUMENT_QUERY_KEYS.individualDocs });
    },
  });
}

export function useAdminTriggerExpiryCheck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => adminTriggerExpiryCheck(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents', 'admin'] });
    },
  });
}

export function useAdminSendDocumentReminder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      type = 'INDIVIDUAL',
    }: {
      id: string;
      type?: 'INDIVIDUAL' | 'COMPANY' | 'EMPLOYEE';
    }) => adminSendDocumentReminder(id, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents', 'admin'] });
    },
  });
}


