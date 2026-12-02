import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { packages, websitePackages } from '../data/portfolio';

interface ServicesProps {
  onSelectService: (subject: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="bg-[#080808] py-20 sm:py-28 lg:py-32 border-b border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Part A: Design Packages */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-3">
              07 · Investment
            </p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
              style={{
                fontSize: 'clamp(2.15rem, 4.8vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              TRANSPARENT INTRODUCTORY PACKAGES
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#A0A0A0]">
            *Limited-time introductory rates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => {
            const isPopular = Boolean(pkg.popular);
            return (
              <motion.article
                key={pkg.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between p-7 sm:p-9 transition-colors duration-200 ${
                  isPopular
                    ? 'border border-[#FF5722] bg-[#16110F]'
                    : 'border border-white/12 bg-[#111111] hover:border-white/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5722]">
                      {pkg.number}. {pkg.tier}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2E8DC]">
                      {isPopular ? 'Most Popular' : 'Intro Rate'}
                    </span>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                      {pkg.price}
                    </span>
                    <span className="font-mono text-xs text-[#A0A0A0]">{pkg.unit}</span>
                  </div>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                    {pkg.summary}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666] mb-3">
                      Included
                    </div>
                    <ul className="space-y-3 text-sm text-[#F2E8DC]">
                      {pkg.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-3">
                          <Check className="h-4 w-4 text-[#FF5722] shrink-0 mt-0.5" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-9 pt-6 border-t border-white/10 space-y-5">
                  <div className="font-mono text-[11px] text-[#A0A0A0]">
                    Best for: <span className="text-white">{pkg.bestFor}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(pkg.subjectPreset)}
                    className={`w-full inline-flex items-center justify-between px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                      isPopular
                        ? 'bg-[#FF5722] text-white hover:bg-[#e54b19]'
                        : 'border border-white/20 bg-[#080808] text-white hover:border-[#FF5722] hover:bg-[#FF5722]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Part B: Website Making — Layered Architecture Pricing */}
        <div className="mt-20 sm:mt-24 border-t border-white/12 pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-3">
                Website Development · Layer-Based Pricing
              </p>
              <h3
                className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
                style={{
                  fontSize: 'clamp(1.85rem, 3.8vw, 3rem)',
                  textWrap: 'balance',
                }}
              >
                WEBSITE MAKING BY LAYERS
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#A0A0A0]">
              Structured around the number of content layers and sections your website needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {websitePackages.map((tier, idx) => {
              const isPopular = Boolean(tier.popular);
              return (
                <motion.article
                  key={tier.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col justify-between p-7 sm:p-9 transition-colors duration-200 ${
                    isPopular
                      ? 'border border-[#FF5722] bg-[#16110F]'
                      : 'border border-white/12 bg-[#111111] hover:border-white/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5722]">
                        {tier.number}. {tier.layers}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2E8DC]">
                        {isPopular ? 'Recommended' : 'Web Build'}
                      </span>
                    </div>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                        {tier.price}
                      </span>
                      <span className="font-mono text-xs text-[#A0A0A0]">{tier.unit}</span>
                    </div>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                      {tier.summary}
                    </p>

                    <div className="mt-7 border-t border-white/10 pt-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666] mb-3">
                        Base Build Includes
                      </div>
                      <ul className="space-y-3 text-sm text-[#F2E8DC]">
                        {tier.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check className="h-4 w-4 text-[#FF5722] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-9 pt-6 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onSelectService(tier.subjectPreset)}
                      className={`w-full inline-flex items-center justify-between px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                        isPopular
                          ? 'bg-[#FF5722] text-white hover:bg-[#e54b19]'
                          : 'border border-white/20 bg-[#080808] text-white hover:border-[#FF5722] hover:bg-[#FF5722]'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Extra Features Pricing Notice */}
          <div className="mt-8 border border-[#FF5722]/35 bg-[#111111] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3 text-sm text-[#F2E8DC]">
              <Info className="h-4 w-4 text-[#FF5722] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="text-white font-semibold">Note:</strong> Any extra feature
                beyond the base layers (such as custom backend integrations, payment gateways,
                admin dashboards, or advanced animations) will cost extra based on requirements.
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectService('Custom Website & Extra Features Quote')}
              className="font-mono text-xs uppercase tracking-widest text-[#FF5722] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discuss Custom Scope &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
