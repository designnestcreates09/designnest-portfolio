import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { disciplines, studioProfile } from '../data/portfolio';

export const Introduction: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<string>(disciplines[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const shiftLeft = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const shiftRight = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  const activeDiscipline =
    disciplines.find((item) => item.id === activeId) ?? disciplines[0];

  return (
    <section
      id="introduction"
      ref={containerRef}
      className="relative bg-[#080808] py-20 sm:py-28 lg:py-32 border-b border-white/12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Approach Column */}
          <div className="lg:col-span-4 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722]">
              01 · {studioProfile.aboutStoryTitle}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              Goal-driven design crafted for customer conversion.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
              {studioProfile.aboutStoryBody} We pair agency-grade aesthetics with accessible,
              transparent packages for emerging brands.
            </p>

            {/* Active Discipline Readout */}
            <div className="border-t border-white/12 pt-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2E8DC]">
                Focus — {activeDiscipline.label}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                {activeDiscipline.summary}
              </p>
            </div>
          </div>

          {/* Experimental Kinetic Typography Composition */}
          <div className="lg:col-span-8 space-y-3 sm:space-y-4">
            <motion.div style={{ x: shiftLeft }} className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              {disciplines.slice(0, 3).map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`text-left font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'text-[#FF5722]'
                        : 'text-white/90 hover:text-[#F2E8DC]'
                    }`}
                    style={{ fontSize: 'clamp(2.1rem, 5vw, 4.5rem)' }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </motion.div>

            <motion.div
              style={{ x: shiftRight }}
              className="flex flex-wrap items-baseline gap-x-6 gap-y-2 lg:pl-12"
            >
              {disciplines.slice(3, 6).map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`text-left font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'text-[#FF5722]'
                        : 'text-[#666666] hover:text-white'
                    }`}
                    style={{ fontSize: 'clamp(2.1rem, 5vw, 4.5rem)' }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </motion.div>

            <motion.div style={{ x: shiftLeft }} className="pt-1">
              {(() => {
                const item = disciplines[6];
                const isSelected = item.id === activeId;
                return (
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`text-left font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'text-[#FF5722]'
                        : 'text-[#F2E8DC] hover:text-[#FF5722]'
                    }`}
                    style={{ fontSize: 'clamp(2.2rem, 5.4vw, 5rem)' }}
                  >
                    {item.label}
                  </button>
                );
              })()}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
