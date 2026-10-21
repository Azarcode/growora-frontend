'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  Award,
  Clock,
  ArrowRight,
  Quote,
  Target,
  Compass,
  Briefcase,
  Users,
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-800 font-poppins selection:bg-[#001254] selection:text-white flex flex-col">
      {/* ── PUBLIC RESPONSIVE HEADER WITH MOBILE DRAWER ── */}
      <PublicHeader activeRoute="about" />

      {/* ── MAIN CONTENT (TIGHT, COMPACT WHITESPACE) ── */}
      <main className="flex-1 pb-10">
        {/* ── HERO / PAGE HEADER (TIGHT PADDING, REMOVED "Our Heritage & Vision") ── */}
        <section className="bg-white border-b border-slate-100 py-6 sm:py-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/40 via-transparent to-emerald-50/30 pointer-events-none" />
          <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1400px] mx-auto relative z-10 text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              About <span className="text-[#001254]">Growora</span>
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Empowering global entrepreneurs, corporate entities, and individuals with transparent, fast-track UAE business setup and legal documentation.
            </p>
          </div>
        </section>

        {/* ── ABOUT GROWORA SECTION (Left: sidebg.png, Right: Content) ── */}
        <section className="py-6 sm:py-8">
          <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1400px] mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-7 lg:p-8 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                
                {/* Left Side: sidebg.png (Clean image, not full height, no text overlays) */}
                <div className="lg:col-span-5 w-full flex justify-center">
                  <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[400px] rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                    <Image
                      src="/sidebg.png"
                      alt="Growora Corporate Team"
                      fill
                      priority
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Right Side: Content */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100 w-fit mb-2">
                    <Award className="w-3.5 h-3.5 text-[#001254]" />
                    <span>About Growora</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Fast. Transparent. Dependable.
                  </h2>

                  <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                    <strong className="text-slate-900 font-semibold">Growora</strong> gives you a modern, secure, and transparent platform for document attestation, PRO services, and business setup across the UAE.
                  </p>

                  {/* 3 Core Points (Compact spacing) */}
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                        <ShieldCheck className="w-4 h-4 text-[#001254]" />
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          Document attestation &amp; PRO services
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Expedited embassy attestations, MOFA verifications, and comprehensive government relations across the UAE.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                        <Building2 className="w-4 h-4 text-emerald-700" />
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          Mainland &amp; free zone business setup
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Tailored company formation, 100% foreign ownership guidance, and multi-jurisdiction commercial licensing.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-4 h-4 text-amber-700" />
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          Transparent pricing and timelines.
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Upfront honest quotes with zero hidden government surcharges, paired with dependable milestone tracking.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CTAs (Removed "Contact Abu Dhabi Office" as requested) */}
                  <div className="mt-5 flex items-center gap-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-sm font-semibold shadow-sm hover:shadow transition-all duration-200"
                    >
                      <span>Explore All Services</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ── MEET OUR TEAM SECTION (One below other, clean portraits without image overlay text) ── */}
        <section className="py-6 sm:py-8">
          <div className="w-full px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100 mb-2">
                <Users className="w-3.5 h-3.5 text-[#001254]" />
                <span>Executive Leadership</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Meet Our Leadership Team
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Guiding Growora with strategic clarity, unwavering integrity, and a vision to make UAE corporate operations seamless for everyone.
              </p>
            </div>

            {/* Team Members: One Below Other */}
            <div className="space-y-6">
              
              {/* ── TEAM MEMBER 1: Mohammed Ziyan (Founder & MD) ── */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 lg:p-7 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
                  
                  {/* Portrait Column (Completely clear image, no overlay text) */}
                  <div className="md:col-span-4 flex justify-center">
                    <div className="relative w-full max-w-[280px] sm:max-w-[300px] h-[340px] sm:h-[370px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                      <Image
                        src="/ziyan.jpeg"
                        alt="Mohammed Ziyan - Founder & MD"
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 300px"
                      />
                    </div>
                  </div>

                  {/* Details & Vision Column */}
                  <div className="md:col-span-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                        Mohammed Ziyan
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#001254] text-white">
                        Founder &amp; MD
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-slate-500 mb-4 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#001254]" />
                      <span>Strategic Advisory &bull; UAE Corporate Expansion</span>
                    </p>

                    {/* Vision Block */}
                    <div className="relative bg-blue-50/50 border border-blue-100/70 rounded-xl p-4 sm:p-5">
                      <Quote className="w-6 h-6 text-[#001254]/20 absolute top-3 right-3" />
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#001254] mb-1.5">
                        <Target className="w-3.5 h-3.5" />
                        <span>Leadership Vision</span>
                      </div>
                      <blockquote className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                        &ldquo;Our vision for Growora is built on removing the friction and opacity traditionally associated with setting up and expanding a business in the UAE. By blending institutional-grade regulatory mastery with modern transparency, we empower entrepreneurs and enterprises from around the globe to establish their presence with absolute certainty and speed.&rdquo;
                      </blockquote>
                    </div>

                    {/* Key Contributions */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 font-medium">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>High-level government &amp; free zone liaison</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Cross-border enterprise structuring</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Deep UAE regulatory expertise &amp; licensing</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Unwavering commitment to client success</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* ── TEAM MEMBER 2: Rahul (Founder) ── */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 lg:p-7 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
                  
                  {/* Portrait Column (Completely clear image, no overlay text) */}
                  <div className="md:col-span-4 flex justify-center">
                    <div className="relative w-full max-w-[280px] sm:max-w-[300px] h-[340px] sm:h-[370px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                      <Image
                        src="/rahul.jpeg"
                        alt="Rahul - Founder"
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 300px"
                      />
                    </div>
                  </div>

                  {/* Details & Vision Column */}
                  <div className="md:col-span-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                        Rahul
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#001254] text-white">
                        Founder
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-slate-500 mb-4 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#001254]" />
                      <span>Operational Excellence &bull; Compliance &amp; Client Dependability</span>
                    </p>

                    {/* Vision Block */}
                    <div className="relative bg-emerald-50/40 border border-emerald-100/70 rounded-xl p-4 sm:p-5">
                      <Quote className="w-6 h-6 text-emerald-600/20 absolute top-3 right-3" />
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1.5">
                        <Target className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Leadership Vision</span>
                      </div>
                      <blockquote className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                        &ldquo;Dependability is the bedrock of our business. At Growora, we don&apos;t simply process files—we build long-term partnerships with clients by delivering guaranteed turnaround times, uncompromising accuracy, and absolute clarity at every step of their documentation and operational roadmap.&rdquo;
                      </blockquote>
                    </div>

                    {/* Key Contributions */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 font-medium">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>End-to-end operational execution</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Rigorous document verification &amp; quality control</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Client-first support and transparent workflows</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Strategic process automation and scaling</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── CALL TO ACTION BANNER (COMPACT) ── */}
        <section className="mt-4 sm:mt-6">
          <div className="w-full px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
            <div className="bg-gradient-to-r from-[#001254] via-[#001c7d] to-[#001254] rounded-2xl p-6 sm:p-8 text-white text-center relative overflow-hidden shadow-lg shadow-[#001254]/15">
              <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Ready to Start Your UAE Business?
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-blue-100">
                  Speak directly with our expert advisory team for a free, no-obligation corporate consultation.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-xl bg-white text-[#001254] font-bold text-xs sm:text-sm shadow hover:bg-blue-50 transition-all duration-200"
                  >
                    Schedule Free Consultation
                  </Link>
                  <Link
                    href="/services"
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 transition-all duration-200"
                  >
                    View All Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}
