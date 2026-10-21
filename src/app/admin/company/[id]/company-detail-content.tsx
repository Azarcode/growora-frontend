'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import { useCompany } from '@/features/companies/hooks';
import {
  useAdminCompanyDocuments,
  useAdminUpdateDocument,
  useAdminTriggerExpiryCheck,
  useAdminSendDocumentReminder,
} from '@/features/documents/hooks';
import {
  getAdminDocumentDownloadUrl,
  CompanyDocument,
  EmployeeDocument,
} from '@/features/documents/api';
import { ApiError } from '@/lib/api';
import {
  Building2,
  Users,
  FileText,
  Download,
  Calendar,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Loader2,
  Edit3,
  X,
  BellRing,
  Check,
  Send,
  AlertCircle,
} from 'lucide-react';

interface EditModalState {
  isOpen: boolean;
  docId: string;
  docTitle: string;
  docDescription: string;
  docExpiryDate: string;
  docType: 'COMPANY' | 'EMPLOYEE';
  originalFileName: string;
}

interface AdminCompanyDetailContentProps {
  companyId: string;
}

export function AdminCompanyDetailContent({ companyId }: AdminCompanyDetailContentProps) {
  const router = useRouter();

  // Data queries
  const { data: company, isLoading: isLoadingCompany } = useCompany(companyId);
  const {
    data: docData,
    isLoading: isLoadingDocs,
    refetch: refetchDocs,
  } = useAdminCompanyDocuments(companyId);

  // Mutations
  const updateDocMutation = useAdminUpdateDocument();
  const triggerExpiryMutation = useAdminTriggerExpiryCheck();
  const sendReminderMutation = useAdminSendDocumentReminder();

  // Local state
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [sendingReminderId, setSendingReminderId] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<'ALL' | 'COMPANY' | 'EMPLOYEE' | 'EXPIRING'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(
    null,
  );

  const handleSendReminder = async (
    docId: string,
    docName: string,
    expiryDate: string | null | undefined,
    type: 'COMPANY' | 'EMPLOYEE',
  ) => {
    if (!expiryDate) {
      showToast('This document does not have an expiration date set.', 'error');
      return;
    }

    setSendingReminderId(docId);
    try {
      const res = await sendReminderMutation.mutateAsync({
        id: docId,
        type,
      });
      showToast(
        `Compliance reminder email sent to ${res.recipient} for "${docName}"!`,
        'success',
      );
      refetchDocs();
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.message ||
        err?.message ||
        (err instanceof ApiError ? err.message : 'Failed to send compliance reminder email.');
      showToast(errMsg, 'error');
    } finally {
      setSendingReminderId(null);
    }
  };

  // Edit metadata modal state
  const [editModal, setEditModal] = useState<EditModalState>({
    isOpen: false,
    docId: '',
    docTitle: '',
    docDescription: '',
    docExpiryDate: '',
    docType: 'COMPANY',
    originalFileName: '',
  });

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 5000);
  };

  const companyDocs = (docData?.companyDocuments || []) as CompanyDocument[];
  const employeeDocs = (docData?.employeeDocuments || []) as EmployeeDocument[];

  // Compute unified document list
  const allDocs = useMemo(() => {
    const list: Array<{
      id: string;
      name: string;
      fileName: string;
      fileSize: number;
      mimeType: string;
      description?: string | null;
      expiryDate?: string | null;
      expiryReminderSent?: boolean;
      createdAt: string;
      type: 'COMPANY' | 'EMPLOYEE';
      employeeName?: string;
    }> = [];

    companyDocs.forEach((doc) => {
      list.push({
        id: doc.id,
        name: doc.name || doc.title || 'Untitled Document',
        fileName: doc.fileName || doc.filename || 'document',
        fileSize: doc.fileSize,
        mimeType: doc.mimeType,
        description: doc.description,
        expiryDate: doc.expiryDate,
        expiryReminderSent: doc.expiryReminderSent,
        createdAt: doc.createdAt,
        type: 'COMPANY',
      });
    });

    employeeDocs.forEach((doc) => {
      const empName = doc.Employee?.name || doc.employee?.name || 'Staff Member';
      list.push({
        id: doc.id,
        name: doc.name || doc.title || 'Untitled Document',
        fileName: doc.fileName || doc.filename || 'document',
        fileSize: doc.fileSize,
        mimeType: doc.mimeType,
        description: doc.description,
        expiryDate: doc.expiryDate,
        expiryReminderSent: doc.expiryReminderSent,
        createdAt: doc.createdAt,
        type: 'EMPLOYEE',
        employeeName: empName,
      });
    });

    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [companyDocs, employeeDocs]);

  // Statistics
  const now = new Date();
  const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  const stats = useMemo(() => {
    let expired = 0;
    let expiringSoon = 0;
    let active = 0;
    let noExpiry = 0;

    allDocs.forEach((doc) => {
      if (!doc.expiryDate) {
        noExpiry++;
        return;
      }
      const exp = new Date(doc.expiryDate);
      if (exp < now) {
        expired++;
      } else if (exp <= thirtyDaysLater) {
        expiringSoon++;
      } else {
        active++;
      }
    });

    return { total: allDocs.length, expired, expiringSoon, active, noExpiry };
  }, [allDocs]);

  // Filtered documents
  const filteredDocs = useMemo(() => {
    return allDocs.filter((doc) => {
      // Tab filter
      if (filterTab === 'COMPANY' && doc.type !== 'COMPANY') return false;
      if (filterTab === 'EMPLOYEE' && doc.type !== 'EMPLOYEE') return false;
      if (filterTab === 'EXPIRING') {
        if (!doc.expiryDate) return false;
        const exp = new Date(doc.expiryDate);
        if (exp > thirtyDaysLater) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = doc.name.toLowerCase().includes(query);
        const matchesFileName = doc.fileName.toLowerCase().includes(query);
        const matchesDesc = doc.description?.toLowerCase().includes(query) ?? false;
        const matchesEmp = doc.employeeName?.toLowerCase().includes(query) ?? false;
        return matchesName || matchesFileName || matchesDesc || matchesEmp;
      }

      return true;
    });
  }, [allDocs, filterTab, searchQuery]);

  // Download document handler
  const handleDownload = async (
    id: string,
    type: 'COMPANY' | 'EMPLOYEE',
    fileName: string,
  ) => {
    setDownloadingId(id);
    try {
      const res = await getAdminDocumentDownloadUrl(id, type);
      const link = document.createElement('a');
      link.href = res.downloadUrl;
      link.target = '_blank';
      link.download = fileName || res.filename || 'document';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      showToast('Failed to retrieve document secure download link', 'error');
    } finally {
      setDownloadingId(null);
    }
  };

  // Open Edit Modal
  const handleOpenEdit = (doc: {
    id: string;
    name: string;
    description?: string | null;
    expiryDate?: string | null;
    type: 'COMPANY' | 'EMPLOYEE';
    fileName: string;
  }) => {
    const formattedExpiry = doc.expiryDate
      ? new Date(doc.expiryDate).toISOString().split('T')[0]
      : '';

    setEditModal({
      isOpen: true,
      docId: doc.id,
      docTitle: doc.name,
      docDescription: doc.description || '',
      docExpiryDate: formattedExpiry,
      docType: doc.type,
      originalFileName: doc.fileName,
    });
  };

  // Submit Edit Modal
  const handleSaveMetadata = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editModal.docTitle.trim()) {
      showToast('Document title is required', 'error');
      return;
    }

    try {
      await updateDocMutation.mutateAsync({
        id: editModal.docId,
        data: {
          type: editModal.docType,
          title: editModal.docTitle.trim(),
          description: editModal.docDescription.trim() || undefined,
          expiryDate: editModal.docExpiryDate ? editModal.docExpiryDate : null,
        },
      });

      showToast('Document details and expiry updated successfully!');
      setEditModal((prev) => ({ ...prev, isOpen: false }));
      refetchDocs();
    } catch {
      showToast('Failed to save document details', 'error');
    }
  };

  // Trigger Expiry Audit Check
  const handleTriggerAudit = async () => {
    try {
      const res = await triggerExpiryMutation.mutateAsync();
      showToast(
        `Expiry audit executed! Sent ${res.sentCount} automated 1-month reminder email(s).`,
      );
      refetchDocs();
    } catch {
      showToast('Failed to execute expiry notification audit', 'error');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getExpiryStatus = (expiryDate?: string | null) => {
    if (!expiryDate) {
      return {
        label: 'No Expiry Set',
        color: 'bg-slate-100 text-slate-600 border-slate-200',
        badge: null,
      };
    }
    const exp = new Date(expiryDate);
    const diffDays = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        label: `Expired (${Math.abs(diffDays)}d ago)`,
        color: 'bg-red-50 text-red-700 border-red-200 font-semibold',
        badge: 'expired',
      };
    }
    if (diffDays <= 30) {
      return {
        label: `Expiring in ${diffDays} day${diffDays === 1 ? '' : 's'}`,
        color: 'bg-amber-50 text-amber-800 border-amber-300 font-semibold animate-pulse',
        badge: 'expiring',
      };
    }
    return {
      label: `Expires on ${exp.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}`,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      badge: 'active',
    };
  };

  return (
    <AuthGuard>
      <div className="flex h-screen bg-[#f8fafc] text-slate-800">
        <Sidebar />

        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
            {/* Top Navigation Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Link
                  href="/admin/company"
                  className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-[#001254] transition shadow-2xs"
                  title="Back to Companies"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Company Profile & Document Vault
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs font-mono text-[#001254] bg-blue-50 px-2 py-0.5 rounded-md">
                      ID: {companyId.slice(0, 8)}...
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight flex items-center gap-3 mt-1">
                    {company?.name || 'Company Details'}
                    {company?.isVerified ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                        <Clock className="w-3.5 h-3.5" /> Pending Verification
                      </span>
                    )}
                  </h1>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleTriggerAudit}
                  disabled={triggerExpiryMutation.isPending}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#001254] text-xs font-bold transition shadow-2xs cursor-pointer disabled:opacity-50"
                  title="Run 1-month expiry reminder email scan now"
                >
                  {triggerExpiryMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#001254]" />
                  ) : (
                    <Send className="w-4 h-4 text-[#001254]" />
                  )}
                  <span>Run Expiry Mail Audit</span>
                </button>
              </div>
            </div>

            {/* Toast feedback */}
            {toastMessage && (
              <div
                className={`p-4 rounded-2xl border flex items-center gap-3 text-sm animate-in fade-in ${
                  toastMessage.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {toastMessage.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                )}
                <span>{toastMessage.text}</span>
              </div>
            )}

            {/* Company Info Card */}
            {isLoadingCompany ? (
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 flex items-center justify-center">
                <Loader2 className="w-7 h-7 text-[#001254] animate-spin" />
              </div>
            ) : company ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Official Registered Email
                      </p>
                      <p className="font-semibold text-slate-900 text-sm truncate mt-0.5">
                        {company.email}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Receives 1-month automated email compliance alerts
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Contact Phone
                      </p>
                      <p className="font-semibold text-slate-900 text-sm mt-0.5">
                        {company.phone || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  {/* Emirate & Office */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Emirate & Location
                      </p>
                      <p className="font-semibold text-slate-900 text-sm mt-0.5">
                        {company.emirate || 'United Arab Emirates'}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {company.address || 'Address not registered'}
                      </p>
                    </div>
                  </div>

                  {/* Staff & Registration */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Registered Team
                      </p>
                      <p className="font-semibold text-slate-900 text-sm mt-0.5">
                        {company.totalEmployees ?? (company._count?.employees || 0)} Employees
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Member since {new Date(company.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Total Vault Files
                </p>
                <p className="text-2xl font-black text-[#001254] mt-1">{stats.total}</p>
                <p className="text-xs text-slate-400 mt-1">Corporate + Staff docs</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Active & Valid
                </p>
                <p className="text-2xl font-black text-emerald-600 mt-1">{stats.active}</p>
                <p className="text-xs text-slate-400 mt-1">Beyond 30-day window</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Expiring in &le;30 Days
                </p>
                <p className="text-2xl font-black text-amber-600 mt-1">{stats.expiringSoon}</p>
                <p className="text-xs text-amber-700 mt-1">Eligible for 1-month alert</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Expired Documents
                </p>
                <p className="text-2xl font-black text-red-600 mt-1">{stats.expired}</p>
                <p className="text-xs text-slate-400 mt-1">Requires renewal</p>
              </div>
            </div>

            {/* Expiring Soon Notice Banner if any */}
            {stats.expiringSoon > 0 && (
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <BellRing className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-amber-900">
                      {stats.expiringSoon} document{stats.expiringSoon > 1 ? 's are' : ' is'} expiring
                      within 30 days!
                    </h4>
                    <p className="text-xs text-amber-700 mt-0.5">
                      Growora automatically dispatches a detailed notification email to{' '}
                      <strong>{company?.email}</strong> one month prior to expiry.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setFilterTab('EXPIRING')}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold cursor-pointer shrink-0"
                >
                  View Expiring Docs
                </button>
              </div>
            )}

            {/* Document Showcase Header & Controls */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs border-slate-200/80 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#001254]">
                    Comprehensive Document Showcase
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Inspect each document, configure official expiry dates, and add compliance descriptions.
                  </p>
                </div>

                {/* Filter and search */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                    <button
                      onClick={() => setFilterTab('ALL')}
                      className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                        filterTab === 'ALL'
                          ? 'bg-white text-[#001254] shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      All ({allDocs.length})
                    </button>
                    <button
                      onClick={() => setFilterTab('COMPANY')}
                      className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                        filterTab === 'COMPANY'
                          ? 'bg-white text-[#001254] shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Company ({companyDocs.length})
                    </button>
                    <button
                      onClick={() => setFilterTab('EMPLOYEE')}
                      className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                        filterTab === 'EMPLOYEE'
                          ? 'bg-white text-[#001254] shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Staff ({employeeDocs.length})
                    </button>
                    <button
                      onClick={() => setFilterTab('EXPIRING')}
                      className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                        filterTab === 'EXPIRING'
                          ? 'bg-amber-100 text-amber-900 shadow-2xs font-bold'
                          : 'text-amber-800 hover:text-amber-900'
                      }`}
                    >
                      Expiring Soon ({stats.expiringSoon})
                    </button>
                  </div>

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search documents..."
                    className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#001254] w-48"
                  />
                </div>
              </div>

              {/* Document List / Grid */}
              <div className="p-6">
                {isLoadingDocs ? (
                  <div className="py-16 flex flex-col items-center justify-center">
                    <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-2" />
                    <p className="text-xs text-slate-500 font-medium">Retrieving document vault...</p>
                  </div>
                ) : filteredDocs.length === 0 ? (
                  <div className="py-14 text-center space-y-3">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto" />
                    <h4 className="text-base font-bold text-slate-700">No documents found</h4>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      {searchQuery
                        ? 'No files matching your search query. Try clearing the search.'
                        : 'No documents have been uploaded to this vault yet.'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredDocs.map((doc) => {
                      const expStatus = getExpiryStatus(doc.expiryDate);

                      return (
                        <div
                          key={doc.id}
                          className="p-5 rounded-2xl border border-slate-200/90 hover:border-slate-300 bg-white hover:shadow-xs transition flex flex-col justify-between gap-4"
                        >
                          {/* Card Top */}
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                                    doc.type === 'COMPANY'
                                      ? 'bg-blue-50 text-[#001254]'
                                      : 'bg-emerald-50 text-emerald-700'
                                  }`}
                                >
                                  {doc.type === 'COMPANY' ? (
                                    <Building2 className="w-5 h-5" />
                                  ) : (
                                    <Users className="w-5 h-5" />
                                  )}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                                        doc.type === 'COMPANY'
                                          ? 'bg-blue-50 text-[#001254] border border-blue-100'
                                          : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                                      }`}
                                    >
                                      {doc.type === 'COMPANY' ? 'Corporate Record' : 'Staff Document'}
                                    </span>
                                    {doc.employeeName && (
                                      <span className="text-xs font-semibold text-slate-700 truncate max-w-[150px]">
                                        • {doc.employeeName}
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="font-bold text-slate-900 text-sm mt-1 truncate max-w-xs">
                                    {doc.name}
                                  </h4>
                                </div>
                              </div>

                              {/* Expiry Pill */}
                              <span
                                className={`text-[11px] px-2.5 py-1 rounded-full border shrink-0 ${expStatus.color}`}
                              >
                                {expStatus.label}
                              </span>
                            </div>

                            {/* Description or Notes */}
                            <div className="bg-slate-50/70 p-3 rounded-xl border border-slate-100 text-xs">
                              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                                Description / Notes:
                              </p>
                              <p className="text-slate-700 line-clamp-2">
                                {doc.description || (
                                  <span className="text-slate-400 italic">
                                    No description provided. Click &quot;Edit Details&quot; to add notes.
                                  </span>
                                )}
                              </p>
                            </div>

                            {/* File Meta */}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                              <span className="truncate max-w-[160px] font-mono text-slate-600">
                                {doc.fileName}
                              </span>
                              <span>•</span>
                              <span>{formatFileSize(doc.fileSize)}</span>
                              <span>•</span>
                              <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                              {doc.expiryReminderSent && (
                                <>
                                  <span>•</span>
                                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                                    <Check className="w-3 h-3" /> 1-Mo Mail Sent
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Card Actions */}
                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                            <button
                              onClick={() => handleOpenEdit(doc)}
                              className="px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-[#001254] text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                              <span>Edit Details & Expiry</span>
                            </button>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleSendReminder(doc.id, doc.name, doc.expiryDate, doc.type)}
                                disabled={sendingReminderId === doc.id || !doc.expiryDate}
                                className="px-3 py-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                title={doc.expiryDate ? 'Send Compliance Expiry Notice Email to Company' : 'Set Expiry Date First'}
                              >
                                {sendingReminderId === doc.id ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-700" />
                                ) : (
                                  <Send className="w-3.5 h-3.5 text-amber-700" />
                                )}
                                <span>Send Mail</span>
                              </button>

                              <button
                                onClick={() => handleDownload(doc.id, doc.type, doc.fileName)}
                                disabled={downloadingId === doc.id}
                                className="px-3.5 py-1.5 bg-[#001254] hover:bg-[#001254]/90 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                              >
                                {downloadingId === doc.id ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Download className="w-3.5 h-3.5" />
                                )}
                                <span>View / Download</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Employee Directory Section */}
            {company?.employees && company.employees.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#001254]">
                      Registered Staff Directory ({company.employees.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Employees registered under this company and their uploaded documents.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                  {company.employees.map((emp) => (
                    <div
                      key={emp.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                          {emp.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{emp.name}</p>
                          <p className="text-xs text-slate-400">
                            {emp.position || 'Employee'} • {emp.email || 'No email'} • {emp.phone || 'No phone'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2.5 py-1 rounded-lg">
                          {emp._count?.documents || 0} Documents
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* EDIT METADATA & EXPIRY DATE MODAL */}
      {editModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Configure Document Details</h3>
                  <p className="text-xs text-slate-500">
                    Set title, description, and automated 1-month expiry reminder
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditModal((prev) => ({ ...prev, isOpen: false }))}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMetadata} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Document Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editModal.docTitle}
                  onChange={(e) =>
                    setEditModal((prev) => ({ ...prev, docTitle: e.target.value }))
                  }
                  placeholder="e.g. Trade License 2026, Establishment Card"
                  className="w-full px-3.5 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Expiry Date (YYYY-MM-DD)
                </label>
                <input
                  type="date"
                  value={editModal.docExpiryDate}
                  onChange={(e) =>
                    setEditModal((prev) => ({ ...prev, docExpiryDate: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer"
                />
                <div className="flex items-center justify-between mt-1 text-[11px] text-slate-400">
                  <span>Leave blank if this document does not expire</span>
                  {editModal.docExpiryDate && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditModal((prev) => ({ ...prev, docExpiryDate: '' }))
                      }
                      className="text-red-600 hover:underline cursor-pointer font-semibold"
                    >
                      Clear Date
                    </button>
                  )}
                </div>
              </div>

              {/* Automated reminder helper */}
              <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-100 flex items-start gap-2.5 text-xs text-blue-900">
                <BellRing className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Automated Reminder:</strong> Exactly 1 month prior to this expiry date, Growora
                  will dispatch an automated email notification to{' '}
                  <strong>{company?.email}</strong> informing them that &quot;{editModal.docTitle || 'this document'}&quot; is scheduled to expire.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Description / Compliance Notes
                </label>
                <textarea
                  rows={3}
                  value={editModal.docDescription}
                  onChange={(e) =>
                    setEditModal((prev) => ({ ...prev, docDescription: e.target.value }))
                  }
                  placeholder="Add administrative notes, registration number, or verification instructions..."
                  className="w-full px-3.5 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditModal((prev) => ({ ...prev, isOpen: false }))}
                  className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateDocMutation.isPending}
                  className="px-5 py-2.5 text-xs font-bold bg-[#001254] hover:bg-[#001254]/90 text-white rounded-xl transition shadow-xs cursor-pointer inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {updateDocMutation.isPending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AuthGuard>
  );
}
