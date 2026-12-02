import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Download, Mail, PenTool, Phone } from 'lucide-react';
import { studioProfile } from '../data/portfolio';
import { DesignNestLogo } from './DesignNestLogo';

export const About: React.FC = () => {
  const [briefSaved, setBriefSaved] = useState(false);

  const handleDownloadBrief = () => {
    const content = [
      `${studioProfile.brandName} — ${studioProfile.studioLabel}`,
      studioProfile.portfolioEdition,
      `Email: ${studioProfile.email}`,
      `Contact: ${studioProfile.phone}`,
      `Instagram: ${studioProfile.instagramHandle}`,
      `Location: ${studioProfile.location}`,
      `Languages: ${studioProfile.languages}`,
      '',
      'ABOUT DESIGNNEST',
      studioProfile.aboutIntro,
      '',
      'KEY STUDIO PILLARS',
      ...studioProfile.aboutPillars.map((p) => `- ${p}`),
      '',
      'SPECIALIZED DESIGN & WEB SOLUTIONS',
      '- Social Media Design: Carousels, festival banners, product promos, story sequences',
      '- Branding & Identity: Brand logos, color systems, visiting cards, letterheads, brand guidelines',
      '- Presentation Decks: Investor pitch decks, educational academy presentations, sales portfolios',
      '- Digital Products: Editable Canva templates, 30-day social bundles, digital planners, business promo kits',
      '- Website Development: Custom responsive websites by layers (1-2, 3-6, 7-11 layers)',
      '',
      'INTRODUCTORY DESIGN PACKAGES',
      '- Starter (₹499/project): 2 High-Res Posts, 1 Story Creative, 1 Revision, 48h Turnaround',
      '- Professional (₹999/package): 5 Posts & Carousels, 3 Story Banners, 2 Revisions, Custom Font & Color Palette',
      '- Premium (₹1,999/package): Full Identity OR 8-Slide Deck / 10-Post Bundle, 3 Revisions, Source File Access',
      '',
      'WEBSITE MAKING BY LAYERS',
      '- Layers 1–2: ₹5,000',
      '- Layers 3–6: ₹10,000',
      '- Layers 7–11: ₹16,000',
      '* Any extra feature beyond base layers will cost extra.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'DesignNest_Studio_Overview_2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setBriefSaved(true);
    window.setTimeout(() => setBriefSaved(false), 3000);
  };

  return (
    <section id="about" className="bg-[#080808] py-20 sm:py-28 lg:py-32 border-b border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Studio Editorial Plate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[380px] lg:min-h-full border border-white/12 bg-[#111111] p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                <span>ABOUT DESIGNNEST</span>
                <span>03 / STUDIO</span>
              </div>

              <div className="relative my-auto py-10 flex flex-col items-center text-center">
                <div
                  aria-hidden="true"
                  className="absolute h-52 w-52 rounded-full blur-3xl opacity-30"
                  style={{
                    background: 'radial-gradient(circle, #FF5722 0%, transparent 70%)',
                  }}
                />
                <div className="relative z-10 inline-flex h-16 w-16 items-center justify-center border border-[#FF5722]/60 bg-[#080808] text-[#FF5722]">
                  <PenTool className="h-7 w-7" />
                </div>
                <h3 className="relative z-10 mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {studioProfile.aboutStoryTitle}
                </h3>
                <p className="relative z-10 mt-3 max-w-sm text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                  {studioProfile.aboutStoryBody}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#A0A0A0]">
                <span className="inline-flex items-center gap-2">
                  <DesignNestLogo className="h-5 w-5" />
                  <span>{studioProfile.brandName}</span>
                </span>
                <span className="text-[#FF5722]">{studioProfile.portfolioEdition}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Studio Narrative & Contact Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-3">
                03 · About DesignNest
              </p>
              <h2
                className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
                style={{
                  fontSize: 'clamp(2.1rem, 4.4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {studioProfile.aboutHeading}
              </h2>

              <p className="mt-7 text-base sm:text-lg leading-relaxed text-white/90">
                {studioProfile.aboutIntro}
              </p>

              <div className="mt-7 space-y-3 border-t border-white/12 pt-6">
                {studioProfile.aboutPillars.map((pillar, idx) => (
                  <div
                    key={pillar}
                    className="flex items-start gap-4 border border-white/10 bg-[#111111]/70 px-4 py-3.5"
                  >
                    <span className="font-mono text-xs font-bold text-[#FF5722] mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-[#F2E8DC]">{pillar}</span>
                  </div>
                ))}
              </div>

              {/* Studio Metadata Grid with Real Email & Contact */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/12">
                {[
                  { label: 'Email', value: studioProfile.email },
                  { label: 'Contact Number', value: studioProfile.phone },
                  { label: 'Regional Support', value: studioProfile.languages },
                  { label: 'Coverage', value: studioProfile.location },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border-r border-b border-white/12 bg-[#111111]/60 p-4 sm:p-5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                      {item.label}
                    </div>
                    <div className="mt-1.5 text-sm sm:text-base font-medium text-white break-all">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleDownloadBrief}
                className="inline-flex items-center gap-2.5 bg-[#FF5722] px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#e54b19] cursor-pointer whitespace-nowrap shrink-0"
              >
                {briefSaved ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Studio Brief Saved</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download Studio Overview</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${studioProfile.email}`}
                className="inline-flex items-center gap-2 border border-white/25 bg-[#111111] px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-[#FF5722] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#FF5722]" />
                <span>Email Studio</span>
              </a>

              <a
                href={`tel:${studioProfile.phone}`}
                className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#F2E8DC] transition-colors hover:border-white hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" />
                <span>Call {studioProfile.phone}</span>
              </a>

              <a
                href={studioProfile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#A0A0A0] transition-colors hover:border-[#FF5722] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{studioProfile.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
