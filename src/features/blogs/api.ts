import { api } from '@/lib/api';
import { Blog } from '@/types';
import { CreateBlogInput, UpdateBlogInput } from './schemas';

export async function getBlogs(): Promise<Blog[]> {
  return api.get<Blog[]>('/blogs');
}

export async function getBlog(id: string): Promise<Blog> {
  return api.get<Blog>(`/blogs/${id}`);
}

export async function createBlog(input: CreateBlogInput): Promise<Blog> {
  return api.post<Blog>('/blogs', input);
}

export async function updateBlog(
  id: string,
  input: UpdateBlogInput,
): Promise<Blog> {
  return api.patch<Blog>(`/blogs/${id}`, input);
}

export async function deleteBlog(id: string): Promise<{ message: string }> {
  return api.delete<{ message: string }>(`/blogs/${id}`);
}
