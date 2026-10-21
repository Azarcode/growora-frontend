'use client';

import { useState, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { individualRegistrationSchema } from '@/features/individuals/schemas';
import { registerIndividual } from '@/features/individuals/api';
import { companyRegistrationSchema, VALID_EMIRATES } from '@/features/companies/schemas';
import { registerCompany } from '@/features/companies/api';
import { ApiError } from '@/lib/api';
import { generateIdempotencyKey } from '@/lib/idempotency';
import {
  User,
  Building2,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Users,
} from 'lucide-react';

export const COUNTRY_CODES = [
  { code: '+971', label: 'UAE (+971)' },
  { code: '+966', label: 'Saudi Arabia (+966)' },
  { code: '+974', label: 'Qatar (+974)' },
  { code: '+965', label: 'Kuwait (+965)' },
  { code: '+968', label: 'Oman (+968)' },
  { code: '+973', label: 'Bahrain (+973)' },
  { code: '+1', label: 'USA / Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+91', label: 'India (+91)' },
  { code: '+20', label: 'Egypt (+20)' },
  { code: '+92', label: 'Pakistan (+92)' },
  { code: '+63', label: 'Philippines (+63)' },
  { code: '+962', label: 'Jordan (+962)' },
  { code: '+961', label: 'Lebanon (+961)' },
] as const;

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') === 'company' ? 'company' : 'individual';

  const [accountType, setAccountType] = useState<'individual' | 'company'>(initialType);

  // Personal Form State
  const [persName, setPersName] = useState('');
  const [persCountryCode, setPersCountryCode] = useState('+971');
  const [persPhone, setPersPhone] = useState('');
  const [persEmail, setPersEmail] = useState('');
  const [persPassword, setPersPassword] = useState('');
  const [persConfirmPassword, setPersConfirmPassword] = useState('');

  // Company Form State
  const [compName, setCompName] = useState('');
  const [compCountryCode, setCompCountryCode] = useState('+971');
  const [compPhone, setCompPhone] = useState('');
  const [compEmail, setCompEmail] = useState('');
  const [compEmirate, setCompEmirate] = useState<string>('Dubai');
  const [compTotalEmployees, setCompTotalEmployees] = useState<string>('1');
  const [compAddress, setCompAddress] = useState('');
  const [compPassword, setCompPassword] = useState('');
  const [compConfirmPassword, setCompConfirmPassword] = useState('');

  // Shared UI State
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTabSwitch = (type: 'individual' | 'company') => {
    setAccountType(type);
    setFieldErrors({});
    setServerError(null);
  };

  const handlePersonalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setServerError(null);
    setFieldErrors({});

    const formattedPhone = `${persCountryCode} ${persPhone.trim()}`.trim();

    const result = individualRegistrationSchema.safeParse({
      name: persName.trim(),
      phone: formattedPhone,
      email: persEmail.trim().toLowerCase(),
      password: persPassword,
      confirmPassword: persConfirmPassword,
    });

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          errors[issue.path[0].toString()] = issue.message;
        }
      });
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    const idempotencyKey = generateIdempotencyKey();
    try {
      await registerIndividual(
        {
          name: persName.trim(),
          phone: formattedPhone,
          email: persEmail.trim().toLowerCase(),
          password: persPassword,
        },
        idempotencyKey,
      );

      router.push(
        `/verify-otp?type=individual&email=${encodeURIComponent(persEmail.trim().toLowerCase())}`,
      );
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('An unexpected error occurred during personal registration.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompanySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setServerError(null);
    setFieldErrors({});

    const formattedPhone = `${compCountryCode} ${compPhone.trim()}`.trim();

    const result = companyRegistrationSchema.safeParse({
      name: compName.trim(),
      phone: formattedPhone,
      email: compEmail.trim().toLowerCase(),
      emirate: compEmirate,
      totalEmployees: compTotalEmployees,
      address: compAddress.trim() || undefined,
      password: compPassword,
      confirmPassword: compConfirmPassword,
    });

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          errors[issue.path[0].toString()] = issue.message;
        }
      });
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    const idempotencyKey = generateIdempotencyKey();
    try {
      await registerCompany(
        {
          name: compName.trim(),
          phone: formattedPhone,
          email: compEmail.trim().toLowerCase(),
          emirate: compEmirate as any,
          totalEmployees: parseInt(compTotalEmployees, 10),
          address: compAddress.trim() || undefined,
          password: compPassword,
        },
        idempotencyKey,
      );

      router.push(
        `/verify-otp?type=company&email=${encodeURIComponent(compEmail.trim().toLowerCase())}`,
      );
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('An unexpected error occurred during company registration.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen w-full lg:grid lg:grid-cols-12 bg-white font-poppins selection:bg-[#001254] selection:text-white">
      {/* Left Column: sidebg.png Banner (hidden on mobile, sticky on lg+) */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-5 relative sticky top-0 h-screen flex-col justify-between p-10 xl:p-14 overflow-hidden bg-[#001254]">
        <Image
          src="/sidebg.png"
          alt="Growora Corporate Services"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover object-center"
        />

        {/* Gradient Overlay for high text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#001254]/95 via-[#001254]/35 to-black/20" />

        {/* Top: Back to Home Button */}
        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-semibold transition-all border border-white/20 shadow-sm hover:scale-[1.02]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Bottom Overlay Text */}
        <div className="relative z-10 max-w-md space-y-3">
          <h2 className="text-3xl xl:text-4xl font-extrabold text-white tracking-tight leading-tight drop-shadow-sm">
            Let&apos;s make your business grow.
          </h2>
          <p className="text-sm xl:text-base text-slate-200 leading-relaxed font-light">
            Simple, secure corporate services and document management in the UAE.
          </p>
        </div>
      </div>

      {/* Right Column: Register Form */}
      <div className="relative lg:col-span-7 xl:col-span-7 flex flex-col justify-center items-center p-3 sm:p-5 lg:p-6 min-h-screen lg:h-screen lg:overflow-hidden">
        {/* Mobile Back to Home */}
        <div className="lg:hidden absolute top-3 left-3 sm:top-4 sm:left-4 z-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="w-full max-w-lg flex flex-col items-center">
          {/* Card Container */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100/60 p-4 sm:p-6 space-y-3">
            {/* Header */}
            <div className="text-center space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#001254] tracking-tight">
                Create Your Account
              </h1>
              <p className="text-xs text-slate-500">
                Select your registration type below to get started.
              </p>
            </div>

            {/* Account Type Selector Tabs */}
            <div className="grid grid-cols-2 p-1 bg-slate-100/80 rounded-xl border border-slate-200/70">
              <button
                type="button"
                onClick={() => handleTabSwitch('individual')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  accountType === 'individual'
                    ? 'bg-white text-[#001254] shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Personal</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('company')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  accountType === 'company'
                    ? 'bg-white text-[#001254] shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Company</span>
              </button>
            </div>

            {/* Server Error Message */}
            {serverError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-red-700 text-xs animate-in fade-in duration-200">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <div>
                  <p className="font-semibold">Registration Failed</p>
                  <p className="text-[11px] text-red-600/90 mt-0.5">{serverError}</p>
                </div>
              </div>
            )}

            {/* PERSONAL REGISTRATION FORM */}
            {accountType === 'individual' && (
              <form onSubmit={handlePersonalSubmit} className="space-y-2.5">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={persName}
                      onChange={(e) => setPersName(e.target.value)}
                      placeholder="e.g. mohammed"
                      disabled={isSubmitting}
                      className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                        fieldErrors.name
                          ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                          : 'border-slate-200 focus:border-[#001254]'
                      }`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Phone Number with Country Code (Full Width) */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2 w-full">
                    <select
                      value={persCountryCode}
                      onChange={(e) => setPersCountryCode(e.target.value)}
                      disabled={isSubmitting}
                      className="w-28 sm:w-32 py-2 px-2.5 bg-white text-slate-900 rounded-xl text-xs font-medium border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer shrink-0"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <div className="relative flex-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        value={persPhone}
                        onChange={(e) => setPersPhone(e.target.value)}
                        placeholder="50 123 4567"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.phone
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                    </div>
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={persEmail}
                      onChange={(e) => setPersEmail(e.target.value)}
                      placeholder="name@example.com"
                      disabled={isSubmitting}
                      className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                        fieldErrors.email
                          ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                          : 'border-slate-200 focus:border-[#001254]'
                      }`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Password & Confirm Password in 2-col grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={persPassword}
                        onChange={(e) => setPersPassword(e.target.value)}
                        placeholder="Min. 6 chars"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-8 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.password
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.password}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={persConfirmPassword}
                        onChange={(e) => setPersConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-8 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.confirmPassword
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {fieldErrors.confirmPassword && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">
                        {fieldErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-1.5 py-2.5 px-4 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl font-semibold text-xs sm:text-sm shadow-md shadow-[#001254]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Verification Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Register Personal Account</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* COMPANY REGISTRATION FORM */}
            {accountType === 'company' && (
              <form onSubmit={handleCompanySubmit} className="space-y-2.5">
                {/* Company Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={compName}
                      onChange={(e) => setCompName(e.target.value)}
                      placeholder="e.g. Al Futtaim Group LLC"
                      disabled={isSubmitting}
                      className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                        fieldErrors.name
                          ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                          : 'border-slate-200 focus:border-[#001254]'
                      }`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Phone Number with Country Code (Full Width) */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2 w-full">
                    <select
                      value={compCountryCode}
                      onChange={(e) => setCompCountryCode(e.target.value)}
                      disabled={isSubmitting}
                      className="w-28 sm:w-32 py-2 px-2.5 bg-white text-slate-900 rounded-xl text-xs font-medium border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer shrink-0"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <div className="relative flex-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        value={compPhone}
                        onChange={(e) => setCompPhone(e.target.value)}
                        placeholder="4 123 4567"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.phone
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                    </div>
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Work Email & Issued Emirate Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={compEmail}
                        onChange={(e) => setCompEmail(e.target.value)}
                        placeholder="info@company.com"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.email
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Issued Emirate <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={compEmirate}
                        onChange={(e) => setCompEmirate(e.target.value)}
                        disabled={isSubmitting}
                        className="w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border border-slate-200 focus:border-[#001254] focus:outline-none transition-colors cursor-pointer"
                      >
                        {VALID_EMIRATES.map((emirate) => (
                          <option key={emirate} value={emirate}>
                            {emirate}
                          </option>
                        ))}
                      </select>
                    </div>
                    {fieldErrors.emirate && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.emirate}</p>
                    )}
                  </div>
                </div>

                {/* Employees & Office Address Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Employees <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="number"
                        min={1}
                        value={compTotalEmployees}
                        onChange={(e) => setCompTotalEmployees(e.target.value)}
                        placeholder="e.g. 25"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.totalEmployees
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                    </div>
                    {fieldErrors.totalEmployees && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">
                        {fieldErrors.totalEmployees}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Office Address <span className="text-slate-400 font-normal">(Opt)</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={compAddress}
                        onChange={(e) => setCompAddress(e.target.value)}
                        placeholder="e.g. Business Bay"
                        disabled={isSubmitting}
                        className="w-full pl-8.5 pr-3 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border border-slate-200 focus:border-[#001254] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Password & Confirm in 2-col grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={compPassword}
                        onChange={(e) => setCompPassword(e.target.value)}
                        placeholder="Min. 6 chars"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-8 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.password
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">{fieldErrors.password}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={compConfirmPassword}
                        onChange={(e) => setCompConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        disabled={isSubmitting}
                        className={`w-full pl-8.5 pr-8 py-2 bg-white text-slate-900 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                          fieldErrors.confirmPassword
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                            : 'border-slate-200 focus:border-[#001254]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {fieldErrors.confirmPassword && (
                      <p className="text-[11px] text-red-600 font-medium pl-0.5">
                        {fieldErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-1.5 py-2.5 px-4 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl font-semibold text-xs sm:text-sm shadow-md shadow-[#001254]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Verification Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Register Company</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Switch to Login */}
            <div className="text-center pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-500">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="font-bold text-[#001254] hover:underline transition-colors"
                >
                  Log In Here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white font-poppins">
          <Loader2 className="w-8 h-8 text-[#001254] animate-spin" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
