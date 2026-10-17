import { z } from 'zod';

export const employeeSchema = z.object({
  name: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  position: z.string().optional().or(z.literal('')),
});

export type EmployeeInput = z.infer<typeof employeeSchema>;

export const registerEmployeeStep1Schema = z.object({
  name: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  position: z.string().optional().or(z.literal('')),
});

export type RegisterEmployeeStep1Input = z.infer<typeof registerEmployeeStep1Schema>;

export const uploadDocumentSchema = z.object({
  title: z.string().min(1, 'Document title is required'),
  description: z.string().optional(),
  documentType: z.string().optional(),
});

export type UploadDocumentInput = z.infer<typeof uploadDocumentSchema>;
