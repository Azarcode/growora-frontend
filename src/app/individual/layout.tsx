'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useIndividualMe } from '@/features/individuals/hooks';
import { logoutIndividual } from '@/features/individuals/api';
import {
  LayoutDashboard,
  User,
  FileText,
  Briefcase,
  LogOut,
  Menu,
  X,
  Loader2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export default function IndividualLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: individual, isLoading, error } = useIndividualMe();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Exact 4 sidebar navigation items required
  const navItems = [
    {
      label: 'Dashboard',
      href: '/individual/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/individual/dashboard',
    },
    {
      label: 'Employee',
      href: '/individual/Employee',
      icon: User,
      active: pathname === '/individual/Employee',
    },
    {
      label: 'Documents',
      href: '/individual/documents',
      icon: FileText,
      active: pathname === '/individual/documents',
    },
    {
      label: 'Services',
      href: '/individual/services',
      icon: Briefcase,
      active: pathname === '/individual/services',
    },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutIndividual();
      router.push('/login?type=individual');
    } catch {
      router.push('/login?type=individual');
    } finally {
      setLoggingOut(false);
    }
  };

  if (mounted && isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-poppins">
        <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-500">Loading personal workspace...</p>
      </div>
    );
  }

  if (mounted && (error || !individual)) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-poppins">
        <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Session Required</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-sm">
          Please log in to your personal account to access this workspace.
        </p>
        <Link
          href="/login?type=individual"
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

        {/* User Brief Card */}
        <div className="px-5 py-4 mx-3 my-3 bg-blue-50/60 rounded-2xl border border-blue-100/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#001254] text-white flex items-center justify-center font-bold text-sm shadow-sm">
              {individual?.name?.charAt(0).toUpperCase() || 'P'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-900 truncate">{individual?.name || 'Personal Account'}</p>
              <p className="text-[11px] text-slate-500 truncate">{individual?.email || ''}</p>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-blue-100/60 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Personal Account</span>
          </div>
        </div>

        {/* Exactly 4 Navigation Items */}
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
