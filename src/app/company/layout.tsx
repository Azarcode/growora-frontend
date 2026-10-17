'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCompanyMe } from '@/features/companies/hooks';
import { logoutCompany } from '@/features/companies/api';
import {
  LayoutDashboard,
  Building2,
  FileText,
  Briefcase,
  Settings,
  LogOut,
  Menu,
  X,
  Loader2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // If public auth route under /company, don't show the dashboard sidebar
  const isAuthPage = [
    '/company/login',
    '/company/register',
    '/company/verify-otp',
    '/company/forgot-password',
    '/company/reset-password',
  ].some((path) => pathname.startsWith(path));

  if (isAuthPage) {
    return <>{children}</>;
  }

  return <CompanyDashboardWrapper>{children}</CompanyDashboardWrapper>;
}

function CompanyDashboardWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: company, isLoading, error } = useCompanyMe();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Exact 5 sidebar navigation items required + Logout
  const navItems = [
    {
      label: 'Dashboard',
      href: '/company/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/company/dashboard',
    },
    {
      label: 'Employee',
      href: '/company/Employee',
      icon: Building2,
      active: pathname === '/company/Employee',
    },
    {
      label: 'Documents',
      href: '/company/documents',
      icon: FileText,
      active: pathname === '/company/documents',
    },
    {
      label: 'Services',
      href: '/company/services',
      icon: Briefcase,
      active: pathname === '/company/services',
    },
    {
      label: 'Settings',
      href: '/company/settings',
      icon: Settings,
      active: pathname === '/company/settings',
    },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutCompany();
      router.push('/login?type=company');
    } catch {
      router.push('/login?type=company');
    } finally {
      setLoggingOut(false);
    }
  };

  if (mounted && isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-poppins">
        <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-500">Loading company workspace...</p>
      </div>
    );
  }

  if (mounted && (error || !company)) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-poppins">
        <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Session Required</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-sm">
          Please log in to your registered company account to view this dashboard.
        </p>
        <Link
          href="/login?type=company"
          className="mt-6 px-6 py-2.5 bg-[#001254] text-white text-sm font-semibold rounded-xl hover:bg-[#001c7d] transition-colors"
        >
          Sign In Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 font-poppins text-slate-800 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Growora Logo"
            width={130}
            height={34}
            className="h-8 w-auto object-contain"
          />
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop & Mobile Drawer Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-200 ease-in-out md:translate-x-0 md:static ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={140}
              height={36}
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Company Brief Card */}
        <div className="px-5 py-4 mx-3 my-3 bg-blue-50/60 rounded-2xl border border-blue-100/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254] text-white flex items-center justify-center font-bold text-sm shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-900 truncate">{company?.name || 'Company Workspace'}</p>
              <p className="text-[11px] text-slate-500 truncate">{company?.email || ''}</p>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-blue-100/60 flex items-center justify-between text-[10px] font-semibold">
            <span className="text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified Partner
            </span>
            <span className="text-[#001254] font-medium">{company?.emirate || 'UAE'}</span>
          </div>
        </div>

        {/* Exactly 5 Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${item.active
                    ? 'bg-[#001254] text-white shadow-sm shadow-[#001254]/20'
                    : 'text-slate-600 hover:text-[#001254] hover:bg-slate-100/80'
                  }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${item.active ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50/80 transition-colors cursor-pointer disabled:opacity-50"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{loggingOut ? 'Signing out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
