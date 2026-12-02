import React, { useState } from 'react';
import { motion } from 'motion/react';
import { advantageEntries, type AdvantageEntry } from '../data/portfolio';

type FilterType = 'All' | AdvantageEntry['category'];

const advantageFilters: FilterType[] = [
  'All',
  'Craft & Quality',
  'Client Experience',
  'Delivery',
];

export const Experience: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('All');

  const items =
    filter === 'All'
      ? advantageEntries
      : advantageEntries.filter((entry) => entry.category === filter);

  return (
    <section id="experience" className="bg-[#080808] py-20 sm:py-28 lg:py-32 border-b border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722]">
              05 · The DesignNest Advantage
            </p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
              style={{
                fontSize: 'clamp(2.15rem, 4.4vw, 3.5rem)',
                textWrap: 'balance',
              }}
            >
              WHY CLIENTS TRUST OUR STUDIO
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
              Built around transparent communication, predictable turnaround, and customized design
              craft in English, Hindi, and Marathi.
            </p>

            <div
              role="tablist"
              aria-label="Filter studio advantages"
              className="flex flex-wrap gap-1.5 pt-2"
            >
              {advantageFilters.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab)}
                    className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#FF5722] bg-[#FF5722] text-white font-bold'
                        : 'border-white/12 bg-[#111111] text-[#A0A0A0] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-l border-white/15 pl-6 sm:pl-10 space-y-6">
              {items.map((entry, idx) => (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="relative border border-white/12 bg-[#111111] p-6 sm:p-7 transition-colors hover:border-white/25"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[47px] top-7 h-3 w-3 border border-[#FF5722] bg-[#080808]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[#FF5722]">Advantage {entry.index}</span>
                    <span className="text-[#A0A0A0]">{entry.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {entry.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                    {entry.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
