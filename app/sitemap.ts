import type { MetadataRoute } from 'next';
import { getLiveJobs } from '@/lib/live-jobs';

export const revalidate = 900;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.APP_URL || 'https://internsignal.vercel.app';
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/internships`,
      lastModified,
      changeFrequency: 'hourly',
      priority: 0.9,
    },
  ];

  try {
    const { jobs } = await getLiveJobs();
    const jobRoutes: MetadataRoute.Sitemap = jobs.slice(0, 200).map((job) => ({
      url: `${baseUrl}/internships/${job.id}`,
      lastModified: job.publishedAt ? new Date(job.publishedAt) : lastModified,
      changeFrequency: 'daily',
      priority: 0.7,
    }));
    return [...staticRoutes, ...jobRoutes];
  } catch {
    return staticRoutes;
  }
}
