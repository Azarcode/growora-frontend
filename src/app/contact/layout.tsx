import type { Metadata } from 'next';

const CANONICAL_CONTACT_URL = 'https://www.groworauae.com/contact';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Growora for UAE business setup, document attestation, and PRO services. Phone/WhatsApp: +971 0581072310, Email: sales@groworauae.com. Open Monday–Saturday, 10 AM–7 PM GST.',
  alternates: {
    canonical: CANONICAL_CONTACT_URL,
  },
  openGraph: {
    title: 'Contact Us | Growora',
    description:
      'Contact Growora for UAE business setup, document attestation, and PRO services. Phone/WhatsApp: +971 0581072310, Email: sales@groworauae.com. Open Monday–Saturday, 10 AM–7 PM GST.',
    url: CANONICAL_CONTACT_URL,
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
    title: 'Contact Us | Growora',
    description:
      'Contact Growora for UAE business setup, document attestation, and PRO services. Phone/WhatsApp: +971 0581072310, Email: sales@groworauae.com.',
    images: ['/logo.png'],
  },
};

const contactPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Us | Growora',
  url: CANONICAL_CONTACT_URL,
  mainEntity: {
    '@type': 'Organization',
    name: 'Growora',
    url: 'https://www.groworauae.com',
    telephone: '+971 0581072310',
    email: 'sales@groworauae.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+971 0581072310',
      email: 'sales@groworauae.com',
      contactType: 'customer service',
      areaServed: 'AE',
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
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}
