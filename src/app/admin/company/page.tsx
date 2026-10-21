'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import {
  useCompanies,
  useUpdateCompany,
  useDeleteCompany,
} from '@/features/companies/hooks';
import { Company } from '@/features/companies/api';
import { updateCompanySchema, VALID_EMIRATES } from '@/features/companies/schemas';
import { useAdminCompanyDocuments, useAdminSendDocumentReminder } from '@/features/documents/hooks';
import { getAdminDocumentDownloadUrl, CompanyDocument, EmployeeDocument } from '@/features/documents/api';
import { ApiError } from '@/lib/api';
import {
  Building2,
  Edit2,
  Trash2,
  X,
  AlertTriangle,
  Loader2,
  AlertCircle,
  Search,
  CheckCircle2,
  Clock,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Users,
  FileText,
  Download,
  Send,
} from 'lucide-react';

// ----------------- COMPANY DOCUMENTS MODAL -----------------
function CompanyDocumentsModal({
  company,
  onClose,
}: {
  company: Company;
  onClose: () => void;
}) {
  const { data, isLoading } = useAdminCompanyDocuments(company.id);
  const sendReminderMutation = useAdminSendDocumentReminder();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [sendingReminderId, setSendingReminderId] = useState<string | null>(null);
  const [modalFeedback, setModalFeedback] = useState<string | null>(null);

  const companyDocs = data?.companyDocuments || [];
  const employeeDocs = data?.employeeDocuments || [];

  const handleDownload = async (id: string, type: 'COMPANY' | 'EMPLOYEE', filename: string) => {
    setDownloadingId(id);
    try {
      const { downloadUrl } = await getAdminDocumentDownloadUrl(id, type);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.target = '_blank';
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      alert('Failed to get download URL');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleSendReminder = async (
    id: string,
    type: 'COMPANY' | 'EMPLOYEE',
    expiryDate?: string | Date | null,
  ) => {
    if (!expiryDate) {
      alert('This document does not have an expiration date set.');
      return;
    }
    setSendingReminderId(id);
    setModalFeedback(null);
    try {
      const res = await sendReminderMutation.mutateAsync({
        id,
        type,
      });
      setModalFeedback(`Compliance reminder email sent to ${res.recipient}!`);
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
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {company.name} — Document Vault
              </h2>
              <p className="text-xs text-slate-500">Corporate & Staff Documents</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {modalFeedback && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{modalFeedback}</span>
            </div>
          )}

          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center">
              <Loader2 className="w-7 h-7 text-[#001254] animate-spin mb-2" />
              <p className="text-xs text-slate-500">Loading document vault...</p>
            </div>
          ) : (
            <>
              {/* Corporate Documents Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#001254]" />
                  Company Records ({companyDocs.length})
                </h3>

                {companyDocs.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No corporate documents uploaded.</p>
                ) : (
                  <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                    {companyDocs.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/60"
                      >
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

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleSendReminder(doc.id, 'COMPANY', doc.expiryDate)}
                            disabled={sendingReminderId === doc.id || !doc.expiryDate}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            title={doc.expiryDate ? 'Send Expiry Notice Email to Company' : 'No Expiry Date Set'}
                          >
                            {sendingReminderId === doc.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-700" />
                            ) : (
                              <Send className="w-3.5 h-3.5 text-amber-700" />
                            )}
                            <span>Send Mail</span>
                          </button>

                          <button
                            onClick={() => handleDownload(doc.id, 'COMPANY', doc.filename)}
                            disabled={downloadingId === doc.id}
                            className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-[#001254] rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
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

              {/* EmployeeDocuments Section */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-600" />
                  Staff Document Records ({employeeDocs.length})
                </h3>

                {employeeDocs.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No staff documents uploaded.</p>
                ) : (
                  <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                    {employeeDocs.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/60"
                      >
                        <div className="overflow-hidden">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-slate-900 truncate">{doc.title}</p>
                            {doc.employee?.name && (
                              <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                                {doc.employee.name}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                            <span className="font-semibold text-slate-600">
                              {doc.documentType || 'Personal'}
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

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleSendReminder(doc.id, 'EMPLOYEE', doc.expiryDate)}
                            disabled={sendingReminderId === doc.id || !doc.expiryDate}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            title={doc.expiryDate ? 'Send Expiry Notice Email to Company' : 'No Expiry Date Set'}
                          >
                            {sendingReminderId === doc.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-700" />
                            ) : (
                              <Send className="w-3.5 h-3.5 text-amber-700" />
                            )}
                            <span>Send Mail</span>
                          </button>

                          <button
                            onClick={() => handleDownload(doc.id, 'EMPLOYEE', doc.filename)}
                            disabled={downloadingId === doc.id}
                            className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-[#001254] rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ----------------- EMPLOYEES MODAL -----------------
function CompanyEmployeesModal({
  company,
  onClose,
}: {
  company: Company;
  onClose: () => void;
}) {
  const employees = company.employees || [];

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {company.name} — Staff Directory
              </h2>
              <p className="text-xs text-slate-500">
                Total Headcount: {company.totalEmployees ?? employees.length}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {employees.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <Users className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">No EmployeeEmployees created</p>
              <p className="text-xs text-slate-400">
                The company has not registered individual EmployeeEmployees yet.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
              {employees.map((emp) => (
                <div key={emp.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{emp.name}</p>
                      <p className="text-xs text-slate-500">{emp.position || 'Employee'}</p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                        {emp.email && <span>{emp.email}</span>}
                        {emp.phone && <span>{emp.phone}</span>}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-semibold">
                    {emp._count?.documents ?? 0} docs
                  </span>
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
function CompanyDetailsModal({
  company,
  onClose,
}: {
  company: Company;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">{company.name}</h2>
              <p className="text-xs text-slate-500">Registered Company Details</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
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
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${company.isVerified
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
            >
              {company.isVerified ? (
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
                <p className="text-xs text-slate-400 font-medium">Official Email</p>
                <p className="font-semibold text-slate-800 break-all">{company.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Contact Phone</p>
                <p className="font-semibold text-slate-800">{company.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">License Issued Emirate</p>
                <p className="font-semibold text-slate-800">{company.emirate || 'Not specified'}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <Users className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Total Employees</p>
                <p className="font-semibold text-slate-800">
                  {company.totalEmployees ?? 'Not specified'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Office Location</p>
                <p className="font-semibold text-slate-800">
                  {company.address || 'Address not specified'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-white">
              <Calendar className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Registration Date</p>
                <p className="font-semibold text-slate-800">
                  {new Date(company.createdAt).toLocaleDateString(undefined, {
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
function EditCompanyModal({
  company,
  onClose,
  onSubmit,
  isSubmitting,
}: {
  company: Company;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  isSubmitting: boolean;
}) {
  const [name, setName] = useState(company.name);
  const [email, setEmail] = useState(company.email);
  const [phone, setPhone] = useState(company.phone);
  const [emirate, setEmirate] = useState(company.emirate || 'Dubai');
  const [totalEmployees, setTotalEmployees] = useState(
    company.totalEmployees ? String(company.totalEmployees) : '1',
  );
  const [address, setAddress] = useState(company.address || '');
  const [isVerified, setIsVerified] = useState(company.isVerified);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const result = updateCompanySchema.safeParse({
      name,
      email,
      phone,
      emirate,
      totalEmployees: parseInt(totalEmployees, 10),
      address: address || undefined,
      isVerified,
    });

    if (!result.success) {
      setValidationError(result.error.issues[0]?.message || 'Invalid input data');
      return;
    }

    await onSubmit({
      name,
      email,
      phone,
      emirate,
      totalEmployees: parseInt(totalEmployees, 10),
      address,
      isVerified,
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center">
              <Edit2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Edit Company Information</h2>
              <p className="text-xs text-slate-500">{company.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
              {validationError}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Company Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Emirate</label>
              <select
                value={emirate}
                onChange={(e) => setEmirate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none cursor-pointer"
              >
                {VALID_EMIRATES.map((em) => (
                  <option key={em} value={em}>
                    {em}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Total Employees</label>
              <input
                type="number"
                min={1}
                value={totalEmployees}
                onChange={(e) => setTotalEmployees(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Office Location</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#001254] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center gap-3">
            <input
              type="checkbox"
              id="isVerifiedComp"
              checked={isVerified}
              onChange={(e) => setIsVerified(e.target.checked)}
              className="w-4 h-4 text-[#001254] rounded focus:ring-0 cursor-pointer"
            />
            <label htmlFor="isVerifiedComp" className="text-xs font-semibold text-slate-700 cursor-pointer">
              Mark as Verified Partner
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
              disabled={isSubmitting}
              className="px-5 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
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

// ----------------- MAIN ADMIN COMPANIES PAGE -----------------
export default function CompaniesPage() {
  const { data: companies = [], isLoading, error } = useCompanies();
  const updateCompanyMutation = useUpdateCompany();
  const deleteCompanyMutation = useDeleteCompany();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDetailsCompany, setSelectedDetailsCompany] = useState<Company | null>(null);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [viewingEmployeesCompany, setViewingEmployeesCompany] = useState<Company | null>(null);
  const [viewingDocsCompany, setViewingDocsCompany] = useState<Company | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const filteredCompanies = companies.filter((company) => {
    const q = searchTerm.toLowerCase();
    return (
      company.name.toLowerCase().includes(q) ||
      company.email.toLowerCase().includes(q) ||
      company.phone.toLowerCase().includes(q) ||
      (company.emirate && company.emirate.toLowerCase().includes(q))
    );
  });

  const handleUpdate = async (data: any) => {
    if (!editingCompany) return;
    setActionError(null);
    try {
      await updateCompanyMutation.mutateAsync({
        id: editingCompany.id,
        input: data,
      });
      setEditingCompany(null);
      setActionSuccess('Company updated successfully.');
      setTimeout(() => setActionSuccess(null), 3000);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setActionError(err.message);
      } else {
        setActionError('Failed to update company');
      }
    }
  };

  const handleDelete = async (company: Company) => {
    if (
      !confirm(
        `Are you sure you want to delete ${company.name}? This will safely delete associated Employeerecords and document metadata.`,
      )
    ) {
      return;
    }
    setActionError(null);
    try {
      await deleteCompanyMutation.mutateAsync(company.id);
      setActionSuccess(`Company ${company.name} deleted successfully.`);
      setTimeout(() => setActionSuccess(null), 3000);
    } catch {
      alert('Failed to delete company');
    }
  };

  return (
    <AuthGuard>
      <div className="flex h-screen bg-slate-50/60 font-poppins text-slate-800">
        <Sidebar />

        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto w-full">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
                  Company Management
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Manage registered enterprises, license emirates, staff directories, and document vaults.
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, email, emirate..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
                />
              </div>
            </div>

            {actionSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-700 text-sm animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>{actionSuccess}</span>
              </div>
            )}

            {actionError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 text-sm animate-in fade-in">
                <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
                <span>{actionError}</span>
              </div>
            )}

            {/* Table */}
            {isLoading ? (
              <div className="p-16 flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
                <p className="text-sm text-slate-500">Loading registered companies...</p>
              </div>
            ) : error ? (
              <div className="p-8 bg-red-50 rounded-2xl border border-red-200 text-center space-y-2">
                <AlertTriangle className="w-8 h-8 text-red-600 mx-auto" />
                <p className="text-sm font-bold text-red-700">Failed to load companies</p>
              </div>
            ) : filteredCompanies.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-3 shadow-xs">
                <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">No companies found</h3>
                <p className="text-xs text-slate-500">
                  {searchTerm ? 'Try adjusting your search criteria.' : 'No registered companies yet.'}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <th className="py-4 px-6">Company</th>
                        <th className="py-4 px-6">Emirate & Staff</th>
                        <th className="py-4 px-6">Contact Phone</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6">Vaults</th>
                        <th className="py-4 px-6">Registered On</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredCompanies.map((comp) => {
                        const totalEmp = comp.totalEmployees ?? (comp._count?.employees ?? 0);
                        const totalDocs =
                          (comp._count?.documents ?? 0) + (comp._count?.employeeDocuments ?? 0);

                        return (
                          <tr key={comp.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center font-bold shrink-0">
                                  <Building2 className="w-5 h-5" />
                                </div>
                                <div className="overflow-hidden">
                                  <Link
                                    href={`/admin/company/${comp.id}`}
                                    className="font-bold text-slate-900 hover:text-[#001254] hover:underline truncate block"
                                  >
                                    {comp.name}
                                  </Link>
                                  <p className="text-xs text-slate-400 font-mono truncate">
                                    {comp.email}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="space-y-0.5">
                                <p className="text-xs font-semibold text-slate-800">
                                  {comp.emirate || 'UAE'}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {totalEmp} {totalEmp === 1 ? 'employee' : 'employees'}
                                </p>
                              </div>
                            </td>
                            <td className="py-4 px-6 text-xs text-slate-700 font-medium">
                              {comp.phone}
                            </td>
                            <td className="py-4 px-6">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${comp.isVerified
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                                  }`}
                              >
                                {comp.isVerified ? (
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
                            <td className="py-4 px-6 space-x-1.5">
                              {/* Staff button */}
                              <button
                                onClick={() => setViewingEmployeesCompany(comp)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                              >
                                <Users className="w-3 h-3 text-[#001254]" />
                                <span>{comp._count?.employees ?? 0}</span>
                              </button>
                              {/* Docs button */}
                              <Link
                                href={`/admin/company/${comp.id}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-[#001254] rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                              >
                                <FileText className="w-3 h-3" />
                                <span>{totalDocs} files</span>
                              </Link>
                            </td>
                            <td className="py-4 px-6 text-xs text-slate-500">
                              {new Date(comp.createdAt).toLocaleDateString(undefined, {
                                dateStyle: 'medium',
                              })}
                            </td>
                            <td className="py-4 px-6 text-right space-x-1">
                              <Link
                                href={`/admin/company/${comp.id}`}
                                title="View Detailed Page"
                                className="p-2 text-slate-500 hover:text-[#001254] hover:bg-slate-100 rounded-lg inline-flex items-center cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </Link>
                              <button
                                onClick={() => setEditingCompany(comp)}
                                title="Edit Company"
                                className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(comp)}
                                title="Delete Company"
                                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      {selectedDetailsCompany && (
        <CompanyDetailsModal
          company={selectedDetailsCompany}
          onClose={() => setSelectedDetailsCompany(null)}
        />
      )}

      {editingCompany && (
        <EditCompanyModal
          company={editingCompany}
          onClose={() => setEditingCompany(null)}
          onSubmit={handleUpdate}
          isSubmitting={updateCompanyMutation.isPending}
        />
      )}

      {viewingEmployeesCompany && (
        <CompanyEmployeesModal
          company={viewingEmployeesCompany}
          onClose={() => setViewingEmployeesCompany(null)}
        />
      )}

      {viewingDocsCompany && (
        <CompanyDocumentsModal
          company={viewingDocsCompany}
          onClose={() => setViewingDocsCompany(null)}
        />
      )}
    </AuthGuard>
  );
}
