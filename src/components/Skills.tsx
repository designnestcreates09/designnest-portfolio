import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Calendar,
  Code2,
  Fingerprint,
  Globe,
  Hash,
  Layers,
  LayoutGrid,
  Palette,
  Presentation,
  Sparkles,
} from 'lucide-react';
import { capabilityGroups, type SkillIconKey } from '../data/skills';

function renderCapabilityIcon(icon: SkillIconKey) {
  const props = { className: 'h-4 w-4 text-[#FF5722] shrink-0' };
  switch (icon) {
    case 'hash':
      return <Hash {...props} />;
    case 'fingerprint':
      return <Fingerprint {...props} />;
    case 'presentation':
      return <Presentation {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'globe':
      return <Globe {...props} />;
    default:
      return <LayoutGrid {...props} />;
  }
}

export const Skills: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');

  const visibleGroups =
    activeGroupId === 'all'
      ? capabilityGroups
      : capabilityGroups.filter((group) => group.id === activeGroupId);

  return (
    <section id="expertise" className="bg-[#080808] py-20 sm:py-28 lg:py-32 border-b border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-3">
              04 · Capabilities &amp; Services
            </p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
              style={{
                fontSize: 'clamp(2.15rem, 4.8vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              SPECIALIZED DESIGN &amp; WEB SOLUTIONS
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter design and web solutions"
            className="flex flex-wrap items-center gap-1.5 border border-white/12 bg-[#111111] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroupId === 'all'}
              onClick={() => setActiveGroupId('all')}
              className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeGroupId === 'all'
                  ? 'bg-[#FF5722] text-white font-bold'
                  : 'text-[#A0A0A0] hover:text-white hover:bg-[#1A1A1A]'
              }`}
            >
              All Solutions
            </button>
            {capabilityGroups.map((group) => {
              const active = activeGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroupId(group.id)}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF5722] text-white font-bold'
                      : 'text-[#A0A0A0] hover:text-white hover:bg-[#1A1A1A]'
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroupId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`grid grid-cols-1 gap-8 ${
              visibleGroups.length > 1 ? 'md:grid-cols-2' : 'lg:grid-cols-1'
            }`}
          >
            {visibleGroups.map((group, idx) => {
              const isOddLastCard =
                visibleGroups.length % 2 === 1 && idx === visibleGroups.length - 1;
              return (
                <div
                  key={group.id}
                  className={`border border-white/12 bg-[#111111] p-6 sm:p-8 flex flex-col justify-between ${
                    isOddLastCard && visibleGroups.length > 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                        <span className="font-mono text-sm text-[#FF5722] mr-3">{group.index}.</span>
                        {group.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#666666] tabular-nums">
                        {group.items.length} offerings
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-[#A0A0A0] leading-relaxed">{group.subtitle}</p>

                    <div
                      className={`mt-6 border-t border-white/10 ${
                        isOddLastCard && visibleGroups.length > 1
                          ? 'grid grid-cols-1 md:grid-cols-2 md:gap-x-8 divide-y md:divide-y-0'
                          : 'divide-y divide-white/10'
                      }`}
                    >
                      {group.items.map((item) => (
                        <div
                          key={`${group.id}-${item.name}`}
                          className={`group/item flex items-start justify-between gap-4 py-3.5 transition-colors hover:bg-[#1A1A1A]/70 px-2 -mx-2 ${
                            isOddLastCard && visibleGroups.length > 1
                              ? 'border-b border-white/10'
                              : ''
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-white/12 bg-[#080808] group-hover/item:border-[#FF5722]/60 transition-colors">
                              {renderCapabilityIcon(item.icon)}
                            </div>
                            <div>
                              <div className="text-sm sm:text-base font-medium text-white group-hover/item:text-[#F2E8DC] transition-colors">
                                {item.name}
                              </div>
                              <p className="mt-0.5 text-xs sm:text-sm text-[#A0A0A0]">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
