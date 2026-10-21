'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import {
  useIndividuals,
  useUpdateIndividual,
  useDeleteIndividual,
} from '@/features/individuals/hooks';
import { Individual } from '@/features/individuals/api';
import { adminUpdateIndividualSchema } from '@/features/individuals/schemas';
import {
  useAdminIndividualDocuments,
  useAdminTriggerExpiryCheck,
  useAdminSendDocumentReminder,
} from '@/features/documents/hooks';
import { getAdminDocumentDownloadUrl, IndividualDocument } from '@/features/documents/api';
import { ApiError } from '@/lib/api';
import {
  Users,
  Search,
  CheckCircle2,
  Clock,
  Eye,
  Edit2,
  Trash2,
  X,
  FileText,
  Download,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  AlertTriangle,
  Loader2,
  Save,
  Send,
} from 'lucide-react';

// ----------------- DOCUMENTS MODAL -----------------
function IndividualDocumentsModal({
  individual,
  onClose,
}: {
  individual: Individual;
  onClose: () => void;
}) {
  const { data: docs = [], isLoading } = useAdminIndividualDocuments(individual.id);
  const sendReminderMutation = useAdminSendDocumentReminder();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [sendingReminderId, setSendingReminderId] = useState<string | null>(null);
  const [modalFeedback, setModalFeedback] = useState<string | null>(null);

  const handleDownload = async (doc: IndividualDocument) => {
    setDownloadingId(doc.id);
    try {
      const { downloadUrl } = await getAdminDocumentDownloadUrl(doc.id, 'INDIVIDUAL');
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.target = '_blank';
      link.download = doc.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      alert('Failed to obtain download URL');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleSendReminder = async (doc: IndividualDocument) => {
    if (!doc.expiryDate) {
      alert('This document does not have an expiration date set.');
      return;
    }
    setSendingReminderId(doc.id);
    setModalFeedback(null);
    try {
      const res = await sendReminderMutation.mutateAsync({
        id: doc.id,
        type: 'INDIVIDUAL',
      });
      setModalFeedback(`Reminder email sent to ${res.recipient}!`);
      setTimeout(() => setModalFeedback(null), 4000);
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.message ||
        err?.message ||
        (err instanceof ApiError ? err.message : 'Failed to send expiry reminder email.');
      alert(errMsg);
    } finally {
      setSendingReminderId(null);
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
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {individual.name}&apos;s Documents
              </h2>
              <p className="text-xs text-slate-500">Secure Encrypted Vault</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {modalFeedback && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{modalFeedback}</span>
            </div>
          )}

          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center">
              <Loader2 className="w-7 h-7 text-[#001254] animate-spin mb-2" />
              <p className="text-xs text-slate-500">Retrieving documents...</p>
            </div>
          ) : docs.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">No documents uploaded</p>
              <p className="text-xs text-slate-400">
                This individual has not yet submitted any files.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  className="py-3 flex items-center justify-between gap-4 hover:bg-slate-50/60 px-2 rounded-xl"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-900 truncate">{doc.title}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-semibold text-slate-600">
                          {doc.documentType || 'General'}
                        </span>
                        <span>•</span>
                        <span>{formatFileSize(doc.fileSize)}</span>
                        {doc.expiryDate && (
                          <>
                            <span>•</span>
                            <span className="font-semibold text-amber-700">
                              Exp: {new Date(doc.expiryDate).toLocaleDateString(undefined, { dateStyle: 'short' })}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleSendReminder(doc)}
                      disabled={sendingReminderId === doc.id || !doc.expiryDate}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      title={doc.expiryDate ? 'Send Expiry Notice Email to User' : 'No Expiry Date Set'}
                    >
                      {sendingReminderId === doc.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-700" />
                      ) : (
                        <Send className="w-3.5 h-3.5 text-amber-700" />
                      )}
                      <span>Send Mail</span>
                    </button>

                    <button
                      onClick={() => handleDownload(doc)}
                      disabled={downloadingId === doc.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-[#001254] rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {downloadingId === doc.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ----------------- DETAILS MODAL -----------------
function IndividualDetailsModal({
  individual,
  onClose,
}: {
  individual: Individual;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">{individual.name}</h2>
              <p className="text-xs text-slate-500">Registered Individual Account</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Verification Status
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${individual.isVerified
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
            >
              {individual.isVerified ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </>
              ) : (
                <>
                  <Clock className="w-3.5 h-3.5" /> Pending OTP
                </>
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 text-sm">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Registered Email</p>
                <p className="font-semibold text-slate-800 break-all">{individual.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Contact Phone</p>
                <p className="font-semibold text-slate-800">{individual.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <Calendar className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Registration Date</p>
                <p className="font-semibold text-slate-800">
                  {new Date(individual.createdAt).toLocaleDateString(undefined, {
                    dateStyle: 'long',
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------- EDIT MODAL -----------------
function EditIndividualModal({
  individual,
  onClose,
}: {
  individual: Individual;
  onClose: () => void;
}) {
  const updateMutation = useUpdateIndividual();
  const [name, setName] = useState(individual.name);
  const [phone, setPhone] = useState(individual.phone);
  const [email, setEmail] = useState(individual.email);
  const [isVerified, setIsVerified] = useState(individual.isVerified);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const validation = adminUpdateIndividualSchema.safeParse({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      isVerified,
    });

    if (!validation.success) {
      setErrorMsg(validation.error.issues[0]?.message || 'Invalid input');
      return;
    }

    try {
      await updateMutation.mutateAsync({
        id: individual.id,
        input: {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim().toLowerCase(),
          isVerified,
        },
      });
      onClose();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Failed to update individual record');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center">
              <Edit2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Edit Individual</h2>
              <p className="text-xs text-slate-500">{individual.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Contact Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center gap-3">
            <input
              type="checkbox"
              id="isVerifiedInd"
              checked={isVerified}
              onChange={(e) => setIsVerified(e.target.checked)}
              className="w-4 h-4 text-[#001254] rounded focus:ring-0 cursor-pointer"
            />
            <label htmlFor="isVerifiedInd" className="text-xs font-semibold text-slate-700 cursor-pointer">
              Mark Email as Verified
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="px-5 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {updateMutation.isPending ? (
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
  );
}

// ----------------- MAIN ADMIN PAGE -----------------
export default function AdminIndividualsPage() {
  const { data: individuals = [], isLoading, error } = useIndividuals();
  const deleteMutation = useDeleteIndividual();
  const triggerExpiryMutation = useAdminTriggerExpiryCheck();

  const [search, setSearch] = useState('');
  const [selectedDetails, setSelectedDetails] = useState<Individual | null>(null);
  const [editingIndividual, setEditingIndividual] = useState<Individual | null>(null);
  const [viewingDocsIndividual, setViewingDocsIndividual] = useState<Individual | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = individuals.filter((ind) => {
    const q = search.toLowerCase();
    return (
      ind.name.toLowerCase().includes(q) ||
      ind.email.toLowerCase().includes(q) ||
      ind.phone.toLowerCase().includes(q)
    );
  });

  const handleTriggerExpiryScan = async () => {
    try {
      const res = await triggerExpiryMutation.mutateAsync();
      setFeedback(
        res.sentCount > 0
          ? `Expiry check completed! Sent ${res.sentCount} reminder email(s) successfully.`
          : 'Expiry scan completed: No pending 1-month document reminders.',
      );
      setTimeout(() => setFeedback(null), 5000);
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.message ||
        err?.message ||
        'Failed to execute document expiry email scan.';
      alert(errMsg);
    }
  };

  const handleDelete = async (ind: Individual) => {
    if (!confirm(`Are you sure you want to delete ${ind.name}? This will remove all their personal document records.`)) {
      return;
    }
    try {
      await deleteMutation.mutateAsync(ind.id);
      setFeedback(`Individual ${ind.name} has been deleted.`);
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      alert('Failed to delete individual account.');
    }
  };

  return (
    <AuthGuard>
      <div className="flex h-screen bg-slate-50/60 font-poppins text-slate-800">
        <Sidebar />

        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
                  Personal Accounts
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  View, filter, edit, and safely manage all registered personal Growora accounts.
                </p>
              </div>

              {/* Actions & Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={handleTriggerExpiryScan}
                  disabled={triggerExpiryMutation.isPending}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-xs font-bold transition shadow-xs cursor-pointer disabled:opacity-50 shrink-0"
                  title="Scan all personal documents and send 1-month expiry reminder emails"
                >
                  {triggerExpiryMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <Send className="w-4 h-4 text-white" />
                  )}
                  <span>Send 1-Month Expiry Mails</span>
                </button>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, email, phone..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {feedback && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-700 text-sm animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>{feedback}</span>
              </div>
            )}

            {/* Table */}
            {isLoading ? (
              <div className="p-16 flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
                <p className="text-sm text-slate-500">Loading personal accounts...</p>
              </div>
            ) : error ? (
              <div className="p-8 bg-red-50 rounded-2xl border border-red-200 text-center space-y-2">
                <AlertTriangle className="w-8 h-8 text-red-600 mx-auto" />
                <p className="text-sm font-bold text-red-700">Failed to load personal accounts</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-3 shadow-xs">
                <Users className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">No personal accounts found</h3>
                <p className="text-xs text-slate-500">
                  {search ? 'Try clearing your search filters.' : 'No registered users yet.'}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <th className="py-4 px-6">Personal User</th>
                        <th className="py-4 px-6">Phone Number</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6">Registered On</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((ind) => (
                        <tr key={ind.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center font-bold shrink-0">
                                {ind.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="overflow-hidden">
                                <Link
                                  href={`/admin/individual/${ind.id}`}
                                  className="font-bold text-slate-900 hover:text-[#001254] hover:underline truncate block"
                                >
                                  {ind.name}
                                </Link>
                                <p className="text-xs text-slate-400 font-mono truncate">{ind.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-xs text-slate-700 font-medium">
                            {ind.phone}
                          </td>
                          <td className="py-4 px-6">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${ind.isVerified
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                                }`}
                            >
                              {ind.isVerified ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3" /> Verified
                                </>
                              ) : (
                                <>
                                  <Clock className="w-3 h-3" /> Pending OTP
                                </>
                              )}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-xs text-slate-500">
                            {new Date(ind.createdAt).toLocaleDateString(undefined, {
                              dateStyle: 'medium',
                            })}
                          </td>
                          <td className="py-4 px-6 text-right space-x-1">
                            <Link
                              href={`/admin/individual/${ind.id}`}
                              title="View Detailed Page"
                              className="p-2 text-slate-500 hover:text-[#001254] hover:bg-slate-100 rounded-lg inline-flex items-center cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => setEditingIndividual(ind)}
                              title="Edit Individual"
                              className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(ind)}
                              title="Delete Account"
                              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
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
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedDetails && (
        <IndividualDetailsModal
          individual={selectedDetails}
          onClose={() => setSelectedDetails(null)}
        />
      )}

      {editingIndividual && (
        <EditIndividualModal
          individual={editingIndividual}
          onClose={() => setEditingIndividual(null)}
        />
      )}

      {viewingDocsIndividual && (
        <IndividualDocumentsModal
          individual={viewingDocsIndividual}
          onClose={() => setViewingDocsIndividual(null)}
        />
      )}
    </AuthGuard>
  );
}
