import { z } from 'zod';

export const createServiceSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().trim().min(1, 'Description is required'),
  imageUrl: z.string().trim().optional().or(z.literal('')),
});

export const updateServiceSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').optional(),
  description: z.string().trim().min(1, 'Description is required').optional(),
  imageUrl: z.string().trim().optional().or(z.literal('')),
});

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
