'use client';

import { useState, useMemo } from 'react';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import {
  useConsultations,
  useUpdateConsultationStatus,
  useDeleteConsultation,
} from '@/features/consultation/hooks';
import { ConsultationRecord } from '@/features/consultation/types';
import {
  MessageSquareText,
  Search,
  Mail,
  Phone,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Eye,
  X,
  ExternalLink,
  MessageCircle,
  Copy,
  Check,
  Filter,
  RefreshCw,
  User,
} from 'lucide-react';

export default function AdminEnquiriesPage() {
  const { data: enquiries = [], isLoading, refetch, isRefetching } = useConsultations();
  const { mutate: updateStatus, isPending: isUpdatingStatus } = useUpdateConsultationStatus();
  const { mutate: deleteEnquiry, isPending: isDeleting } = useDeleteConsultation();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedEnquiry, setSelectedEnquiry] = useState<ConsultationRecord | null>(null);
  const [enquiryToDelete, setEnquiryToDelete] = useState<ConsultationRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = enquiries.length;
    const pending = enquiries.filter((e) => (e.status || 'PENDING') === 'PENDING').length;
    const contacted = enquiries.filter((e) => e.status === 'CONTACTED').length;
    const completed = enquiries.filter((e) => e.status === 'COMPLETED').length;
    return { total, pending, contacted, completed };
  }, [enquiries]);

  // Filtered list
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesSearch =
        item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.phoneNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.message.toLowerCase().includes(searchQuery.toLowerCase());

      const currentStatus = item.status || 'PENDING';
      const matchesStatus =
        statusFilter === 'ALL' ? true : currentStatus.toUpperCase() === statusFilter.toUpperCase();

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, searchQuery, statusFilter]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    // 1. Immediately update local modal state if currently viewing this item
    setSelectedEnquiry((prev) =>
      prev && prev.id === id ? { ...prev, status: newStatus } : prev,
    );

    // 2. Trigger optimistic TanStack Query cache mutation instantly
    updateStatus({ id, status: newStatus });
  };

  const getCleanPhoneForWhatsApp = (phone: string) => {
    return phone.replace(/[^0-9]/g, '');
  };

  const getStatusBadge = (status: string) => {
    const s = (status || 'PENDING').toUpperCase();
    switch (s) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Pending Review
          </span>
        );
      case 'CONTACTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Contacted
          </span>
        );
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            In Progress
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            {status}
          </span>
        );
    }
  };

  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-slate-50 font-poppins selection:bg-[#001254] selection:text-white">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-9 h-9 rounded-xl bg-[#001254] text-white flex items-center justify-center shadow-sm">
                  <MessageSquareText className="w-5 h-5" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Quick Enquiries
                </h1>
              </div>
              <p className="text-sm text-slate-500">
                Manage consultation and business setup requests submitted through the public portal.
              </p>
            </div>

            <button
              onClick={() => refetch()}
              disabled={isRefetching}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-semibold shadow-xs hover:shadow-sm transition-all cursor-pointer self-start sm:self-auto"
            >
              <RefreshCw className={`w-4 h-4 ${isRefetching ? 'animate-spin text-[#001254]' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Enquiries</p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{stats.total}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-amber-200/80 bg-amber-50/20 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Pending Review</p>
              <p className="text-2xl sm:text-3xl font-black text-amber-700 mt-1">{stats.pending}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-blue-200/80 bg-blue-50/20 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Contacted</p>
              <p className="text-2xl sm:text-3xl font-black text-blue-700 mt-1">{stats.contacted}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 bg-emerald-50/20 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Completed</p>
              <p className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1">{stats.completed}</p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs mb-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by name, email, phone, or requirements..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:bg-white transition-all"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 shrink-0">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#001254] cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="CONTACTED">Contacted</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
          </div>

          {/* Table / List View */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            {isLoading ? (
              <div className="py-20 text-center">
                <div className="w-8 h-8 border-3 border-[#001254]/20 border-t-[#001254] rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-500">Loading consultation enquiries...</p>
              </div>
            ) : filteredEnquiries.length === 0 ? (
              <div className="py-20 text-center max-w-md mx-auto px-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                  <MessageSquareText className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-slate-800">No Enquiries Found</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {searchQuery || statusFilter !== 'ALL'
                    ? 'No consultation records match your search or filter criteria.'
                    : 'Consultation requests submitted by prospects on the website will appear here in real-time.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-4 sm:px-6">Prospect Name</th>
                      <th className="py-3.5 px-4">Contact Info</th>
                      <th className="py-3.5 px-4">Requirement Preview</th>
                      <th className="py-3.5 px-4">Status (Click to Change)</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredEnquiries.map((enquiry) => (
                      <tr
                        key={enquiry.id}
                        className="hover:bg-blue-50/20 transition-colors group"
                      >
                        {/* Prospect */}
                        <td className="py-4 px-4 sm:px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#001254]/10 text-[#001254] font-bold text-sm flex items-center justify-center shrink-0">
                              {enquiry.fullName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 leading-snug">
                                {enquiry.fullName}
                              </p>
                              <span className="text-[11px] text-slate-400">ID: {enquiry.id.slice(0, 8)}...</span>
                            </div>
                          </div>
                        </td>

                        {/* Contact info */}
                        <td className="py-4 px-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-xs text-slate-700">
                              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <a
                                href={`mailto:${enquiry.email}`}
                                className="hover:text-[#001254] hover:underline"
                              >
                                {enquiry.email}
                              </a>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-700">
                              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <a
                                href={`tel:${enquiry.phoneNumber}`}
                                className="hover:text-[#001254] hover:underline"
                              >
                                {enquiry.phoneNumber}
                              </a>
                            </div>
                          </div>
                        </td>

                        {/* Message Preview */}
                        <td className="py-4 px-4 max-w-xs">
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {enquiry.message}
                          </p>
                        </td>

                        {/* Status Select Directly In Row (Instant Frontend Update) */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <select
                            value={(enquiry.status || 'PENDING').toUpperCase()}
                            onChange={(e) => handleStatusChange(enquiry.id, e.target.value)}
                            className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#001254] cursor-pointer shadow-2xs transition-all ${
                              (enquiry.status || 'PENDING').toUpperCase() === 'PENDING'
                                ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100/50'
                                : (enquiry.status || '').toUpperCase() === 'CONTACTED'
                                ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100/50'
                                : (enquiry.status || '').toUpperCase() === 'IN_PROGRESS'
                                ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100/50'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100/50'
                            }`}
                          >
                            <option value="PENDING">Pending Review</option>
                            <option value="CONTACTED">Contacted</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="COMPLETED">Completed</option>
                          </select>
                        </td>

                        {/* Date */}
                        <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{new Date(enquiry.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            {new Date(enquiry.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* WhatsApp link */}
                            {enquiry.phoneNumber && (
                              <a
                                href={`https://wa.me/${getCleanPhoneForWhatsApp(enquiry.phoneNumber)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Chat on WhatsApp"
                                className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                              >
                                <MessageCircle className="w-4 h-4" />
                              </a>
                            )}

                            {/* View Details */}
                            <button
                              onClick={() => setSelectedEnquiry(enquiry)}
                              title="View Full Consultation"
                              className="p-2 rounded-lg text-[#001254] hover:bg-blue-50 transition-colors cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            {/* Delete */}
                            <button
                              onClick={() => setEnquiryToDelete(enquiry)}
                              title="Delete Enquiry"
                              className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ── DETAIL MODAL ── */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#001254] text-white flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg leading-tight">
                    {selectedEnquiry.fullName}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Received on {new Date(selectedEnquiry.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-5">
              {/* Status Update Control */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Enquiry Status
                  </p>
                  <div className="mt-1">{getStatusBadge(selectedEnquiry.status)}</div>
                </div>
                <select
                  value={(selectedEnquiry.status || 'PENDING').toUpperCase()}
                  onChange={(e) => handleStatusChange(selectedEnquiry.id, e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#001254] cursor-pointer"
                >
                  <option value="PENDING">Pending Review</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>{selectedEnquiry.email}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(selectedEnquiry.email, 'email')}
                    title="Copy Email"
                    className="text-xs font-semibold text-[#001254] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>{selectedEnquiry.phoneNumber}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(selectedEnquiry.phoneNumber, 'phone')}
                    title="Copy Phone"
                    className="text-xs font-semibold text-[#001254] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Full Message Details */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Prospect's Message / Requirement
                </label>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </div>
              </div>
            </div>

            {/* Quick Outreach Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`mailto:${selectedEnquiry.email}?subject=Your Free UAE Business Setup Consultation – Growora&body=Dear ${encodeURIComponent(selectedEnquiry.fullName)},%0D%0A%0D%0AThank you for reaching out to Growora regarding your UAE business setup inquiry.`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-sm font-bold shadow-sm transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              {selectedEnquiry.phoneNumber && (
                <a
                  href={`https://wa.me/${getCleanPhoneForWhatsApp(selectedEnquiry.phoneNumber)}?text=${encodeURIComponent(`Hello ${selectedEnquiry.fullName}, this is Growora Business Setup advisory team regarding your recent inquiry.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRMATION MODAL ── */}
      {enquiryToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Enquiry?</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Are you sure you want to delete the consultation record from{' '}
              <span className="font-semibold text-slate-700">{enquiryToDelete.fullName}</span>?
              This action cannot be undone.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setEnquiryToDelete(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                disabled={isDeleting}
                onClick={() => {
                  deleteEnquiry(enquiryToDelete.id, {
                    onSuccess: () => {
                      if (selectedEnquiry?.id === enquiryToDelete.id) {
                        setSelectedEnquiry(null);
                      }
                      setEnquiryToDelete(null);
                    },
                  });
                }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthGuard>
  );
}
