import { SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#DC0000]/25 bg-[#FAF6F6]/90 pt-10 pb-24 dark:bg-[#080204]/95 md:pb-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="shrink-0">
          <div className="font-display text-base font-extrabold tracking-tight text-[#140508] dark:text-[#F5F5F5]">
            MD Labib Khan
          </div>
          <p className="mt-1 font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
            ETHICAL HACKER · OFFENSIVE SECURITY · RED TEAMING
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#523B40] dark:text-[#A1A1AA] lg:gap-x-5">
          <a href="#identification" className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]">
            Identity
          </a>
          <a href="#capabilities" className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]">
            Capabilities
          </a>
          <a href="#arsenal" className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]">
            Arsenal
          </a>
          <a href="#operations" className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]">
            Operations
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#DC0000] dark:hover:text-[#FF3B3B]"
          >
            Facebook
          </a>
        </div>

        <div className="font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
          © {new Date().getFullYear()} MD Labib Khan · Authorized Research Only
        </div>
      </div>
    </footer>
  );
}
