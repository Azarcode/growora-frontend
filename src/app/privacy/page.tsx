'use client';

import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
import {
  ShieldCheck,
  FileText,
  Lock,
  Eye,
  Database,
  UserCheck,
  CreditCard,
  History,
  Scale,
  Smartphone,
  Globe,
  Cookie,
  Mail,
  Building2,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-poppins selection:bg-[#001254] selection:text-white flex flex-col justify-between">
      {/* ── RESPONSIVE PUBLIC HEADER ── */}
      <PublicHeader />

      {/* ── HEADER BANNER ── */}
      <section className="bg-white border-b border-slate-100 py-10 sm:py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/40 via-transparent to-emerald-50/30 pointer-events-none" />
        <div className="w-full px-4 sm:px-6 lg:px-12 max-w-[1200px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100 mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#001254]" />
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Privacy <span className="text-[#001254]">Policy</span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            How Growora collects, protects, processes, and respects your personal and corporate data across all our UAE corporate setup services.
          </p>

          {/* Quick Switch to Terms */}
          <div className="mt-6 flex items-center justify-center gap-3 text-xs font-medium">
            <span className="px-3 py-1 rounded-full bg-[#001254] text-white font-semibold">
              Privacy Policy
            </span>
            <Link
              href="/terms"
              className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:text-[#001254] hover:bg-slate-200 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTENT CONTAINER ── */}
      <main className="w-full px-4 sm:px-6 lg:px-8 max-w-[1100px] mx-auto py-10 sm:py-14">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-sm space-y-10">

          {/* 01 Who we are */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                01
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Who We Are
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Growora Online is operated by <strong className="text-slate-800">Growora Inc.</strong>, an independent document consultancy and corporate services provider operating across the United Arab Emirates. We are not a government authority, embassy, consulate, or ministry.
              </p>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="font-medium">
                  Official Advisory Contact: <strong className="text-[#001254]">sales@groworauae.com</strong>
                </span>
                <span className="text-slate-500">United Arab Emirates | All 7 Emirates</span>
              </div>
            </div>
          </section>

          {/* 02 Scope */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                02
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Scope of this Policy
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                This policy applies to personal and corporate data processed through our website (<strong className="text-slate-800">www.groworauae.com</strong>), mobile applications distributed via Google Play or other official app stores, customer accounts, digital client portals, WhatsApp/phone communications, and offline service delivery related to those channels.
              </p>
            </div>
          </section>

          {/* 03 Information we collect */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                03
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Information We Collect
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3 pl-0 sm:pl-9">
              <p>Depending on how you use our services, we may collect:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                <li className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block text-xs mb-1">Identity &amp; Contact Data</strong>
                  <span>Name, email, phone number, nationality, date of birth, Emirates ID, or passport details where required for licensing and visas.</span>
                </li>
                <li className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block text-xs mb-1">Business Data</strong>
                  <span>Company name, commercial trade license details, activity classification, and shareholder/partner records.</span>
                </li>
                <li className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block text-xs mb-1">Account &amp; Portal Data</strong>
                  <span>Login credentials, profile preferences, submitted service requests, and communication history.</span>
                </li>
                <li className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block text-xs mb-1">Uploaded Documents</strong>
                  <span>Certificates, legal forms, identity documents, and supporting files needed to complete government or attestation procedures.</span>
                </li>
                <li className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block text-xs mb-1">Billing &amp; Transaction Data</strong>
                  <span>Transaction records, payment references, and invoices. Card details are processed directly by certified payment gateways; Growora does not store full card numbers.</span>
                </li>
                <li className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block text-xs mb-1">Device &amp; Diagnostic Data</strong>
                  <span>IP address, browser type, device identifiers, approximate location derived from IP, diagnostic logs, and page visits.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* 04 How we use your information */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                04
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                How We Use Your Information
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2 pl-0 sm:pl-9">
              <p>We use collected data solely to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600 marker:text-[#001254]">
                <li>Create and manage your Growora corporate account and digital service workspace.</li>
                <li>Deliver requested business setup, mainland/free zone licensing, PRO, visa, document attestation, and compliance services.</li>
                <li>Process payments, installments, and official accounting invoices.</li>
                <li>Provide real-time milestone updates, appointment scheduling, and customer support.</li>
                <li>Improve system performance, data security, and platform reliability.</li>
                <li>Detect and prevent unauthorized access, fraud, or misuse of corporate services.</li>
                <li>Comply with UAE legal, regulatory, and official government filing requirements.</li>
                <li>Send essential operational notices; marketing messages are only sent where permitted and always include a clear opt-out.</li>
              </ul>
            </div>
          </section>

          {/* 05 Legal bases */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                05
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Legal Bases and Necessity
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                We process your information where necessary to execute our service contract with you, fulfill legal obligations (including mandatory UAE government filings and AML requirements), pursue legitimate organizational interests such as digital security, or where you have given affirmative consent.
              </p>
            </div>
          </section>

          {/* 06 How we share information */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                06
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                How We Share Information
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2 pl-0 sm:pl-9">
              <p className="font-semibold text-slate-800">
                Growora does not sell or rent your personal or business data under any circumstances.
              </p>
              <p>We may share information strictly with:</p>
              <ul className="list-disc pl-5 space-y-1.5 marker:text-[#001254]">
                <li>Competent UAE government authorities, licensing bodies, and free zone authorities as required to execute your setup or document requests.</li>
                <li>Certified payment processors to securely authorize and fulfill transactions.</li>
                <li>Encrypted cloud hosting, database, and messaging infrastructure providers operating strictly under our instructions.</li>
                <li>Professional legal advisers, certified accountants, and auditors bound by confidentiality obligations.</li>
                <li>Judicial or law enforcement bodies when strictly required by enforceable UAE law.</li>
              </ul>
            </div>
          </section>

          {/* 07 Payments */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                07
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Payment Processing
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Online payment transactions are processed directly by certified third-party payment gateways conforming to PCI-DSS standards. Growora receives confirmation of payment status and billing metadata required for financial auditing and service initiation. We never store credit or debit card numbers on our servers.
              </p>
            </div>
          </section>

          {/* 08 Data retention */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                08
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Data Retention
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                We retain personal and corporate information only as long as needed to fulfill the stated services, maintain legal business records, address ongoing client requirements, and comply with UAE regulatory retention statutes. When data is no longer necessary, it is permanently purged or anonymized.
              </p>
            </div>
          </section>

          {/* 09 Security */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                09
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Data Security
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                We implement comprehensive technical and organizational safeguards designed to protect personal data against unauthorized access, loss, or alteration. These include strict role-based access controls, encrypted transport (HTTPS/TLS 1.3), automated security auditing, and isolated document repositories. Users are responsible for maintaining strong credentials for their personal or company accounts.
              </p>
            </div>
          </section>

          {/* 10 Your rights */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                10
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Your Rights
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>Subject to applicable UAE data protection laws, you hold the right to:</p>
              <ul className="list-disc pl-5 space-y-1 marker:text-[#001254]">
                <li>Request access to the personal records Growora maintains regarding your account.</li>
                <li>Request correction of inaccurate or incomplete information.</li>
                <li>Request deletion of data where legal retention obligations no longer apply.</li>
                <li>Object to or restrict specific processing operations.</li>
                <li>Withdraw consent where processing was previously based on consent.</li>
                <li>Receive a portable copy of your provided records.</li>
              </ul>
              <p className="pt-2">
                To submit an inquiry regarding your data rights, contact our advisory desk at <strong className="text-[#001254]">sales@groworauae.com</strong>.
              </p>
            </div>
          </section>

          {/* 11 Children's privacy */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                11
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Children&apos;s Privacy
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Growora Online services are exclusively intended for adults, business owners, and corporate enterprises. We do not knowingly collect information from individuals under the age of 18.
              </p>
            </div>
          </section>

          {/* 12 International transfers */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                12
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                International Transfers
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Your information is primarily stored and processed within the UAE. Where specialized third-party cloud infrastructure operates across borders, we take rigorous measures to ensure data protection standards compliant with UAE regulations.
              </p>
            </div>
          </section>

          {/* 13 Cookies */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                13
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Cookies and Similar Technologies
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Our digital platform uses cookies and local storage tokens to keep you securely signed in, preserve active preferences, analyze site performance, and protect against cross-site request forgery. You can adjust cookie preferences in your browser settings.
              </p>
            </div>
          </section>

          {/* 14 Mobile App */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                14
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Mobile Application Permissions
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                If you access Growora through mobile applications distributed via Google Play or other official app stores, the application may request permissions necessary for service delivery:
              </p>
              <ul className="list-disc pl-5 space-y-1 marker:text-[#001254]">
                <li><strong className="text-slate-800">Internet Access:</strong> To sync service milestones and communicate with the secure backend.</li>
                <li><strong className="text-slate-800">Camera / Media Access:</strong> Strictly when you choose to scan or upload corporate documents.</li>
                <li><strong className="text-slate-800">Push Notifications:</strong> To alert you of government approvals or document readiness.</li>
              </ul>
            </div>
          </section>

          {/* 15 Changes to this policy */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                15
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Changes to This Policy
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Growora reserves the right to periodically update this Privacy Policy. Continued use of our platform constitutes acknowledgment of the updated policy terms.
              </p>
              <p className="text-xs text-slate-400 pt-2">
                Last updated: October 2026
              </p>
            </div>
          </section>

        </div>
      </main>

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}
