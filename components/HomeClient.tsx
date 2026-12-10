'use client';

import { useCallback, useRef, useState } from 'react';
import type { LiveJobsResponse, RoleCategory } from '@/data/internships';
import { HeroSection } from '@/components/HeroSection';
import { TechTracksShowcase } from '@/components/TechTracksShowcase';
import { StudentGuideSection } from '@/components/StudentGuideSection';
import { ComparisonAndFaqSection } from '@/components/ComparisonAndFaqSection';
import { Toast } from '@/components/Toast';

interface HomeClientProps {
  initialData: LiveJobsResponse;
}

export function HomeClient({ initialData }: HomeClientProps) {
  const [data, setData] = useState<LiveJobsResponse>(initialData);
  const [activeCategory, setActiveCategory] = useState<RoleCategory>('All');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/jobs', { cache: 'no-store' });
      const body = (await res.json()) as LiveJobsResponse & { error?: string };
      if (res.status === 429) {
        setErrorMessage(
          body.error ||
            'API rate limit reached. Please wait 15 minutes before refreshing again.'
        );
        return;
      }
      if (!res.ok) {
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      setData(body);
      if (body.cached && body.nextSyncAt) {
        const minsLeft = Math.max(
          1,
          Math.ceil((Date.parse(body.nextSyncAt) - Date.now()) / 60000)
        );
        showToast(`Up to date · Next API sync in ${minsLeft}m`);
      } else {
        showToast(`Synced ${body.jobs.length} live tech internships`);
      }
    } catch {
      setErrorMessage(
        'Could not refresh live tech listings right now. Showing previously loaded roles.'
      );
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#090D16]">
      <HeroSection
        jobs={data.jobs}
        activeCompanies={data.activeCompanies}
        isRefreshing={isRefreshing}
        errorMessage={errorMessage}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onRefresh={handleRefresh}
      />

      <main>
        <TechTracksShowcase
          jobs={data.jobs}
          activeCompanies={data.activeCompanies}
        />

        <StudentGuideSection />

        <ComparisonAndFaqSection />
      </main>

      <Toast message={toastMessage} />
    </div>
  );
}
