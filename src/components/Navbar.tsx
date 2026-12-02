import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { studioProfile } from '../data/portfolio';
import { DesignNestLogo } from './DesignNestLogo';

interface NavbarProps {
  activeSection: string;
}

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'expertise', label: 'Capabilities' },
  { id: 'services', label: 'Packages' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080808]/88 backdrop-blur-md border-b border-white/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: DesignNest Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('hero');
          }}
          className="group flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <DesignNestLogo className="h-7 w-7 transition-colors group-hover:border-[#FF5722]" />
          <span>{studioProfile.brandName}</span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#FF5722] transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('contact')}
            className="hidden sm:inline-flex items-center justify-center border border-white/25 bg-[#111111] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#FF5722] hover:bg-[#FF5722] cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white md:hidden cursor-pointer hover:border-[#FF5722]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-white/12 bg-[#080808]/98 backdrop-blur-xl px-5 pb-8 pt-4"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-white hover:text-[#FF5722] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#666666]">0{idx + 1}</span>
                </a>
              ))}
              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => handleNavigate('contact')}
                  className="w-full bg-[#FF5722] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-white cursor-pointer hover:bg-[#e54b19] transition-colors"
                >
                  Enquire Now
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
