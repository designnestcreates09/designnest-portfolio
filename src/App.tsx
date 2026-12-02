/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Testimonials } from './components/Testimonials';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

const observedSections = ['about', 'work', 'expertise', 'services', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [contactSubject, setContactSubject] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      },
    );

    for (const id of observedSections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleInquiryPreset = (subject: string) => {
    setContactSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <CustomCursor />
        <Navbar activeSection={activeSection} />

        <main>
          <Hero />
          <Introduction />
          <Projects onSelectProjectInquiry={handleInquiryPreset} />
          <About />
          <Skills />
          <Experience />
          <Testimonials />
          <Services onSelectService={handleInquiryPreset} />
          <Contact presetSubject={contactSubject} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
