import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Binary,
  Bug,
  Crosshair,
  FileText,
  Flag,
  Globe,
  KeyRound,
  Monitor,
  Network,
  Terminal,
  TerminalSquare,
  X,
} from 'lucide-react';
import { SKILL_AREA_CARDS, SkillCardItem } from '../data/portfolioData';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { SectionHeader } from './SectionHeader';

interface ArsenalSectionProps {
  reducedMotion: boolean;
  onModalStateChange?: (open: boolean) => void;
}

function renderSkillIcon(key: SkillCardItem['iconKey']) {
  const cls = 'h-5 w-5 text-[#DC0000] dark:text-[#FF3B3B]';
  switch (key) {
    case 'linux':
      return <TerminalSquare className={cls} />;
    case 'network':
      return <Network className={cls} />;
    case 'python':
      return <Terminal className={cls} />;
    case 'exploit':
      return <Bug className={cls} />;
    case 'redteam':
      return <Crosshair className={cls} />;
    case 'web':
      return <Globe className={cls} />;
    case 'crypto':
      return <KeyRound className={cls} />;
    case 'ctf':
      return <Flag className={cls} />;
    case 'windows':
      return <Monitor className={cls} />;
    case 'bash':
      return <Terminal className={cls} />;
    case 'reverse':
      return <Binary className={cls} />;
    case 'reporting':
      return <FileText className={cls} />;
  }
}

export function ArsenalSection({ reducedMotion, onModalStateChange }: ArsenalSectionProps) {
  const { ref, isVisible } = useInViewOnce(0.1);
  const [selectedSkill, setSelectedSkill] = useState<SkillCardItem | null>(null);

  useEffect(() => {
    onModalStateChange?.(selectedSkill !== null);
  }, [selectedSkill, onModalStateChange]);

  useEffect(() => {
    if (!selectedSkill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSkill]);

  return (
    <section
      id="arsenal"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        identifier="[03] // TECHNICAL ARSENAL"
        title="My Skill Areas"
        description="Twelve core disciplines I practice inside authorized labs. Levels reflect current depth, not the ceiling."
      />

      <div
        ref={ref}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SKILL_AREA_CARDS.map((skill, idx) => (
          <article
            key={skill.id}
            style={{
              transitionDelay: reducedMotion ? '0ms' : `${(idx % 6) * 55}ms`,
            }}
            className={`flex flex-col justify-between rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 transition-all duration-500 hover:border-[#FF3B3B]/70 dark:bg-[#100307]/88 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-95'
            }`}
          >
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC0000]/30 bg-[#DC0000]/10 dark:bg-[#450009]/65">
                {renderSkillIcon(skill.iconKey)}
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#140508] dark:text-[#F5F5F5]">
                {skill.name}
              </h3>

              <p className="mt-1.5 text-sm leading-relaxed text-[#523B40] dark:text-[#A1A1AA]">
                {skill.summary}
              </p>

              <div className="mt-5">
                <div className="flex justify-end">
                  <span className="font-mono text-xs font-semibold text-[#523B40] dark:text-[#A1A1AA] tabular-nums">
                    {skill.proficiency}%
                  </span>
                </div>

                {/* Animated Skill Progress Bar (scaleX GPU-friendly) */}
                <div
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.proficiency}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#450009]/20 dark:bg-[#450009]/65"
                >
                  <div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#65000D] via-[#DC0000] to-[#FF3B3B] transition-transform duration-700 ease-out"
                    style={{
                      transform: `scaleX(${isVisible || reducedMotion ? skill.proficiency / 100 : 0})`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setSelectedSkill(skill)}
                className="inline-flex h-9 items-center gap-1.5 font-mono text-xs font-semibold text-[#DC0000] dark:text-[#FF3B3B] hover:underline focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <span>Learn more</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080204]/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#FF3B3B]/60 bg-[#FAF6F6] p-6 sm:p-8 text-[#140508] shadow-[0_0_50px_rgba(220,0,0,0.4)] dark:bg-[#100307] dark:text-[#F5F5F5]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC0000]/30 bg-[#DC0000]/10 dark:bg-[#450009]/70">
                  {renderSkillIcon(selectedSkill.iconKey)}
                </div>
                <div>
                  <h3 id="skill-modal-title" className="font-display text-2xl font-bold">
                    {selectedSkill.name}
                  </h3>
                  <p className="font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B] tabular-nums">
                    Current Proficiency: {selectedSkill.proficiency}%
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Close skill details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DC0000]/35 text-[#523B40] hover:border-[#FF3B3B] hover:text-[#140508] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/85">
              {selectedSkill.summary}
            </p>

            <div className="mt-5">
              <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#DC0000] dark:text-[#FF3B3B]">
                PRACTICE FOCUS
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#3A2226] dark:text-[#A1A1AA]">
                {selectedSkill.focusTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <span className="font-mono text-[#DC0000] dark:text-[#FF3B3B]">&gt;</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-[#DC0000]/25 bg-[#F2E8EA]/70 p-4 dark:bg-[#080204]/80">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#DC0000] dark:text-[#FF3B3B]">
                AUTHORIZED LAB ENVIRONMENT
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#523B40] dark:text-[#A1A1AA]">
                {selectedSkill.labPractice}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
