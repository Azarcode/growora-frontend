'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';

/* ── Crisp, Accessible Brand SVG Icons ── */
function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function PublicFooter() {
  return (
    <footer className="w-full bg-[#000d3d] text-white border-t border-blue-950 font-poppins relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── MAIN VERTICAL FOOTER BODY ── */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16 max-w-[1600px] mx-auto pt-14 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12">

          {/* ── COLUMN 1: BRAND BIO & SOCIALS (Vertical Stack) ── */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <Link href="/" className="inline-block w-fit group">
              <div className="bg-white/95 px-3 py-1.5 rounded-xl border border-white/20 w-fit">
                <Image
                  src="/logo.png"
                  alt="Growora Logo"
                  width={150}
                  height={38}
                  className="h-8 w-auto object-contain transition-opacity group-hover:opacity-90"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed max-w-sm">
              Empowering global entrepreneurs, corporate entities, and individuals with transparent, fast-track UAE business setup, document attestation, and PRO services across all 7 Emirates.
            </p>

            {/* Social Media Channels (Vertical Stack with Badges) */}
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200/90 mb-3">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/growora_business_consultancy?dmpr=MWxzc2o1dWQwdnVjcg%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Growora on Instagram"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 border border-white/15 text-white transition-all duration-200 shadow-sm"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-300 group-hover:text-white transition-colors" />
                  <span className="text-xs font-semibold">Instagram</span>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/147060825/admin/dashboard/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Growora on LinkedIn"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#0077b5] border border-white/15 text-white transition-all duration-200 shadow-sm"
                >
                  <LinkedInIcon className="w-4 h-4 text-sky-300 group-hover:text-white transition-colors" />
                  <span className="text-xs font-semibold">LinkedIn</span>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1CTtoBU2T6/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Growora on Facebook"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#1877f2] border border-white/15 text-white transition-all duration-200 shadow-sm"
                >
                  <FacebookIcon className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                  <span className="text-xs font-semibold">Facebook</span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/9710581072310"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Growora on WhatsApp"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#25D366] border border-white/15 text-white transition-all duration-200 shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-300 group-hover:text-white transition-colors" />
                  <span className="text-xs font-semibold">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* ── COLUMN 2: CORPORATE SERVICES (Vertical List) ── */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Corporate Services
            </h3>
            <ul className="flex flex-col space-y-2.5 text-xs sm:text-sm text-blue-100/70">
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Mainland Company Setup</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Free Zone Company Formation</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>PRO &amp; Government Liaison</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Document Attestation &amp; MOFA</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>AML / CFT Compliance</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Corporate Bank Account Opening</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* ── COLUMN 3: QUICK NAVIGATION (Vertical List) ── */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Navigation
            </h3>
            <ul className="flex flex-col space-y-2.5 text-xs sm:text-sm text-blue-100/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition-colors">
                  Knowledge Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* ── COLUMN 4: LEGAL & PORTALS (Vertical List) ── */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Legal &amp; Client Portals
            </h3>
            <ul className="flex flex-col space-y-2.5 text-xs sm:text-sm text-blue-100/70">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors font-medium">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors font-medium">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Client Portal Sign In
                </Link>
              </li>
              <li>
                <Link href="/company/register" className="hover:text-white transition-colors">
                  Register New Company
                </Link>
              </li>
              <li>
                <Link href="/company/login" className="hover:text-white transition-colors">
                  Company Portal Login
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-all duration-200"
              >
                <span>Free Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* ── BOTTOM STRIP (Vertical / Responsive Stack) ── */}
      <div className="w-full border-t border-white/10 bg-[#000a2e] py-6">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16 max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-blue-200/60">
            &copy; 2026 Growora Inc. All rights reserved. Registered &amp; Operating Across All 7 Emirates, United Arab Emirates.
          </p>
          <div className="flex items-center gap-4 text-xs text-blue-200/80">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
