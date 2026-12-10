import { useEffect, useState } from 'react';
import { ArrowUp, Moon, ShieldAlert, Sun, Terminal } from 'lucide-react';

interface CommandDockProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onTriggerGlitch: () => void;
}

export function CommandDock({ isDark, onToggleTheme, onTriggerGlitch }: CommandDockProps) {
  const [showTop, setShowTop] = useState(false);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-3 right-3 z-30 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#DC0000]/45 bg-[#FAF6F6]/95 text-[#140508] shadow-lg backdrop-blur-md transition-colors hover:border-[#FF3B3B] hover:text-[#DC0000] dark:bg-[#100307]/95 dark:text-[#F5F5F5] dark:hover:text-[#FF3B3B] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">

        <button
          type="button"
          onClick={onTriggerGlitch}
          aria-label="Preview simulated breach alert"
          title="Simulate Glitch Alert"
          className="inline-flex h-10 w-10 sm:h-11 sm:w-auto items-center justify-center gap-1.5 rounded-full sm:rounded-xl border border-[#DC0000]/55 bg-[#450009]/92 sm:px-3 font-mono text-xs font-medium text-[#FF3B3B] shadow-lg backdrop-blur-md transition-all duration-150 hover:border-[#FF3B3B] hover:bg-[#65000D] hover:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
        >
          <ShieldAlert className="h-4 w-4" />
          <span className="hidden md:inline whitespace-nowrap">Glitch FX</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark crimson theme'}
          className="inline-flex h-10 w-10 sm:h-11 sm:w-auto items-center justify-center gap-2 rounded-full sm:rounded-xl border border-[#DC0000]/45 bg-[#FAF6F6]/95 sm:px-3.5 text-xs font-mono font-medium text-[#140508] shadow-lg backdrop-blur-md transition-all duration-150 hover:border-[#FF3B3B] dark:bg-[#100307]/95 dark:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
        >
          {isDark ? <Sun className="h-4 w-4 text-[#FF3B3B]" /> : <Moon className="h-4 w-4 text-[#DC0000]" />}
          <span className="hidden sm:inline whitespace-nowrap">{isDark ? 'Light' : 'Crimson'}</span>
        </button>

        <a
          href="#connection"
          aria-label="Open terminal contact section"
          className="inline-flex h-11 w-11 sm:w-auto items-center justify-center gap-2 rounded-full sm:rounded-xl border border-[#FF3B3B]/70 bg-[#DC0000] sm:px-4 font-mono text-xs font-semibold tracking-wide text-[#F5F5F5] shadow-[0_0_24px_rgba(220,0,0,0.45)] transition-all duration-150 hover:bg-[#FF2020] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
        >
          <Terminal className="h-4 w-4" />
          <span className="hidden sm:inline whitespace-nowrap">Contact</span>
        </a>
      </div>
    </div>
  );
}
