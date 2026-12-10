import { useCallback, useEffect, useState } from 'react';
import { ArsenalSection } from './components/ArsenalSection';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CinematicLoader } from './components/CinematicLoader';
import { CommandDock } from './components/CommandDock';
import { ConnectionSection } from './components/ConnectionSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IdentificationSection } from './components/IdentificationSection';
import { Navbar } from './components/Navbar';
import { OperationsSection } from './components/OperationsSection';
import { YouAreHackedOverlay } from './components/YouAreHackedOverlay';
import { useReducedMotion } from './hooks/useReducedMotion';

const TRACKED_SECTIONS = [
  'hero',
  'identification',
  'capabilities',
  'arsenal',
  'operations',
  'connection',
];

export default function App() {
  const reducedMotion = useReducedMotion();
  const [loaderDone, setLoaderDone] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('mdlabibkhan-theme');
    return saved ? saved === 'dark' : true;
  });
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [manualGlitchCount, setManualGlitchCount] = useState(0);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('mdlabibkhan-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Track active navigation indicator via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <div className="relative min-h-screen text-[#140508] dark:text-[#F5F5F5]">
      <CinematicLoader reducedMotion={reducedMotion} onComplete={handleLoaderComplete} />

      <AtmosphereCanvas reducedMotion={reducedMotion} isDark={isDark} />

      <YouAreHackedOverlay
        reducedMotion={reducedMotion}
        isModalOpen={isModalOpen}
        isMenuOpen={isMenuOpen}
        manualTriggerCount={manualGlitchCount}
      />

      <Navbar
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main className="relative z-10">
        <HeroSection reducedMotion={reducedMotion} loaderDone={loaderDone} isDark={isDark} />
        <IdentificationSection />
        <CapabilitiesSection />
        <ArsenalSection reducedMotion={reducedMotion} onModalStateChange={setIsModalOpen} />
        <OperationsSection reducedMotion={reducedMotion} />
        <ConnectionSection />
      </main>

      <Footer />

      <CommandDock
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onTriggerGlitch={() => setManualGlitchCount((c) => c + 1)}
      />
    </div>
  );
}
