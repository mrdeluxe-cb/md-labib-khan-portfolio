import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const NAV_ITEMS = [
  { id: 'identification', label: 'Identity' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'arsenal', label: 'Arsenal' },
  { id: 'operations', label: 'Operations' },
];

export function Navbar({ activeSection, isMenuOpen, setIsMenuOpen }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#DC0000]/25 bg-[#FAF6F6]/90 backdrop-blur-md dark:bg-[#080204]/85">
      {/* Top 3-zone bar contract */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#140508] dark:text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:text-[#DC0000] dark:hover:text-[#FF3B3B] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#DC0000] to-[#65000D] font-mono text-xs font-bold text-[#F5F5F5] shadow-[0_0_16px_rgba(220,0,0,0.45)]"
          >
            MK
          </span>
          <span>MD Labib Khan</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links with animated indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF3B3B] ${
                  isActive
                    ? 'text-[#DC0000] dark:text-[#FF3B3B]'
                    : 'text-[#523B40] hover:text-[#140508] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#DC0000] dark:bg-[#FF3B3B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#connection"
            className="hidden sm:inline-flex items-center justify-center rounded-xl border border-[#FF3B3B]/60 bg-[#DC0000] px-4 py-2 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#FF2020] hover:shadow-[0_0_20px_rgba(220,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC0000]/35 text-[#140508] dark:text-[#F5F5F5] md:hidden focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DC0000]/25 bg-[#FAF6F6] px-4 py-4 dark:bg-[#100307] md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DC0000]/15 text-[#DC0000] dark:text-[#FF3B3B]'
                      : 'text-[#523B40] hover:bg-[#DC0000]/10 dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs opacity-70">→</span>
                </a>
              );
            })}
            <a
              href="#connection"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center bg-[#DC0000] px-4 py-3 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
            >
              Connect
            </a>
          </div>
        </nav>
      )}

      {/* Animated Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#450009]/30"
      >
        <div
          className="h-full bg-gradient-to-r from-[#65000D] via-[#DC0000] to-[#FF3B3B] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
