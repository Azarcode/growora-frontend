'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCompanyMe, useChangeCompanyPassword } from '@/features/companies/hooks';
import { changePasswordSchema } from '@/features/companies/schemas';
import { ApiError } from '@/lib/api';
import {
  KeyRound,
  Lock,
  Building2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react';

export default function CompanySettingsPage() {
  const { data: company, isLoading } = useCompanyMe();
  const changePasswordMutation = useChangeCompanyPassword();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError(null);
    setSuccessMsg(null);

    const validation = changePasswordSchema.safeParse({
      currentPassword,
      newPassword,
      confirmPassword,
    });

    if (!validation.success) {
      const errMap: Record<string, string> = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) errMap[err.path[0] as string] = err.message;
      });
      setErrors(errMap);
      return;
    }

    try {
      await changePasswordMutation.mutateAsync({
        currentPassword,
        newPassword,
      });
      setSuccessMsg('Your company account password was updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('Failed to change password. Please verify your current password.');
      }
    }
  };

  if (isLoading || !company) {
    return (
      <div className="p-10 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#001254] animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-4xl mx-auto font-poppins">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
          Company Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your company security credentials, password protection, and account preferences.
        </p>
      </div>

      {/* Account Identity Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#001254]/10 text-[#001254] flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Account Identity</h2>
              <p className="text-xs text-slate-500">Corporate portal access credentials</p>
            </div>
          </div>
          <Link
            href="/company/Employee"
            className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Edit Employee</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-100">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Company Name
            </p>
            <p className="font-bold text-slate-900 mt-0.5">{company.name}</p>
          </div>
          <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-100">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Registered Email
            </p>
            <p className="font-bold text-slate-900 mt-0.5 break-all">{company.email}</p>
          </div>
          <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-100">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Contact Phone
            </p>
            <p className="font-bold text-slate-900 mt-0.5">{company.phone}</p>
          </div>
          <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-100">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              License Emirate
            </p>
            <p className="font-bold text-slate-900 mt-0.5">{company.emirate || 'United Arab Emirates'}</p>
          </div>
        </div>
      </div>

      {/* Security & Password Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Security & Password</h2>
            <p className="text-xs text-slate-500">Update your company login password</p>
          </div>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs sm:text-sm animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {serverError && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-800 text-xs sm:text-sm animate-in fade-in">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4 max-w-lg">
          {/* Current Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Current Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter existing password"
                className={`w-full pl-10 pr-10 py-2.5 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${errors.currentPassword ? 'border-red-500' : 'border-slate-200 focus:border-[#001254]'
                  }`}
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.currentPassword && (
              <p className="text-xs text-red-600 font-medium">{errors.currentPassword}</p>
            )}
          </div>

          {/* New Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              New Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className={`w-full pl-10 pr-10 py-2.5 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${errors.newPassword ? 'border-red-500' : 'border-slate-200 focus:border-[#001254]'
                  }`}
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.newPassword && (
              <p className="text-xs text-red-600 font-medium">{errors.newPassword}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Confirm New Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showNew ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className={`w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${errors.confirmPassword ? 'border-red-500' : 'border-slate-200 focus:border-[#001254]'
                  }`}
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-600 font-medium">{errors.confirmPassword}</p>
            )}
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={changePasswordMutation.isPending}
              className="px-6 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-bold shadow-md shadow-[#001254]/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {changePasswordMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Updating Password...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Update Password</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
