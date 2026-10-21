'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import {
  useBlogs,
  useCreateBlog,
  useUpdateBlog,
  useDeleteBlog,
} from '@/features/blogs/hooks';
import {
  createBlogSchema,
  updateBlogSchema,
} from '@/features/blogs/schemas';
import { Blog } from '@/types';
import { ApiError } from '@/lib/api';
import { ImageUploader } from '@/components/ui/image-uploader';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  AlertTriangle,
  BookOpen,
  Loader2,
  AlertCircle,
  RefreshCw,
  Calendar,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

interface BlogModalProps {
  initialData?: Blog | null;
  onClose: () => void;
  onSubmit: (data: { title: string; description: string; imageUrl: string }) => Promise<void>;
  isSubmitting: boolean;
}

function BlogModal({
  initialData,
  onClose,
  onSubmit,
  isSubmitting,
}: BlogModalProps) {
  const isEditing = Boolean(initialData);
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const wordCount = description.trim() ? description.trim().split(/\s+/).length : 0;
  const charCount = description.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const schema = isEditing ? updateBlogSchema : createBlogSchema;
    const result = schema.safeParse({ title, description, imageUrl: imageUrl || undefined });

    if (!result.success) {
      const err = result.error.format();
      const msg =
        err.title?._errors[0] ||
        err.description?._errors[0] ||
        err.imageUrl?._errors[0] ||
        'Please verify all required fields';
      setValidationError(msg);
      return;
    }

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim() || '',
      });
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'Operation failed';
      setValidationError(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-[96vw] max-w-6xl h-[94vh] max-h-[94vh] my-auto flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {isEditing ? 'Edit Blog Article' : 'Write New Blog Article'}
              </h2>
              <p className="text-xs text-slate-500">
                Full-width editorial workspace for publishing engaging content
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col space-y-5">
          {validationError && (
            <div className="p-3.5 rounded-xl bg-red-50 text-red-800 border border-red-200 text-sm flex items-center gap-2 shrink-0">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{validationError}</span>
            </div>
          )}

          <form id="blog-form" onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 shrink-0">
              {/* Title Input */}
              <div className="lg:col-span-7 flex flex-col justify-start">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Article Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Navigating B2B SaaS Growth in Emerging Markets"
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-base font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all placeholder:font-normal placeholder:text-slate-400"
                  required
                />
              </div>

              {/* Cover Photo Upload */}
              <div className="lg:col-span-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Cover Photo <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                </label>
                <ImageUploader
                  value={imageUrl}
                  onChange={setImageUrl}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Description / Content Textarea */}
            <div className="flex-1 flex flex-col min-h-[320px]">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Article Description / Body Content <span className="text-red-500">*</span>
                </label>
                <span className="text-xs text-slate-400 font-medium">
                  {wordCount} words &bull; {charCount} characters
                </span>
              </div>
              <textarea
                id="blog-description-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write the full blog article or description here... Type freely with paragraphs and section spacing."
                disabled={isSubmitting}
                className="w-full flex-1 p-5 rounded-xl border border-slate-300 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-colors leading-relaxed placeholder:text-slate-400 resize-y min-h-[280px]"
                required
              />
            </div>
          </form>
        </div>

        {/* Modal Sticky Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-100 shrink-0">
          <p className="text-xs text-slate-500 hidden sm:block">
            {isEditing ? 'Editing published article' : 'Ready to share with your audience'}
          </p>
          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-white transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="blog-form"
              disabled={isSubmitting}
              className="px-5 py-2.5 bg-[#001254] hover:bg-[#000c3b] disabled:bg-slate-300 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Publish Article'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminBlogsPage() {
  const { data: blogs, isLoading, isError, error, refetch } = useBlogs();
  const createBlogMutation = useCreateBlog();
  const updateBlogMutation = useUpdateBlog();
  const deleteBlogMutation = useDeleteBlog();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [deletingBlog, setDeletingBlog] = useState<Blog | null>(null);

  const handleCreateSubmit = async (data: {
    title: string;
    description: string;
    imageUrl: string;
  }) => {
    await createBlogMutation.mutateAsync(data);
  };

  const handleUpdateSubmit = async (data: {
    title: string;
    description: string;
    imageUrl: string;
  }) => {
    if (!editingBlog) return;
    await updateBlogMutation.mutateAsync({
      id: editingBlog.id,
      input: data,
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deletingBlog) return;
    try {
      await deleteBlogMutation.mutateAsync(deletingBlog.id);
      setDeletingBlog(null);
    } catch {
      // Handled by react-query error
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col md:flex-row bg-white">
        <Sidebar />

        <main className="flex-1 p-6 md:p-10 max-w-7xl w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 px-2.5 py-1 rounded-md mb-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Editorial Management</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Blogs & Insights
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Draft, publish, and manage engaging articles and guides.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/blogs"
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-xl text-sm font-semibold transition-all hover:bg-slate-50 cursor-pointer"
              >
                <span>View Public Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4.5 py-2.5 bg-[#001254] hover:bg-[#000c3b] text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Write Blog Post
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="mt-8">
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin text-[#001254] mb-3" />
                <p className="text-sm font-medium">Loading articles...</p>
              </div>
            )}

            {isError && (
              <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-center max-w-lg mx-auto">
                <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <h3 className="font-semibold text-red-900">Failed to load blogs</h3>
                <p className="text-sm text-red-700 mt-1 mb-4">
                  {error instanceof ApiError ? error.message : 'An error occurred while fetching blogs.'}
                </p>
                <button
                  onClick={() => refetch()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-red-300 rounded-lg text-xs font-medium text-red-800 hover:bg-red-50 cursor-pointer shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Try Again
                </button>
              </div>
            )}

            {!isLoading && !isError && blogs && blogs.length === 0 && (
              <div className="text-center py-20 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 p-8 max-w-2xl mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No blog posts yet</h3>
                <p className="text-sm text-slate-500 mt-1.5 max-w-sm mx-auto">
                  Create your first article using the writing modal with cover photos and descriptions.
                </p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] text-white rounded-xl text-sm font-semibold hover:bg-[#000c3b] transition-all shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Write First Blog
                </button>
              </div>
            )}

            {!isLoading && !isError && blogs && blogs.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                  <article
                    key={blog.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col hover:shadow-lg hover:border-slate-300 transition-all duration-200 group"
                  >
                    {blog.imageUrl ? (
                      <div className="aspect-[3/2] w-full bg-slate-100 relative overflow-hidden flex items-center justify-center">
                        {/* Ambient backdrop */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={blog.imageUrl}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                        />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={blog.imageUrl}
                          alt={blog.title}
                          className="w-full h-full object-contain relative z-10 group-hover:scale-104 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="h-36 w-full bg-gradient-to-br from-blue-50/90 via-slate-50 to-blue-50/40 flex items-center justify-center text-[#001254]/30 border-b border-slate-100">
                        <BookOpen className="w-10 h-10 stroke-[1.5]" />
                      </div>
                    )}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2.5 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {new Date(blog.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <h2 className="font-bold text-slate-900 text-lg leading-snug line-clamp-2">
                          {blog.title}
                        </h2>
                        <p className="text-slate-600 text-sm mt-2.5 line-clamp-3 whitespace-pre-line leading-relaxed">
                          {blog.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          href={`/admin/blogs/${blog.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#001254] hover:text-[#0b2476] group/link cursor-pointer"
                        >
                          <span>Manage Article</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                        </Link>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setEditingBlog(blog)}
                            className="p-1.5 text-slate-500 hover:text-[#001254] hover:bg-blue-50/60 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                            title="Edit Article"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingBlog(blog)}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                            title="Delete Article"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* ADD BLOG MODAL */}
          {isAddModalOpen && (
            <BlogModal
              key="add-blog"
              onClose={() => setIsAddModalOpen(false)}
              onSubmit={handleCreateSubmit}
              isSubmitting={createBlogMutation.isPending}
            />
          )}

          {/* EDIT BLOG MODAL */}
          {editingBlog && (
            <BlogModal
              key={`edit-blog-${editingBlog.id}`}
              initialData={editingBlog}
              onClose={() => setEditingBlog(null)}
              onSubmit={handleUpdateSubmit}
              isSubmitting={updateBlogMutation.isPending}
            />
          )}

          {/* DELETE CONFIRMATION MODAL */}
          {deletingBlog && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6">
                <div className="flex items-center gap-3 mb-4 text-red-600">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Delete Blog Post
                    </h3>
                    <p className="text-xs text-slate-500">This action cannot be undone</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-6">
                  Are you sure you want to delete{' '}
                  <strong className="text-slate-900">{deletingBlog.title}</strong>?
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletingBlog(null)}
                    disabled={deleteBlogMutation.isPending}
                    className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    disabled={deleteBlogMutation.isPending}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {deleteBlogMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      'Confirm Delete'
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  );
}
