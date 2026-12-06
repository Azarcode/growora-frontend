'use client';

import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
import {
  FileText,
  ShieldAlert,
  Scale,
  CheckCircle2,
  AlertCircle,
  Building2,
  Lock,
  ArrowRight,
  Gavel,
  Briefcase,
  HelpCircle,
} from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-poppins selection:bg-[#001254] selection:text-white flex flex-col justify-between">
      {/* ── RESPONSIVE PUBLIC HEADER ── */}
      <PublicHeader />

      {/* ── HEADER BANNER ── */}
      <section className="bg-white border-b border-slate-100 py-10 sm:py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/40 via-transparent to-emerald-50/30 pointer-events-none" />
        <div className="w-full px-4 sm:px-6 lg:px-12 max-w-[1200px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100 mb-3">
            <Scale className="w-3.5 h-3.5 text-[#001254]" />
            <span>Terms of Engagement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Terms of <span className="text-[#001254]">Service</span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before accessing or utilizing Growora&apos;s corporate setup, attestation, and PRO platform.
          </p>

          {/* Quick Switch to Privacy */}
          <div className="mt-6 flex items-center justify-center gap-3 text-xs font-medium">
            <Link
              href="/privacy"
              className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:text-[#001254] hover:bg-slate-200 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="px-3 py-1 rounded-full bg-[#001254] text-white font-semibold">
              Terms of Service
            </span>
          </div>
        </div>
      </section>

      {/* ── CONTENT CONTAINER ── */}
      <main className="w-full px-4 sm:px-6 lg:px-8 max-w-[1100px] mx-auto py-10 sm:py-14">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-sm space-y-10">

          {/* 01 Acceptance of terms */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                01
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Acceptance of Terms
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                If you do not agree to these Terms, do not use Growora Online or our corporate services. If you use the services on behalf of a company or corporate entity, you represent and warrant that you hold legitimate legal authority to bind that entity to these Terms.
              </p>
            </div>
          </section>

          {/* 02 About Growora */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                02
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                About Growora
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Growora is an independent document consultancy and corporate services provider helping clients with UAE business setup, commercial trade licensing, PRO services, visas, document attestation, AML/compliance support, and related administrative corporate services across all 7 Emirates. We are an independent private entity and are not affiliated with any government authority, embassy, consulate, or ministry.
              </p>
            </div>
          </section>

          {/* 03 Eligibility */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                03
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Eligibility
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                You must be at least 18 years old and legally capable of entering into binding contracts under applicable UAE and international law to use our paid corporate services. You must provide true, complete, and accurate information and keep it updated throughout your service lifecycle.
              </p>
            </div>
          </section>

          {/* 04 Accounts and security */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                04
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Accounts and Security
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                You are responsible for maintaining the confidentiality of your account credentials, passwords, and two-factor authentication tokens, as well as all activities occurring under your account. Notify us immediately at <strong className="text-[#001254]">sales@groworauae.com</strong> if you detect or suspect unauthorized access. Growora reserves the right to suspend or terminate accounts that appear compromised, abusive, or fraudulent.
              </p>
            </div>
          </section>

          {/* 05 Services */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                05
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Services &amp; Government Processing
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Service descriptions, timelines, and fees shown on Growora Online are honest estimates unless formally confirmed in a written agreement. Actual government processing times, document verifications, security clearances, and official approvals are under the exclusive sovereign authority of the respective UAE ministries and free zone regulators, and may adjust without prior notice. Growora does not guarantee the approval or issuance of any government visa or license.
              </p>
              <p>
                Where we assist with filings, Growora acts as an authorized service intermediary based on the instructions, documents, and corporate declarations you provide. You remain strictly responsible for the accuracy and legal validity of submitted materials.
              </p>
            </div>
          </section>

          {/* 06 Documents and information you provide */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                06
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Documents and Information You Provide
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                You warrant that all corporate documents, identification papers, and information you upload or submit to Growora are genuine, complete, unadulterated, and lawfully obtained, and that you hold the legal entitlement to share them with us for government and attestation processing. Providing false, forged, or incomplete documents may result in immediate rejection, regulatory fines, account suspension, and civil or criminal liability.
              </p>
            </div>
          </section>

          {/* 07 Fees and payments */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                07
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Fees and Payment Terms
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Invoices and quotes reflect Growora professional advisory fees and/or official government surcharges. Official government fees disbursed to state departments are non-refundable once committed. Online transactions are processed by certified third-party payment gateways under their terms. You authorize Growora and its authorized payment partners to process applicable balances for requested services.
              </p>
              <ul className="list-disc pl-5 space-y-1 marker:text-[#001254]">
                <li>Official quotes remain valid for the period specified or until government tariff changes take effect.</li>
                <li>Additional government, courier, or translation fees may apply if official regulatory requirements expand mid-process.</li>
                <li>Wallet credits, promotional rates, and packaged bundles are subject to their stated terms.</li>
              </ul>
            </div>
          </section>

          {/* 08 Acceptable use */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                08
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Acceptable Use Policy
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>When using Growora, you agree not to:</p>
              <ul className="list-disc pl-5 space-y-1 marker:text-[#001254]">
                <li>Use the platform for any unlawful, fraudulent, or deceptive purposes.</li>
                <li>Interfere with, impair, or disrupt the website, API services, or corporate databases.</li>
                <li>Attempt unauthorized access to other client accounts, server logs, or systems.</li>
                <li>Upload malicious scripts, scrape content at scale, or reverse engineer any software components.</li>
                <li>Harass support specialists or misuse communication channels.</li>
              </ul>
            </div>
          </section>

          {/* 09 Intellectual property */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                09
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Intellectual Property
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Growora branding, trade dress, logos, designs, text, workflows, graphics, and custom software code are the exclusive property of Growora Inc. or its licensors. You may not reproduce, modify, distribute, or create derivative works without prior written consent, except for your private business records relating to completed transactions.
              </p>
            </div>
          </section>

          {/* 10 Third-party services */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                10
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Third-Party Services &amp; Portals
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Our platform integrates with or references third-party payment gateways, bank interfaces, courier delivery networks, and official UAE government portals. These independent services are governed by their respective operating terms. Growora is not responsible for outages or modifications originating outside our direct control.
              </p>
            </div>
          </section>

          {/* 11 Disclaimers */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                11
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Disclaimers
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Services are provided on an &ldquo;as available&rdquo; basis. To the fullest extent permitted by applicable UAE law, Growora disclaims implied warranties of uninterrupted availability or fitness for a particular commercial purpose beyond what is explicitly agreed in a signed service engagement. Regulatory approvals remain subject to state authorities.
              </p>
            </div>
          </section>

          {/* 12 Limitation of liability */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                12
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Limitation of Liability
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                To the maximum extent permitted by UAE law, Growora and its officers, directors, employees, and agents shall not be liable for indirect, incidental, punitive, or consequential damages, or for loss of business profits or opportunities. Growora&apos;s total aggregate liability for any claim shall not exceed the professional service fees paid directly to Growora for the specific engagement giving rise to the claim (excluding government fees committed to authorities).
              </p>
            </div>
          </section>

          {/* 13 Indemnity */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                13
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Indemnity
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                You agree to defend, indemnify, and hold harmless Growora from and against all claims, liabilities, damages, and legal expenses resulting from your breach of these Terms, unlawful conduct, or inaccurate documents and corporate information submitted on your behalf.
              </p>
            </div>
          </section>

          {/* 14 Suspension and termination */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                14
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Suspension and Termination
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                Growora may suspend or terminate service access if you breach these Terms, fail to settle invoiced dues, or where required for compliance or legal integrity. Provisions that by their nature should endure termination (including intellectual property, liability limitations, and indemnity) shall continue in effect.
              </p>
            </div>
          </section>

          {/* 15 Governing law and disputes */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                15
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Governing Law and Dispute Resolution
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                These Terms and all corporate engagements shall be governed by and construed in accordance with the laws of the United Arab Emirates. Competent UAE courts shall hold exclusive jurisdiction to resolve any legal disputes arising in connection with these Terms.
              </p>
            </div>
          </section>

          {/* 16 Changes to these terms */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#001254] text-white">
                16
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Changes to These Terms
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2.5 pl-0 sm:pl-9">
              <p>
                We may modify these Terms periodically to reflect evolving UAE regulations or platform features. Continued use of Growora following posted modifications constitutes your acceptance of the updated terms.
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
