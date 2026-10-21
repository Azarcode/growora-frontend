'use client';

import { useState, useMemo } from 'react';
import {
  useAllCompanyDocuments,
  useUploadCompanyDocument,
  useDeleteCompanyDocument,
  useDeleteEmployeeDocumentDirect,
} from '@/features/documents/hooks';
import {
  getCompanyDocumentDownloadUrl,
  getDirectEmployeeDocumentDownloadUrl,
} from '@/features/documents/api';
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
  FileCheck,
  Search,
  Building2,
  Users,
} from 'lucide-react';

type DocumentFilterTab = 'ALL' | 'COMPANY' | 'EMPLOYEE';

interface AggregatedDocumentItem {
  id: string;
  sourceType: 'COMPANY' | 'EMPLOYEE';
  title: string;
  filename: string;
  fileSize: number;
  mimeType: string;
  documentType?: string | null;
  createdAt: string;
  employeeName?: string | null;
  employeeId?: string | null;
}

export default function CompanyDocumentsPage() {
  const { data, isLoading, error } = useAllCompanyDocuments();
  const uploadCompanyMutation = useUploadCompanyDocument();
  const deleteCompanyDocMutation = useDeleteCompanyDocument();
  const deleteEmployeeDocMutation = useDeleteEmployeeDocumentDirect();

  // Search & Filter Tabs
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState<DocumentFilterTab>('ALL');

  // Modal / Form state for uploading Company Document
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [documentType, setDocumentType] = useState('Trade License');
  const [formError, setFormError] = useState<string | null>(null);

  // Download / Action States
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Aggregate company and Employeedocuments
  const allDocuments: AggregatedDocumentItem[] = useMemo(() => {
    if (!data) return [];
    const companyDocs: AggregatedDocumentItem[] = (data.companyDocuments || []).map((doc) => ({
      id: doc.id,
      sourceType: 'COMPANY',
      title: doc.title,
      filename: doc.filename,
      fileSize: doc.fileSize,
      mimeType: doc.mimeType,
      documentType: doc.documentType || 'Corporate Document',
      createdAt: doc.createdAt,
    }));

    const employeeDocs: AggregatedDocumentItem[] = (data.employeeDocuments || []).map((doc) => ({
      id: doc.id,
      sourceType: 'EMPLOYEE',
      title: doc.title,
      filename: doc.filename,
      fileSize: doc.fileSize,
      mimeType: doc.mimeType,
      documentType: doc.documentType || 'EmployeeDocument',
      createdAt: doc.createdAt,
      employeeName: doc.employee?.name || 'Staff Member',
      employeeId: doc.employeeId,
    }));

    // Sort descending by created date
    return [...companyDocs, ...employeeDocs].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [data]);

  // Filtered list
  const filteredDocuments = useMemo(() => {
    return allDocuments.filter((doc) => {
      // Tab filter
      if (filterTab === 'COMPANY' && doc.sourceType !== 'COMPANY') return false;
      if (filterTab === 'EMPLOYEE' && doc.sourceType !== 'EMPLOYEE') return false;

      // Query filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.filename.toLowerCase().includes(q) ||
        (doc.documentType && doc.documentType.toLowerCase().includes(q)) ||
        (doc.employeeName && doc.employeeName.toLowerCase().includes(q))
      );
    });
  }, [allDocuments, filterTab, searchQuery]);

  const resetForm = () => {
    setSelectedFile(null);
    setTitle('');
    setDescription('');
    setDocumentType('Trade License');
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
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
      setFormError(null);
    }
  };

  const handleUploadCompanyDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadCompanyMutation.isPending) return;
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
      await uploadCompanyMutation.mutateAsync(formData);
      setFeedbackMsg('Company document uploaded securely to your private vault!');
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

  const handleDownload = async (doc: AggregatedDocumentItem) => {
    setDownloadingId(doc.id);
    setActionError(null);
    try {
      let downloadUrl = '';
      if (doc.sourceType === 'COMPANY') {
        const res = await getCompanyDocumentDownloadUrl(doc.id);
        downloadUrl = res.downloadUrl;
      } else {
        const res = await getDirectEmployeeDocumentDownloadUrl(doc.id);
        downloadUrl = res.downloadUrl;
      }
      window.open(downloadUrl, '_blank', 'noopener,noreferrer');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setActionError(err.message);
      } else {
        setActionError('Failed to retrieve secure presigned download link.');
      }
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (doc: AggregatedDocumentItem) => {
    if (deleteCompanyDocMutation.isPending || deleteEmployeeDocMutation.isPending) return;
    if (
      !confirm(
        `Are you sure you want to permanently delete "${doc.title}" from your private vault?`,
      )
    ) {
      return;
    }

    setActionError(null);
    try {
      if (doc.sourceType === 'COMPANY') {
        await deleteCompanyDocMutation.mutateAsync(doc.id);
      } else {
        await deleteEmployeeDocMutation.mutateAsync(doc.id);
      }
      setFeedbackMsg(`Document "${doc.title}" deleted successfully.`);
      setTimeout(() => setFeedbackMsg(null), 3000);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setActionError(err.message);
      } else {
        setActionError('Failed to delete document from storage.');
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const companyDocsCount = data?.companyDocuments?.length || 0;
  const employeeDocsCount = data?.employeeDocuments?.length || 0;

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
            Document Repository
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Aggregated corporate documents and verified company records stored securely in your private vault.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white text-xs font-bold rounded-xl shadow-md shadow-[#001254]/20 transition-all cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Company Document</span>
        </button>
      </div>

      {/* Global Alerts */}
      {feedbackMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs sm:text-sm animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {actionError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-800 text-xs sm:text-sm animate-in fade-in">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Tab Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200/80 self-start">
          <button
            onClick={() => setFilterTab('ALL')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${filterTab === 'ALL'
              ? 'bg-white text-[#001254] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            All Documents ({allDocuments.length})
          </button>
          <button
            onClick={() => setFilterTab('COMPANY')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${filterTab === 'COMPANY'
              ? 'bg-white text-[#001254] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Company ({companyDocsCount})</span>
          </button>
          <button
            onClick={() => setFilterTab('EMPLOYEE')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${filterTab === 'EMPLOYEE'
              ? 'bg-white text-[#001254] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Employee({employeeDocsCount})</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents or staff..."
            className="w-full pl-10 pr-4 py-2 bg-white text-slate-900 rounded-xl text-xs border border-slate-200 focus:border-[#001254] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="p-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
          <p className="text-xs text-slate-500">Loading company & Employeedocuments from storage...</p>
        </div>
      ) : error ? (
        <div className="p-8 bg-red-50 rounded-2xl border border-red-200 text-center space-y-2">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="text-sm font-bold text-red-700">Failed to load repository documents</p>
        </div>
      ) : allDocuments.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 bg-blue-50 text-[#001254] rounded-2xl flex items-center justify-center mx-auto">
            <FileCheck className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h3 className="text-base font-bold text-slate-900">No documents in your repository</h3>
            <p className="text-xs text-slate-500">
              Upload corporate files (Trade License, MOA) or enroll employees from the Employee page to populate your records.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] text-white text-xs font-bold rounded-xl hover:bg-[#001c7d] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Company Document</span>
          </button>
        </div>
      ) : filteredDocuments.length === 0 ? (
        /* Filter Empty State */
        <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center space-y-2 shadow-xs text-slate-500">
          <Search className="w-8 h-8 mx-auto text-slate-300" />
          <p className="text-sm font-bold text-slate-700">No documents match your filter</p>
          <p className="text-xs">Try adjusting your search query or switching tabs.</p>
        </div>
      ) : (
        /* Aggregated Documents Table */
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-6">Document Details</th>
                  <th className="py-3.5 px-6">Category / Type</th>
                  <th className="py-3.5 px-6">Associated Entity</th>
                  <th className="py-3.5 px-6">File Size</th>
                  <th className="py-3.5 px-6">Uploaded Date</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocuments.map((doc) => (
                  <tr key={`${doc.sourceType}-${doc.id}`} className="hover:bg-slate-50/50 transition-colors group">
                    {/* Document Details */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${doc.sourceType === 'COMPANY'
                            ? 'bg-blue-50 text-[#001254]'
                            : 'bg-emerald-50 text-emerald-700'
                            }`}
                        >
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="font-bold text-slate-900 group-hover:text-[#001254] transition-colors truncate">
                            {doc.title}
                          </p>
                          <p className="text-[11px] text-slate-400 font-mono truncate">
                            {doc.filename}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category / Document Type */}
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {doc.documentType || 'Official'}
                      </span>
                    </td>

                    {/* Associated Entity */}
                    <td className="py-4 px-6">
                      {doc.sourceType === 'COMPANY' ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#001254]">
                          <Building2 className="w-3.5 h-3.5 text-blue-600" />
                          <span>Company File</span>
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
                          <Users className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="truncate max-w-[150px]">{doc.employeeName}</span>
                        </div>
                      )}
                    </td>

                    {/* File Size */}
                    <td className="py-4 px-6 text-slate-600 font-medium">
                      {formatFileSize(doc.fileSize)}
                    </td>

                    {/* Upload Date */}
                    <td className="py-4 px-6 text-slate-500">
                      {new Date(doc.createdAt).toLocaleDateString(undefined, {
                        dateStyle: 'medium',
                      })}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleDownload(doc)}
                        disabled={downloadingId === doc.id}
                        title="Download / View securely via Presigned URL"
                        className="p-2 text-slate-600 hover:text-[#001254] hover:bg-blue-50 rounded-xl transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 font-semibold"
                      >
                        {downloadingId === doc.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#001254]" />
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                        <span className="hidden sm:inline">View / Download</span>
                      </button>

                      <button
                        onClick={() => handleDelete(doc)}
                        disabled={deleteCompanyDocMutation.isPending || deleteEmployeeDocMutation.isPending}
                        title="Delete Document"
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer inline-flex items-center"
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

      {/* Upload Company Document Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Upload Corporate Document</h3>
                  <p className="text-xs text-slate-500">Private Encrypted Cloud Storage</p>
                </div>
              </div>
              <button
                onClick={resetForm}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadCompanyDoc} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{formError}</span>
                </div>
              )}

              {/* File Select */}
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
                        Click or drag document here
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        PDF, JPG, JPEG, PNG up to 25MB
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
                  placeholder="e.g. Trade License 2026-2027"
                  className="w-full px-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
                />
              </div>

              {/* Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Document Category
                </label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer"
                >
                  <option value="Trade License">Trade License</option>
                  <option value="MOA / AOA">Memorandum of Association (MOA)</option>
                  <option value="Establishment Card">Establishment Card</option>
                  <option value="Certificate of Incorporation">Certificate of Incorporation</option>
                  <option value="Tax Certificate">VAT / Corporate Tax Certificate</option>
                  <option value="Tenancy Contract (Ejari)">Tenancy Contract (Ejari)</option>
                  <option value="Board Resolution">Board Resolution</option>
                  <option value="Other">Other Corporate Record</option>
                </select>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Notes <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Issue date, renewal date, or reference notes..."
                  className="w-full px-4 py-2 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none resize-none"
                />
              </div>

              {/* Actions */}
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
                  disabled={uploadCompanyMutation.isPending}
                  className="px-5 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {uploadCompanyMutation.isPending ? (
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
