import { getLiveJobs } from '@/lib/live-jobs';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const initialData = await getLiveJobs();
  return <HomeClient initialData={initialData} />;
}
