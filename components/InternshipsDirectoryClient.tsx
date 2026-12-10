'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  IconArrowUpRight,
  IconBookmark,
  IconCalendarEvent,
  IconExternalLink,
  IconFilterOff,
  IconMapPin,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconShieldCheck,
  IconX,
} from '@tabler/icons-react';
import heroTopSky from '@/src/assets/images/hero_top_sky_1796882695244.jpg';
import {
  ROLE_CATEGORIES,
  type JobSource,
  type LiveJobsResponse,
  type RoleCategory,
  type WorkMode,
} from '@/data/internships';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CompanyLogo } from '@/components/CompanyLogo';
import { SaveJobButton } from '@/components/SaveJobButton';
import { Toast } from '@/components/Toast';
import { useSavedJobs } from '@/hooks/use-saved-jobs';

const WORK_MODES: Array<'All' | WorkMode> = ['All', 'Remote', 'Hybrid', 'On-site'];
const SOURCES: Array<'All' | JobSource> = ['All', 'Greenhouse', 'Ashby', 'Lever'];

type SortOption = 'recent' | 'company' | 'source';

function formatPublishedDate(iso: string | null): string {
  if (!iso) return 'Active posting';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Active posting';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatSyncTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Just now';
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

interface InternshipsDirectoryClientProps {
  initialData: LiveJobsResponse;
}

export function InternshipsDirectoryClient({
  initialData,
}: InternshipsDirectoryClientProps) {
  const searchParams = useSearchParams();
  const initialCatParam = searchParams.get('category') as RoleCategory | null;
  const initialModeParam = searchParams.get('workMode') as WorkMode | null;
  const initialSourceParam = searchParams.get('source') as JobSource | null;
  const initialQueryParam = searchParams.get('q') || '';
  const initialSavedParam = searchParams.get('saved') === '1';

  const { savedJobs, clearSaved } = useSavedJobs();
  const [data, setData] = useState<LiveJobsResponse>(initialData);
  const [savedOnly, setSavedOnly] = useState(initialSavedParam);
  const [category, setCategory] = useState<RoleCategory>(
    initialCatParam && ROLE_CATEGORIES.includes(initialCatParam)
      ? initialCatParam
      : 'All'
  );
  const [workMode, setWorkMode] = useState<'All' | WorkMode>(
    initialModeParam && WORK_MODES.includes(initialModeParam)
      ? initialModeParam
      : 'All'
  );
  const [sourceFilter, setSourceFilter] = useState<'All' | JobSource>(
    initialSourceParam && SOURCES.includes(initialSourceParam)
      ? initialSourceParam
      : 'All'
  );
  const [searchQuery, setSearchQuery] = useState(initialQueryParam);
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [visibleLimit, setVisibleLimit] = useState(24);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2400);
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
        showToast(`Refreshed ${body.jobs.length} live tech postings`);
      }
    } catch {
      setErrorMessage(
        'Unable to reach upstream job boards right now. Showing previously loaded tech roles.'
      );
    } finally {
      setIsRefreshing(false);
    }
  };

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const baseList = savedOnly ? savedJobs : data.jobs;
    const list = baseList.filter((entry) => {
      if (category !== 'All' && entry.category !== category) return false;
      if (workMode !== 'All' && entry.workMode !== workMode) return false;
      if (sourceFilter !== 'All' && entry.source !== sourceFilter) return false;
      if (q) {
        const hay = [
          entry.company,
          entry.companyDomain,
          entry.role,
          entry.location,
          entry.department,
          entry.category,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'company') {
        return a.company.localeCompare(b.company);
      }
      if (sortBy === 'source') {
        const cmp = a.source.localeCompare(b.source);
        if (cmp !== 0) return cmp;
        return a.company.localeCompare(b.company);
      }
      const tA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
      const tB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
      if (tB !== tA) return tB - tA;
      return a.company.localeCompare(b.company);
    });
  }, [savedOnly, savedJobs, data.jobs, category, workMode, sourceFilter, searchQuery, sortBy]);

  const displayedEntries = filteredEntries.slice(0, visibleLimit);

  const resetFilters = () => {
    setCategory('All');
    setWorkMode('All');
    setSourceFilter('All');
    setSearchQuery('');
    setSortBy('recent');
    setVisibleLimit(24);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#090D16]">
      {/* Top-Down Hero Sky Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[260px] overflow-hidden"
      >
        <Image
          src={heroTopSky}
          alt=""
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-top"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 55%, #FFFFFF 100%)',
          }}
        />
      </div>

      <SiteHeader activeRoute="internships" />

      <main className="relative z-10">
        {/* Page Header */}
        <section className="mx-auto max-w-6xl border-x border-slate-200/60 px-6 pt-10 pb-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569]">
                <IconShieldCheck
                  className="h-3.5 w-3.5 text-[#0066FF]"
                  stroke={1.5}
                  aria-hidden="true"
                />
                <span>{data.jobs.length} Fresh Tech Roles (Past 7 Days)</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>48h Cache</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Zero Login</span>
              </p>

              <h1
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#090D16] sm:text-4xl"
                style={{ lineHeight: 1.08, textWrap: 'balance' }}
              >
                Live Tech Internship{' '}
                <span className="text-[#0066FF]">Listings Directory</span>
              </h1>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
                Fetched from the past 7 days of official ATS postings and kept
                in live cache for 48 hours. Bookmark any role below to keep it
                saved in your browser.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#64748B] tabular-nums">
                Synced{' '}
                <time dateTime={data.fetchedAt} suppressHydrationWarning>
                  {formatSyncTime(data.fetchedAt)}
                </time>{' '}
                · {data.sourcesChecked} boards
              </span>
              <button
                type="button"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#090D16] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0066FF] disabled:opacity-50"
              >
                <IconRefresh
                  className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
                  stroke={1.5}
                  aria-hidden="true"
                />
                <span>{isRefreshing ? 'Syncing...' : 'Refresh Live Roles'}</span>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={handleRefresh}
                className="cursor-pointer font-semibold underline underline-offset-2"
              >
                Retry live fetch
              </button>
            </div>
          )}

          {/* Search & Filter Controls */}
          <div className="relative mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
            <IconPlus
              aria-hidden="true"
              stroke={1.5}
              className="pointer-events-none absolute -top-2 -left-2 z-20 hidden h-4 w-4 text-slate-300 sm:block"
            />
            <IconPlus
              aria-hidden="true"
              stroke={1.5}
              className="pointer-events-none absolute -top-2 -right-2 z-20 hidden h-4 w-4 text-slate-300 sm:block"
            />

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="relative flex w-full items-center">
                  <IconSearch
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    role="searchbox"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleLimit(24);
                    }}
                    placeholder="Search company, tech role, or city..."
                    aria-label="Search full tech internship directory"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-[#090D16] placeholder:text-[#64748B] focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setVisibleLimit(24);
                      }}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#090D16]"
                    >
                      <IconX className="h-3.5 w-3.5" stroke={1.75} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
                {/* Work Mode */}
                <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
                  {WORK_MODES.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setWorkMode(mode);
                        setVisibleLimit(24);
                      }}
                      className={`cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        workMode === mode
                          ? 'bg-[#090D16] text-white'
                          : 'text-[#475569] hover:text-[#090D16]'
                      }`}
                    >
                      {mode === 'All' ? 'All Modes' : mode}
                    </button>
                  ))}
                </div>

                {/* ATS Source Select */}
                <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#475569]">
                  <span>Board:</span>
                  <select
                    value={sourceFilter}
                    onChange={(e) => {
                      setSourceFilter(e.target.value as 'All' | JobSource);
                      setVisibleLimit(24);
                    }}
                    aria-label="Filter by career board"
                    className="cursor-pointer bg-transparent font-medium text-[#090D16] focus:outline-none"
                  >
                    {SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src === 'All' ? 'All Boards' : src}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Sort Select */}
                <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#475569]">
                  <span>Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort live tech internship listings"
                    className="cursor-pointer bg-transparent font-medium text-[#090D16] focus:outline-none"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="company">Company A–Z</option>
                    <option value="source">Career Board</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Tech Category Tabs */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3">
              <div
                role="tablist"
                aria-label="Filter by tech track"
                className="flex flex-wrap items-center gap-1.5"
              >
                {ROLE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={category === cat}
                    onClick={() => {
                      setCategory(cat);
                      setVisibleLimit(24);
                    }}
                    className={`cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      category === cat
                        ? 'bg-[#090D16] text-white'
                        : 'border border-slate-200 bg-white text-[#475569] hover:text-[#090D16]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSavedOnly(false);
                      setVisibleLimit(24);
                    }}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      !savedOnly
                        ? 'bg-[#090D16] text-white'
                        : 'text-[#475569] hover:text-[#090D16]'
                    }`}
                  >
                    Live Feed ({data.jobs.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedOnly(true);
                      setVisibleLimit(24);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      savedOnly
                        ? 'bg-[#0066FF] text-white'
                        : 'text-[#475569] hover:text-[#090D16]'
                    }`}
                  >
                    <IconBookmark className="h-3.5 w-3.5" stroke={1.5} aria-hidden="true" />
                    <span>Saved ({savedJobs.length})</span>
                  </button>
                </div>

                {savedOnly && savedJobs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearSaved();
                      showToast('Cleared all saved roles');
                    }}
                    className="cursor-pointer font-mono text-xs text-[#64748B] underline-offset-2 hover:text-[#090D16] hover:underline"
                  >
                    Clear saved
                  </button>
                )}

                <span className="font-mono text-xs text-[#64748B] tabular-nums">
                  Showing {displayedEntries.length} of {filteredEntries.length}{' '}
                  roles
                </span>
              </div>
            </div>
          </div>

          {/* Live Tech Listing Cards */}
          <div className="mt-8 space-y-4">
            {displayedEntries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-12 text-center">
                <p className="text-base font-semibold text-[#090D16]">
                  {savedOnly
                    ? 'No saved tech internships yet.'
                    : 'No fresh tech internships matched your filters.'}
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  {savedOnly
                    ? 'Click Save on any live role to keep it bookmarked in your browser beyond the 48-hour cache.'
                    : 'Try clearing your search keyword, work mode, or track filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (savedOnly) {
                      setSavedOnly(false);
                    } else {
                      resetFilters();
                    }
                  }}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#090D16] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0066FF]"
                >
                  <IconFilterOff
                    className="h-4 w-4"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <span>
                    {savedOnly ? 'Back to Live Feed' : 'Reset All Filters'}
                  </span>
                </button>
              </div>
            ) : (
              displayedEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                    {/* Left: Company Logo + Live Role Details */}
                    <div className="flex items-start gap-4">
                      <Link
                        href={`/internships/${entry.id}`}
                        className="shrink-0"
                      >
                        <CompanyLogo
                          brandKey={entry.brandKey}
                          company={entry.company}
                          size="lg"
                        />
                      </Link>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B]">
                          <span className="font-semibold text-[#090D16]">
                            {entry.company}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.companyDomain}</span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.department}</span>
                        </div>

                        <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-[#090D16] sm:text-xl">
                          <Link
                            href={`/internships/${entry.id}`}
                            className="hover:text-[#0066FF]"
                          >
                            {entry.role}
                          </Link>
                        </h2>

                        {/* Structured Metadata Line */}
                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#475569]">
                          <span className="inline-flex items-center gap-1 font-medium text-[#090D16]">
                            <IconMapPin
                              className="h-3.5 w-3.5 text-[#0066FF]"
                              stroke={1.5}
                              aria-hidden="true"
                            />
                            {entry.location} ({entry.workMode})
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconCalendarEvent
                              className="h-3.5 w-3.5 text-[#64748B]"
                              stroke={1.5}
                              aria-hidden="true"
                            />
                            {formatPublishedDate(entry.publishedAt)}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span>{entry.category}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Compensation / Actions */}
                    <div className="flex shrink-0 flex-col justify-between gap-4 border-t border-slate-200 pt-4 lg:w-64 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                      <div>
                        <p className="font-mono text-sm font-semibold tracking-tight text-[#090D16] tabular-nums">
                          {entry.compensation ?? 'See official posting'}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#64748B]">
                          {entry.compensation
                            ? 'Employer-reported pay'
                            : 'Official employer portal'}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 lg:flex-col">
                        <div className="flex flex-1 gap-2">
                          <SaveJobButton
                            job={entry}
                            variant="pill"
                            onToggle={(saved) =>
                              showToast(
                                saved
                                  ? 'Saved to your browser'
                                  : 'Removed from saved roles'
                              )
                            }
                          />
                          <Link
                            href={`/internships/${entry.id}`}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#090D16] transition-colors hover:border-[#0066FF] hover:bg-white hover:text-[#0066FF]"
                          >
                            <span>Full Details</span>
                            <IconArrowUpRight
                              className="h-3.5 w-3.5"
                              stroke={1.5}
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                        <a
                          href={entry.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#090D16] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0066FF]"
                        >
                          <span>Apply on {entry.company}</span>
                          <IconExternalLink
                            className="h-3.5 w-3.5"
                            stroke={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Load More Pagination */}
          {displayedEntries.length < filteredEntries.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 24)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-xs font-medium text-[#090D16] transition-colors hover:border-[#0066FF] hover:text-[#0066FF]"
              >
                <span>
                  Load More Tech Listings (
                  {filteredEntries.length - displayedEntries.length} remaining)
                </span>
              </button>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />

      <Toast message={toastMessage} />
    </div>
  );
}
