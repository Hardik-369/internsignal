'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  IconArrowUp,
  IconArrowUpRight,
  IconPlus,
  IconShieldCheck,
} from '@tabler/icons-react';
import { motion, useReducedMotion } from 'motion/react';
import heroTopSky from '@/src/assets/images/hero_top_sky_1796882695244.jpg';
import { BrandMark } from '@/components/BrandMark';

export function SiteFooter() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white text-[#090D16]">
      {/* Subtle Upper Architectural Grid Echoing Hero Canvas */}
      <div
        aria-hidden="true"
        className="arch-grid-bg pointer-events-none absolute inset-x-0 top-0 z-0 h-80"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.4) 55%, transparent 100%)',
        }}
      />

      {/* Soft Bottom Sky Horizon Echoing Hero Sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[240px] overflow-hidden"
      >
        <Image
          src={heroTopSky}
          alt=""
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="rotate-180 object-cover object-top opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.88) 48%, rgba(255,255,255,0.45) 100%)',
          }}
        />
      </div>

      {/* 1. ASYMMETRIC PRE-FOOTER CONVERSION BAND */}
      <div className="relative z-10 border-b border-slate-200">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 border-x border-slate-200/60 px-6 py-20 md:py-24 lg:grid-cols-12 lg:gap-12"
        >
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

          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#475569]">
              Tech Internships · Zero Login · $0 Forever
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#090D16] md:text-4xl"
              style={{ textWrap: 'balance', lineHeight: 1.08 }}
            >
              Skip paywalled boards.{' '}
              <span className="text-[#0066FF]">
                Apply straight to tech teams.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/internships"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#090D16] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
            >
              <span>Browse Live Tech Roles</span>
              <IconArrowUpRight
                className="h-4 w-4"
                stroke={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* 2. MAIN 12-COLUMN SWISS-GRID FOOTER */}
      <div className="relative z-10 mx-auto max-w-6xl border-x border-slate-200/60 px-6 py-14">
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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column (lg:col-span-5) */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-xl text-[#090D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
            >
              <BrandMark size="sm" />
              <span className="text-base font-bold tracking-tight text-[#090D16]">
                InternSignal
              </span>
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#475569]">
              Open-access tech internship directory synced every 15 minutes from
              official ATS boards with zero login walls.
            </p>

            {/* Featured Directory Badge */}
            <div className="mt-5 inline-flex flex-col items-center text-center leading-none">
              <a
                href="https://tools.launchllama.co/products/internsignal"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg leading-none transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
              >
                <Image
                  src="https://tools.launchllama.co/featured-badge.png?v=2"
                  alt="Launch Llama Tools"
                  width={200}
                  height={52}
                  referrerPolicy="no-referrer"
                  className="block h-[52px] w-[200px] border-0"
                />
              </a>
              <a
                href="https://launchmcp.co/?utm_source=badge&utm_medium=referral"
                target="_blank"
                rel="noopener noreferrer"
                className="-mt-0.5 block pt-0 text-[8px] leading-none font-semibold tracking-[0.02em] text-[#64748B] no-underline transition-colors hover:text-[#090D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
              >
                Launch MCP
              </a>
            </div>
          </div>

          {/* 3 Clean Navigation Columns (lg:col-span-7) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-tight text-[#090D16]">
                Tech Tracks
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    href="/internships"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    All Tech Roles
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?category=Software%20Engineering"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Software Engineering
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?category=AI%20%26%20Machine%20Learning"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    AI &amp; Machine Learning
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?category=Data%20%26%20Analytics"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Data &amp; Analytics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?category=Quantitative%20Tech"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Quantitative Tech
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold tracking-tight text-[#090D16]">
                Work Modes
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    href="/internships?workMode=Remote"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Remote Internships
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?workMode=Hybrid"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Hybrid Internships
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?workMode=On-site"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    On-site Cohorts
                  </Link>
                </li>
                <li>
                  <Link
                    href="/internships?category=Product%20%26%20Design"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Product &amp; Design
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold tracking-tight text-[#090D16]">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    href="/#tracks"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Tech Tracks
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#playbook"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Student Playbook
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#compare"
                    className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    Why Free Forever
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="inline-flex items-center gap-1.5 text-sm text-[#475569] transition-colors duration-150 hover:text-[#090D16]"
                  >
                    <IconShieldCheck
                      className="h-3.5 w-3.5 text-[#10B981]"
                      stroke={1.5}
                      aria-hidden="true"
                    />
                    <span>Zero-Login Policy</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM UTILITY SUB-FOOTER */}
      <div className="relative z-10 border-t border-slate-200 bg-white/80 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-x border-slate-200/60 px-6 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#475569]">
            © 2026 InternSignal · Open Tech Internship Directory · Zero Login.
          </p>

          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#475569] transition-colors hover:text-[#090D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
          >
            <span>Back to top</span>
            <IconArrowUp
              className="h-3.5 w-3.5"
              stroke={1.5}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
