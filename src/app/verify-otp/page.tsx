'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { verifyIndividualOtp, resendIndividualOtp } from '@/features/individuals/api';
import { verifyCompanyOtp, resendCompanyOtp } from '@/features/companies/api';
import { ApiError } from '@/lib/api';
import {
  ShieldCheck,
  Mail,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  RotateCw,
  Building2,
  User,
} from 'lucide-react';

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const typeParam = searchParams.get('type') === 'individual' ? 'individual' : 'company';
  const emailParam = searchParams.get('email') || '';

  const [accountType, setAccountType] = useState<'individual' | 'company'>(typeParam);
  const [email, setEmail] = useState(emailParam);
  const [digits, setDigits] = useState(['', '', '', '']);
  const [resendCooldown, setResendCooldown] = useState(60);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Sync params if they change
  useEffect(() => {
    if (typeParam) setAccountType(typeParam);
    if (emailParam) setEmail(emailParam);
  }, [typeParam, emailParam]);

  // Countdown timer for resend
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [resendCooldown]);

  const handleDigitChange = (index: number, val: string) => {
    if (!/^\d*$/.test(val)) return;

    const newDigits = [...digits];
    newDigits[index] = val.slice(-1);
    setDigits(newDigits);
    setErrorMsg(null);

    // Auto-focus next input
    if (val && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').trim();
    if (/^\d{4}$/.test(pasted)) {
      setDigits(pasted.split(''));
      inputRefs.current[3]?.focus();
    }
  };

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const otp = digits.join('');
    if (otp.length !== 4) {
      setErrorMsg('Please enter the complete 4-digit verification code.');
      return;
    }

    if (!email) {
      setErrorMsg('Email address is missing. Please re-enter your email.');
      return;
    }

    setIsVerifying(true);
    try {
      if (accountType === 'individual') {
        await verifyIndividualOtp({ email: email.trim().toLowerCase(), otp });
        setSuccessMsg('Email verified successfully! Redirecting to login...');
        setTimeout(() => {
          router.push(
            `/login?type=individual&email=${encodeURIComponent(email.trim().toLowerCase())}&verified=true`,
          );
        }, 1200);
      } else {
        await verifyCompanyOtp({ email: email.trim().toLowerCase(), otp });
        setSuccessMsg('Company verified successfully! Redirecting to login...');
        setTimeout(() => {
          router.push(
            `/login?type=company&email=${encodeURIComponent(email.trim().toLowerCase())}&verified=true`,
          );
        }, 1200);
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Invalid or expired verification code. Please try again.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || isResending || !email) return;

    setErrorMsg(null);
    setIsResending(true);
    try {
      if (accountType === 'individual') {
        const res = await resendIndividualOtp(email.trim().toLowerCase());
        setSuccessMsg(res.message || 'A new 4-digit code has been sent to your email.');
      } else {
        const res = await resendCompanyOtp(email.trim().toLowerCase(), 'REGISTRATION');
        setSuccessMsg(res.message || 'A new 4-digit code has been sent to your email.');
      }
      setResendCooldown(60);
      setDigits(['', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Failed to resend code. Please try again shortly.');
      }
    } finally {
      setIsResending(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-white relative font-poppins selection:bg-[#001254] selection:text-white">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#001254] via-blue-600 to-[#001254]" />

      <div className="w-full max-w-md flex flex-col items-center py-8">
        {/* Logo */}
        <Link href="/" className="mb-6 focus:outline-none transition-transform hover:scale-102">
          <Image
            src="/logo.png"
            alt="Growora Logo"
            width={180}
            height={46}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Card */}
        <div className="w-full bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100 p-6 sm:p-8 space-y-6">
          {/* Header Icon */}
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#001254]/10 text-[#001254] flex items-center justify-center mb-1">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#001254] tracking-tight">
              Verify Your Email
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xs">
              We sent a 4-digit OTP code to:
            </p>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-800 break-all">
              <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{email || 'your registered email'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full mt-1">
              {accountType === 'individual' ? (
                <>
                  <User className="w-3 h-3" /> Personal Account
                </>
              ) : (
                <>
                  <Building2 className="w-3 h-3" /> Company Account
                </>
              )}
            </div>
          </div>

          {/* Feedback Messages */}
          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-2.5 text-red-700 text-xs animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-2.5 text-emerald-700 text-xs animate-in fade-in duration-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleVerify} className="space-y-6">
            {/* 4 Digit Boxes */}
            <div className="flex justify-center gap-3 sm:gap-4" onPaste={handlePaste}>
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  disabled={isVerifying}
                  className="w-13 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold rounded-2xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-[#001254] focus:ring-2 focus:ring-[#001254]/20 transition-all shadow-xs"
                />
              ))}
            </div>

            {/* Email Edit field if empty */}
            {!email && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Enter Your Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isVerifying || digits.join('').length !== 4}
              className="w-full py-3.5 px-4 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl font-semibold text-sm shadow-md shadow-[#001254]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <>
                  <span>Verify & Proceed to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Resend Cooldown */}
          <div className="text-center space-y-2 pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">Didn&apos;t receive the code?</p>
            <button
              type="button"
              onClick={handleResend}
              disabled={resendCooldown > 0 || isResending}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#001254] hover:underline disabled:text-slate-400 disabled:no-underline transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
              {resendCooldown > 0 ? (
                <span>Resend OTP in {resendCooldown}s</span>
              ) : (
                <span>Resend New OTP</span>
              )}
            </button>
          </div>

          {/* Back to Register / Login */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <Link href="/register" className="hover:text-slate-800 underline">
              Change Email
            </Link>
            <Link href="/login" className="hover:text-slate-800 underline">
              Already verified? Sign In
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white font-poppins">
          <Loader2 className="w-8 h-8 text-[#001254] animate-spin" />
        </div>
      }
    >
      <VerifyOtpContent />
    </Suspense>
  );
}
