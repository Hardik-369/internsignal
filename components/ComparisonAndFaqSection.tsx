'use client';

import { useState } from 'react';
import {
  IconCheck,
  IconChevronDown,
  IconMinus,
  IconPlus,
} from '@tabler/icons-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  COMPARISON_ROWS,
  FAQ_ITEMS,
  GEO_ENTITY_SUMMARY,
} from '@/data/internships';
import { SiteFooter } from '@/components/SiteFooter';

export function ComparisonAndFaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* COMPACT COMPARISON MATRIX */}
      <section
        id="compare"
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

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <h2
              className="text-3xl font-semibold tracking-[-0.03em] text-[#090D16] md:text-4xl"
              style={{ lineHeight: 1.08, textWrap: 'balance' }}
            >
              Built for students,{' '}
              <span className="text-[#0066FF]">not subscriptions.</span>
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Real-time employer postings with zero logins and zero fees.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(9,13,22,0.04),0_16px_40px_-12px_rgba(9,13,22,0.08)]"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-[#64748B]">
                    <th className="py-3.5 pr-4 pl-6">Capability</th>
                    <th className="px-4 py-3.5 text-center">
                      Static Lists
                    </th>
                    <th className="px-4 py-3.5 text-center">
                      Paid Boards{' '}
                      <span className="font-mono text-[#64748B] tabular-nums">
                        ($39–$49/mo)
                      </span>
                    </th>
                    <th className="border-t-[1.5px] border-t-[#0066FF] bg-[#F0F7FF] px-6 py-3.5 text-center font-semibold text-[#0066FF]">
                      InternSignal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-[#F8FAFC]/70"
                    >
                      <td className="py-3.5 pr-4 pl-6 font-medium text-[#090D16]">
                        {row.feature}
                      </td>

                      <td className="px-4 py-3.5 text-center text-[#475569]">
                        {row.staticLists === 'yes' ? (
                          <IconCheck
                            className="mx-auto h-4 w-4 text-[#090D16]"
                            stroke={1.5}
                            aria-label="Supported"
                          />
                        ) : row.staticLists === 'partial' ? (
                          <span className="font-mono text-xs text-[#64748B] tabular-nums">
                            Partial
                          </span>
                        ) : (
                          <IconMinus
                            className="mx-auto h-4 w-4 text-slate-300"
                            stroke={1.5}
                            aria-label="Not supported"
                          />
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-center text-[#475569]">
                        {row.paidBoards === 'no' ? (
                          <IconMinus
                            className="mx-auto h-4 w-4 text-slate-300"
                            stroke={1.5}
                            aria-label="Not supported"
                          />
                        ) : row.paidBoards === 'partial' ? (
                          <span className="font-mono text-xs text-[#64748B] tabular-nums">
                            Partial
                          </span>
                        ) : (
                          <span className="font-mono text-xs text-[#475569] tabular-nums">
                            {row.paidBoards}
                          </span>
                        )}
                      </td>

                      <td className="bg-[#F0F7FF] px-6 py-3.5 text-center">
                        <IconCheck
                          className="mx-auto h-4 w-4 text-[#0066FF]"
                          stroke={1.5}
                          aria-label="Supported"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CLEAN EDITORIAL 2-COLUMN SPLIT FAQ */}
      <section
        id="faq"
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

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Editorial Heading */}
            <div className="lg:col-span-4">
              <h2
                className="text-3xl font-semibold tracking-[-0.03em] text-[#090D16] md:text-4xl"
                style={{ lineHeight: 1.08, textWrap: 'balance' }}
              >
                Questions,{' '}
                <span className="text-[#0066FF]">answered simply.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {GEO_ENTITY_SUMMARY}
              </p>
            </div>

            {/* Right Clean Single-Column Accordion */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(9,13,22,0.04),0_16px_40px_-12px_rgba(9,13,22,0.08)] lg:col-span-8">
              <div className="divide-y divide-slate-200">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `${item.id}-panel`;

                  return (
                    <article key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8FAFC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-inset"
                      >
                        <h3 className="text-sm font-semibold tracking-tight text-[#090D16] sm:text-base">
                          {item.question}
                        </h3>
                        <IconChevronDown
                          className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0066FF]' : ''
                          }`}
                          stroke={1.5}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              height: {
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                              },
                              opacity: { duration: 0.16 },
                            }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-100 bg-[#F8FAFC]/60 px-6 pt-4 pb-5 text-sm leading-relaxed text-[#475569]">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
