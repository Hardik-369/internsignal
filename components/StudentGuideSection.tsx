'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  IconArrowUpRight,
  IconCheck,
  IconPlus,
} from '@tabler/icons-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  COMPENSATION_BENCHMARKS,
  HIRING_TIMELINE,
  STUDENT_PLAYBOOKS,
} from '@/data/internships';

export function StudentGuideSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTopicId, setActiveTopicId] = useState<string>(
    STUDENT_PLAYBOOKS[0].id
  );

  const activePlaybook =
    STUDENT_PLAYBOOKS.find((t) => t.id === activeTopicId) ??
    STUDENT_PLAYBOOKS[0];

  return (
    <section
      id="playbook"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC]"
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

        {/* Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h2
            className="text-3xl font-semibold tracking-[-0.03em] text-[#090D16] md:text-4xl"
            style={{ lineHeight: 1.08, textWrap: 'balance' }}
          >
            Clarity before you apply,{' '}
            <span className="text-[#0066FF]">never guesswork.</span>
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Select a topic to inspect pay ranges, hiring timelines, or visa
            guidance in seconds.
          </p>
        </motion.div>

        {/* Progressive-Disclosure Split Workbench (Minimizes Cognitive Load) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Selector List */}
          <div
            role="tablist"
            aria-label="Student Playbook Topics"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {STUDENT_PLAYBOOKS.map((topic, idx) => {
              const isSelected = topic.id === activeTopicId;
              return (
                <button
                  key={topic.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
                    isSelected
                      ? 'border-[#090D16] bg-[#090D16] text-white'
                      : 'border-slate-200 bg-white text-[#090D16] hover:border-slate-300'
                  }`}
                >
                  <div>
                    <span
                      className={`block font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#60A5FA]' : 'text-[#64748B]'
                      }`}
                    >
                      0{idx + 1}. {topic.kicker}
                    </span>
                    <span className="mt-1 block text-base font-semibold tracking-tight">
                      {topic.label}
                    </span>
                  </div>
                  <IconArrowUpRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-white' : 'text-[#64748B]'
                    }`}
                    stroke={1.5}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Single Active Visual Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(9,13,22,0.04),0_16px_40px_-12px_rgba(9,13,22,0.08)] sm:p-8 lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium text-[#0066FF]">
                {activePlaybook.kicker}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#090D16] sm:text-2xl">
                {activePlaybook.headline}
              </h3>

              <ul className="mt-6 space-y-3">
                {activePlaybook.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm">
                    <IconCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                      stroke={1.75}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-[#475569]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Contextual Visual Aid for Pay Ranges Tab */}
              {activePlaybook.id === 'pay-ranges' && (
                <div className="mt-7 space-y-3 border-t border-slate-200 pt-6">
                  {COMPENSATION_BENCHMARKS.map((row) => (
                    <div key={row.track} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#090D16]">
                          {row.track}
                        </span>
                        <span className="font-mono font-semibold text-[#0066FF] tabular-nums">
                          {row.hourlyRange}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#090D16]"
                          style={{ width: `${row.percentFill}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Contextual Visual Aid for Hiring Calendar Tab */}
              {activePlaybook.id === 'hiring-windows' && (
                <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
                  {HIRING_TIMELINE.map((wave, idx) => (
                    <div
                      key={wave.phase}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                    >
                      <p className="font-mono text-xs font-semibold text-[#0066FF] tabular-nums">
                        0{idx + 1}. {wave.months}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#090D16]">
                        {wave.phase}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {wave.focus}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5">
              <Link
                href="/internships"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#090D16] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0066FF]"
              >
                <span>Browse Live Tech Internships</span>
                <IconArrowUpRight
                  className="h-3.5 w-3.5"
                  stroke={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
