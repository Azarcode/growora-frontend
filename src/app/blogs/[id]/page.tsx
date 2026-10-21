'use client';

import { use, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
import { useBlog } from '@/features/blogs/hooks';
import { ApiError } from '@/lib/api';
import {
  ArrowLeft,
  Calendar,
  BookOpen,
  Building2,
  Loader2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

function PublicBlogContent({ id }: { id: string }) {
  const { data: blog, isLoading, isError, error } = useBlog(id);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-poppins selection:bg-[#001254] selection:text-white flex flex-col justify-between">
      <div>
        {/* ── RESPONSIVE PUBLIC HEADER WITH MOBILE DRAWER ── */}
        <PublicHeader activeRoute="blogs" />

        {/* ── ARTICLE CONTAINER ── */}
        <main className="w-full px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto py-8 sm:py-12">
          {/* Back link */}
          <div className="mb-6">
            <Link
              href="/#blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#001254] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Articles</span>
            </Link>
          </div>

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-28 text-slate-500">
              <Loader2 className="w-9 h-9 animate-spin text-[#001254] mb-3" />
              <p className="text-sm font-medium">Loading article...</p>
            </div>
          )}

          {isError && (
            <div className="p-8 bg-red-50 border border-red-200 rounded-2xl text-center max-w-lg mx-auto my-12">
              <AlertCircle className="w-9 h-9 text-red-600 mx-auto mb-2" />
              <h3 className="font-semibold text-red-900 text-lg">Article Not Found</h3>
              <p className="text-sm text-red-700 mt-1 mb-5">
                {error instanceof ApiError ? error.message : 'This article is currently unavailable or has been removed.'}
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] text-white rounded-xl text-xs font-semibold hover:bg-[#001c7d] transition-colors"
              >
                Return to Home
              </Link>
            </div>
          )}

          {!isLoading && !isError && blog && (
            <article className="space-y-6 sm:space-y-8">
              {/* Meta & Title */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#001254] bg-blue-50 border border-blue-100">
                    <BookOpen className="w-3 h-3" />
                    <span>Editorial</span>
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span suppressHydrationWarning>
                      {new Date(blog.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {blog.title}
                </h1>
              </div>

              {/* Cover Photo */}
              {blog.imageUrl ? (
                <div className="relative w-full aspect-[16/9] sm:aspect-[16/10] max-h-[520px] rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-100 flex items-center justify-center">
                  {/* Ambient backdrop */}
                  <Image
                    src={blog.imageUrl}
                    alt=""
                    fill
                    aria-hidden="true"
                    className="object-cover blur-2xl opacity-35 scale-110 pointer-events-none"
                  />
                  <Image
                    src={blog.imageUrl}
                    alt={blog.title}
                    fill
                    priority
                    sizes="(max-width: 1200px) 100vw, 1000px"
                    className="object-contain relative z-10"
                  />
                </div>
              ) : (
                <div className="h-44 w-full rounded-3xl bg-gradient-to-r from-blue-50 via-slate-50 to-blue-50/60 border border-slate-200/80 flex items-center justify-center text-[#001254]/30">
                  <BookOpen className="w-14 h-14 stroke-[1.5]" />
                </div>
              )}

              {/* Body Content */}
              <div className="pt-4 border-t border-slate-100">
                <div className="text-base sm:text-lg text-slate-700 leading-relaxed whitespace-pre-line font-normal space-y-4">
                  {blog.description}
                </div>
              </div>

              {/* In-Article CTA box */}
              <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Need Guidance for Your UAE Business Setup?
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 max-w-md">
                    Connect with our UAE corporate structuring specialists across all 7 Emirates.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="shrink-0 px-6 py-3 bg-[#001254] hover:bg-[#001c7d] text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-[#001254]/15 hover:shadow-lg cursor-pointer"
                >
                  Book Free Consultation
                </Link>
              </div>
            </article>
          )}
        </main>
      </div>

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}

function InnerBlogDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <PublicBlogContent id={id} />;
}

export default function BlogDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col items-center justify-center bg-white text-slate-500">
          <Loader2 className="w-9 h-9 animate-spin text-[#001254] mb-3" />
          <p className="text-sm font-medium">Loading article...</p>
        </div>
      }
    >
      <InnerBlogDetail params={params} />
    </Suspense>
  );
}
