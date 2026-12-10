import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { GroworaChatbot } from '@/components/chatbot/growora-chatbot';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

const CANONICAL_URL = 'https://www.groworauae.com';

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_URL),
  title: {
    default: 'Growora',
    template: '%s | Growora',
  },
  description: 'UAE Business Consultancy',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'Growora',
    description: 'UAE Business Consultancy',
    url: CANONICAL_URL,
    siteName: 'Growora',
    locale: 'en_AE',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        alt: 'Growora',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Growora',
    description: 'UAE Business Consultancy',
    images: ['/logo.png'],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Growora',
  url: CANONICAL_URL,
  logo: `${CANONICAL_URL}/logo.png`,
  email: 'sales@groworauae.com',
  telephone: '+971 0581072310',
  areaServed: {
    '@type': 'Country',
    name: 'United Arab Emirates',
  },
  sameAs: [
    'https://www.instagram.com/growora_business_consultancy?dmpr=MWxzc2o1dWQwdnVjcg%3D%3D&utm_source=qr',
    'https://www.linkedin.com/company/147060825/admin/dashboard/',
    'https://www.facebook.com/share/1CTtoBU2T6/?mibextid=wwXIfr',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+971 0581072310',
      email: 'sales@groworauae.com',
      contactType: 'customer service',
      areaServed: 'AE',
      availableLanguage: ['English'],
      hoursAvailable: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ],
          opens: '10:00',
          closes: '19:00',
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`h-full ${inter.variable}`}>
      <body suppressHydrationWarning className={`min-h-full bg-white text-slate-900 antialiased font-sans ${inter.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <Providers>
          {children}
          <Suspense fallback={null}>
            <GroworaChatbot />
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
