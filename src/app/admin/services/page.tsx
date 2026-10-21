'use client';

import { useState, useEffect } from 'react';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  useServices,
  useCreateService,
  useUpdateService,
  useDeleteService,
} from '@/features/services/hooks';
import { reorderServices } from '@/features/services/api';
import {
  createServiceSchema,
  updateServiceSchema,
} from '@/features/services/schemas';
import { Service } from '@/types';
import { ApiError } from '@/lib/api';
import { ImageUploader } from '@/components/ui/image-uploader';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  AlertTriangle,
  Briefcase,
  Loader2,
  AlertCircle,
  RefreshCw,
  GripVertical,
  ArrowLeft,
  ArrowRight,
  Check,
} from 'lucide-react';
import Link from 'next/link';

interface ServiceModalProps {
  initialData?: Service | null;
  onClose: () => void;
  onSubmit: (data: { title: string; description: string; imageUrl: string }) => Promise<void>;
  isSubmitting: boolean;
}

function ServiceModal({
  initialData,
  onClose,
  onSubmit,
  isSubmitting,
}: ServiceModalProps) {
  const isEditing = Boolean(initialData);
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const schema = isEditing ? updateServiceSchema : createServiceSchema;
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
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-7 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#001254] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {isEditing ? 'Edit Service' : 'Add New Service'}
              </h2>
              <p className="text-xs text-slate-500">
                Provide service details and optional image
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
              Service Image <span className="text-slate-400 font-normal normal-case">(Optional)</span>
            </label>
            <ImageUploader
              value={imageUrl}
              onChange={setImageUrl}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Enterprise Cloud Strategy"
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all disabled:bg-slate-50"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail your service offering and client benefits..."
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all disabled:bg-slate-50"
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
                  <span>Saving...</span>
                </>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Create Service'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminServicesPage() {
  const { data: services, isLoading, isError, error, refetch } = useServices();
  const createServiceMutation = useCreateService();
  const updateServiceMutation = useUpdateService();
  const deleteServiceMutation = useDeleteService();
  const queryClient = useQueryClient();
  const reorderMutation = useMutation({
    mutationFn: (orderedIds: string[]) => reorderServices(orderedIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services', 'list'] });
    },
  });

  const [items, setItems] = useState<Service[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [orderSavedToast, setOrderSavedToast] = useState(false);

  useEffect(() => {
    if (services) {
      setItems(services);
    }
  }, [services]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deletingService, setDeletingService] = useState<Service | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = async (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const newItems = [...items];
    const [draggedItem] = newItems.splice(draggedIndex, 1);
    newItems.splice(dropIndex, 0, draggedItem);

    setItems(newItems);
    setDraggedIndex(null);
    setDragOverIndex(null);

    try {
      await reorderMutation.mutateAsync(newItems.map((item) => item.id));
      setOrderSavedToast(true);
      setTimeout(() => setOrderSavedToast(false), 2500);
    } catch {
      if (services) setItems(services);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleMove = async (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length) return;
    const newItems = [...items];
    const [moved] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, moved);

    setItems(newItems);
    try {
      await reorderMutation.mutateAsync(newItems.map((item) => item.id));
      setOrderSavedToast(true);
      setTimeout(() => setOrderSavedToast(false), 2500);
    } catch {
      if (services) setItems(services);
    }
  };

  const handleCreateSubmit = async (data: {
    title: string;
    description: string;
    imageUrl: string;
  }) => {
    await createServiceMutation.mutateAsync(data);
  };

  const handleUpdateSubmit = async (data: {
    title: string;
    description: string;
    imageUrl: string;
  }) => {
    if (!editingService) return;
    await updateServiceMutation.mutateAsync({
      id: editingService.id,
      input: data,
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deletingService) return;
    try {
      await deleteServiceMutation.mutateAsync(deletingService.id);
      setDeletingService(null);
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
                <Briefcase className="w-3.5 h-3.5" />
                <span>Offerings Management</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Services
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage, arrange the order, and showcase your organization services.
              </p>
            </div>
            <div className="flex items-center flex-wrap gap-2.5">
              {orderSavedToast && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-xl border border-emerald-200 animate-in fade-in duration-200">
                  <Check className="w-3.5 h-3.5" />
                  Order updated
                </span>
              )}
              {items.length > 1 && (
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-xl">
                  <GripVertical className="w-3.5 h-3.5 text-slate-400" />
                  Drag cards to arrange order
                </span>
              )}
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4.5 py-2.5 bg-[#001254] hover:bg-[#000c3b] text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="mt-8">
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin text-[#001254] mb-3" />
                <p className="text-sm font-medium">Loading services...</p>
              </div>
            )}

            {isError && (
              <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-center max-w-lg mx-auto">
                <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <h3 className="font-semibold text-red-900">Failed to load services</h3>
                <p className="text-sm text-red-700 mt-1 mb-4">
                  {error instanceof ApiError ? error.message : 'An error occurred while fetching services.'}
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

            {!isLoading && !isError && services && services.length === 0 && (
              <div className="text-center py-20 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 p-8 max-w-2xl mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No services yet</h3>
                <p className="text-sm text-slate-500 mt-1.5 max-w-sm mx-auto">
                  Get started by adding your first service with a title, description, and cover image.
                </p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] text-white rounded-xl text-sm font-semibold hover:bg-[#000c3b] transition-all shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add First Service
                </button>
              </div>
            )}

            {!isLoading && !isError && items && items.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((service, index) => {
                  const isBeingDragged = draggedIndex === index;
                  const isDragTarget = dragOverIndex === index && draggedIndex !== index;

                  return (
                    <div
                      key={service.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`bg-white rounded-2xl border shadow-xs overflow-hidden flex flex-col transition-all duration-200 group relative ${
                        isBeingDragged
                          ? 'opacity-40 scale-95 border-dashed border-2 border-[#001254] shadow-none cursor-grabbing'
                          : isDragTarget
                          ? 'border-[#001254] ring-2 ring-[#001254]/30 shadow-lg scale-[1.01]'
                          : 'border-slate-200/90 hover:shadow-lg hover:border-slate-300'
                      }`}
                    >
                      {/* Order position badge & Drag Handle */}
                      <div
                        className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm cursor-grab active:cursor-grabbing hover:bg-slate-900 transition-colors select-none"
                        title="Drag to rearrange order"
                      >
                        <GripVertical className="w-3.5 h-3.5 text-slate-300" />
                        <span>#{index + 1}</span>
                      </div>

                      {service.imageUrl ? (
                        <div className="aspect-[3/2] w-full bg-slate-100 relative overflow-hidden flex items-center justify-center">
                          {/* Ambient backdrop */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={service.imageUrl}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                          />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={service.imageUrl}
                            alt={service.title}
                            className="w-full h-full object-contain relative z-10 group-hover:scale-104 transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div className="h-36 w-full bg-gradient-to-br from-blue-50/90 via-slate-50 to-blue-50/40 flex items-center justify-center text-[#001254]/30 border-b border-slate-100">
                          <Briefcase className="w-10 h-10 stroke-[1.5]" />
                        </div>
                      )}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-slate-900 text-lg leading-snug">
                            {service.title}
                          </h3>
                          <p className="text-slate-600 text-sm mt-2 line-clamp-3 whitespace-pre-line leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                          {/* Shift left / right buttons */}
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleMove(index, index - 1)}
                              disabled={index === 0 || reorderMutation.isPending}
                              title="Move earlier in order"
                              className="p-1.5 text-slate-400 hover:text-[#001254] hover:bg-slate-100 rounded-lg text-xs font-semibold disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMove(index, index + 1)}
                              disabled={index === items.length - 1 || reorderMutation.isPending}
                              title="Move later in order"
                              className="p-1.5 text-slate-400 hover:text-[#001254] hover:bg-slate-100 rounded-lg text-xs font-semibold disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setEditingService(service)}
                              className="px-3 py-1.5 text-slate-600 hover:text-[#001254] hover:bg-blue-50/60 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                              title="Edit Service"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => setDeletingService(service)}
                              className="px-3 py-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                              title="Delete Service"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ADD SERVICE MODAL */}
          {isAddModalOpen && (
            <ServiceModal
              key="add-service"
              onClose={() => setIsAddModalOpen(false)}
              onSubmit={handleCreateSubmit}
              isSubmitting={createServiceMutation.isPending}
            />
          )}

          {/* EDIT SERVICE MODAL */}
          {editingService && (
            <ServiceModal
              key={`edit-service-${editingService.id}`}
              initialData={editingService}
              onClose={() => setEditingService(null)}
              onSubmit={handleUpdateSubmit}
              isSubmitting={updateServiceMutation.isPending}
            />
          )}

          {/* DELETE CONFIRMATION MODAL */}
          {deletingService && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6">
                <div className="flex items-center gap-3 mb-4 text-red-600">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Delete Service
                    </h3>
                    <p className="text-xs text-slate-500">This action cannot be undone</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-6">
                  Are you sure you want to delete{' '}
                  <strong className="text-slate-900">{deletingService.title}</strong>?
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletingService(null)}
                    disabled={deleteServiceMutation.isPending}
                    className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    disabled={deleteServiceMutation.isPending}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {deleteServiceMutation.isPending ? (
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
