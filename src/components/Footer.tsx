import React from 'react';
import { ArrowUp } from 'lucide-react';
import { studioProfile } from '../data/portfolio';
import { DesignNestLogo } from './DesignNestLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080808] py-10 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2.5 font-display text-base font-bold text-white">
              <DesignNestLogo className="h-6 w-6" />
              <span>{studioProfile.brandName}</span>
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
              {studioProfile.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#A0A0A0]">
            <a
              href={`mailto:${studioProfile.email}`}
              className="hover:text-[#FF5722] transition-colors"
            >
              {studioProfile.email}
            </a>
            <a
              href={`tel:${studioProfile.phone}`}
              className="hover:text-[#FF5722] transition-colors"
            >
              {studioProfile.phone}
            </a>
            <a
              href={studioProfile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5722] transition-colors"
            >
              {studioProfile.instagramHandle}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#666666]">
          <div>
            &copy; {currentYear} {studioProfile.brandName} Creative Design Studio ·{' '}
            {studioProfile.location}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0] hover:text-[#FF5722] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
