'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useServices } from '@/features/services/hooks';
import { useBlogs } from '@/features/blogs/hooks';
import { useNewsList } from '@/features/news/hooks';
import {
  Building2,
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight,
  Calendar,
  ExternalLink,
  TrendingUp,
  LayoutGrid,
  UserCircle2,
  BarChart3,
  CheckCircle2,
  Megaphone,
} from 'lucide-react';

export default function LandingPage() {
  const { data: services = [], isLoading: loadingServices } = useServices();
  const { data: blogs = [], isLoading: loadingBlogs } = useBlogs();
  const { data: news = [], isLoading: loadingNews } = useNewsList();

  const tickerItems: { id: string; heading: string; description: string }[] =
    news.length > 0
      ? news.map((n) => ({ id: n.id, heading: n.heading, description: n.description }))
      : [
          {
            id: 'def-1',
            heading: 'UAE Business Framework 2026',
            description:
              'Streamlined commercial registration and 100% foreign ownership expansion across all Emirates.',
          },
          {
            id: 'def-2',
            heading: 'ADGM Instant Setup',
            description:
              'Zero minimum capital requirements and fast-track digital approvals for tech & financial ventures.',
          },
          {
            id: 'def-3',
            heading: 'Corporate Tax & Compliance',
            description:
              'Mandatory annual filings and automated compliance tracking now live on Growora digital vault.',
          },
          {
            id: 'def-4',
            heading: 'Direct Golden Visa Approvals',
            description:
              '10-Year executive and investor residency quotas accelerated through our Abu Dhabi headquarters.',
          },
        ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-poppins selection:bg-[#001254] selection:text-white overflow-x-hidden">

      {/* ── ANNOUNCEMENT BAR (Top-most) ── */}
      <div className="bg-[#001254] text-white text-xs sm:text-sm font-medium py-2.5 px-4 text-center tracking-tight flex items-center justify-center gap-2 relative z-50">

        <Image
          src="/icon.png"
          alt="UAE Flag"
          width={20}
          height={20}
          className="w-5 h-5 rounded-full object-cover shrink-0"
        />

        <span>
          Start your UAE business journey today. Free consultation available.
        </span>

        <Link
          href="/contact"
          className="underline font-bold hover:text-blue-200 transition-colors ml-1 inline-flex items-center gap-0.5 shrink-0"
        >
          Claim Now <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* ── NAVIGATION (Sticky right below announcement bar) ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100/80 transition-all">
        <div className="w-full px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between max-w-[1600px] mx-auto">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={160}
              height={42}
              priority
              className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="/" className="text-[#001254] font-semibold transition-colors">Home</Link>
            <a href="#services" className="hover:text-[#001254] transition-colors">Services</a>
            <a href="#news" className="hover:text-[#001254] transition-colors">News</a>
            <a href="#blogs" className="hover:text-[#001254] transition-colors">Blogs</a>
            <Link href="/contact" className="hover:text-[#001254] transition-colors">Contact Us</Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-slate-700 hover:text-[#001254] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#001254] hover:bg-[#001c7d] text-white text-sm font-semibold shadow-md shadow-[#001254]/15 hover:shadow-lg hover:shadow-[#001254]/25 transition-all duration-200 cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>Get Started</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── HERO (Immediately following navigation with minimal whitespace) ── */}
      <section className="relative w-full bg-white overflow-hidden pt-3 sm:pt-5 lg:pt-6 pb-0">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-emerald-50/20 via-blue-50/30 to-transparent pointer-events-none -z-0" />

        <div className="w-full px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 xl:col-span-7 py-2 lg:py-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-black text-slate-900 tracking-tight leading-[1.08]">
                Business Setup in<br className="hidden sm:inline" /> Abu Dhabi &amp; UAE
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight mt-3 sm:mt-4">
                Start Your UAE Company with Expert Guidance
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-xl mt-3 sm:mt-4">
                Mainland, Free Zone, ADGM, foreign branch, visas, PRO services, tax and compliance — managed through one digital platform.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-5 sm:pt-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#001254] hover:bg-[#001c7d] text-white text-base font-bold shadow-lg shadow-[#001254]/20 hover:shadow-xl hover:shadow-[#001254]/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Get Free Business Setup Consultation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-[#001254] text-base font-semibold border border-slate-200 hover:border-slate-300 shadow-2xs transition-all duration-200 cursor-pointer"
                >
                  <Building2 className="w-4 h-4 text-[#001254]" />
                  <span>Explore All Services</span>
                </a>
              </div>
            </div>

            {/* Right Skyline Image */}
            <div className="lg:col-span-5 xl:col-span-5 relative w-full flex items-center justify-center lg:justify-end self-start -mt-6 sm:-mt-10 lg:-mt-16">
              <div className="absolute bottom-2 right-1/4 w-[320px] h-[320px] bg-gradient-to-tr from-emerald-100/30 via-blue-100/20 to-transparent rounded-full blur-2xl -z-10 pointer-events-none" />

              <div className="relative w-full h-[280px] sm:h-[350px] lg:h-[420px] xl:h-[460px] -translate-y-3 sm:-translate-y-5 lg:-translate-y-8">
                <Image
                  src="/bg.png"
                  alt="UAE Business Hub Skyline"
                  fill
                  priority
                  className="object-contain object-center select-none"
                />
              </div>
            </div>

          </div>
        </div>

        {/* 4-Item Value / Trust Bar */}
        <div className="w-full bg-white border-t border-slate-100 relative z-20">
          <div className="w-full px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto py-5 sm:py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="flex items-center gap-3.5">
                <LayoutGrid className="w-5 h-5 text-[#001254] shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 leading-tight">All-in-one platform</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Everything you need</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <UserCircle2 className="w-5 h-5 text-[#001254] shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 leading-tight">Expert local support</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Based in Abu Dhabi</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <BarChart3 className="w-5 h-5 text-[#001254] shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 leading-tight">Transparent pricing</h3>
                  <p className="text-xs text-slate-500 mt-0.5">No hidden charges</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#001254] shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 leading-tight">Secure &amp; compliant</h3>
                  <p className="text-xs text-slate-500 mt-0.5">100% data protection</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── LIVE NEWS ANNOUNCEMENT TICKER (Theme Background, Just Above Services) ── */}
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

            {/* Moving Ticker Marquee */}
            <div className="flex-1 overflow-hidden py-2.5 sm:py-3 relative">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
                {tickerItems.concat(tickerItems).map((item, idx) => (
                  <a
                    key={`${item.id}-${idx}`}
                    href="#news"
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 hover:text-white transition-colors cursor-pointer group"
                  >
                    <span className="font-bold text-white group-hover:underline text-xs sm:text-sm bg-blue-500/20 px-2 py-0.5 rounded border border-blue-400/30">
                      {item.heading}
                    </span>
                    <span className="text-blue-100/90 font-light text-xs sm:text-sm">
                      {item.description}
                    </span>
                    <span className="text-blue-400/60 ml-2">✦</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 max-w-[1600px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#001254] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 inline-block">
              Our Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Featured Services
            </h2>
            <p className="text-slate-500 mt-3 text-base leading-relaxed">
              Comprehensive business setup and compliance solutions tailored for modern organizations in the UAE.
            </p>
          </div>

          {loadingServices ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs animate-pulse space-y-4">
                  <div className="h-48 bg-slate-100 rounded-2xl w-full" />
                  <div className="h-6 bg-slate-100 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto">
              <Layers className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-slate-700">Services update underway</p>
              <p className="text-xs text-slate-400 mt-1">New UAE setup offerings will be published shortly.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-3xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {service.imageUrl ? (
                    <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="h-52 w-full bg-gradient-to-br from-blue-50 via-indigo-50/50 to-blue-50/20 flex items-center justify-center">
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
                      <span className="text-xs font-semibold text-slate-400">UAE Service</span>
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
          )}
        </div>
      </section>

      {/* ── NEWS ── */}
      <section id="news" className="py-24 bg-white border-t border-slate-100">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#001254] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 inline-block">
                Latest Announcements
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
                Corporate News &amp; Updates
              </h2>
            </div>
            <Link
              href="/company/register"
              className="text-sm font-semibold text-[#001254] hover:text-blue-700 inline-flex items-center gap-1.5 shrink-0"
            >
              Get Notified with Account <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingNews ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 animate-pulse space-y-2">
                  <div className="h-5 bg-slate-200 rounded w-1/3" />
                  <div className="h-4 bg-slate-200 rounded w-full" />
                </div>
              ))}
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-100 max-w-md mx-auto">
              <TrendingUp className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-slate-700">No news announcements yet</p>
              <p className="text-xs text-slate-400 mt-1">Stay tuned for regulatory updates and press releases.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-blue-200 hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#001254] transition-colors tracking-tight leading-snug">
                      {item.heading}
                    </h3>
                    <p className="text-sm text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <span className="text-xs font-semibold text-[#001254] flex items-center gap-1">
                      Official Release <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── BLOGS ── */}
      <section id="blogs" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 max-w-[1600px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#001254] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 inline-block">
              Insights &amp; Thought Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Featured Articles &amp; Blogs
            </h2>
            <p className="text-slate-500 mt-3 text-base leading-relaxed">
              Expert perspectives on UAE business setups, free zones, tax compliance, and scaling.
            </p>
          </div>

          {loadingBlogs ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-6 border border-slate-100 animate-pulse space-y-4">
                  <div className="h-44 bg-slate-100 rounded-2xl" />
                  <div className="h-5 bg-slate-100 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto">
              <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-slate-700">No articles published yet</p>
              <p className="text-xs text-slate-400 mt-1">Editorial insights will be released shortly.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <article
                  key={blog.id}
                  className="bg-white rounded-3xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {blog.imageUrl ? (
                    <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={blog.imageUrl}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="h-52 w-full bg-gradient-to-br from-indigo-50 via-blue-50/60 to-blue-50/20 flex items-center justify-center">
                      <Sparkles className="w-12 h-12 text-[#001254]/20" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                        {blog.description}
                      </p>
                    </div>
                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400">Editorial</span>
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
          )}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-24 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001254 0%, #002080 50%, #001a6b 100%)' }}
      >
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />

        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 max-w-[1600px] mx-auto text-center relative z-10 space-y-6">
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
              href="/company/login"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-base font-semibold border border-white/20 backdrop-blur-sm transition-all duration-200 cursor-pointer"
            >
              Sign In to Existing Account
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-slate-200/80 py-10">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Growora Logo"
              width={140}
              height={36}
              className="h-8 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-slate-400 text-center">
            &copy; 2026 Growora Inc. All rights reserved. UAE Business Setup &amp; Acceleration.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500 font-medium">
            <Link href="/contact" className="hover:text-[#001254] transition-colors">
              Contact Us
            </Link>
            <Link href="/company/login" className="hover:text-[#001254] transition-colors">
              Company Login
            </Link>
            <Link href="/company/register" className="hover:text-[#001254] transition-colors">
              Register Company
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}