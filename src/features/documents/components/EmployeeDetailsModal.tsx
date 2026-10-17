'use client';

import { useState } from 'react';
import {
  Employee,
  EmployeeDocument,
  getDirectEmployeeDocumentDownloadUrl,
} from '../api';
import {
  useEmployeeDocuments,
  useUploadEmployeeDocument,
  useReplaceEmployeeDocument,
  useDeleteEmployeeDocumentDirect,
} from '../hooks';
import { ApiError } from '@/lib/api';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  FileText,
  Download,
  Trash2,
  RefreshCw,
  Plus,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Shield,
  FileCheck,
} from 'lucide-react';

interface EmployeeDetailsModalProps {
  employee: Employee | null;
  onClose: () => void;
  onEdit: (employee: Employee) => void;
}

const DOCUMENT_TYPES = [
  'Emirates ID',
  'Passport',
  'Visa',
  'Labor Card',
  'Employment Contract',
  'Other',
];

export function EmployeeDetailsModal({ employee, onClose, onEdit }: EmployeeDetailsModalProps) {
  const employeeId = employee?.id || '';
  const { data: documents = [], isLoading: loadingDocs, error: docsError } =
    useEmployeeDocuments(employeeId);

  const uploadDocMutation = useUploadEmployeeDocument();
  const replaceDocMutation = useReplaceEmployeeDocument();
  const deleteDocMutation = useDeleteEmployeeDocumentDirect();

  // Document Upload State
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docType, setDocType] = useState('Emirates ID');
  const [docTitle, setDocTitle] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Replace Document State
  const [replacingDocId, setReplacingDocId] = useState<string | null>(null);

  // Download / Action States
  const [downloadingDocId, setDownloadingDocId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (!employee) return null;

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleDownload = async (doc: EmployeeDocument) => {
    setDownloadingDocId(doc.id);
    setActionError(null);
    try {
      const { downloadUrl } = await getDirectEmployeeDocumentDownloadUrl(doc.id);
      window.open(downloadUrl, '_blank', 'noopener,noreferrer');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setActionError(err.message);
      } else {
        setActionError('Failed to generate secure document download link.');
      }
    } finally {
      setDownloadingDocId(null);
    }
  };

  const handleReplaceFile = async (docId: string, file: File) => {
    setActionError(null);
    setReplacingDocId(docId);
    try {
      const formData = new FormData();
      formData.append('file', file);
      await replaceDocMutation.mutateAsync({ documentId: docId, formData });
      setFeedbackMsg('Document replaced successfully in Cloudflare R2.');
      setTimeout(() => setFeedbackMsg(null), 4000);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setActionError(err.message);
      } else {
        setActionError('Failed to replace document. Please check file format.');
      }
    } finally {
      setReplacingDocId(null);
    }
  };

  const handleDeleteDoc = async (docId: string) => {
    if (!confirm('Are you sure you want to delete this document from Cloudflare R2?')) return;
    setActionError(null);
    try {
      await deleteDocMutation.mutateAsync(docId);
      setFeedbackMsg('Document removed successfully.');
      setTimeout(() => setFeedbackMsg(null), 4000);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setActionError(err.message);
      } else {
        setActionError('Failed to delete document.');
      }
    }
  };

  const handleUploadAdditionalDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docFile) {
      setUploadError('Please select a file to upload.');
      return;
    }

    setUploadError(null);
    const formData = new FormData();
    formData.append('file', docFile);
    formData.append('documentType', docType);
    formData.append('title', docTitle.trim() || `${employee.name} - ${docType}`);

    try {
      await uploadDocMutation.mutateAsync({ employeeId: employee.id, formData });
      setDocFile(null);
      setDocTitle('');
      setShowUploadForm(false);
      setFeedbackMsg('Additional document uploaded successfully.');
      setTimeout(() => setFeedbackMsg(null), 4000);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setUploadError(err.message);
      } else {
        setUploadError('Failed to upload document. Please try again.');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 sm:p-7 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#001254] text-white flex items-center justify-center font-bold text-base shadow-sm">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#001254]">{employee.name}</h2>
              <p className="text-xs text-slate-500">{employee.position || 'EmployeeRecord'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onEdit(employee);
              }}
              className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-[#001254] text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              Edit Info
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Feedback Message */}
        {feedbackMsg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedbackMsg}</span>
          </div>
        )}

        {actionError && (
          <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-red-800">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-7 overflow-y-auto flex-1 space-y-6">
          {/* EmployeeOverview Card */}
          <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Employee Summary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{employee.email || 'No email provided'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{employee.phone || 'No phone provided'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{employee.position || 'Role not specified'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <span>
                  Enrolled{' '}
                  {new Date(employee.createdAt).toLocaleDateString(undefined, {
                    dateStyle: 'medium',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Associated Documents Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#001254]" />
                  Associated Documents
                </h3>
                <p className="text-xs text-slate-500">
                  Private Cloudflare R2 storage files tied to this employee.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowUploadForm(!showUploadForm)}
                className="px-3.5 py-1.5 bg-[#001254] hover:bg-[#001a75] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                {showUploadForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showUploadForm ? 'Cancel' : 'Add Document'}</span>
              </button>
            </div>

            {/* Additional Document Upload Sub-Form */}
            {showUploadForm && (
              <form
                onSubmit={handleUploadAdditionalDoc}
                className="p-5 bg-blue-50/40 rounded-2xl border border-blue-200/80 space-y-4 animate-in fade-in"
              >
                <h4 className="text-xs font-bold text-[#001254] uppercase tracking-wider">
                  Upload Additional Document
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700">Document Type</label>
                    <select
                      value={docType}
                      onChange={(e) => setDocType(e.target.value)}
                      className="w-full px-3 py-2 bg-white text-slate-900 rounded-xl text-xs border border-slate-200 focus:border-[#001254] focus:outline-none"
                    >
                      {DOCUMENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700">Document Label</label>
                    <input
                      type="text"
                      value={docTitle}
                      onChange={(e) => setDocTitle(e.target.value)}
                      placeholder={`${employee.name} - ${docType}`}
                      className="w-full px-3 py-2 bg-white text-slate-900 rounded-xl text-xs border border-slate-200 focus:border-[#001254] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700">Choose File</label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                    className="w-full px-3 py-2 bg-white text-slate-700 rounded-xl text-xs border border-slate-200 cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-400">PDF, JPG, JPEG, PNG (Max 25MB)</p>
                </div>

                {uploadError && (
                  <p className="text-xs text-red-600 font-medium">{uploadError}</p>
                )}

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploadDocMutation.isPending}
                    className="px-5 py-2 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {uploadDocMutation.isPending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FileCheck className="w-3.5 h-3.5" />
                    )}
                    <span>Upload to R2</span>
                  </button>
                </div>
              </form>
            )}

            {/* Documents List */}
            {loadingDocs ? (
              <div className="p-10 flex flex-col items-center justify-center">
                <Loader2 className="w-6 h-6 text-[#001254] animate-spin mb-2" />
                <p className="text-xs text-slate-500">Loading documents from storage...</p>
              </div>
            ) : docsError ? (
              <div className="p-4 bg-red-50 rounded-xl border border-red-200 text-center text-xs font-bold text-red-700">
                Failed to load Employeedocuments.
              </div>
            ) : documents.length === 0 ? (
              <div className="p-8 bg-slate-50/60 rounded-2xl border border-slate-200 text-center space-y-2">
                <FileText className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-700">No documents found</p>
                <p className="text-[11px] text-slate-400">
                  No files have been uploaded yet for this employee.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 bg-white rounded-2xl border border-slate-200/80 flex items-center justify-between gap-4 hover:border-slate-300 transition-colors shadow-2xs"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {doc.title || doc.filename}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                          <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                            {doc.documentType || 'Official'}
                          </span>
                          <span>•</span>
                          <span>{formatFileSize(doc.fileSize)}</span>
                          <span>•</span>
                          <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Presigned Download Button */}
                      <button
                        onClick={() => handleDownload(doc)}
                        disabled={downloadingDocId === doc.id}
                        title="Download / View securely via Presigned URL"
                        className="p-2 text-slate-600 hover:text-[#001254] hover:bg-slate-100 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {downloadingDocId === doc.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#001254]" />
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                      </button>

                      {/* Replace Document Button */}
                      <label
                        title="Replace Document in R2"
                        className={`p-2 text-slate-600 hover:text-[#001254] hover:bg-slate-100 rounded-xl transition-colors cursor-pointer ${replacingDocId === doc.id ? 'opacity-50 pointer-events-none' : ''
                          }`}
                      >
                        {replacingDocId === doc.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#001254]" />
                        ) : (
                          <RefreshCw className="w-4 h-4" />
                        )}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleReplaceFile(doc.id, f);
                          }}
                        />
                      </label>

                      {/* Delete Document Button */}
                      <button
                        onClick={() => handleDeleteDoc(doc.id)}
                        disabled={deleteDocMutation.isPending}
                        title="Delete Document"
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <span>Private S3/R2 presigned authentication</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
