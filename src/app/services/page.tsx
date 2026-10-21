'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
import { useServices } from '@/features/services/hooks';
import { useDebounce } from '@/hooks/use-debounce';
import {
  Building2,
  ArrowRight,
  Layers,
  ChevronRight,
  Search,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';

export default function DedicatedServicesPage() {
  const { data: services = [], isLoading } = useServices();

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 250);

  const filteredServices = services.filter((service) => {
    const q = debouncedSearchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      service.title.toLowerCase().includes(q) ||
      (service.description && service.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 font-poppins selection:bg-[#001254] selection:text-white overflow-x-hidden">
      {/* ── PUBLIC RESPONSIVE HEADER WITH MOBILE DRAWER ── */}
      <PublicHeader activeRoute="services" />

      {/* ── HERO BANNER ── */}
      <section className="relative w-full bg-gradient-to-b from-slate-50/80 via-white to-slate-50/50 py-16 sm:py-20 border-b border-slate-100">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#001254] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 inline-block mb-4">
            Our Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#001254] tracking-tight leading-tight">
            Our Services
          </h1>
          <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Comprehensive business setup, mainland &amp; free zone licensing, corporate banking, visa assistance, and compliance solutions tailored for modern organizations in the UAE.
          </p>

          {/* ── SEARCH BAR WITH BEAUTIFUL BUTTON & FILTER PILLS ── */}
          <div className="mt-8 max-w-2xl mx-auto">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative flex items-center bg-white rounded-2xl sm:rounded-full border border-slate-200/90 shadow-md shadow-slate-900/5 hover:border-blue-300 focus-within:border-[#001254] focus-within:ring-4 focus-within:ring-[#001254]/10 transition-all p-1.5 sm:p-2"
            >
              <Search className="w-5 h-5 text-slate-400 ml-3 sm:ml-4 shrink-0 transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across all UAE corporate services (e.g. Freezone, Mainland, Visa)..."
                className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base outline-none px-3 py-1.5"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors mr-1 cursor-pointer shrink-0"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-[#001254] hover:bg-[#001c7d] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#001254]/20 hover:shadow-lg hover:shadow-[#001254]/30 active:scale-95 transition-all shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </form>

            {/* Quick Popular Keywords */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs">
              <span className="text-slate-400 font-medium hidden sm:inline">Popular:</span>
              {['Mainland', 'Free Zone', 'Golden Visa', 'Corporate Tax', 'Bank Account'].map((tag) => {
                const active = searchQuery.toLowerCase() === tag.toLowerCase();
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(active ? '' : tag)}
                    className={`px-3 py-1 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#001254] text-white border-[#001254] shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#001254]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-rose-600 hover:underline ml-1 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> 100% Digital Execution
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> All 7 Emirates Registered
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Dedicated Account Manager
            </span>
          </div>
        </div>
      </section>

      {/* ── ALL SERVICES GRID ── */}
      <section className="py-16 sm:py-20 bg-slate-50/40">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200/70">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                All Available Services
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {isLoading
                  ? 'Loading catalog...'
                  : debouncedSearchQuery
                  ? `Found ${filteredServices.length} match${filteredServices.length === 1 ? '' : 'es'} for "${debouncedSearchQuery}"`
                  : `Showing all ${services.length} services`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {debouncedSearchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                >
                  Clear filter
                </button>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#001254] hover:text-blue-700 transition-colors"
              >
                <span>Custom Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs animate-pulse space-y-4"
                >
                  <div className="h-52 bg-slate-100 rounded-2xl w-full" />
                  <div className="h-6 bg-slate-100 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                  <div className="h-4 bg-slate-100 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 max-w-lg mx-auto shadow-xs p-8">
              <Layers className="w-14 h-14 text-slate-300 mx-auto mb-4" />
              <h3 className="text-base font-bold text-slate-800">
                {debouncedSearchQuery ? 'No matching services found' : 'No services available'}
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
                {debouncedSearchQuery
                  ? `We couldn't find any service matching "${debouncedSearchQuery}". Try different keywords.`
                  : 'New corporate setup offerings are currently being published.'}
              </p>
              {debouncedSearchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-5 px-5 py-2.5 bg-[#001254] hover:bg-[#001c7d] text-white text-xs font-semibold rounded-full transition-all cursor-pointer shadow-md shadow-[#001254]/20"
                >
                  Reset Search
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-3xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {service.imageUrl ? (
                    <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                      <Image
                        src={service.imageUrl}
                        alt=""
                        fill
                        aria-hidden="true"
                        className="object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                      />
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain relative z-10 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[3/2] w-full bg-gradient-to-br from-blue-50 via-indigo-50/50 to-blue-50/20 flex items-center justify-center">
                      <Layers className="w-14 h-14 text-[#001254]/20" />
                    </div>
                  )}

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-2.5 line-clamp-4 leading-relaxed whitespace-pre-line">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400">UAE Service</span>
                      <Link
                        href="/company/register"
                        className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1 group/btn"
                      >
                        <span>Inquire Now</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-20 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001254 0%, #002080 50%, #001a6b 100%)' }}
      >
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />

        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto text-center relative z-10 space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block">
            Start Your Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Ready to Start Your UAE Company?
          </h2>
          <p className="text-blue-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Register your company today and gain instant access to digital setup, visa processing, and expert PRO guidance.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/company/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-[#001254] text-base font-bold shadow-xl transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
            >
              <Building2 className="w-5 h-5 text-[#001254]" />
              <span>Register Company</span>
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-base font-semibold border border-white/20 backdrop-blur-sm transition-all duration-200 cursor-pointer"
            >
              Contact Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}
