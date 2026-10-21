'use client';

import { useState } from 'react';
import {
  useIndividualDocuments,
  useUploadIndividualDocument,
  useDeleteIndividualDocument,
} from '@/features/documents/hooks';
import { getIndividualDocumentDownloadUrl, IndividualDocument } from '@/features/documents/api';
import { ApiError } from '@/lib/api';
import {
  FileText,
  Upload,
  Download,
  Trash2,
  Plus,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Calendar,
  HardDrive,
  FileCheck,
} from 'lucide-react';

export default function PersonalDocumentsPage() {
  const { data: documents = [], isLoading, error } = useIndividualDocuments();
  const uploadMutation = useUploadIndividualDocument();
  const deleteMutation = useDeleteIndividualDocument();

  // Modal / Form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [documentType, setDocumentType] = useState('Passport');
  const [formError, setFormError] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const resetForm = () => {
    setSelectedFile(null);
    setTitle('');
    setDescription('');
    setDocumentType('Passport');
    setFormError(null);
    setIsModalOpen(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 25 * 1024 * 1024) {
        setFormError('File size exceeds the 25MB maximum limit.');
        return;
      }
      setSelectedFile(file);
      if (!title) {
        // Default title to filename without extension
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
      setFormError(null);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadMutation.isPending) return;
    if (!selectedFile) {
      setFormError('Please select a file to upload.');
      return;
    }
    if (!title.trim()) {
      setFormError('Please enter a document title.');
      return;
    }

    setFormError(null);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('title', title.trim());
    if (description.trim()) formData.append('description', description.trim());
    if (documentType.trim()) formData.append('documentType', documentType.trim());

    try {
      await uploadMutation.mutateAsync(formData);
      setFeedbackMsg('Document uploaded securely to your private vault!');
      setTimeout(() => setFeedbackMsg(null), 4000);
      resetForm();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setFormError(err.message);
      } else {
        setFormError('Failed to upload document. Please check the file and try again.');
      }
    }
  };

  const handleDownload = async (doc: IndividualDocument) => {
    setDownloadingId(doc.id);
    try {
      const { downloadUrl } = await getIndividualDocumentDownloadUrl(doc.id);
      // Trigger download via temporary link
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.target = '_blank';
      link.download = doc.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'Failed to retrieve download URL';
      alert(msg);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (deleteMutation.isPending) return;
    if (!confirm('Are you sure you want to permanently delete this document?')) return;
    try {
      await deleteMutation.mutateAsync(id);
      setFeedbackMsg('Document deleted successfully.');
      setTimeout(() => setFeedbackMsg(null), 3000);
    } catch (err: unknown) {
      const msg = err instanceof ApiError ? err.message : 'Failed to delete document';
      alert(msg);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
            My Documents
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Store and manage your private documents in secure encrypted cloud storage.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Global feedback message */}
      {feedbackMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-700 text-sm animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Documents List / Table */}
      {isLoading ? (
        <div className="p-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
          <p className="text-sm text-slate-500">Loading documents from storage...</p>
        </div>
      ) : error ? (
        <div className="p-8 bg-red-50 rounded-2xl border border-red-200 text-center space-y-2">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="text-sm font-bold text-red-700">Failed to load documents</p>
        </div>
      ) : documents.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 bg-blue-50 text-[#001254] rounded-2xl flex items-center justify-center mx-auto">
            <FileCheck className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">No documents uploaded yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Safely store your passport copy, Emirates ID, CV, or trade certifications with
              encryption.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] text-white text-xs font-bold rounded-xl hover:bg-[#001c7d] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Your First Document</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Document</th>
                  <th className="py-4 px-6">Type</th>
                  <th className="py-4 px-6">File Size</th>
                  <th className="py-4 px-6">Uploaded Date</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="font-bold text-slate-900 truncate">{doc.title}</p>
                          <p className="text-xs text-slate-400 font-mono truncate">{doc.filename}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                        {doc.documentType || 'General'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-600 font-medium">
                      {formatFileSize(doc.fileSize)}
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-500">
                      {new Date(doc.createdAt).toLocaleDateString(undefined, {
                        dateStyle: 'medium',
                      })}
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleDownload(doc)}
                        disabled={downloadingId === doc.id}
                        title="Download Presigned File"
                        className="p-2 text-slate-600 hover:text-[#001254] hover:bg-blue-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 text-xs font-semibold"
                      >
                        {downloadingId === doc.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#001254]" />
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                        <span className="hidden sm:inline">Download</span>
                      </button>

                      <button
                        onClick={() => handleDelete(doc.id)}
                        disabled={deleteMutation.isPending}
                        title="Delete Document"
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer inline-flex items-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Upload Private Document</h3>
                  <p className="text-xs text-slate-500">Secure Encrypted Cloud Vault</p>
                </div>
              </div>
              <button
                onClick={resetForm}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{formError}</span>
                </div>
              )}

              {/* File Drop / Select Area */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Select File <span className="text-red-500">*</span>
                </label>
                <label className="border-2 border-dashed border-slate-300 hover:border-[#001254] rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-slate-50/50">
                  <Upload className="w-8 h-8 text-slate-400 mb-2" />
                  {selectedFile ? (
                    <div>
                      <p className="text-sm font-bold text-slate-900">{selectedFile.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Click or drag file here
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        PDF, DOCX, JPG, PNG up to 25MB
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                  />
                </label>
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Document Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Passport Copy 2026"
                  className="w-full px-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
                />
              </div>

              {/* Document Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Document Type
                </label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer"
                >
                  <option value="Passport">Passport</option>
                  <option value="Emirates ID">Emirates ID</option>
                  <option value="Visa">Visa / Residency Permit</option>
                  <option value="Resume / CV">Resume / CV</option>
                  <option value="Educational Certificate">Educational Certificate</option>
                  <option value="Proof of Address">Proof of Address</option>
                  <option value="Other">Other Document</option>
                </select>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Notes / Description <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Any extra context or reference details..."
                  className="w-full px-4 py-2 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadMutation.isPending}
                  className="px-5 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {uploadMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Encrypting & Uploading...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span>Upload Document</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
