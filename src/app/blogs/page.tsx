'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';
import { useBlogs } from '@/features/blogs/hooks';
import {
  Building2,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Search,
  Sparkles,
} from 'lucide-react';

export default function DedicatedBlogsPage() {
  const { data: blogs = [], isLoading } = useBlogs();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredBlogs = blogs.filter((blog) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      blog.title.toLowerCase().includes(q) ||
      (blog.description && blog.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 font-poppins selection:bg-[#001254] selection:text-white flex flex-col justify-between">
      <div>
        {/* ── RESPONSIVE PUBLIC HEADER WITH MOBILE DRAWER ── */}
        <PublicHeader activeRoute="blogs" />

        {/* ── HEADING ── */}
        <div className="w-full pt-6 sm:pt-10 pb-2 text-center px-4">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#001254] tracking-tight">
            Read Our Blogs
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-500 mt-2 max-w-xl mx-auto">
            Insights, regulatory updates, and expert strategies for UAE business setup and operations.
          </p>
        </div>

        {/* ── BLOGS CONTENT ── */}
        <main className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1700px] mx-auto py-6 sm:py-10">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-8 sm:mb-10 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across all published articles..."
              className="w-full pl-12 pr-4 py-3 bg-white text-slate-900 rounded-2xl text-base sm:text-sm border border-slate-200 focus:border-[#001254] focus:ring-3 focus:ring-[#001254]/10 shadow-xs focus:outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600 px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 border border-slate-100 animate-pulse space-y-4"
                >
                  <div className="h-50 bg-slate-100 rounded-2xl" />
                  <div className="h-5 bg-slate-100 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto shadow-xs p-8">
              <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-base font-bold text-slate-800">
                {searchQuery ? 'No matching articles found' : 'No articles published yet'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {searchQuery
                  ? `No blog post matched "${searchQuery}". Try different keywords.`
                  : 'Editorial insights will be released shortly.'}
              </p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Reset Search
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog.id}
                  className="bg-white rounded-3xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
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
                      <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors leading-snug">
                        {blog.title}
                      </h2>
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
          )}
        </main>
      </div>

      {/* ── VERTICAL FOOTER ── */}
      <PublicFooter />
    </div>
  );
}
