import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { studioProfile } from '../data/portfolio';
import { DesignNestLogo } from './DesignNestLogo';

export const Hero: React.FC = () => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 18;
    setPointer({ x: normX, y: normY });
  };

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] bg-[#080808] pt-24 pb-10 sm:pt-28 lg:pt-32 flex flex-col justify-between overflow-hidden border-b border-white/12"
    >
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A0A0A0] mb-5">
              {studioProfile.studioLabel} <span className="text-[#FF5722] mx-2">·</span>{' '}
              {studioProfile.portfolioEdition}
            </p>

            <h1
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.92] text-white"
              style={{
                fontSize: 'clamp(2.65rem, 7.2vw, 6.4rem)',
                textWrap: 'balance',
              }}
            >
              {studioProfile.heroHeadline[0]}
              <br />
              {studioProfile.heroHeadline[1]}
              <br />
              <span>
                IDENTITIE<span className="text-[#FF5722]">S.</span>
              </span>
            </h1>

            <p className="mt-6 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#F2E8DC]">
              {studioProfile.heroSubheadline}
            </p>

            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A0A0A0]">
              {studioProfile.heroIntro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('work')}
                className="inline-flex items-center gap-3 bg-[#FF5722] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e84b18] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Case Studies</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-3 border border-white/25 bg-[#111111] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-[#F2E8DC] transition-colors duration-200 hover:border-[#FF5722] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View Packages &amp; Enquire</span>
              </button>
            </div>
          </motion.div>

          {/* Right Kinetic Geometric DesignNest Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex items-center justify-center"
          >
            <div
              className="relative aspect-square w-full max-w-[340px] sm:max-w-[380px] border border-white/12 bg-[#111111] flex items-center justify-center overflow-hidden"
              style={{
                transform: `translate3d(${pointer.x * 0.45}px, ${pointer.y * 0.45}px, 0)`,
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute h-44 w-44 rounded-full blur-2xl opacity-55"
                style={{
                  background: 'radial-gradient(circle, #FF5722 0%, rgba(255,87,34,0) 70%)',
                  transform: `translate3d(${pointer.x * -0.7}px, ${pointer.y * -0.7}px, 0)`,
                }}
              />

              <motion.svg
                viewBox="0 0 320 320"
                className="relative z-10 h-72 w-72 sm:h-80 sm:w-80"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="160"
                  cy="160"
                  r="128"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="96"
                  fill="none"
                  stroke="rgba(242,232,220,0.28)"
                  strokeWidth="1"
                />
                <polygon
                  points="160,36 267,222 53,222"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1"
                />
                <circle cx="160" cy="32" r="4" fill="#FF5722" />
                <circle cx="256" cy="160" r="3" fill="#F2E8DC" />
              </motion.svg>

              {/* Center DesignNest Emblem */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <DesignNestLogo className="h-14 w-14 p-2.5 border-[#FF5722]/70 bg-[#080808]/95" />
                <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#A0A0A0]">
                  Brand · Social · Decks
                </span>
              </div>

              <span className="absolute top-3 left-3 font-mono text-[10px] text-[#666666]">+</span>
              <span className="absolute top-3 right-3 font-mono text-[10px] text-[#666666]">+</span>
              <span className="absolute bottom-3 left-3 font-mono text-[10px] text-[#666666]">+</span>
              <span className="absolute bottom-3 right-3 font-mono text-[10px] text-[#666666]">+</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Studio Metadata Strip */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 border-t border-white/12 pt-6 items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              Studio
            </div>
            <div className="mt-1 text-sm font-medium text-white">{studioProfile.brandName}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              Contact
            </div>
            <a
              href={`tel:${studioProfile.phone}`}
              className="mt-1 block text-sm font-medium text-[#F2E8DC] hover:text-[#FF5722] transition-colors"
            >
              {studioProfile.phone}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              Instagram
            </div>
            <a
              href={studioProfile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm font-medium text-[#FF5722] hover:underline"
            >
              {studioProfile.instagramHandle}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              Languages
            </div>
            <div className="mt-1 text-sm font-medium text-white">{studioProfile.languages}</div>
          </div>
          <div className="col-span-2 lg:col-span-1 flex lg:justify-end">
            <button
              type="button"
              onClick={() => scrollTo('introduction')}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#A0A0A0] hover:text-[#FF5722] transition-colors cursor-pointer"
            >
              <span>Scroll Down</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
