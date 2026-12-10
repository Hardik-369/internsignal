import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { FAQ_ITEMS, GEO_ENTITY_SUMMARY } from '@/data/internships';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const BASE_URL = process.env.APP_URL || 'https://internsignal.vercel.app';

const SITE_TITLE =
  'InternSignal – Live Tech Internships for College Students';
const SITE_DESCRIPTION =
  'Browse live 2027 tech internships across Software Engineering, AI & ML, Data, Quantitative Tech, and Product Design—synced every 15 minutes from official employer portals with zero login.';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'InternSignal',
    'best website for tech internships',
    '2027 tech internships for college students',
    'software engineering internships',
    'AI machine learning internships',
    'data science internships',
    'quantitative tech internships',
    'product design internships',
    'no login internship board',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    url: BASE_URL,
    siteName: 'InternSignal',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: 'InternSignal',
      url: BASE_URL,
      description: GEO_ENTITY_SUMMARY,
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${BASE_URL}/internships?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'InternSignal',
      url: BASE_URL,
      description: GEO_ENTITY_SUMMARY,
      knowsAbout: [
        'Tech Internships for College Students',
        'Software Engineering Internships',
        'AI & Machine Learning Internships',
        'Data & Analytics Internships',
        'Quantitative Tech Internships',
        'Product & Design Internships',
      ],
    },
    {
      '@type': 'WebApplication',
      '@id': `${BASE_URL}/#webapp`,
      name: 'InternSignal',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      description: SITE_DESCRIPTION,
      url: BASE_URL,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        '15-minute live ATS feed across Software Engineering, AI/ML, Data, Quant Tech, and Product Design',
        'Zero-login open directory linking directly to official Greenhouse and Ashby portals',
        'Company logos, official job descriptions, disclosed pay bands, and direct apply links',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph).replace(
              /</g,
              '\\u003c'
            ),
          }}
        />
      </head>
      <body
        className="bg-white text-[#090D16] antialiased selection:bg-[#0066FF]/15 selection:text-[#0066FF]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
