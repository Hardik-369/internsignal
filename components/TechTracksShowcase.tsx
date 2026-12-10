'use client';

import Link from 'next/link';
import {
  IconArrowUpRight,
  IconChartBar,
  IconCode,
  IconCpu,
  IconDatabase,
  IconPalette,
  IconPlus,
} from '@tabler/icons-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LiveJobListing, RoleCategory } from '@/data/internships';
import { CompanyLogo } from '@/components/CompanyLogo';

interface TechTracksShowcaseProps {
  jobs: LiveJobListing[];
  activeCompanies: number;
}

const SECONDARY_TRACKS: Array<{
  category: Exclude<RoleCategory, 'All' | 'Software Engineering'>;
  subtitle: string;
  icon: 'ai' | 'data' | 'quant' | 'design';
}> = [
  {
    category: 'AI & Machine Learning',
    subtitle: 'LLMs, Applied Research, ML Infra',
    icon: 'ai',
  },
  {
    category: 'Data & Analytics',
    subtitle: 'Data Science, Pipelines, Analytics',
    icon: 'data',
  },
  {
    category: 'Quantitative Tech',
    subtitle: 'Trading Systems, Low-Latency C++',
    icon: 'quant',
  },
  {
    category: 'Product & Design',
    subtitle: 'Product Design, UX, Technical PM',
    icon: 'design',
  },
];

export function TechTracksShowcase({
  jobs,
  activeCompanies,
}: TechTracksShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  const countByTrack = (cat: Exclude<RoleCategory, 'All'>) =>
    jobs.filter((j) => j.category === cat).length;

  const sweCount = countByTrack('Software Engineering');

  // Top active hiring tech companies sorted by open tech role count
  const companyMap = new Map<
    string,
    { company: string; brandKey: string; count: number }
  >();
  for (const job of jobs) {
    const existing = companyMap.get(job.company);
    if (existing) {
      existing.count += 1;
    } else {
      companyMap.set(job.company, {
        company: job.company,
        brandKey: job.brandKey,
        count: 1,
      });
    }
  }
  const topEmployers = Array.from(companyMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const renderTrackIcon = (kind: 'ai' | 'data' | 'quant' | 'design') => {
    switch (kind) {
      case 'ai':
        return <IconCpu className="h-4 w-4 text-[#0066FF]" stroke={1.5} aria-hidden="true" />;
      case 'data':
        return <IconDatabase className="h-4 w-4 text-[#0066FF]" stroke={1.5} aria-hidden="true" />;
      case 'quant':
        return <IconChartBar className="h-4 w-4 text-[#0066FF]" stroke={1.5} aria-hidden="true" />;
      case 'design':
        return <IconPalette className="h-4 w-4 text-[#0066FF]" stroke={1.5} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="scroll-mt-20 border-t border-slate-200 bg-white"
    >
      <div className="relative mx-auto max-w-6xl border-x border-slate-200/60 px-6 py-20 md:py-24">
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

        {/* Crisp Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <h2
              id="tracks-heading"
              className="text-3xl font-semibold tracking-[-0.03em] text-[#090D16] md:text-4xl"
              style={{ lineHeight: 1.08, textWrap: 'balance' }}
            >
              Five tech tracks,{' '}
              <span className="text-[#0066FF]">one direct feed.</span>
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Every opening comes straight from active engineering and product
              boards across {activeCompanies} tech employers.
            </p>
            <p className="mt-2 font-mono text-xs text-[#64748B] tabular-nums">
              Synced every 15m from Greenhouse &amp; Ashby · {jobs.length} live
              tech roles
            </p>
          </div>

          <Link
            href="/internships"
            className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-[#0066FF] transition-colors hover:text-[#0052CC] md:self-auto"
          >
            <span>Explore all {jobs.length} roles</span>
            <IconArrowUpRight className="h-4 w-4" stroke={1.5} aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Asymmetric Visual Track Bento (Von Restorff Focal Anchor + Chunking) */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Dominant Primary Track Card */}
          <Link
            href="/internships?category=Software%20Engineering"
            className="group flex flex-col justify-between rounded-2xl border border-[#090D16] bg-[#090D16] p-7 text-white transition-transform duration-150 hover:-translate-y-0.5 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#60A5FA]">
                  <IconCode className="h-5 w-5" stroke={1.5} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-slate-300 tabular-nums">
                  {sweCount} open
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">
                Software Engineering
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Backend, frontend, mobile, cloud infrastructure, and platform
                engineering internships.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
              <div className="flex -space-x-2">
                {topEmployers.slice(0, 4).map((emp) => (
                  <div
                    key={emp.company}
                    className="rounded-xl ring-2 ring-[#090D16]"
                  >
                    <CompanyLogo
                      brandKey={emp.brandKey}
                      company={emp.company}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] transition-colors group-hover:text-white">
                <span>View track</span>
                <IconArrowUpRight className="h-4 w-4" stroke={1.5} aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* 4 Balanced Secondary Tech Track Tiles */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SECONDARY_TRACKS.map((item) => {
              const count = countByTrack(item.category);
              return (
                <Link
                  key={item.category}
                  href={`/internships?category=${encodeURIComponent(item.category)}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#0066FF] hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white">
                      {renderTrackIcon(item.icon)}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                      {count} open
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-base font-semibold tracking-tight text-[#090D16] group-hover:text-[#0066FF]">
                      {item.category}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Clean Active Tech Employers Strip (Social Proof + Immediate Entry) */}
        {topEmployers.length > 0 && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 sm:grid-cols-4 lg:grid-cols-8 lg:divide-y-0">
              {topEmployers.map((emp) => (
                <Link
                  key={emp.company}
                  href={`/internships?q=${encodeURIComponent(emp.company)}`}
                  className="group flex flex-col items-center justify-center gap-2.5 p-4 text-center transition-colors hover:bg-[#F8FAFC]"
                >
                  <CompanyLogo
                    brandKey={emp.brandKey}
                    company={emp.company}
                    size="md"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#090D16] group-hover:text-[#0066FF]">
                      {emp.company}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B] tabular-nums">
                      {emp.count} {emp.count === 1 ? 'role' : 'roles'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
