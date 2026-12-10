import { CORE_IDENTITY_LABELS, DOSSIER_PROFILE } from '../data/portfolioData';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { SectionHeader } from './SectionHeader';

export function IdentificationSection() {
  const { ref, isVisible } = useInViewOnce(0.12);

  return (
    <section
      id="identification"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        identifier="[01] // IDENTIFICATION"
        title="MD Labib Khan — Ethical Hacker & Security Researcher"
        description="Offensive mindset grounded in curiosity, disciplined adversary thinking, and strict ethical boundaries."
      />

      <div
        ref={ref}
        className={`grid gap-6 lg:grid-cols-12 transition-all duration-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-95'
        }`}
      >
        {/* Left: Mission + Vision + Narrative */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 dark:bg-[#100307]/88">
              <h3 className="font-display text-base font-bold text-[#DC0000] dark:text-[#FF3B3B]">
                Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/85">
                {DOSSIER_PROFILE.mission}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 dark:bg-[#100307]/88">
              <h3 className="font-display text-base font-bold text-[#DC0000] dark:text-[#FF3B3B]">
                Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/85">
                {DOSSIER_PROFILE.vision}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 sm:p-7 dark:bg-[#100307]/88">
            <p className="text-base leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/85">
              I am <strong className="font-semibold text-[#140508] dark:text-[#F5F5F5]">MD Labib Khan</strong>,
              an Ethical Hacker, Offensive Security Practitioner, and aspiring Red Teamer focused on
              how modern infrastructure, web applications, and compiled software fail under real-world
              adversarial pressure. Every test is conducted exclusively inside authorized labs,
              isolated virtual networks, or explicit vulnerability disclosure scopes.
            </p>

            <div className="mt-5 border-t border-[#DC0000]/20 pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
              {CORE_IDENTITY_LABELS.map((label, idx) => (
                <span key={label} className="inline-flex items-center gap-4">
                  <span className="font-semibold text-[#DC0000] dark:text-[#FF3B3B]">
                    {label}
                  </span>
                  {idx < CORE_IDENTITY_LABELS.length - 1 && (
                    <span aria-hidden="true" className="opacity-45">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Structured Key-Value Dossier Card + Ethical Quote Card */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 dark:bg-[#100307]/88">
            <div className="divide-y divide-[#DC0000]/15">
              {DOSSIER_PROFILE.rows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                >
                  <span className="text-sm text-[#523B40] dark:text-[#A1A1AA]">
                    {row.key}
                  </span>
                  <span
                    className={`text-right text-sm font-semibold ${
                      row.accent
                        ? 'text-[#DC0000] dark:text-[#FF3B3B]'
                        : 'text-[#140508] dark:text-[#F5F5F5]'
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <blockquote className="rounded-2xl border border-[#DC0000]/35 bg-[#F2E8EA]/75 p-6 dark:bg-[#100307]/95">
            <p className="font-display text-base sm:text-lg font-semibold leading-relaxed text-[#140508] dark:text-[#F5F5F5]">
              {DOSSIER_PROFILE.quote}
            </p>
            <footer className="mt-3 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
              — MD Labib Khan · Authorized Research Principle
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
