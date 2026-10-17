'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
} from './api';
import { CreateBlogInput, UpdateBlogInput } from './schemas';

export const BLOG_QUERY_KEYS = {
  list: ['blogs', 'list'] as const,
  detail: (id: string) => ['blogs', 'detail', id] as const,
};

export function useBlogs() {
  return useQuery({
    queryKey: BLOG_QUERY_KEYS.list,
    queryFn: getBlogs,
  });
}

export function useBlog(id: string) {
  return useQuery({
    queryKey: BLOG_QUERY_KEYS.detail(id),
    queryFn: () => getBlog(id),
    enabled: Boolean(id),
  });
}

export function useCreateBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateBlogInput) => createBlog(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BLOG_QUERY_KEYS.list });
    },
  });
}

export function useUpdateBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateBlogInput }) =>
      updateBlog(id, input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: BLOG_QUERY_KEYS.list });
      queryClient.invalidateQueries({
        queryKey: BLOG_QUERY_KEYS.detail(variables.id),
      });
    },
  });
}

export function useDeleteBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BLOG_QUERY_KEYS.list });
    },
  });
}
