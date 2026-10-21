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

export const metadata: Metadata = {
  title: 'Growora Admin',
  description: 'UAE Business Consultancy',
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`h-full ${inter.variable}`}>
      <body suppressHydrationWarning className={`min-h-full bg-white text-slate-900 antialiased font-sans ${inter.className}`}>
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
