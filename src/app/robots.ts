import type { MetadataRoute } from 'next';

const CANONICAL_URL = 'https://www.groworauae.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/company',
          '/personal',
          '/login',
          '/register',
          '/verify-otp',
          '/api/',
        ],
      },
    ],
    sitemap: `${CANONICAL_URL}/sitemap.xml`,
  };
}
