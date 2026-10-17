'use client';

import Link from 'next/link';
import { useCompanyMe } from '@/features/companies/hooks';
import { useCompanyDocuments, useCompanyEmployees } from '@/features/documents/hooks';
import { useServices } from '@/features/services/hooks';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Users,
  FileText,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  Upload,
  UserPlus,
} from 'lucide-react';

export default function CompanyDashboardPage() {
  const { data: company } = useCompanyMe();
  const { data: companyDocs = [] } = useCompanyDocuments();
  const { data: employees = [] } = useCompanyEmployees();
  const { data: services = [] } = useServices();

  if (!company) {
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
            <span>Verified UAE Enterprise Partner</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Welcome, {company.name}
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Manage your company documents, maintain Employeerecords and paperwork, and scale with
            Growora&apos;s corporate solutions.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <Link
            href="/company/Employee"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#001254] text-xs font-bold rounded-xl shadow-xs hover:bg-slate-100 transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Manage Employees</span>
          </Link>
          <Link
            href="/company/documents"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900/60 text-white text-xs font-bold rounded-xl border border-white/20 hover:bg-blue-900 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Company Docs</span>
          </Link>
        </div>
      </div>

      {/* Account Info & Statistics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Company Employee Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#001254]" />
              Company Details
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3 h-3" /> Verified
            </span>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Building2 className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Company Name</p>
                <p className="font-semibold text-slate-800">{company.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Registered Email</p>
                <p className="font-semibold text-slate-800 break-all">{company.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Contact Phone</p>
                <p className="font-semibold text-slate-800">{company.phone}</p>
              </div>
            </div>

            {/* License Issued Emirate */}
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">License Issued Emirate</p>
                <p className="font-semibold text-slate-800">
                  {company.emirate || 'Not specified'}
                </p>
              </div>
            </div>

            {/* Total Employees */}
            <div className="flex items-start gap-3">
              <Users className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Total Employees</p>
                <p className="font-semibold text-slate-800">
                  {company.totalEmployees ?? 'Not specified'}
                </p>
              </div>
            </div>

            {/* Office Address */}
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Office Address</p>
                <p className="font-semibold text-slate-800">
                  {company.address || 'Address not specified'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-400">Registered On</p>
                <p className="font-semibold text-slate-800">
                  {new Date(company.createdAt).toLocaleDateString(undefined, {
                    dateStyle: 'long',
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/company/Employee"
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-[#001254] bg-blue-50/80 hover:bg-blue-100 rounded-xl transition-colors"
            >
              Update Company Employee
            </Link>
          </div>
        </div>

        {/* Quick Summary Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Company Documents Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Company Documents</h3>
              <p className="text-xs text-slate-500 mt-1">
                Trade license, MOA, establishment cards, and corporate certificates.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-900">
                  {companyDocs.length}
                </span>
                <span className="text-xs text-slate-500 ml-1.5">files</span>
              </div>
              <Link
                href="/company/documents"
                className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1"
              >
                <span>View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* EmployeeDocuments Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">EmployeeDocuments</h3>
              <p className="text-xs text-slate-500 mt-1">
                Maintain Employeerecords, Emirates IDs, visas, and contracts in R2.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-900">
                  {employees.length}
                </span>
                <span className="text-xs text-slate-500 ml-1.5">Employees</span>
              </div>
              <Link
                href="/company/Employee"
                className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
              >
                <span>Manage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Dynamic Services Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Corporate Services</h3>
              <p className="text-xs text-slate-500 mt-1">
                Corporate structuring, compliance, accounting, PRO, and visa quotas.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-900">
                  {services.length}
                </span>
                <span className="text-xs text-slate-500 ml-1.5">available</span>
              </div>
              <Link
                href="/company/services"
                className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
