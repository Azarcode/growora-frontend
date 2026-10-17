import { api } from '@/lib/api';
import { News } from '@/types';
import { CreateNewsInput, UpdateNewsInput } from './schemas';

export async function getNewsList(): Promise<News[]> {
  return api.get<News[]>('/news');
}

export async function getNewsItem(id: string): Promise<News> {
  return api.get<News>(`/news/${id}`);
}

export async function createNews(input: CreateNewsInput): Promise<News> {
  return api.post<News>('/news', input);
}

export async function updateNews(
  id: string,
  input: UpdateNewsInput,
): Promise<News> {
  return api.patch<News>(`/news/${id}`, input);
}

export async function deleteNews(id: string): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/news/${id}`);
}
