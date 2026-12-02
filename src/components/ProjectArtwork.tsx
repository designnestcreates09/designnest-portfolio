import React, { useState } from 'react';
import { Coffee, GraduationCap, Layers, Sparkles } from 'lucide-react';

interface ProjectArtworkProps {
  type: 'coffee' | 'style-avenue' | 'academy' | 'digital-products';
  imageSrc?: string;
  imageAlt?: string;
  compact?: boolean;
  preferInteractive?: boolean;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  type,
  imageSrc,
  imageAlt,
  compact = false,
  preferInteractive = false,
}) => {
  const [imageError, setImageError] = useState(false);

  if (imageSrc && !imageError && !preferInteractive) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#111111]">
        <img
          src={imageSrc}
          alt={imageAlt || 'Case study visual showcase'}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-center"
        />
        {/* Measured scrim for edge polish and readable overlay captions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2E8DC]/90">
          <span>
            {type === 'coffee' && 'Social Media Campaign'}
            {type === 'style-avenue' && 'Brand Identity System'}
            {type === 'academy' && 'Pitch & Deck Design'}
            {type === 'digital-products' && 'Ready-to-Use Digital Assets'}
          </span>
          <span className="text-[#FF5722]">DesignNest · 2026</span>
        </div>
      </div>
    );
  }

  if (type === 'coffee') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#120E0B] p-5 sm:p-8 flex flex-col justify-between select-none">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 25%, rgba(255, 87, 34, 0.25), transparent 55%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
          <span>THE COFFEE CORNER · SOCIAL CAMPAIGN</span>
          <span className="text-[#FF5722]">@thecoffeecorner</span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-1 sm:grid-cols-12 gap-4 py-4">
          <div
            className={`${
              compact ? 'sm:col-span-12' : 'sm:col-span-7'
            } border border-white/15 bg-[#1B1410] p-4 sm:p-5 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F2E8DC]/25 bg-[#080808] text-[#F2E8DC]">
                <Coffee className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F2E8DC]">
                Artisanal Cold Brews
              </span>
            </div>
            <div className="mt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5722]">
                Weekend Exclusive
              </div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                BUY 1 GET 1 FREE
              </div>
              <p className="mt-1 text-xs text-[#A0A0A0]">
                On all hand-crafted artisanal iced brews.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-[#F2E8DC]">
              <span>@thecoffeecorner</span>
              <span className="text-[#FF5722]">Valid This Sat–Sun</span>
            </div>
          </div>

          {!compact && (
            <div className="sm:col-span-5 border border-[#FF5722]/40 bg-[#FF5722] p-4 sm:p-5 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/90">
                <span>Story Promo</span>
                <Coffee className="h-3.5 w-3.5" />
              </div>
              <div className="my-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                  Fresh Morning Grind
                </div>
                <div className="mt-1 font-display text-lg font-bold leading-tight">
                  Start Your Day With Rich Aroma
                </div>
                <div className="mt-2 border border-white/30 bg-black/20 px-2.5 py-1.5 font-mono text-[10px]">
                  Order via Swiggy &amp; Zomato
                </div>
              </div>
              <div className="bg-[#080808] px-3 py-2 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                Swipe Up To Order
              </div>
            </div>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          <span>High-Contrast Promo Grid</span>
          <span>3x Tap-Through Structure</span>
        </div>
      </div>
    );
  }

  if (type === 'style-avenue') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101012] p-5 sm:p-8 flex flex-col justify-between select-none">
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
          <span>BRAND IDENTITY SYSTEM</span>
          <span className="text-[#F2E8DC]">MUMBAI · EST. 2026</span>
        </div>

        <div className="relative z-10 my-auto space-y-3.5 py-4">
          <div className="border border-white/12 bg-[#161618] p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF5722]">
                Primary Logomark
              </div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-wide text-white">
                STYLE AVENUE
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#A0A0A0]">
                HAUTE COUTURE · EST. 2026
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-7 w-5 bg-[#080808] border border-white/20" title="Obsidian" />
              <span className="h-7 w-5 bg-[#FF5722]" title="Signal Accent" />
              <span className="h-7 w-5 bg-[#D4AF37]" title="Couture Gold" />
              <span className="h-7 w-5 bg-[#F2E8DC]" title="Warm Ivory" />
            </div>
          </div>

          <div className="border border-white/15 bg-[#080808] p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-white">Aanya Sen</div>
              <div className="font-mono text-[10px] text-[#D4AF37]">Creative Director</div>
              <div className="mt-2 font-mono text-[10px] text-[#A0A0A0]">
                hello@styleavenue.in | +91 98765 43210
              </div>
            </div>
            <div className="border-l border-white/15 pl-4 text-right">
              <div className="font-display text-xs font-bold tracking-wider text-white">
                STYLE AVENUE
              </div>
              <div className="font-mono text-[9px] text-[#FF5722]">BOUTIQUE · MUMBAI</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          <span>Logomark · Stationery</span>
          <span>Haute Couture Lookbook</span>
        </div>
      </div>
    );
  }

  if (type === 'academy') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0E0E12] p-5 sm:p-8 flex flex-col justify-between select-none">
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
          <span>PITCH &amp; DECK DESIGN</span>
          <span className="text-[#FF5722]">ACADEMIC YEAR 2026–27</span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-1 sm:grid-cols-3 gap-3 py-4">
          <div className="border border-[#FF5722]/50 bg-[#FF5722] p-3.5 text-white flex flex-col justify-between min-h-[145px]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/85">
                Prospectus
              </span>
              <GraduationCap className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold leading-snug">
                Bright Future Academy
              </div>
              <div className="mt-1 text-[10px] text-white/90 leading-snug">
                IIT-JEE, NEET &amp; Olympiads Foundation
              </div>
            </div>
          </div>

          <div className="border border-white/12 bg-[#141416] p-3.5 flex flex-col justify-between min-h-[145px]">
            <div className="font-mono text-[9px] uppercase tracking-wider text-[#F2E8DC]">
              Three-Tier Learning
            </div>
            <div className="space-y-1.5 text-[11px] text-white">
              <div className="border-l-2 border-[#FF5722] pl-2">1. Conceptual Clarity</div>
              <div className="border-l-2 border-white/30 pl-2">2. Daily Test Series</div>
              <div className="border-l-2 border-white/30 pl-2">3. 1-on-1 Mentorship</div>
            </div>
          </div>

          {!compact && (
            <div className="border border-white/12 bg-[#080808] p-3.5 flex flex-col justify-between min-h-[145px]">
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#FF5722]">
                Admissions Open
              </div>
              <div className="bg-[#18181B] border border-white/10 p-2.5 text-center">
                <div className="font-display text-lg font-bold text-white">UP TO 40%</div>
                <div className="font-mono text-[9px] text-[#A0A0A0]">Early Bird Scholarship</div>
              </div>
              <div className="font-mono text-[9px] text-center text-[#F2E8DC]">
                Register at bfa-edu.in
              </div>
            </div>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          <span>Multi-Slide Deck System</span>
          <span>Admissions Ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0D0D0F] p-5 sm:p-8 flex flex-col justify-between select-none">
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-35 blur-2xl"
        style={{ background: 'radial-gradient(circle, #FF5722 0%, transparent 70%)' }}
      />
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
        <span>READY-TO-USE ASSETS</span>
        <span className="text-[#FF5722]">EDITABLE DIGITAL SUITE</span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-2 gap-3 py-4">
        {[
          {
            title: 'Canva Templates',
            sub: 'Customizable feeds & stories',
            icon: <Sparkles className="h-3.5 w-3.5 text-[#FF5722]" />,
          },
          {
            title: 'Social Media Bundles',
            sub: '30-day curated visual packs',
            icon: <Layers className="h-3.5 w-3.5 text-[#F2E8DC]" />,
          },
          {
            title: 'Digital Planners',
            sub: 'iPad & tablet trackers',
            icon: <Layers className="h-3.5 w-3.5 text-[#F2E8DC]" />,
          },
          {
            title: 'Business Promo Kits',
            sub: 'Price lists, invoices & vouchers',
            icon: <Sparkles className="h-3.5 w-3.5 text-[#FF5722]" />,
          },
        ].map((item) => (
          <div
            key={item.title}
            className="border border-white/12 bg-[#080808] p-3.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              {item.icon}
              <span className="font-mono text-[9px] text-[#666666]">KIT</span>
            </div>
            <div>
              <div className="text-xs sm:text-sm font-semibold text-white">{item.title}</div>
              <div className="mt-0.5 text-[11px] text-[#A0A0A0]">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
        <span>Built for Non-Designers</span>
        <span>Editable Source Access</span>
      </div>
    </div>
  );
};
