'use client';

import Link from 'next/link';
import { useIndividualMe } from '@/features/individuals/hooks';
import { useIndividualDocuments } from '@/features/documents/hooks';
import { useServices } from '@/features/services/hooks';
import {
  User,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  FileText,
  Briefcase,
  ArrowRight,
  Upload,
} from 'lucide-react';

export default function IndividualDashboardPage() {
  const { data: individual } = useIndividualMe();
  const { data: documents = [] } = useIndividualDocuments();
  const { data: services = [] } = useServices();

  if (!individual) {
    return (
      <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto">
        <div className="h-44 bg-slate-100 rounded-3xl animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />
          <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />
          <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-[#001254] text-white rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-blue-200 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Personal Account</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Welcome, {individual.name}
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Manage your personal documents securely in Cloudflare R2 private storage and explore our
            suite of premium UAE business and personal services.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <Link
            href="/individual/documents"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#001254] text-xs font-bold rounded-xl shadow-xs hover:bg-slate-100 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Documents</span>
          </Link>
          <Link
            href="/individual/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900/60 text-white text-xs font-bold rounded-xl border border-white/20 hover:bg-blue-900 transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Account Info & Statistics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Individual Employee Overview */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <User className="w-4 h-4 text-[#001254]" />
              Account Details
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3 h-3" /> Active
            </span>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Full Name</p>
                <p className="font-semibold text-slate-800">{individual.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Registered Email</p>
                <p className="font-semibold text-slate-800 break-all">{individual.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Phone Number</p>
                <p className="font-semibold text-slate-800">{individual.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Member Since</p>
                <p className="font-semibold text-slate-800">
                  {new Date(individual.createdAt).toLocaleDateString(undefined, {
                    dateStyle: 'long',
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/individual/Employee"
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-[#001254] bg-blue-50/80 hover:bg-blue-100 rounded-xl transition-colors"
            >
              Edit Employee Info
            </Link>
          </div>
        </div>

        {/* Quick Summary Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Document Storage Summary */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Document Vault</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your personal IDs, passports, and certifications stored securely in Cloudflare R2.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-900">
                  {documents.length}
                </span>
                <span className="text-xs text-slate-500 ml-1.5">files uploaded</span>
              </div>
              <Link
                href="/individual/documents"
                className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1"
              >
                <span>Manage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Available Services Summary */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Growora Services</h3>
              <p className="text-xs text-slate-500 mt-1">
                Explore tailored residency, licensing, banking, and professional personal services.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-900">
                  {services.length}
                </span>
                <span className="text-xs text-slate-500 ml-1.5">services available</span>
              </div>
              <Link
                href="/individual/services"
                className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1"
              >
                <span>Browse</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
