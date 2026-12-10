import { useEffect, useState } from 'react';

interface CinematicLoaderProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

export function CinematicLoader({ reducedMotion, onComplete }: CinematicLoaderProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'done';
    }
    return reducedMotion ? 'done' : 'visible';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    const fadeTimer = window.setTimeout(() => setPhase('fading'), 650);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080204] text-[#F5F5F5] transition-opacity duration-350 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <div className="font-mono text-xs tracking-[0.28em] text-[#FF3B3B] uppercase">
          [ AUTHORIZED RESEARCH INTERFACE ]
        </div>
        <div className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F5F5]">
          MD Labib Khan
        </div>
        <div className="h-[2px] w-48 overflow-hidden bg-[#450009]">
          <div className="h-full w-full origin-left bg-[#DC0000] transition-transform duration-500 ease-out" />
        </div>
        <div className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA]">
          INITIALIZING RED TEAM PORTFOLIO
        </div>
      </div>
    </div>
  );
}
