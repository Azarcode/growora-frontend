'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getNewsList,
  getNewsItem,
  createNews,
  updateNews,
  deleteNews,
} from './api';
import { CreateNewsInput, UpdateNewsInput } from './schemas';

export const NEWS_QUERY_KEYS = {
  list: ['news', 'list'] as const,
  detail: (id: string) => ['news', 'detail', id] as const,
};

export function useNewsList() {
  return useQuery({
    queryKey: NEWS_QUERY_KEYS.list,
    queryFn: getNewsList,
  });
}

export function useNewsItem(id: string) {
  return useQuery({
    queryKey: NEWS_QUERY_KEYS.detail(id),
    queryFn: () => getNewsItem(id),
    enabled: Boolean(id),
  });
}

export function useCreateNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateNewsInput) => createNews(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NEWS_QUERY_KEYS.list });
    },
  });
}

export function useUpdateNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateNewsInput }) =>
      updateNews(id, input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: NEWS_QUERY_KEYS.list });
      queryClient.invalidateQueries({
        queryKey: NEWS_QUERY_KEYS.detail(variables.id),
      });
    },
  });
}

export function useDeleteNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteNews(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NEWS_QUERY_KEYS.list });
    },
  });
}
