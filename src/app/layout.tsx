import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { GroworaChatbot } from '@/components/chatbot/growora-chatbot';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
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
    <html lang="en" suppressHydrationWarning className={`h-full ${poppins.variable}`}>
      <body suppressHydrationWarning className={`min-h-full bg-white text-slate-900 antialiased font-sans ${poppins.className}`}>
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
