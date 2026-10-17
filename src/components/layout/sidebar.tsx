'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/features/auth/hooks';
import {
  LayoutDashboard,
  MessageSquareText,
  Building2,
  Users,
  Briefcase,
  Newspaper,
  BookOpen,
  Settings,
  LogOut,
  Menu,
  X,
  Lock,
} from 'lucide-react';
import { useState } from 'react';

interface NavLinksContentProps {
  pathname: string;
  onNavigate?: () => void;
  onLogout: () => void;
}

function NavLinksContent({ pathname, onNavigate, onLogout }: NavLinksContentProps) {
  const navItems = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/dashboard',
    },
    {
      label: 'Quick Enquiries',
      href: '/enquiries',
      icon: MessageSquareText,
      active: pathname === '/enquiries' || pathname.startsWith('/enquiries/'),
      locked: true,
    },
    {
      label: 'Personal',
      href: '/individuals',
      icon: Users,
      active: pathname === '/individuals' || pathname.startsWith('/individuals/'),
      locked: true,
    },
    {
      label: 'Companies',
      href: '/companies',
      icon: Building2,
      active: pathname === '/companies' || pathname.startsWith('/companies/'),
      locked: true,
    },
    {
      label: 'Services',
      href: '/services',
      icon: Briefcase,
      active: pathname === '/services' || pathname.startsWith('/services/'),
    },
    {
      label: 'News',
      href: '/news',
      icon: Newspaper,
      active: pathname === '/news' || pathname.startsWith('/news/'),
    },
    {
      label: 'Blogs',
      href: '/blogs',
      icon: BookOpen,
      active: pathname === '/blogs' || pathname.startsWith('/blogs/'),
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: Settings,
      active: pathname === '/settings' || pathname.startsWith('/settings/'),
    },
  ];

  return (
    <>
      <div className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const commonClassName = `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            item.locked
              ? 'opacity-60 cursor-not-allowed bg-slate-100/60 text-slate-400'
              : item.active
              ? 'bg-[#001254] text-white shadow-sm shadow-[#001254]/20 font-semibold'
              : 'text-slate-600 hover:text-[#001254] hover:bg-blue-50/50'
          }`;

          const content = (
            <>
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    item.locked
                      ? 'text-slate-400'
                      : item.active
                      ? 'text-white'
                      : 'text-slate-500'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.locked && <Lock className="w-3.5 h-3.5 shrink-0 text-slate-400" />}
            </>
          );

          if (item.locked) {
            return (
              <div key={item.label} className={commonClassName}>
                {content}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={commonClassName}
            >
              {content}
            </Link>
          );
        })}
      </div>

      <div className="pt-4 mt-auto border-t border-slate-100">
        <button
          onClick={() => {
            onNavigate?.();
            onLogout();
          }}
          className="flex w-full items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50/80 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200/80 sticky top-0 z-40 shadow-xs">
        <Link href="/dashboard" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Growora Logo"
            width={140}
            height={36}
            className="h-8 w-auto object-contain"
          />
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#001254]" />}
        </button>
      </div>

      {/* Mobile Overlay & Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="fixed inset-y-0 left-0 w-68 bg-white p-6 shadow-2xl flex flex-col z-50 border-r border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                <Image
                  src="/logo.png"
                  alt="Growora Logo"
                  width={150}
                  height={38}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavLinksContent
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
              onLogout={logout}
            />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/80 min-h-screen p-6 shrink-0 sticky top-0 h-screen">
        <div className="pb-6 mb-6 border-b border-slate-100">
          <Link href="/dashboard" className="block">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={160}
              height={40}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>
        <NavLinksContent
          pathname={pathname}
          onLogout={logout}
        />
      </aside>
    </>
  );
}