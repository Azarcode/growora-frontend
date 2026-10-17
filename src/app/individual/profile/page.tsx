'use client';

import { useState, useEffect } from 'react';
import { useIndividualMe, useUpdateIndividualEmployee } from '@/features/individuals/hooks';
import { updateIndividualEmployeeSchema } from '@/features/individuals/schemas';
import { ApiError } from '@/lib/api';
import {
  User,
  Phone,
  Mail,
  ShieldCheck,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Calendar,
} from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+971', country: 'UAE' },
  { code: '+966', country: 'KSA' },
  { code: '+974', country: 'QAT' },
  { code: '+965', country: 'KWT' },
  { code: '+968', country: 'OMN' },
  { code: '+973', country: 'BHR' },
  { code: '+1', country: 'USA' },
  { code: '+44', country: 'UK' },
  { code: '+91', country: 'IND' },
  { code: '+20', country: 'EGY' },
  { code: '+92', country: 'PAK' },
  { code: '+63', country: 'PHL' },
  { code: '+962', country: 'JOR' },
  { code: '+961', country: 'LBN' },
];

export default function IndividualEmployeePage() {
  const { data: individual, isLoading } = useIndividualMe();
  const updateEmployeeMutation = useUpdateIndividualEmployee();

  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+971');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    if (individual) {
      setName(individual.name || '');
      const rawPhone = individual.phone || '';
      const matchedCode = COUNTRY_CODES.find((c) => rawPhone.startsWith(c.code));
      if (matchedCode) {
        setCountryCode(matchedCode.code);
        setPhoneNumber(rawPhone.slice(matchedCode.code.length).trim());
      } else {
        setPhoneNumber(rawPhone);
      }
    }
  }, [individual]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setServerError(null);
    setErrors({});

    const fullPhone = phoneNumber.trim() ? `${countryCode} ${phoneNumber.trim()}` : '';

    const result = updateIndividualEmployeeSchema.safeParse({
      name: name.trim(),
      phone: fullPhone,
    });

    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          errs[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(errs);
      return;
    }

    try {
      await updateEmployeeMutation.mutateAsync({
        name: name.trim(),
        phone: fullPhone,
      });
      setSuccessMsg('Your personal Employee has been successfully updated.');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('Failed to update Employee. Please try again.');
      }
    }
  };

  if (isLoading || !individual) {
    return (
      <div className="p-10 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#001254] animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
          Personal Employee
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          View and manage your registered personal account details.
        </p>
      </div>

      {/* Messages */}
      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-700 text-sm animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {serverError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 text-sm animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
        {/* Verification Status Pill */}
        <div className="flex items-center justify-between p-4 bg-slate-50/70 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{individual.name}</p>
              <p className="text-xs text-slate-500">{individual.email}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Personal Account</span>
          </span>
        </div>

        {/* Update Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={`w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${errors.name
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-slate-200 focus:border-[#001254]'
                  }`}
              />
            </div>
            {errors.name && <p className="text-xs text-red-600 font-medium">{errors.name}</p>}
          </div>

          {/* Contact Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Contact Phone <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-32 px-3 py-3 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:outline-none focus:border-[#001254] font-medium"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.country} ({c.code})
                  </option>
                ))}
              </select>
              <div className="relative flex-1">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="50 123 4567"
                  className={`w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${errors.phone
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-slate-200 focus:border-[#001254]'
                    }`}
                />
              </div>
            </div>
            {errors.phone && <p className="text-xs text-red-600 font-medium">{errors.phone}</p>}
          </div>

          {/* Email (Readonly) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Email Address
              </label>
              <span className="text-[11px] text-slate-400">Fixed (Verified)</span>
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={individual.email}
                disabled
                className="w-full pl-10 pr-4 py-3 bg-slate-50 text-slate-500 rounded-xl text-sm border border-slate-200 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Joined Date info */}
          <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              Account created on{' '}
              {new Date(individual.createdAt).toLocaleDateString(undefined, {
                dateStyle: 'medium',
              })}
            </span>
          </div>

          {/* Save Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={updateEmployeeMutation.isPending}
              className="px-6 py-3 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl font-semibold text-sm shadow-md shadow-[#001254]/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {updateEmployeeMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Changes...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Employee Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
