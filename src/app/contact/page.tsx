'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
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
      {/* ── PUBLIC RESPONSIVE HEADER WITH MOBILE DRAWER ── */}
      <PublicHeader activeRoute="contact" />

      {/* ── MAIN CONTENT (Zero-whitespace split section) ── */}
      <main className="flex-1 w-full bg-slate-50/50 py-8 sm:py-12 lg:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1600px] mx-auto">
          {/* Section Header */}
          <div className="max-w-3xl mb-8 sm:mb-10 lg:mb-12">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Get in Touch for a{' '}
              <span className="text-[#001254]">Free Consultation</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 mt-2 sm:mt-3 leading-relaxed">
              Connect with our licensed business formation specialists for corporate setup,
              free zones, visas, and banking solutions across all 7 UAE Emirates.
            </p>
          </div>

          {/* 2-Column Split: Left = Company Info, Right = Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
            {/* ── LEFT: Company Information ── */}
            <div className="lg:col-span-5 bg-[#001254] text-white rounded-3xl p-5 sm:p-8 lg:p-10 flex flex-col justify-between shadow-xl shadow-[#001254]/15 relative overflow-hidden">
              {/* Background ambient accent */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6 sm:space-y-8">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    Growora Advisory &amp; Support
                  </h2>
                  <p className="text-blue-100 text-xs sm:text-sm mt-2 leading-relaxed">
                    Licensed UAE Business Setup &amp; Advisory Services. Supporting entrepreneurs and
                    enterprises across all 7 UAE Emirates and free zones.
                  </p>
                </div>

                {/* Contact Points */}
                <div className="space-y-5 sm:space-y-6">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Coverage
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-white mt-0.5 leading-snug">
                        Dubai &bull; Abu Dhabi &bull; Sharjah &bull; All 7 Emirates
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href="tel:+9710581072310"
                        className="text-xs sm:text-sm font-medium text-white mt-0.5"
                      >
                        +971 0581072310
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Email Advisory
                      </p>
                      <a
                        href="mailto:sales@groworauae.com"
                        className="block text-xs sm:text-sm font-medium text-white hover:text-blue-200 transition-colors mt-0.5"
                      >
                        sales@groworauae.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 text-blue-200">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider">
                        Business Hours
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-white mt-0.5 leading-snug">
                        Monday–Saturday, 10 AM–7 PM GST
                        <br />
                        <span className="text-blue-200 text-xs">Closed Sunday</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Badges Bar */}
              <div className="relative z-10 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/10 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium text-blue-100">100% Confidential</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium text-blue-100">UAE Licensed Gateway</span>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Consultation Form ── */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200 shadow-xl shadow-slate-100/80 flex flex-col justify-center">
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
                          placeholder="+971 0581072310"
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

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}
