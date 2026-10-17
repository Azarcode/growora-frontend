'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  forgotCompanyPassword,
  verifyForgotCompanyPasswordOtp,
  resetCompanyPassword,
  resendCompanyOtp,
} from '@/features/companies/api';
import { ApiError } from '@/lib/api';
import {
  KeyRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

export default function ForgotPasswordPage() {
  const router = useRouter();

  // Steps: 1 = Email, 2 = Verify OTP, 3 = Reset Password, 4 = Done
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [email, setEmail] = useState('');
  const [digits, setDigits] = useState(['', '', '', '']);
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(60);

  // Cooldown timer
  useEffect(() => {
    if (cooldown <= 0 || step !== 2) return;
    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown, step]);

  // Handle Step 1: Send OTP to email
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Please enter a valid company email address.');
      return;
    }

    setIsLoading(true);
    try {
      await forgotCompanyPassword({ email: cleanEmail });
      setStep(2);
      setCooldown(60);
      setSuccessMsg(`A 4-digit reset code has been sent to ${cleanEmail}`);
      setTimeout(() => inputRefs[0]?.current?.focus(), 100);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Failed to process request. Please check the email entered.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Step 2: Digit inputs & Verification
  const handleDigitChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (!cleaned) {
      const newDigits = [...digits];
      newDigits[index] = '';
      setDigits(newDigits);
      return;
    }

    if (cleaned.length >= 4) {
      const pasted = cleaned.slice(0, 4).split('');
      setDigits(pasted);
      inputRefs[3]?.current?.focus();
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = cleaned[cleaned.length - 1];
    setDigits(newDigits);

    if (index < 3 && cleaned) {
      inputRefs[index + 1]?.current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs[index - 1]?.current?.focus();
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const otp = digits.join('');
    if (otp.length !== 4) {
      setErrorMsg('Please enter the complete 4-digit code.');
      return;
    }

    setIsLoading(true);
    try {
      await verifyForgotCompanyPasswordOtp({ email: email.trim().toLowerCase(), otp });
      setStep(3);
      setErrorMsg(null);
      setSuccessMsg(null);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Invalid or expired reset code. Please request a new code.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || isLoading) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    setIsLoading(true);
    try {
      const res = await resendCompanyOtp(email.trim().toLowerCase(), 'FORGOT_PASSWORD');
      setSuccessMsg(res.message || 'A new 4-digit code has been dispatched.');
      setCooldown(60);
      setDigits(['', '', '', '']);
      inputRefs[0]?.current?.focus();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Failed to resend code. Please try again shortly.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Step 3: Reset Password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (newPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      await resetCompanyPassword({
        email: email.trim().toLowerCase(),
        otp: digits.join(''),
        newPassword,
      });
      setStep(4);
      setTimeout(() => {
        router.push('/company/login');
      }, 2500);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Failed to reset password. Please start over.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-white relative font-poppins selection:bg-[#001254] selection:text-white">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#001254] via-blue-600 to-[#001254]" />

      <div className="w-full max-w-md flex flex-col items-center py-8">
        <Link href="/" className="mb-6 focus:outline-none transition-transform hover:scale-102">
          <Image
            src="/logo.png"
            alt="Growora Logo"
            width={180}
            height={46}
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        <div className="w-full bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100 p-6 sm:p-8 space-y-6">
          {/* Step Indicator Header */}
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#001254] text-xs font-semibold mb-1">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Password Recovery</span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {step === 1 && 'Reset Company Password'}
              {step === 2 && 'Enter 4-Digit Code'}
              {step === 3 && 'Create New Password'}
              {step === 4 && 'Password Updated!'}
            </h1>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              {step === 1 && 'Enter your registered email to receive a secure 4-digit reset OTP.'}
              {step === 2 && `Enter the 4-digit code dispatched to ${email}.`}
              {step === 3 && 'Choose a strong new password for your company account.'}
              {step === 4 && 'Your password has been successfully reset. Redirecting to login...'}
            </p>
          </div>

          {/* Stepper Dots */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === s
                    ? 'w-8 bg-[#001254]'
                    : step > s
                      ? 'w-4 bg-emerald-500'
                      : 'w-4 bg-slate-200'
                }`}
              />
            ))}
          </div>

          {/* Alert Messages */}
          {errorMsg && (
            <div className="flex items-center gap-2.5 p-3.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="flex items-center gap-2.5 p-3.5 bg-emerald-50 text-emerald-700 text-xs rounded-xl border border-emerald-200 animate-in fade-in duration-150">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* STEP 1: Email */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Company Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="company@domain.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#001254]/15 focus:border-[#001254]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-semibold text-sm bg-[#001254] hover:bg-[#001c7d] shadow-md shadow-[#001254]/20 transition-all duration-200 cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Code...</span>
                  </>
                ) : (
                  <>
                    <span>Send Verification Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 2: OTP */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="flex justify-center items-center gap-3">
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={inputRefs[idx]}
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={digit}
                    onChange={(e) => handleDigitChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-14 h-16 text-center text-2xl font-extrabold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#001254]/20 focus:border-[#001254] transition-all"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={isLoading || digits.join('').length !== 4}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-semibold text-sm bg-[#001254] hover:bg-[#001c7d] shadow-md shadow-[#001254]/20 transition-all duration-200 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Code...</span>
                  </>
                ) : (
                  <>
                    <span>Verify Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center text-xs space-y-1">
                {cooldown > 0 ? (
                  <p className="text-slate-400">
                    Resend in <span className="font-bold text-slate-700">{cooldown}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isLoading}
                    className="inline-flex items-center gap-1 font-bold text-[#001254] hover:underline cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Resend 4-digit code</span>
                  </button>
                )}
              </div>
            </form>
          )}

          {/* STEP 3: Reset Password */}
          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    required
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50/70 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#001254]/15 focus:border-[#001254]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50/70 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#001254]/15 focus:border-[#001254]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-semibold text-sm bg-[#001254] hover:bg-[#001c7d] shadow-md shadow-[#001254]/20 transition-all duration-200 cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 4: Success Celebration */}
          {step === 4 && (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <p className="text-sm font-semibold text-slate-800">
                Your password has been changed successfully.
              </p>
              <Link
                href="/company/login"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#001254] text-white text-xs font-semibold rounded-xl hover:bg-[#001c7d] transition-colors"
              >
                <span>Continue to Sign In</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Back to Login */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <Link href="/company/login" className="hover:text-slate-800 transition-colors">
              &larr; Back to Login
            </Link>
            <Link href="/company/register" className="font-semibold text-[#001254] hover:underline">
              Register New Company
            </Link>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-[#001254]" />
          <span>Encrypted with bcrypt password hashing</span>
        </div>
      </div>
    </main>
  );
}
