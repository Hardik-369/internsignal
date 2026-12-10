'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  IconArrowUpRight,
  IconMenu2,
  IconX,
} from '@tabler/icons-react';
import { BrandMark } from '@/components/BrandMark';

interface SiteHeaderProps {
  activeRoute?: 'home' | 'internships';
}

const NAV_LINKS = [
  { label: 'Listings', href: '/internships' },
  { label: 'Tech Tracks', href: '/#tracks' },
  { label: 'Playbook', href: '/#playbook' },
  { label: 'Compare', href: '/#compare' },
  { label: 'FAQ', href: '/#faq' },
];

export function SiteHeader({ activeRoute = 'home' }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto max-w-6xl border-x border-slate-200/40 px-6 pt-4 pb-3">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between gap-8"
        >
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl py-1 pr-2 text-[#090D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
          >
            <BrandMark size="sm" priority />
            <span className="text-base font-semibold tracking-tight text-[#090D16]">
              InternSignal
            </span>
          </Link>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/85 px-2 py-1 shadow-xs backdrop-blur-md lg:flex">
            {NAV_LINKS.map((link) => {
              const isListings =
                link.href === '/internships' && activeRoute === 'internships';
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
                    isListings
                      ? 'bg-[#090D16] text-white'
                      : 'text-[#475569] hover:bg-slate-100/80 hover:text-[#090D16]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/internships"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#090D16] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2 sm:text-sm"
            >
              <span>Browse Listings</span>
              <IconArrowUpRight
                className="h-4 w-4"
                stroke={1.5}
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/85 text-[#090D16] backdrop-blur-md lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
            >
              {mobileMenuOpen ? (
                <IconX className="h-4 w-4" stroke={1.5} aria-hidden="true" />
              ) : (
                <IconMenu2 className="h-4 w-4" stroke={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mt-2.5 rounded-2xl border border-slate-200 bg-white/95 p-2.5 shadow-lg backdrop-blur-md lg:hidden">
            <div className="flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#090D16] transition-colors hover:bg-[#F8FAFC]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
