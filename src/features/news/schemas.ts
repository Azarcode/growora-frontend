import { z } from 'zod';

export const createNewsSchema = z.object({
  heading: z.string().trim().min(1, 'Heading is required'),
  description: z.string().trim().min(1, 'Description is required'),
});

export const updateNewsSchema = z.object({
  heading: z.string().trim().min(1, 'Heading is required').optional(),
  description: z.string().trim().min(1, 'Description is required').optional(),
});

export type CreateNewsInput = z.infer<typeof createNewsSchema>;
export type UpdateNewsInput = z.infer<typeof updateNewsSchema>;
