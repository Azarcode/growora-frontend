import type { MetadataRoute } from 'next';
import { cacheLife } from 'next/cache';

const CANONICAL_URL = 'https://www.groworauae.com';

interface SitemapBlog {
  id: string;
  createdAt?: string;
  updatedAt?: string;
}

function getApiBaseUrl(): string | null {
  const raw = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!raw || !raw.trim()) {
    return null;
  }

  const trimmed = raw.trim().replace(/\/+$/, '');
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
}

function parseValidDate(value: string | undefined, fallback: Date): Date {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

async function fetchPublishedBlogs(): Promise<{
  blogs: SitemapBlog[];
  ok: boolean;
}> {
  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) {
    return { blogs: [], ok: false };
  }

  try {
    const response = await fetch(`${apiBaseUrl}/blogs`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return { blogs: [], ok: false };
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return { blogs: [], ok: false };
    }

    const blogs = data.filter(
      (item): item is SitemapBlog =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as { id?: unknown }).id === 'string' &&
        (item as { id: string }).id.trim().length > 0,
    );

    return { blogs, ok: true };
  } catch {
    return { blogs: [], ok: false };
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';

  const now = new Date();
  const { blogs, ok } = await fetchPublishedBlogs();

  if (ok) {
    cacheLife('hours');
  } else {
    cacheLife('minutes');
  }

  const latestBlogDate =
    blogs.length > 0
      ? blogs.reduce((latest, blog) => {
          const candidate = parseValidDate(blog.updatedAt || blog.createdAt, latest);
          return candidate > latest ? candidate : latest;
        }, new Date(0))
      : now;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: CANONICAL_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${CANONICAL_URL}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${CANONICAL_URL}/blogs`,
      lastModified: latestBlogDate.getTime() > 0 ? latestBlogDate : now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${CANONICAL_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${CANONICAL_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${CANONICAL_URL}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const seenUrls = new Set(staticRoutes.map((entry) => entry.url));
  const blogRoutes: MetadataRoute.Sitemap = [];

  for (const blog of blogs) {
    const url = `${CANONICAL_URL}/blogs/${encodeURIComponent(blog.id.trim())}`;
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);

    blogRoutes.push({
      url,
      lastModified: parseValidDate(blog.updatedAt || blog.createdAt, now),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...blogRoutes];
}
