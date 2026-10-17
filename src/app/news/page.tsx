'use client';

import { useState } from 'react';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import {
  useNewsList,
  useCreateNews,
  useUpdateNews,
  useDeleteNews,
} from '@/features/news/hooks';
import {
  createNewsSchema,
  updateNewsSchema,
} from '@/features/news/schemas';
import { News } from '@/types';
import { ApiError } from '@/lib/api';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  AlertTriangle,
  Newspaper,
  Loader2,
  AlertCircle,
  RefreshCw,
  Calendar,
} from 'lucide-react';

interface NewsModalProps {
  initialData?: News | null;
  onClose: () => void;
  onSubmit: (data: { heading: string; description: string }) => Promise<void>;
  isSubmitting: boolean;
}

function NewsModal({
  initialData,
  onClose,
  onSubmit,
  isSubmitting,
}: NewsModalProps) {
  const isEditing = Boolean(initialData);
  const [heading, setHeading] = useState(initialData?.heading || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const schema = isEditing ? updateNewsSchema : createNewsSchema;
    const result = schema.safeParse({ heading, description });

    if (!result.success) {
      const err = result.error.format();
      const msg =
        err.heading?._errors[0] ||
        err.description?._errors[0] ||
        'Please verify all required fields';
      setValidationError(msg);
      return;
    }

    try {
      await onSubmit({
        heading: heading.trim(),
        description: description.trim(),
      });
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'Operation failed';
      setValidationError(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-7 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#001254] flex items-center justify-center">
              <Newspaper className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {isEditing ? 'Edit News Bulletin' : 'Add News Announcement'}
              </h2>
              <p className="text-xs text-slate-500">
                Share updates and milestones with the team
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

        {validationError && (
          <div className="mb-4 p-3.5 rounded-xl bg-red-50 text-red-800 border border-red-200 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{validationError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Headline <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              placeholder="e.g. Growora Achieves SOC2 Type II Certification"
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all disabled:bg-slate-50"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Announcement Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write the full news announcement details..."
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all disabled:bg-slate-50 leading-relaxed"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 bg-[#001254] hover:bg-[#000c3b] disabled:bg-slate-300 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Publish Bulletin'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function NewsPage() {
  const { data: newsList, isLoading, isError, error, refetch } = useNewsList();
  const createNewsMutation = useCreateNews();
  const updateNewsMutation = useUpdateNews();
  const deleteNewsMutation = useDeleteNews();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [deletingNews, setDeletingNews] = useState<News | null>(null);

  const handleCreateSubmit = async (data: {
    heading: string;
    description: string;
  }) => {
    await createNewsMutation.mutateAsync(data);
  };

  const handleUpdateSubmit = async (data: {
    heading: string;
    description: string;
  }) => {
    if (!editingNews) return;
    await updateNewsMutation.mutateAsync({
      id: editingNews.id,
      input: data,
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deletingNews) return;
    try {
      await deleteNewsMutation.mutateAsync(deletingNews.id);
      setDeletingNews(null);
    } catch {
      // Handled by react-query error
    }
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col md:flex-row bg-white">
        <Sidebar />

        <main className="flex-1 p-6 md:p-10 max-w-6xl w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 px-2.5 py-1 rounded-md mb-1.5">
                <Newspaper className="w-3.5 h-3.5" />
                <span>Bulletin Board</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                News & Bulletins
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Broadcast announcements, press releases, and internal updates.
              </p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4.5 py-2.5 bg-[#001254] hover:bg-[#000c3b] text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Publish News
            </button>
          </div>

          {/* Content Area */}
          <div className="mt-8">
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin text-[#001254] mb-3" />
                <p className="text-sm font-medium">Loading news bulletins...</p>
              </div>
            )}

            {isError && (
              <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-center max-w-lg mx-auto">
                <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <h3 className="font-semibold text-red-900">Failed to load news</h3>
                <p className="text-sm text-red-700 mt-1 mb-4">
                  {error instanceof ApiError ? error.message : 'An error occurred while fetching news.'}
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

            {!isLoading && !isError && newsList && newsList.length === 0 && (
              <div className="text-center py-20 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 p-8 max-w-2xl mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mx-auto mb-4">
                  <Newspaper className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No news announcements yet</h3>
                <p className="text-sm text-slate-500 mt-1.5 max-w-sm mx-auto">
                  Create your first news release with a clear headline and description.
                </p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] text-white rounded-xl text-sm font-semibold hover:bg-[#000c3b] transition-all shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Post First Announcement
                </button>
              </div>
            )}

            {!isLoading && !isError && newsList && newsList.length > 0 && (
              <div className="space-y-4">
                {newsList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 hover:shadow-md hover:border-slate-300 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {new Date(item.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold text-slate-900 leading-snug">
                          {item.heading}
                        </h2>
                        <p className="text-slate-600 text-sm mt-2 whitespace-pre-line leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-start pt-2 sm:pt-0">
                        <button
                          onClick={() => setEditingNews(item)}
                          className="px-3 py-1.5 text-slate-600 hover:text-[#001254] hover:bg-blue-50/60 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                          title="Edit News"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => setDeletingNews(item)}
                          className="px-3 py-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                          title="Delete News"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ADD NEWS MODAL */}
          {isAddModalOpen && (
            <NewsModal
              key="add-news"
              onClose={() => setIsAddModalOpen(false)}
              onSubmit={handleCreateSubmit}
              isSubmitting={createNewsMutation.isPending}
            />
          )}

          {/* EDIT NEWS MODAL */}
          {editingNews && (
            <NewsModal
              key={`edit-news-${editingNews.id}`}
              initialData={editingNews}
              onClose={() => setEditingNews(null)}
              onSubmit={handleUpdateSubmit}
              isSubmitting={updateNewsMutation.isPending}
            />
          )}

          {/* DELETE CONFIRMATION MODAL */}
          {deletingNews && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6">
                <div className="flex items-center gap-3 mb-4 text-red-600">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Delete News Bulletin
                    </h3>
                    <p className="text-xs text-slate-500">This action cannot be undone</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-6">
                  Are you sure you want to delete{' '}
                  <strong className="text-slate-900">{deletingNews.heading}</strong>?
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletingNews(null)}
                    disabled={deleteNewsMutation.isPending}
                    className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    disabled={deleteNewsMutation.isPending}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {deleteNewsMutation.isPending ? (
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
