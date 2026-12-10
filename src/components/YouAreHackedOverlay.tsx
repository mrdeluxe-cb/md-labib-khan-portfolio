import { useEffect, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { getRandomGlitchIntervalMs, shouldDeferGlitchOverlay } from '../utils/portfolioLogic';

interface YouAreHackedOverlayProps {
  reducedMotion: boolean;
  isModalOpen: boolean;
  isMenuOpen: boolean;
  manualTriggerCount: number;
}

export function YouAreHackedOverlay({
  reducedMotion,
  isModalOpen,
  isMenuOpen,
  manualTriggerCount,
}: YouAreHackedOverlayProps) {
  const [visible, setVisible] = useState(false);

  // Periodic randomized 20-35s trigger
  useEffect(() => {
    if (reducedMotion) return;

    let showTimer = 0;
    let hideTimer = 0;

    const scheduleNext = () => {
      const delay = getRandomGlitchIntervalMs();
      showTimer = window.setTimeout(() => {
        const activeTag = document.activeElement?.tagName.toLowerCase() ?? '';
        const isInputFocused =
          activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select';

        if (
          shouldDeferGlitchOverlay({
            isInputFocused,
            isModalOpen,
            isMenuOpen,
            isReducedMotion: reducedMotion,
          })
        ) {
          scheduleNext();
          return;
        }

        setVisible(true);
        hideTimer = window.setTimeout(() => {
          setVisible(false);
          scheduleNext();
        }, 3500);
      }, delay);
    };

    scheduleNext();

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion, isModalOpen, isMenuOpen]);

  // Manual preview trigger
  useEffect(() => {
    if (manualTriggerCount <= 0) return;
    setVisible(true);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3500);
    return () => window.clearTimeout(hideTimer);
  }, [manualTriggerCount]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="hacked-glitch-overlay"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-4"
    >
      {/* Sleek Obsidian-Crimson Ambient Backdrop & Fine CRT Scanlines */}
      <div
        aria-hidden="true"
        className="animate-hacked-flicker absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(101,0,13,0.46),rgba(16,3,7,0.88)_55%,rgba(8,2,4,0.96)_95%)] backdrop-blur-[6px]"
      />
      <div aria-hidden="true" className="scanlines-bg absolute inset-0 opacity-75" />

      {/* Precision Red-Team Terminal Alert Frame */}
      <div className="pointer-events-auto relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#DC0000]/70 bg-[#080204]/95 p-6 sm:p-9 shadow-[0_0_90px_rgba(220,0,0,0.42)]">
        {/* Hairline crimson top accent */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF3B3B] to-transparent"
        />

        {/* Minimal Header Row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.22em] text-[#FF3B3B]">
            <span className="h-2 w-2 rounded-full bg-[#FF3B3B] shadow-[0_0_10px_#FF3B3B]" />
            <Terminal className="h-3.5 w-3.5 text-[#DC0000]" />
            <span>[SYSTEM ALERT]</span>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss simulated glitch alert"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DC0000]/35 text-[#A1A1AA] transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000]/15 hover:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Crisp Chromatic Crimson-and-White Glitch Headline */}
        <div className="relative mt-6 select-none">
          <div
            aria-hidden="true"
            className="animate-hacked-slice pointer-events-none absolute inset-0 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#DC0000]/85"
          >
            YOU ARE HACKED!
          </div>
          <div className="animate-hacked-rgb relative font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F5F5]">
            YOU ARE HACKED!
          </div>
        </div>

        {/* Restrained Divider & Clear Ethical Notice */}
        <div className="mt-6 border-t border-[#DC0000]/25 pt-4 font-mono">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#FF3B3B]">
            JUST KIDDING — THIS IS A SIMULATED EFFECT.
          </p>
          <p className="mt-1 text-[11px] tracking-[0.18em] text-[#A1A1AA]">
            AUTHORIZED SECURITY RESEARCH ONLY.
          </p>
        </div>

        {/* Subtle 3.5s Auto-Restore Progress Hairline */}
        <div
          aria-hidden="true"
          className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-[#450009]/60"
        >
          <div className="animate-hacked-timer h-full w-full bg-gradient-to-r from-[#DC0000] to-[#FF3B3B]" />
        </div>
      </div>
    </div>
  );
}
