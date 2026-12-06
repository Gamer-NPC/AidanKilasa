/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {AnimatePresence, MotionConfig} from 'motion/react';
import type {CertificationItem} from './data/portfolioData';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {AboutAndResume} from './components/AboutAndResume';
import {SkillsSection} from './components/SkillsSection';
import {ProjectsAndCerts} from './components/ProjectsAndCerts';
import {BlogAndContact} from './components/BlogAndContact';
import {Footer} from './components/Footer';
import {CertificationModal} from './components/CertificationModal';
import {InquiryModal} from './components/InquiryModal';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('ak-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('ak-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="cyber-grid-canvas min-h-screen overflow-x-clip text-zinc-950 transition-colors duration-200 dark:text-zinc-100">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenInquiry={() => setInquiryOpen(true)}
        />

        <main>
          <HeroSection />
          <AboutAndResume />
          <SkillsSection />
          <ProjectsAndCerts onSelectCert={setActiveCert} />
          <BlogAndContact onOpenInquiry={() => setInquiryOpen(true)} />
        </main>

        <Footer />

        <AnimatePresence>
          {activeCert && (
            <CertificationModal
              key="cert-modal"
              cert={activeCert}
              onClose={() => setActiveCert(null)}
              onSelectCert={setActiveCert}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {inquiryOpen && (
            <InquiryModal
              key="inquiry-modal"
              isOpen={inquiryOpen}
              onClose={() => setInquiryOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
