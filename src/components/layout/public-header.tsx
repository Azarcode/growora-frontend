'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  LogIn,
  Briefcase,
  Home,
  Layers,
  BookOpen,
  Info,
  Phone,
  MessageCircle,
} from 'lucide-react';

interface PublicHeaderProps {
  activeRoute?: 'home' | 'services' | 'blogs' | 'about' | 'contact';
}

export function PublicHeader({ activeRoute }: PublicHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMobileMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/', id: 'home', icon: Home },
    { label: 'Services', href: '/services', id: 'services', icon: Layers },
    { label: 'Blogs', href: '/blogs', id: 'blogs', icon: BookOpen },
    { label: 'About Us', href: '/about', id: 'about', icon: Info },
    { label: 'Contact Us', href: '/contact', id: 'contact', icon: Phone },
  ];

  const currentActive =
    activeRoute ||
    (pathname === '/'
      ? 'home'
      : pathname?.startsWith('/services')
      ? 'services'
      : pathname?.startsWith('/blogs')
      ? 'blogs'
      : pathname?.startsWith('/about')
      ? 'about'
      : pathname?.startsWith('/contact')
      ? 'contact'
      : undefined);

  return (
    <>
      {/* ── TOP ANNOUNCEMENT BAR ── */}
      <div className="bg-[#001254] text-white text-[11px] sm:text-xs md:text-sm font-medium py-2 px-3 sm:px-4 text-center tracking-tight flex items-center justify-center gap-1.5 sm:gap-2 relative z-30">
        <Image
          src="/icon.png"
          alt="UAE Flag"
          width={18}
          height={18}
          className="w-4 h-4 rounded-full object-cover shrink-0"
        />
        <span className="truncate sm:overflow-visible">
          Start your UAE business journey today. Free consultation available.
        </span>
        <Link
          href="/contact"
          className="underline font-bold hover:text-blue-200 transition-colors inline-flex items-center gap-0.5 shrink-0 ml-1"
        >
          <span>Claim</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* ── STICKY NAVIGATION BAR ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100/90 transition-all">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16 h-16 sm:h-20 flex items-center justify-between max-w-[1600px] mx-auto">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={160}
              height={42}
              priority
              className="h-8 sm:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-85"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-600">
            {navLinks.map((link) => {
              const isActive = currentActive === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`transition-colors duration-150 ${
                    isActive
                      ? 'text-[#001254] font-bold'
                      : 'hover:text-[#001254] hover:font-medium'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/login"
              className="hidden sm:inline-flex px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#001254] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Get Started</span>
            </Link>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Mobile Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:text-[#001254] hover:bg-slate-50 transition-colors ml-1 cursor-pointer shadow-2xs"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── FULL-SCREEN MOBILE NAVIGATION DRAWER (RENDERED OUTSIDE <header> TO AVOID BACKDROP CONTAINING BLOCK) ── */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-[9999] md:hidden bg-slate-900/60 backdrop-blur-xs flex flex-col justify-end transition-opacity duration-200"
        >
          {/* Backdrop Click-to-Close Area */}
          <div
            className="absolute inset-0"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Mobile Drawer Panel */}
          <div className="relative w-full h-[92vh] max-h-[850px] bg-white rounded-t-3xl shadow-2xl flex flex-col z-10 overflow-hidden animate-in slide-in-from-bottom duration-300">
            {/* Drawer Top Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <Image
                  src="/logo.png"
                  alt="Growora Logo"
                  width={130}
                  height={34}
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Navigation Menu"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {/* Main Navigation Links */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
                  Navigation
                </p>
                <div className="space-y-1.5">
                  {navLinks.map((link) => {
                    const isActive = currentActive === link.id;
                    const IconComponent = link.icon;
                    return (
                      <Link
                        key={link.id}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-[#001254] text-white shadow-xs'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-[#001254]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <IconComponent
                            className={`w-4 h-4 ${
                              isActive ? 'text-blue-300' : 'text-slate-400'
                            }`}
                          />
                          <span>{link.label}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 ${
                            isActive ? 'text-white/70' : 'text-slate-300'
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Client Portals & Sign In */}
              <div className="pt-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
                  Account Portals
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white text-xs font-bold text-slate-700 hover:text-[#001254] transition-all"
                  >
                    <LogIn className="w-4 h-4 text-[#001254]" />
                    <span>Client Sign In</span>
                  </Link>
                  <Link
                    href="/company/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white text-xs font-bold text-slate-700 hover:text-[#001254] transition-all"
                  >
                    <Briefcase className="w-4 h-4 text-[#001254]" />
                    <span>Company Portal</span>
                  </Link>
                </div>
              </div>

              {/* Direct Support Quick Connect */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">Need Immediate Help?</p>
                  <p className="text-[11px] text-slate-500">Advisors available across UAE</p>
                </div>
                <a
                  href="https://wa.me/9710581072310"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-bold shadow-xs hover:opacity-90"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Sticky Bottom Call-To-Action */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-sm font-bold shadow-md shadow-[#001254]/20 transition-all"
              >
                <Building2 className="w-4 h-4" />
                <span>Start UAE Business Setup</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
