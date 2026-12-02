import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { testimonials } from '../data/portfolio';

export const Testimonials: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="testimonials" className="bg-[#111111] py-20 sm:py-28 lg:py-32 border-b border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-3">
              06 · Client Feedback
            </p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
              style={{ fontSize: 'clamp(2.15rem, 4.5vw, 3.75rem)' }}
            >
              TESTIMONIALS
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A0A0A0]">
            Verified feedback from collaborators and clients—never fabricated or synthesized.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`border border-white/12 bg-[#080808] p-7 sm:p-8 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'md:translate-y-4' : ''
                }`}
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-6xl leading-none text-[#FF5722] select-none"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-2 text-base leading-relaxed text-[#F2E8DC]">{item.quote}</p>
                </div>
                <footer className="mt-8 border-t border-white/10 pt-4">
                  <div className="font-display text-base font-semibold text-white">
                    {item.clientName}
                  </div>
                  <div className="font-mono text-xs text-[#A0A0A0] mt-0.5">
                    {item.designation} · {item.organization}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          /* Intentional Empty State — Zero Fabricated Reviews */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 lg:grid-cols-12 border border-white/12 bg-[#080808]"
          >
            <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/12 p-8 sm:p-10 flex items-center justify-center">
              <span
                aria-hidden="true"
                className="font-display text-[7rem] sm:text-[9rem] font-bold leading-none text-[#FF5722] select-none"
              >
                &ldquo;
              </span>
            </div>
            <div className="lg:col-span-9 p-8 sm:p-12 flex flex-col justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#666666]">
                  Awaiting Verified Endorsements
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Real client reviews appear here once supplied.
                </h3>
                <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                  To keep this portfolio authentic, no synthetic client quotes or placeholder
                  identities are displayed. Add verified client feedback directly in the portfolio
                  data file as projects conclude.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 border border-white/20 bg-[#111111] px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#F2E8DC] hover:border-[#FF5722] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Start a Collaboration</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF5722]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
