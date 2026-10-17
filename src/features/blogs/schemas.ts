import { z } from 'zod';

export const createBlogSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().trim().min(1, 'Description is required'),
  imageUrl: z.string().trim().optional().or(z.literal('')),
});

export const updateBlogSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').optional(),
  description: z.string().trim().min(1, 'Description is required').optional(),
  imageUrl: z.string().trim().optional().or(z.literal('')),
});

export type CreateBlogInput = z.infer<typeof createBlogSchema>;
export type UpdateBlogInput = z.infer<typeof updateBlogSchema>;
