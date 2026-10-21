"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useServices } from "@/features/services/hooks";
import { useBlogs } from "@/features/blogs/hooks";
import { useNewsList } from "@/features/news/hooks";
import { useDebounce } from "@/hooks/use-debounce";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { HeroTypewriter } from "@/components/ui/hero-typewriter";
import { HorizontalWorkflow } from "@/components/ui/horizontal-workflow";
import {
  Building2,
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  HelpCircle,
  Calendar,
  LayoutGrid,
  UserCircle2,
  BarChart3,
  CheckCircle2,
  Megaphone,
  Search,
  X,
  FileCheck2,
  UserCheck,
  Scale,
  Briefcase,
  Languages,
} from "lucide-react";

export default function LandingPage() {
  const { data: services = [], isLoading: loadingServices } = useServices();
  const { data: blogs = [], isLoading: loadingBlogs } = useBlogs();
  const { data: news = [], isLoading: loadingNews } = useNewsList();

  const [serviceSearch, setServiceSearch] = useState("");
  const debouncedServiceSearch = useDebounce(serviceSearch, 250);

  const filteredServices = services.filter((service) => {
    const q = debouncedServiceSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      service.title.toLowerCase().includes(q) ||
      (service.description && service.description.toLowerCase().includes(q))
    );
  });

  const displayedServices = debouncedServiceSearch
    ? filteredServices
    : services.slice(0, 9);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const blogScrollRef = useRef<HTMLDivElement>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const scrollBlogs = (direction: "left" | "right") => {
    if (!blogScrollRef.current) return;
    const container = blogScrollRef.current;
    const cardWidth = container.clientWidth / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    container.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  const faqs = [
    {
      id: "01",
      question: "What types of business licenses are available in the UAE?",
      answer:
        "The UAE provides several primary license categories: Commercial Licenses (for trading, distribution, and retail), Professional Licenses (for consultancies, technical services, and specialized skills), Industrial Licenses (for manufacturing and processing), and Tourism Licenses (for travel and hospitality). Each can be registered under Mainland jurisdictions (DED) or over 40+ specialized Free Zones depending on your business model.",
    },
    {
      id: "02",
      question: "How long does it take to set up a business in the UAE?",
      answer:
        "With Growora's expedited digital processing and direct government liaison, Free Zone company formations typically take between 3 to 7 business days. Mainland company setups and initial trade license issuance generally take 5 to 10 business days, subject to activity approvals and trade name clearance.",
    },
    {
      id: "03",
      question: "Do I need a local sponsor to start a business in the UAE?",
      answer:
        "In most commercial, industrial, and professional activities, you do not need a local sponsor. Following major regulatory updates, the UAE permits 100% foreign ownership for both Free Zones and the vast majority of Mainland commercial activities. For specialized activities that still require a Local Service Agent (LSA), Growora provides verified corporate representation.",
    },
    {
      id: "04",
      question: "What are the visa requirements for business owners?",
      answer:
        "Business owners and partners can secure a 2-year renewable Investor or Partner Visa. In addition, qualifying entrepreneurs and investors with capital investments can obtain the prestigious 5-year or 10-year UAE Golden Visa, providing long-term self-sponsored residency along with full sponsorship privileges for family members and employees.",
    },
    {
      id: "05",
      question: "What are the tax implications for businesses in the UAE?",
      answer:
        "The UAE offers one of the most attractive tax environments globally with 0% personal income tax. A standard 9% Corporate Tax applies only to taxable business profits exceeding AED 375,000 (~$102,000 USD). Qualifying Free Zone entities can benefit from a 0% corporate tax rate on qualifying income, while standard VAT is 5% on applicable goods and commercial services.",
    },
    {
      id: "06",
      question: "What ongoing compliance requirements do I need to maintain?",
      answer:
        "UAE businesses must maintain proper accounting records, file annual returns, renew licenses annually, and comply with visa and labor regulations. We offer complete PRO services to handle all your compliance needs, ensuring you stay fully compliant with UAE regulations.",
    },
  ];

  const tickerItems: { id: string; heading: string; description: string }[] =
    news.map((n) => ({
      id: n.id,
      heading: n.heading,
      description: n.description,
    }));

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-[#001254] selection:text-white overflow-x-hidden flex flex-col">
      {/* ── RESPONSIVE PUBLIC HEADER (Includes announcement bar + mobile menu) ── */}
      <PublicHeader activeRoute="home" />

      {/* ── HERO (Responsive mobile layout & balanced laptop typography) ── */}
      <section className="relative w-full bg-white overflow-hidden pt-0 pb-0">

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[520px] lg:min-h-[560px] xl:min-h-[620px]">
          {/* ── LEFT: Text content ── */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center px-5 sm:px-8 lg:px-12 xl:px-16 pt-8 pb-8 lg:py-12 relative z-10">
            {/* Trust Badge Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100/90 border border-slate-200/80 text-[#001254] text-xs font-semibold mb-4 w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Trusted UAE Business Advisory</span>
            </div>

            <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.6rem] font-bold text-slate-900 tracking-tight leading-[1.15] sm:leading-[1.12]">
              Business Setup in{' '}
              <br className="hidden sm:inline" />
              <HeroTypewriter />
            </h1>

            <h2 className="text-base sm:text-lg md:text-xl lg:text-[1.35rem] font-medium text-slate-600 tracking-tight mt-3 sm:mt-3.5 leading-snug">
              Start Your UAE Company with{' '}
              <span className="font-semibold text-slate-800">Expert Guidance</span>
              {' '}— Fast, Transparent & 100% Compliant.
            </h2>

            <p className="text-sm sm:text-sm md:text-base lg:text-[1.05rem] text-slate-600 leading-relaxed font-normal max-w-xl lg:max-w-2xl mt-3 sm:mt-3.5 lg:mt-4">
              Mainland, Free Zone, foreign branch, visas, PRO services, tax and
              compliance — managed through one digital platform.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 lg:gap-4 pt-5 sm:pt-5 lg:pt-7">
              <Link
                href="/contact"
                suppressHydrationWarning
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 lg:py-4 rounded-full bg-[#001254] hover:bg-[#001c7d] text-white text-sm md:text-base font-bold shadow-md shadow-[#001254]/20 hover:shadow-lg hover:-translate-y-0.5 transition-all text-center cursor-pointer"
              >
                <span>Get Free Business Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 lg:py-4 rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-[#001254] text-sm md:text-base font-semibold border border-slate-200 hover:border-slate-300 shadow-2xs hover:shadow-xs transition-all text-center cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-[#001254]" />
                <span>Explore All Services</span>
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Full-fill Hero Video ── */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-6 relative overflow-hidden">
            {/* Video fills the full right column */}
            <video
              src="/video.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Left-fade overlay so text side stays clean */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent pointer-events-none" />
            {/* Bottom gradient to merge with trust bar */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/60 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* 4-Item Value / Trust Bar (Fully responsive on small phones & balanced on laptops) */}
        <div className="w-full bg-white border-t border-slate-100 relative z-20">
          <div className="w-full px-5 sm:px-6 lg:px-12 xl:px-16 max-w-[1700px] mx-auto py-4 sm:py-4 lg:py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              <div className="flex items-start gap-3 sm:gap-3.5">
                <LayoutGrid className="w-5 h-5 sm:w-5 sm:h-5 text-[#001254] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-sm lg:text-base font-semibold text-slate-900 leading-tight">
                    All-in-one platform
                  </h3>
                  <p className="text-xs sm:text-xs text-slate-500 mt-0.5">
                    Everything you need
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <UserCircle2 className="w-5 h-5 sm:w-5 sm:h-5 text-[#001254] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-sm lg:text-base font-semibold text-slate-900 leading-tight">
                    Expert local support
                  </h3>
                  <p className="text-xs sm:text-xs text-slate-500 mt-0.5">
                    Dedicated PRO assistance
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <BarChart3 className="w-5 h-5 sm:w-5 sm:h-5 text-[#001254] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-sm lg:text-base font-semibold text-slate-900 leading-tight">
                    Transparent pricing
                  </h3>
                  <p className="text-xs sm:text-xs text-slate-500 mt-0.5">
                    No hidden charges
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <CheckCircle2 className="w-5 h-5 sm:w-5 sm:h-5 text-[#001254] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-sm lg:text-base font-semibold text-slate-900 leading-tight">
                    Secure &amp; compliant
                  </h3>
                  <p className="text-xs sm:text-xs text-slate-500 mt-0.5">
                    100% data protection
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── LIVE NEWS ANNOUNCEMENT TICKER (Theme Background, Just Above Services) ── */}
        {(loadingNews || tickerItems.length > 0) && (
          <div className="w-full bg-[#001254] text-white border-t border-blue-900/60 relative z-20 overflow-hidden shadow-inner">
            <div className="w-full max-w-[1600px] mx-auto flex items-center">
              {/* Left Badge: Broadcast/News Indicator (Fixed on left) */}
              <div className="bg-[#001c7d] text-white py-2.5 sm:py-3 px-3.5 sm:px-6 flex items-center gap-2 sm:gap-2.5 shrink-0 z-10 border-r border-blue-900 shadow-md">
                <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-red-500" />
                </span>
                <span className="text-[11px] sm:text-xs font-black tracking-wider uppercase text-blue-100 flex items-center gap-1.5">
                  <Megaphone className="w-3.5 h-3.5 text-blue-300" />
                  <span className="hidden sm:inline">Latest</span> News
                </span>
              </div>

              {/* Skeleton loading or moving marquee */}
              {loadingNews ? (
                <div className="flex-1 overflow-hidden py-2.5 sm:py-3 px-4 flex items-center gap-6 animate-pulse">
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="h-4 w-28 bg-white/20 rounded" />
                    <div className="h-3.5 w-52 sm:w-64 bg-white/10 rounded" />
                  </div>
                  <div className="hidden md:flex items-center gap-2 shrink-0">
                    <div className="h-4 w-32 bg-white/20 rounded" />
                    <div className="h-3.5 w-72 bg-white/10 rounded" />
                  </div>
                  <div className="hidden lg:flex items-center gap-2 shrink-0">
                    <div className="h-4 w-24 bg-white/20 rounded" />
                    <div className="h-3.5 w-56 bg-white/10 rounded" />
                  </div>
                </div>
              ) : (
                <div className="flex-1 overflow-hidden py-2.5 sm:py-3 relative">
                  <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
                    {tickerItems.concat(tickerItems).map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <span className="font-bold text-white text-xs sm:text-sm bg-blue-500/20 px-2 py-0.5 rounded border border-blue-400/30">
                          {item.heading}
                        </span>
                        <span className="text-blue-100/90 font-light text-xs sm:text-sm">
                          {item.description}
                        </span>
                        <span className="text-blue-400/60 ml-2">✦</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ── DIGITAL JOURNECreate Account, Own Dashboard, Upload Documents Horizontally) ── */}
      <HorizontalWorkflow />

      {/* ── SERVICES ── */}
      <section
        id="services"
        className="bg-slate-50 pt-8 sm:pt-10 pb-12 sm:pb-16 border-t border-slate-100"
      >
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001254] tracking-tight">
            Our Services
          </h2>
        </div>

        {/* ── SEARCH BAR & POPULAR FILTER PILLS ── */}
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-8 sm:mb-10">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative flex items-center bg-white rounded-2xl sm:rounded-full border border-slate-200/90 shadow-md shadow-slate-900/5 hover:border-blue-300 focus-within:border-[#001254] focus-within:ring-4 focus-within:ring-[#001254]/10 transition-all p-1.5 sm:p-2"
          >
            <Search className="w-5 h-5 text-slate-400 ml-3 sm:ml-4 shrink-0 transition-colors" />
            <input
              type="text"
              value={serviceSearch}
              onChange={(e) => setServiceSearch(e.target.value)}
              placeholder="Search services (e.g. Mainland, Golden Visa, Free Zone, Tax)..."
              className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base outline-none px-3 py-1.5"
            />
            {serviceSearch && (
              <button
                type="button"
                onClick={() => setServiceSearch("")}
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
            {["Mainland", "Free Zone", "Golden Visa", "Corporate Tax", "Bank Account"].map((tag) => {
              const active = serviceSearch.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setServiceSearch(active ? "" : tag)}
                  className={`px-3 py-1 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#001254] text-white border-[#001254] shadow-xs"
                      : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#001254]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {serviceSearch && (
              <button
                type="button"
                onClick={() => setServiceSearch("")}
                className="text-xs font-semibold text-rose-600 hover:underline ml-1 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto">
          {/* Active Search Result Feedback */}
          {debouncedServiceSearch && (
            <div className="flex items-center justify-between mb-6 pb-2.5 border-b border-slate-200 text-xs sm:text-sm text-slate-600">
              <span>
                Showing {filteredServices.length} result{filteredServices.length === 1 ? "" : "s"} for{" "}
                <strong className="text-slate-900 font-semibold">&ldquo;{debouncedServiceSearch}&rdquo;</strong>
              </span>
              <button
                onClick={() => setServiceSearch("")}
                className="text-xs font-semibold text-[#001254] hover:underline cursor-pointer"
              >
                Clear filter
              </button>
            </div>
          )}

          {loadingServices ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs animate-pulse space-y-4"
                >
                  <div className="h-48 bg-slate-100 rounded-2xl w-full" />
                  <div className="h-6 bg-slate-100 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto">
              <Layers className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-slate-700">
                Services update underway
              </p>
              <p className="text-xs text-slate-400 mt-1">
                New UAE setup offerings will be published shortly.
              </p>
            </div>
          ) : displayedServices.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto p-8 shadow-xs">
              <Layers className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-base font-bold text-slate-800">
                No matching services found
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                We couldn&apos;t find any service matching &ldquo;{debouncedServiceSearch}&rdquo;. Try another keyword or explore our full catalog.
              </p>
              <button
                onClick={() => setServiceSearch("")}
                className="mt-5 px-5 py-2.5 bg-[#001254] hover:bg-[#001c7d] text-white text-xs font-semibold rounded-full transition-all cursor-pointer shadow-md shadow-[#001254]/20"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {displayedServices.map((service) => (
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
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400">
                          UAE Service
                        </span>
                        <Link
                          href="/company/register"
                          className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1"
                        >
                          Inquire <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All Dedicated Page Button */}
              <div className="mt-8 sm:mt-10 text-center">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#001254] hover:bg-[#001c7d] text-white text-base font-semibold shadow-lg shadow-[#001254]/15 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── WHY CHOOSE GROWORA SECTION (Above FAQ) ── */}
      <section
        id="why-choose"
        className="bg-white py-12 sm:py-16 border-t border-slate-100 relative overflow-hidden"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Choose <span className="text-[#001254]">Growora</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Empowering UAE businesses with transparent pricing, all 7 Emirates coverage, digital application tracking, and a dedicated account manager on every request.
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Card 1: Business Setup Services */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center border border-blue-100/70 mb-4 group-hover:bg-[#001254] group-hover:text-white transition-all duration-300">
                  <Building2 className="w-6 h-6 text-[#001254] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                  Business Setup Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  Complete assistance in company formation, licensing, and registration across UAE mainland and free zones.
                </p>
              </div>
            </div>

            {/* Card 2: Attestation & Legalization */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center border border-blue-100/70 mb-4 group-hover:bg-[#001254] group-hover:text-white transition-all duration-300">
                  <FileCheck2 className="w-6 h-6 text-[#001254] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                  Attestation &amp; Legalization
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  Professional document attestation services for personal, educational, and commercial certificates.
                </p>
              </div>
            </div>

            {/* Card 3: PRO Services */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center border border-blue-100/70 mb-4 group-hover:bg-[#001254] group-hover:text-white transition-all duration-300">
                  <UserCheck className="w-6 h-6 text-[#001254] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                  PRO Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  Expert government liaison services for visa processing, Emirates ID, and immigration procedures.
                </p>
              </div>
            </div>

            {/* Card 4: AML Compliance */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center border border-blue-100/70 mb-4 group-hover:bg-[#001254] group-hover:text-white transition-all duration-300">
                  <Scale className="w-6 h-6 text-[#001254] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                  AML Compliance
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  Comprehensive AML/CFT compliance solutions including goAML registration, risk assessment, and MLRO services.
                </p>
              </div>
            </div>

            {/* Card 5: Corporate Services */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center border border-blue-100/70 mb-4 group-hover:bg-[#001254] group-hover:text-white transition-all duration-300">
                  <Briefcase className="w-6 h-6 text-[#001254] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                  Corporate Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  Full-spectrum corporate support including auditing, accounting, tax consultancy, and company restructuring.
                </p>
              </div>
            </div>

            {/* Card 6: Translation Services */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center border border-blue-100/70 mb-4 group-hover:bg-[#001254] group-hover:text-white transition-all duration-300">
                  <Languages className="w-6 h-6 text-[#001254] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                  Translation Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  Certified translation services for legal, commercial, and personal documents in multiple languages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION (Above Blogs) ── */}
      <section
        id="faq"
        className="bg-slate-50/70 py-12 sm:py-16 border-t border-slate-100"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100 mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-[#001254]" />
              <span>Got Questions?</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001254] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Clear, transparent answers to help you navigate UAE company setup, visas, and compliance.
            </p>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "border-blue-200 shadow-md shadow-slate-100 ring-1 ring-blue-100"
                      : "border-slate-200/80 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 flex-1">
                      <span
                        className={`text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#001254] text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {faq.id}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-blue-50 text-[#001254] rotate-180"
                          : "bg-slate-100 text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-50">
                      <div className="pl-0 sm:pl-12">{faq.answer}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BLOGS (Horizontal Scrolling: 3 Cards per view + Arrow Icons) ── */}
      <section
        id="blogs"
        className="bg-white pt-10 sm:pt-14 pb-14 sm:pb-18 border-t border-slate-100"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto">
          {/* Section Header with Left/Right Arrows */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100 mb-2">
                <span>Knowledge Center</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001254] tracking-tight">
                Read Our Blogs
              </h2>
            </div>

            {blogs.length > 0 && (
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => scrollBlogs("left")}
                  aria-label="Previous Blogs"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-[#001254] text-slate-700 hover:text-white flex items-center justify-center shadow-xs hover:shadow transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBlogs("right")}
                  aria-label="Next Blogs"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-[#001254] text-slate-700 hover:text-white flex items-center justify-center shadow-xs hover:shadow transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {loadingBlogs ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 border border-slate-100 animate-pulse space-y-4"
                >
                  <div className="h-44 bg-slate-100 rounded-2xl" />
                  <div className="h-5 bg-slate-100 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto">
              <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-slate-700">
                No articles published yet
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Editorial insights will be released shortly.
              </p>
            </div>
          ) : (
            <>
              {/* Horizontal Scrollable Slider (Shows 3 on lg:, 2 on sm:, 1 on mobile) */}
              <div
                ref={blogScrollRef}
                className="flex gap-6 overflow-x-auto scroll-smooth pb-4 pt-1 snap-x snap-mandatory"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {blogs.map((blog) => (
                  <article
                    key={blog.id}
                    className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-3xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
                  >
                    {blog.imageUrl ? (
                      <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                        <Image
                          src={blog.imageUrl}
                          alt=""
                          fill
                          aria-hidden="true"
                          className="object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                        />
                        <Image
                          src={blog.imageUrl}
                          alt={blog.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain relative z-10 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[3/2] w-full bg-gradient-to-br from-indigo-50 via-blue-50/60 to-blue-50/20 flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-[#001254]/20" />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-2">
                          <Calendar className="w-3.5 h-3.5" />
                          <span suppressHydrationWarning>
                            {new Date(blog.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors leading-snug line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                          {blog.description}
                        </p>
                      </div>
                      <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400">
                          Editorial
                        </span>
                        <Link
                          href={`/blogs/${blog.id}`}
                          className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1"
                        >
                          Read Article <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* View All Dedicated Blog Page Button */}
              <div className="mt-8 sm:mt-10 text-center">
                <Link
                  href="/blogs"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#001254] hover:bg-[#001c7d] text-white text-base font-semibold shadow-lg shadow-[#001254]/15 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
                >
                  <span>Read More Articles</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-14 sm:py-18 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #001254 0%, #002080 50%, #001a6b 100%)",
        }}
      >
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />

        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto text-center relative z-10 space-y-4 sm:space-y-5">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Ready to Start Your UAE Company?
          </h2>
          <p className="text-blue-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Register your company today and gain instant access to digital
            setup, visa processing, and expert PRO guidance.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/company/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-[#001254] text-base font-bold shadow-xl transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
            >
              <Building2 className="w-5 h-5 text-[#001254]" />
              <span>Register Company</span>
            </Link>
            <Link
              href="/company/login"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-base font-semibold border border-white/20 backdrop-blur-sm transition-all duration-200 cursor-pointer"
            >
              Sign In to Existing Account
            </Link>
          </div>
        </div>
      </section>

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}
