import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  IconArrowLeft,
  IconBuilding,
  IconCalendarEvent,
  IconCheck,
  IconCoin,
  IconExternalLink,
  IconMapPin,
  IconPlus,
  IconShieldCheck,
} from '@tabler/icons-react';
import heroTopSky from '@/src/assets/images/hero_top_sky_1796882695244.jpg';
import { getLiveJobById, getLiveJobs } from '@/lib/live-jobs';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CompanyLogo } from '@/components/CompanyLogo';
import { SaveJobButton } from '@/components/SaveJobButton';

export const dynamic = 'force-dynamic';

interface InternshipDetailPageProps {
  params: Promise<{ id: string }>;
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Active open requisition';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Active open requisition';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export async function generateMetadata({
  params,
}: InternshipDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const entry = await getLiveJobById(id);

  if (!entry) {
    return {
      title: 'Internship Not Found | InternSignal',
    };
  }

  return {
    title: `${entry.company} – ${entry.role} | InternSignal`,
    description: `${entry.company} ${entry.role} in ${entry.location} (${entry.workMode}). Fetched live from ${entry.source} with direct official apply link.`,
  };
}

export default async function InternshipDetailPage({
  params,
}: InternshipDetailPageProps) {
  const { id } = await params;
  const [entry, liveFeed] = await Promise.all([
    getLiveJobById(id),
    getLiveJobs(),
  ]);

  if (!entry) {
    notFound();
  }

  const relatedListings = liveFeed.jobs
    .filter(
      (item) =>
        item.id !== entry.id &&
        (item.category === entry.category || item.company === entry.company)
    )
    .slice(0, 4);

  const baseUrl = process.env.APP_URL || 'https://internsignal.vercel.app';
  const detailGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: baseUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Live Tech Internships',
            item: `${baseUrl}/internships`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${entry.company} – ${entry.role}`,
            item: `${baseUrl}/internships/${entry.id}`,
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: entry.role,
        description:
          entry.descriptionParagraphs.slice(0, 4).join(' ') ||
          `${entry.role} at ${entry.company} (${entry.location}).`,
        employmentType: 'INTERN',
        directApply: true,
        datePosted: entry.publishedAt || undefined,
        jobLocationType:
          entry.workMode === 'Remote' ? 'TELECOMMUTE' : undefined,
        hiringOrganization: {
          '@type': 'Organization',
          name: entry.company,
          sameAs: `https://${entry.companyDomain}`,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: entry.location,
          },
        },
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-white text-[#090D16]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(detailGraphSchema).replace(/</g, '\\u003c'),
        }}
      />

      {/* Top-Down Sky Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[250px] overflow-hidden"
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
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 58%, #FFFFFF 100%)',
          }}
        />
      </div>

      <SiteHeader activeRoute="internships" />

      <main className="relative z-10">
        <div className="mx-auto max-w-6xl border-x border-slate-200/60 px-6 pt-8 pb-20">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/internships"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] transition-colors hover:text-[#090D16]"
            >
              <IconArrowLeft
                className="h-4 w-4"
                stroke={1.5}
                aria-hidden="true"
              />
              <span>Back to all live internship listings</span>
            </Link>

            <p className="font-mono text-xs text-[#64748B]">
              {entry.category} · {entry.source} ATS API
            </p>
          </div>

          {/* Primary Company & Role Hero Card */}
          <section className="relative mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(9,13,22,0.04),0_16px_40px_-12px_rgba(9,13,22,0.08)] sm:p-8">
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

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <CompanyLogo
                  brandKey={entry.brandKey}
                  company={entry.company}
                  size="lg"
                />
                <div>
                  <p className="text-xs font-medium text-[#475569]">
                    <span className="font-semibold text-[#090D16]">
                      {entry.company}
                    </span>{' '}
                    · {entry.companyDomain} · {entry.department}
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#090D16] sm:text-3xl">
                    {entry.role}
                  </h1>
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#475569]">
                    <span className="inline-flex items-center gap-1">
                      <IconMapPin
                        className="h-4 w-4 text-[#0066FF]"
                        stroke={1.5}
                        aria-hidden="true"
                      />
                      {entry.location}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>{entry.workMode}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>{formatDate(entry.publishedAt)}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <SaveJobButton job={entry} variant="button" />
                <a
                  href={entry.boardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-medium text-[#090D16] transition-colors hover:border-[#0066FF] hover:text-[#0066FF]"
                >
                  <span>Company Careers</span>
                  <IconExternalLink
                    className="h-3.5 w-3.5"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={entry.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#090D16] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0066FF]"
                >
                  <span>Apply on Official Portal</span>
                  <IconExternalLink
                    className="h-4 w-4"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* 4-Column Live Facts Strip */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              <div className="p-4">
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <IconCoin
                    className="h-3.5 w-3.5 text-[#0066FF]"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <span>Disclosed Compensation</span>
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#090D16] tabular-nums">
                  {entry.compensation ?? 'See official posting'}
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  {entry.compensation
                    ? 'Reported in employer posting'
                    : 'Not specified in ATS summary'}
                </p>
              </div>

              <div className="p-4">
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <IconBuilding
                    className="h-3.5 w-3.5 text-[#0066FF]"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <span>Department &amp; Track</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-[#090D16]">
                  {entry.department}
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  {entry.category}
                </p>
              </div>

              <div className="p-4">
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <IconCalendarEvent
                    className="h-3.5 w-3.5 text-[#0066FF]"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <span>Published / Updated</span>
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#090D16] tabular-nums">
                  {formatDate(entry.publishedAt)}
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Mode: {entry.workMode}
                </p>
              </div>

              <div className="p-4">
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <IconShieldCheck
                    className="h-3.5 w-3.5 text-[#0066FF]"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <span>Source API Feed</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-[#090D16]">
                  {entry.source} Public API
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#475569]">
                  {entry.companyDomain}
                </p>
              </div>
            </div>
          </section>

          {/* Main 2-Column Content Split */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Live Job Description */}
            <div className="space-y-8 lg:col-span-8">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-[#090D16]">
                  Official Role Description
                </h2>

                {entry.descriptionParagraphs.length === 0 &&
                entry.descriptionBullets.length === 0 ? (
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    Full role details are hosted on the official{' '}
                    {entry.company} application page. Click &ldquo;Apply on
                    Official Portal&rdquo; to read the complete requisition and
                    submit your application.
                  </p>
                ) : (
                  <>
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {entry.descriptionParagraphs.map((para, idx) => (
                        <p key={`p-${idx}`}>{para}</p>
                      ))}
                    </div>

                    {entry.descriptionBullets.length > 0 && (
                      <div className="mt-8 border-t border-slate-200 pt-6">
                        <h3 className="text-base font-semibold text-[#090D16]">
                          Key Responsibilities &amp; Qualifications
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {entry.descriptionBullets.map((bullet, idx) => (
                            <li
                              key={`b-${idx}`}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
                            >
                              <IconCheck
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                                stroke={1.75}
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </section>
            </div>

            {/* Right Sidebar: Official Portal & Related Live Roles */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <IconShieldCheck
                    className="h-4 w-4 text-[#0066FF]"
                    stroke={1.5}
                    aria-hidden="true"
                  />
                  <h2 className="text-sm font-semibold text-[#090D16]">
                    Official Employer Portal
                  </h2>
                </div>

                <dl className="mt-4 space-y-3 text-xs">
                  <div>
                    <dt className="text-[#64748B]">Hiring Organization</dt>
                    <dd className="mt-0.5 font-medium text-[#090D16]">
                      {entry.company} ({entry.companyDomain})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">ATS API Provider</dt>
                    <dd className="mt-0.5 font-mono font-medium text-[#090D16]">
                      {entry.source}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Location &amp; Mode</dt>
                    <dd className="mt-0.5 font-medium text-[#090D16]">
                      {entry.location} · {entry.workMode}
                    </dd>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <a
                      href={entry.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#090D16] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0066FF]"
                    >
                      <span>Open {entry.company} Application</span>
                      <IconExternalLink
                        className="h-3.5 w-3.5"
                        stroke={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </dl>
              </div>

              {relatedListings.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="text-sm font-semibold text-[#090D16]">
                    More Live {entry.category} Roles
                  </h2>
                  <div className="mt-4 space-y-2.5">
                    {relatedListings.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/internships/${rel.id}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 transition-colors hover:border-[#0066FF] hover:bg-white"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <CompanyLogo
                            brandKey={rel.brandKey}
                            company={rel.company}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#090D16]">
                              {rel.company} · {rel.workMode}
                            </p>
                            <p className="truncate text-[11px] text-[#475569]">
                              {rel.role}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
