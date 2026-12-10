'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  IconArrowUpRight,
  IconExternalLink,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconShieldCheck,
  IconX,
} from '@tabler/icons-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import heroTopSky from '@/src/assets/images/hero_top_sky_1796882695244.jpg';
import {
  ROLE_CATEGORIES,
  type LiveJobListing,
  type RoleCategory,
} from '@/data/internships';
import { SiteHeader } from '@/components/SiteHeader';
import { CompanyLogo } from '@/components/CompanyLogo';
import { SaveJobButton } from '@/components/SaveJobButton';
import { useSavedJobs } from '@/hooks/use-saved-jobs';

interface HeroSectionProps {
  jobs: LiveJobListing[];
  activeCompanies: number;
  isRefreshing: boolean;
  errorMessage: string | null;
  activeCategory: RoleCategory;
  onCategoryChange: (category: RoleCategory) => void;
  onRefresh: () => void;
}

function formatDateShort(iso: string | null): string {
  if (!iso) return 'Active';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Active';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function HeroSection({
  jobs,
  activeCompanies,
  isRefreshing,
  errorMessage,
  activeCategory,
  onCategoryChange,
  onRefresh,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const { savedJobs } = useSavedJobs();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const cloudParallaxY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const filteredRows = jobs.filter((entry) => {
    const matchesCategory =
      activeCategory === 'All' || entry.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      entry.company.toLowerCase().includes(q) ||
      entry.role.toLowerCase().includes(q) ||
      entry.location.toLowerCase().includes(q) ||
      entry.department.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const visibleRows = filteredRows.slice(0, 6);

  return (
    <div ref={heroRef} className="relative bg-white">
      {/* Top-Down Sky & Volumetric Clouds Fading Completely to #FFFFFF */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[330px] overflow-hidden sm:h-[380px]"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { y: cloudParallaxY }}
          className="relative h-[115%] w-full"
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
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 58%, #FFFFFF 100%)',
          }}
        />
      </div>

      <SiteHeader activeRoute="home" />

      {/* Main Hero Section Framed Inside Continuous Vertical Container Rails */}
      <section className="relative z-10">
        <div className="relative mx-auto max-w-6xl border-x border-slate-200/60 px-6 pt-10 pb-12 sm:pt-12 md:pb-16">
          {/* Lower Hero Subtle 1px Architectural Grid */}
          <div
            aria-hidden="true"
            className="arch-grid-bg pointer-events-none absolute inset-x-0 top-[200px] bottom-0 z-0"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%, black 90%, transparent 100%)',
            }}
          />

          {/* Centered Editorial Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto max-w-3xl text-center"
          >
            {/* Unboxed Metadata Line */}
            <p className="inline-flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-[#475569]">
              <IconShieldCheck
                className="h-3.5 w-3.5 text-[#0066FF]"
                stroke={1.5}
                aria-hidden="true"
              />
              <span>{jobs.length} Fresh Roles (Past 7 Days)</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>48h Cache</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-[#090D16]">
                Zero Login Required
              </span>
            </p>

            {/* H1 */}
            <h1
              className="mt-5 font-semibold tracking-[-0.035em] text-[#090D16]"
              style={{
                fontSize: 'clamp(2.35rem, 4.8vw, 3.85rem)',
                lineHeight: 1.06,
                textWrap: 'balance',
              }}
            >
              Live tech internships,{' '}
              <span className="text-[#0066FF]">
                direct from official portals.
              </span>
            </h1>

            {/* Concise Subhead */}
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Open engineering, AI, data, quantitative, and product design
              internships fetched live from official employer career boards.
            </p>

            {/* Dual Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/internships"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#090D16] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
              >
                <span>Browse All {jobs.length} Tech Roles</span>
                <IconArrowUpRight
                  className="h-4 w-4"
                  stroke={1.5}
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#tracks"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-[#090D16] transition-colors hover:border-slate-300 hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
              >
                <span>Explore Tech Tracks</span>
              </a>
            </div>
          </motion.div>

          {/* Hero Centerpiece: Live Interactive Tech Internship Window */}
          <motion.div
            id="live-directory"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-auto mt-12 scroll-mt-24"
          >
            {/* Crosshair Markers */}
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

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(9,13,22,0.04),0_16px_40px_-12px_rgba(9,13,22,0.08)]">
              {/* Clean 2-Row Window Toolbar (Search Bar Fixed + Uncrowded Tabs) */}
              <div className="space-y-3 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3.5 sm:px-5">
                {/* Row 1: Wide Search Bar + Refresh */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative flex flex-1 items-center">
                    <IconSearch
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      stroke={1.5}
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      role="searchbox"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search company (Stripe, Databricks, Notion), tech role, or city..."
                      aria-label="Search live tech internships"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-[#090D16] placeholder:text-[#64748B] focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search query"
                        className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#090D16]"
                      >
                        <IconX className="h-3.5 w-3.5" stroke={1.75} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      {filteredRows.length} matches
                    </span>
                    <button
                      type="button"
                      onClick={onRefresh}
                      disabled={isRefreshing}
                      aria-label="Refresh live tech jobs"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#090D16] transition-colors hover:border-[#0066FF] hover:text-[#0066FF] disabled:opacity-50"
                    >
                      <IconRefresh
                        className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                        stroke={1.5}
                        aria-hidden="true"
                      />
                      <span>{isRefreshing ? 'Syncing' : 'Refresh'}</span>
                    </button>
                  </div>
                </div>

                {/* Row 2: Single-Line Tech Track Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter tech internships by track"
                  className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
                >
                  {ROLE_CATEGORIES.map((tab) => (
                    <button
                      key={tab}
                      role="tab"
                      type="button"
                      aria-selected={activeCategory === tab}
                      onClick={() => onCategoryChange(tab)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
                        activeCategory === tab
                          ? 'bg-[#090D16] text-white'
                          : 'border border-slate-200 bg-white text-[#475569] hover:text-[#090D16]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {errorMessage && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-red-200 bg-red-50 px-5 py-3 text-xs text-red-800">
                  <span>{errorMessage}</span>
                  <button
                    type="button"
                    onClick={onRefresh}
                    className="cursor-pointer font-medium underline underline-offset-2"
                  >
                    Retry fetch
                  </button>
                </div>
              )}

              {/* Interactive Data Table with Company Logos */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-white text-xs font-medium text-[#64748B]">
                      <th className="py-3 pr-4 pl-5">Company</th>
                      <th className="px-4 py-3">Tech Role &amp; Track</th>
                      <th className="px-4 py-3">Location &amp; Mode</th>
                      <th className="px-4 py-3">Updated</th>
                      <th className="py-3 pr-5 pl-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {visibleRows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-10 text-center text-sm text-[#475569]"
                        >
                          {jobs.length === 0
                            ? 'No live tech internship postings are currently available.'
                            : `No live tech internships matched${searchQuery ? ` “${searchQuery}”` : ''}.`}{' '}
                          {jobs.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                onCategoryChange('All');
                              }}
                              className="cursor-pointer font-medium text-[#0066FF] underline-offset-2 hover:underline"
                            >
                              Reset filters
                            </button>
                          )}
                        </td>
                      </tr>
                    ) : (
                      visibleRows.map((row) => (
                        <tr
                          key={row.id}
                          className="transition-colors hover:bg-[#F8FAFC]"
                        >
                          <td className="py-3.5 pr-4 pl-5">
                            <Link
                              href={`/internships/${row.id}`}
                              className="group flex items-center gap-3"
                            >
                              <CompanyLogo
                                brandKey={row.brandKey}
                                company={row.company}
                                size="sm"
                              />
                              <div className="min-w-0">
                                <span className="block font-semibold text-[#090D16] transition-colors group-hover:text-[#0066FF]">
                                  {row.company}
                                </span>
                                <span className="block text-xs text-[#64748B]">
                                  {row.companyDomain}
                                </span>
                              </div>
                            </Link>
                          </td>
                          <td className="px-4 py-3.5">
                            <Link
                              href={`/internships/${row.id}`}
                              className="font-medium text-[#090D16] hover:text-[#0066FF]"
                            >
                              {row.role}
                            </Link>
                            <span className="block text-xs text-[#64748B]">
                              {row.category} · {row.department}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-[#475569]">
                            <span className="block text-sm text-[#090D16]">
                              {row.location}
                            </span>
                            <span className="block text-xs text-[#64748B]">
                              {row.workMode}
                              {row.compensation ? ` · ${row.compensation}` : ''}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs text-[#475569] tabular-nums">
                            {formatDateShort(row.publishedAt)}
                          </td>
                          <td className="py-3.5 pr-5 pl-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <SaveJobButton job={row} variant="icon" />
                              <Link
                                href={`/internships/${row.id}`}
                                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#475569] transition-colors hover:border-slate-300 hover:text-[#090D16]"
                              >
                                Details
                              </Link>
                              <a
                                href={row.applyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Apply to ${row.company} ${row.role}`}
                                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#090D16] transition-colors hover:border-[#0066FF] hover:text-[#0066FF]"
                              >
                                <span>Apply</span>
                                <IconExternalLink
                                  className="h-3.5 w-3.5"
                                  stroke={1.5}
                                  aria-hidden="true"
                                />
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#F8FAFC] px-5 py-3 text-xs text-[#64748B]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono tabular-nums">
                    Showing {visibleRows.length} of {filteredRows.length} fresh
                    roles (past 7d)
                  </span>
                  {savedJobs.length > 0 && (
                    <Link
                      href="/internships?saved=1"
                      className="font-mono font-medium text-[#0066FF] hover:underline"
                    >
                      Saved ({savedJobs.length})
                    </Link>
                  )}
                </div>
                <Link
                  href={
                    activeCategory === 'All'
                      ? '/internships'
                      : `/internships?category=${encodeURIComponent(activeCategory)}`
                  }
                  className="inline-flex items-center gap-1 font-medium text-[#0066FF] transition-colors hover:text-[#0052CC]"
                >
                  <span>View all {jobs.length} fresh tech internships</span>
                  <IconArrowUpRight
                    className="h-3.5 w-3.5"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
