'use client';

import { useState, Suspense, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { individualLoginSchema } from '@/features/individuals/schemas';
import { loginIndividual } from '@/features/individuals/api';
import { companyLoginSchema } from '@/features/companies/schemas';
import { loginCompany } from '@/features/companies/api';
import { ApiError } from '@/lib/api';
import {
  User,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type') === 'company' ? 'company' : 'individual';
  const initialEmail = searchParams.get('email') || '';
  const isVerifiedNotice = searchParams.get('verified') === 'true';

  const [accountType, setAccountType] = useState<'individual' | 'company'>(typeParam);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialEmail) setEmail(initialEmail);
    if (typeParam) setAccountType(typeParam);
  }, [initialEmail, typeParam]);

  const handleTabSwitch = (type: 'individual' | 'company') => {
    setAccountType(type);
    setFieldErrors({});
    setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});

    const schema = accountType === 'individual' ? individualLoginSchema : companyLoginSchema;
    const result = schema.safeParse({ email: email.trim(), password });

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
    try {
      if (accountType === 'individual') {
        await loginIndividual({ email: email.trim().toLowerCase(), password });
        router.push('/individual/dashboard');
      } else {
        await loginCompany({ email: email.trim().toLowerCase(), password });
        router.push('/company/dashboard');
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('Invalid login credentials. Please verify your email and password.');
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

      {/* Right Column: Login Form */}
      <div className="relative lg:col-span-7 xl:col-span-7 flex flex-col justify-center items-center p-4 sm:p-8 lg:p-12 min-h-screen lg:h-screen lg:overflow-hidden">
        {/* Mobile Back to Home */}
        <div className="lg:hidden absolute top-4 left-4 z-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="w-full max-w-md py-4 flex flex-col items-center">
          {/* Form Card */}
          <div className="w-full bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100 p-6 sm:p-10 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
                Welcome Back
              </h1>
              <p className="text-sm text-slate-500">Sign in to your Growora account.</p>
            </div>

            {/* Account Type Tabs */}
            <div className="grid grid-cols-2 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/70">
              <button
                type="button"
                onClick={() => handleTabSwitch('individual')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  accountType === 'individual'
                    ? 'bg-white text-[#001254] shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Personal</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('company')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  accountType === 'company'
                    ? 'bg-white text-[#001254] shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Company</span>
              </button>
            </div>

            {/* Verified Notification */}
            {isVerifiedNotice && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2.5 text-emerald-700 text-xs animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Email verified successfully! You can now log in.</span>
              </div>
            )}

            {/* Error Message */}
            {serverError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-700 text-sm animate-in fade-in duration-200">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
                <div>
                  <p className="font-semibold">Sign In Failed</p>
                  <p className="text-xs text-red-600/90 mt-0.5">{serverError}</p>
                </div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  {accountType === 'individual' ? 'Email Address' : 'Company Email'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    disabled={isSubmitting}
                    className={`w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                        : 'border-slate-200 focus:border-[#001254]'
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="text-xs text-red-600 font-medium pl-1">{fieldErrors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  {accountType === 'company' && (
                    <Link
                      href="/company/forgot-password"
                      className="text-xs text-[#001254] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={isSubmitting}
                    className={`w-full pl-10 pr-11 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${
                      fieldErrors.password
                        ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                        : 'border-slate-200 focus:border-[#001254]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-xs text-red-600 font-medium pl-1">{fieldErrors.password}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3.5 px-4 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl font-semibold text-sm shadow-md shadow-[#001254]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>
                      Sign In as {accountType === 'individual' ? 'Personal' : 'Company'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Footer link to register */}
            <div className="text-center pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-500">
                Don&apos;t have an account yet?{' '}
                <Link
                  href={`/register?type=${accountType}`}
                  className="font-bold text-[#001254] hover:underline transition-colors"
                >
                  Register Here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white font-poppins">
          <Loader2 className="w-8 h-8 text-[#001254] animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
