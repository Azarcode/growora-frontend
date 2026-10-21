'use client';

import { useState, use, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import { useBlog, useUpdateBlog, useDeleteBlog } from '@/features/blogs/hooks';
import { updateBlogSchema } from '@/features/blogs/schemas';
import { ImageUploader } from '@/components/ui/image-uploader';
import { ApiError } from '@/lib/api';
import {
  ArrowLeft,
  Calendar,
  BookOpen,
  Edit2,
  Trash2,
  Loader2,
  AlertCircle,
  AlertTriangle,
  X,
  ExternalLink,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

function AdminBlogDetailContent({ id }: { id: string }) {
  const router = useRouter();
  const { data: blog, isLoading, isError, error } = useBlog(id);
  const updateBlogMutation = useUpdateBlog();
  const deleteBlogMutation = useDeleteBlog();

  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Edit form state
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  const startEdit = () => {
    if (!blog) return;
    setEditTitle(blog.title);
    setEditDescription(blog.description);
    setEditImageUrl(blog.imageUrl || '');
    setEditError(null);
    setIsEditing(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditError(null);

    const validation = updateBlogSchema.safeParse({
      title: editTitle,
      description: editDescription,
      imageUrl: editImageUrl || undefined,
    });

    if (!validation.success) {
      const err = validation.error.format();
      const msg =
        err.title?._errors[0] ||
        err.description?._errors[0] ||
        err.imageUrl?._errors[0] ||
        'Please verify all required fields';
      setEditError(msg);
      return;
    }

    try {
      await updateBlogMutation.mutateAsync({
        id,
        input: {
          title: editTitle.trim(),
          description: editDescription.trim(),
          imageUrl: editImageUrl.trim() || '',
        },
      });
      setIsEditing(false);
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'Failed to update blog';
      setEditError(msg);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteBlogMutation.mutateAsync(id);
      router.push('/admin/blogs');
    } catch {
      // Handled by react-query error state
    }
  };

  const wordCount = editDescription.trim() ? editDescription.trim().split(/\s+/).length : 0;
  const charCount = editDescription.length;

  return (
    <div className="space-y-6">
      {/* Top Bar with Back Link & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/blogs"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#001254] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Articles</span>
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-xs sm:text-sm text-slate-400 truncate max-w-xs">
            {blog?.title || 'Article'}
          </span>
        </div>

        {blog && (
          <div className="flex items-center gap-2">
            <Link
              href={`/blogs/${blog.id}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <span>View Public Page</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </Link>
            <button
              onClick={startEdit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-600" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => setIsDeleting(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-28 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-[#001254] mb-3" />
          <p className="text-sm font-medium">Loading article details...</p>
        </div>
      )}

      {isError && (
        <div className="p-8 bg-red-50 border border-red-200 rounded-2xl text-center max-w-lg mx-auto">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <h3 className="font-semibold text-red-900 text-base">Failed to load article</h3>
          <p className="text-sm text-red-700 mt-1 mb-4">
            {error instanceof ApiError ? error.message : 'The article could not be found or retrieved.'}
          </p>
          <Link
            href="/admin/blogs"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-red-300 rounded-lg text-xs font-semibold text-red-800 hover:bg-red-50"
          >
            Return to Blogs
          </Link>
        </div>
      )}

      {/* Full Article Content */}
      {!isLoading && !isError && blog && (
        <article className="max-w-4xl mx-auto space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100">
                <BookOpen className="w-3 h-3" />
                <span>Growora Article</span>
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {new Date(blog.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {blog.title}
            </h1>
          </div>

          {blog.imageUrl ? (
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs bg-slate-100 max-h-[460px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-full object-cover max-h-[460px]"
              />
            </div>
          ) : (
            <div className="h-40 w-full rounded-2xl bg-gradient-to-r from-blue-50 via-slate-50 to-blue-50/60 border border-slate-200/80 flex items-center justify-center text-[#001254]/30">
              <BookOpen className="w-12 h-12 stroke-[1.5]" />
            </div>
          )}

          <div className="pt-2 border-t border-slate-100">
            <div className="text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line font-normal space-y-4">
              {blog.description}
            </div>
          </div>
        </article>
      )}

      {/* EDIT ARTICLE MODAL */}
      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-[96vw] max-w-6xl h-[94vh] max-h-[94vh] my-auto flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Edit Blog Article
                  </h2>
                  <p className="text-xs text-slate-500">
                    Make modifications and publish updates immediately
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 flex flex-col space-y-5">
              {editError && (
                <div className="p-3.5 rounded-xl bg-red-50 text-red-800 border border-red-200 text-sm flex items-center gap-2 shrink-0">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{editError}</span>
                </div>
              )}

              <form id="edit-blog-form" onSubmit={handleEditSubmit} className="flex-1 flex flex-col space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 shrink-0">
                  <div className="lg:col-span-7 flex flex-col justify-start">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                      Article Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Article title..."
                      disabled={updateBlogMutation.isPending}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-base font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="lg:col-span-5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                      Cover Photo <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                    </label>
                    <ImageUploader
                      value={editImageUrl}
                      onChange={setEditImageUrl}
                      disabled={updateBlogMutation.isPending}
                    />
                  </div>
                </div>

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
                    id="edit-blog-description-input"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Article body content..."
                    disabled={updateBlogMutation.isPending}
                    className="w-full flex-1 p-5 rounded-xl border border-slate-300 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-colors leading-relaxed resize-y min-h-[280px]"
                    required
                  />
                </div>
              </form>
            </div>

            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-100 shrink-0">
              <p className="text-xs text-slate-500 hidden sm:block">
                All changes reflect across the client platform immediately upon save.
              </p>
              <div className="flex items-center gap-3 ml-auto">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  disabled={updateBlogMutation.isPending}
                  className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="edit-blog-form"
                  disabled={updateBlogMutation.isPending}
                  className="px-5 py-2.5 bg-[#001254] hover:bg-[#000c3b] disabled:bg-slate-300 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {updateBlogMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {isDeleting && blog && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4 text-red-600">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Delete Blog Article
                </h3>
                <p className="text-xs text-slate-500">This action cannot be undone</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-6">
              Are you sure you want to permanently delete{' '}
              <strong className="text-slate-900">{blog.title}</strong>?
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsDeleting(false)}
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
                    <span>Deleting...</span>
                  </>
                ) : (
                  'Confirm Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InnerAdminBlogDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <AdminBlogDetailContent id={id} />;
}

export default function AdminBlogDetailPage({ params }: PageProps) {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col md:flex-row bg-white">
        <Sidebar />

        <main className="flex-1 p-6 md:p-10 w-full">
          <Suspense
            fallback={
              <div className="flex flex-col items-center justify-center py-28 text-slate-500">
                <Loader2 className="w-9 h-9 animate-spin text-[#001254] mb-3" />
                <p className="text-sm font-medium">Loading article...</p>
              </div>
            }
          >
            <InnerAdminBlogDetail params={params} />
          </Suspense>
        </main>
      </div>
    </AuthGuard>
  );
}
