import { useInViewOnce } from '../hooks/useInViewOnce';

interface SectionHeaderProps {
  identifier: string;
  title: string;
  description: string;
}

export function SectionHeader({ identifier, title, description }: SectionHeaderProps) {
  const { ref, isVisible } = useInViewOnce(0.15);

  return (
    <div ref={ref} className="mb-12">
      {/* Red scanning line separating sections */}
      <div
        aria-hidden="true"
        className="relative mb-8 h-px w-full overflow-hidden bg-[#DC0000]/25"
      >
        <div className="animate-section-scan h-full w-40 bg-gradient-to-r from-transparent via-[#FF3B3B] to-transparent" />
      </div>

      <div
        className={`transition-all duration-500 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-90'
        }`}
      >
        <p
          className={`font-mono text-xs font-semibold tracking-[0.22em] text-[#DC0000] dark:text-[#FF3B3B] ${
            isVisible ? 'animate-glitch-burst' : ''
          }`}
        >
          {identifier}
        </p>

        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#140508] dark:text-[#F5F5F5] text-balance">
            {title}
          </h2>
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#523B40] dark:text-[#A1A1AA]">
            {description}
          </p>
        </div>

        {/* Red border draw underline */}
        <div
          aria-hidden="true"
          className={`mt-5 h-[2px] w-24 origin-left bg-[#DC0000] dark:bg-[#FF3B3B] transition-transform duration-700 ${
            isVisible ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}
