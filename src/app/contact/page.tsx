'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  User,
  MessageSquare,
  ArrowRight,
  Globe,
} from 'lucide-react';
import { useSubmitConsultation } from '@/features/consultation/hooks';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    message: '',
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    mutate: submitForm,
    isPending,
    isSuccess,
    reset: resetMutation,
  } = useSubmitConsultation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (!formData.phoneNumber.trim()) {
      setErrorMessage('Please enter your phone number with country code.');
      return;
    }
    if (!formData.message.trim()) {
      setErrorMessage('Please enter a brief message regarding your consultation.');
      return;
    }

    submitForm(formData, {
      onError: (err: any) => {
        setErrorMessage(
          err?.details ||
          err?.message ||
          'Failed to submit consultation request. Please try again.',
        );
      },
    });
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phoneNumber: '',
      message: '',
    });
    setErrorMessage(null);
    resetMutation();
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-poppins selection:bg-[#001254] selection:text-white flex flex-col">
      {/* ── TOP ANNOUNCEMENT BAR ── */}
      <div className="bg-[#001254] text-white text-xs sm:text-sm font-medium py-2.5 px-4 text-center tracking-wide flex items-center justify-center gap-2 relative z-50">
        <Image
          src="/icon.png"
          alt="UAE Flag"
          width={20}
          height={20}
          className="w-5 h-5 rounded-full object-cover shrink-0"
        />
        <span>Start your UAE business journey today. Free consultation available.</span>
      </div>

      {/* ── NAVIGATION ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
        <div className="w-full px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between max-w-[1600px] mx-auto">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={160}
              height={42}
              priority
              className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-[#001254] transition-colors">
              Home
            </Link>
            <Link href="/#services" className="hover:text-[#001254] transition-colors">
              Services
            </Link>
            <Link href="/#news" className="hover:text-[#001254] transition-colors">
              News
            </Link>
            <Link href="/#blogs" className="hover:text-[#001254] transition-colors">
              Blogs
            </Link>
            <Link href="/contact" className="text-[#001254] font-bold transition-colors">
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-slate-700 hover:text-[#001254] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-sm font-semibold shadow-md shadow-[#001254]/15 hover:shadow-lg hover:shadow-[#001254]/25 transition-all duration-200 cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>Get Started</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT (Zero-whitespace split section) ── */}
      <main className="flex-1 w-full bg-slate-50/50 py-10 lg:py-16">
        <div className="w-full px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto">
          {/* Section Header */}
          <div className="max-w-3xl mb-10 lg:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Get in Touch for a{' '}
              <span className="text-[#001254]">Free Consultation</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">
              Connect with our licensed business formation specialists in Abu Dhabi for corporate setup,
              free zones, visas, and banking solutions.
            </p>
          </div>

          {/* 2-Column Split: Left = Company Info, Right = Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* ── LEFT: Company Information ── */}
            <div className="lg:col-span-5 bg-[#001254] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl shadow-[#001254]/15 relative overflow-hidden">
              {/* Background ambient accent */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    Growora Corporate Headquarters
                  </h2>
                  <p className="text-blue-100 text-sm mt-2 leading-relaxed">
                    Licensed UAE Business Setup &amp; Advisory Services. Supporting entrepreneurs and
                    enterprises across Abu Dhabi, Dubai, and all UAE jurisdictions.
                  </p>
                </div>

                {/* Contact Points */}
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <MapPin className="w-5 h-5" />
                    </div>
                    {/* <div>
                      <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Office Location
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5 leading-snug">
                        ADGM Square, Al Maryah Island,
                        <br />
                        Abu Dhabi, United Arab Emirates
                      </p>
                    </div> */}
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Phone &amp; WhatsApp
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5">
                        +971 2 600 0000 / +971 50 123 4567
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Email Advisory
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5">
                        info@growora.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Business Hours
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5 leading-snug">
                        Monday – Friday: 8:30 AM – 5:30 PM (GST)
                        <br />
                        <span className="text-blue-200 text-xs">Closed on Saturday &amp; Sunday</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Badges Bar */}
              <div className="relative z-10 pt-8 mt-8 border-t border-white/10 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs font-medium text-blue-100">100% Confidential</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs font-medium text-blue-100">UAE Licensed Gateway</span>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Consultation Form ── */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl shadow-slate-100/80 flex flex-col justify-center">
              {isSuccess ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Consultation Request Received!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-800">{formData.fullName}</span>.
                    Our business setup team in Abu Dhabi will review your details and reach out to you within 24 hours.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-sm font-bold shadow-md transition-all cursor-pointer"
                    >
                      <span>Submit Another Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      Request Your Free Consultation
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1">
                      Fill out the form below and an advisor will contact you with customized setup options.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g. mohammed"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:bg-white transition-all"
                        disabled={isPending}
                        required
                      />
                    </div>
                  </div>

                  {/* Email & Phone Number Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="e.g. john@example.com"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:bg-white transition-all"
                          disabled={isPending}
                          required
                        />
                      </div>
                    </div>

                    {/* Phone Number with Country Code */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="phoneNumber"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          type="tel"
                          id="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={(e) =>
                            setFormData({ ...formData, phoneNumber: e.target.value })
                          }
                          placeholder="+971 50 123 4567"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:bg-white transition-all"
                          disabled={isPending}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message (Big Text Field) */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Message / Requirement Details <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell us about your planned company activities, jurisdiction interest (Mainland, Free Zone, ADGM), visa needs, or any specific questions..."
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:bg-white transition-all resize-y"
                        disabled={isPending}
                        required
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-base font-bold shadow-lg shadow-[#001254]/20 hover:shadow-xl hover:shadow-[#001254]/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Free Consultation Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-slate-200/80 py-10 mt-auto">
        <div className="w-full px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={140}
              height={36}
              className="h-8 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-slate-400 text-center">
            &copy; 2026 Growora Inc. All rights reserved. UAE Business Setup &amp; Acceleration.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500 font-medium">
            <Link href="/company/login" className="hover:text-[#001254] transition-colors">
              Company Login
            </Link>
            <Link href="/company/register" className="hover:text-[#001254] transition-colors">
              Register Company
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
