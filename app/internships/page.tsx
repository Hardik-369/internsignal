import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getLiveJobs } from '@/lib/live-jobs';
import { InternshipsDirectoryClient } from '@/components/InternshipsDirectoryClient';

const BASE_URL = process.env.APP_URL || 'https://internsignal.vercel.app';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title:
    'Live Tech Internships Directory – Official Employer Portals | InternSignal',
  description:
    'Browse live tech student internships across Software Engineering, AI & ML, Data, Quantitative Tech, and Product Design—synced every 15 minutes from official employer career portals.',
  alternates: {
    canonical: '/internships',
  },
};

export default async function InternshipsPage() {
  const initialData = await getLiveJobs();

  const directoryGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: BASE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Live Tech Internships',
            item: `${BASE_URL}/internships`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Live Tech Internships Directory',
        numberOfItems: initialData.jobs.length,
        itemListElement: initialData.jobs.slice(0, 25).map((job, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${job.company} – ${job.role}`,
          url: `${BASE_URL}/internships/${job.id}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(directoryGraphSchema).replace(/</g, '\\u003c'),
        }}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-6 py-24 text-center font-mono text-sm text-[#475569]">
            Fetching live tech internships...
          </div>
        }
      >
        <InternshipsDirectoryClient initialData={initialData} />
      </Suspense>
    </>
  );
}
