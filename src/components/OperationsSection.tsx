import { ACTIVE_OPERATIONS } from '../data/portfolioData';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { SectionHeader } from './SectionHeader';

interface OperationsSectionProps {
  reducedMotion: boolean;
}

export function OperationsSection({ reducedMotion }: OperationsSectionProps) {
  const { ref, isVisible } = useInViewOnce(0.14);

  return (
    <section
      id="operations"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        identifier="[04] // ACTIVE OPERATIONS"
        title="Authorized Labs & Research Tracks"
        description="Ongoing practical experiments designed to sharpen adversary emulation and defensive clarity."
      />

      <div ref={ref} className="grid gap-6 md:grid-cols-3">
        {ACTIVE_OPERATIONS.map((op, idx) => (
          <article
            key={op.id}
            style={{
              transitionDelay: reducedMotion ? '0ms' : `${idx * 100}ms`,
            }}
            className={`flex flex-col justify-between rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 dark:bg-[#100307]/88 transition-all duration-500 hover:border-[#FF3B3B]/70 hover:shadow-[0_0_26px_rgba(220,0,0,0.2)] ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-95'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
                <span className="font-bold whitespace-nowrap shrink-0">{op.code}</span>
                <span className="text-right text-[#523B40] dark:text-[#A1A1AA]">{op.scope}</span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-[#140508] dark:text-[#F5F5F5]">
                {op.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#3A2226] dark:text-[#A1A1AA]">
                {op.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#DC0000]/20 pt-4">
                {op.techniques.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-xs text-[#140508] dark:text-[#F5F5F5]/85"
                  >
                    <span className="mr-2 text-[#DC0000] dark:text-[#FF3B3B]">·</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#DC0000]/15 pt-3 font-mono text-[11px] text-[#523B40] dark:text-[#A1A1AA]">
              {op.authorizationNote}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
