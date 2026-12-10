import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FOCUS_SLIDER_STEPS } from '../data/portfolioData';
import { wrapSliderIndex } from '../utils/portfolioLogic';
import { SectionHeader } from './SectionHeader';

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = FOCUS_SLIDER_STEPS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => wrapSliderIndex(prev - 1, FOCUS_SLIDER_STEPS.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => wrapSliderIndex(prev + 1, FOCUS_SLIDER_STEPS.length));
  };

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        identifier="[02] // CAPABILITIES"
        title="What I Am Focusing On"
        description="Structured six-stage offensive security workflow from passive discovery to defensive translation."
      />

      {/* Six-Step Focus Slider */}
      <div className="crimson-glow-border overflow-hidden rounded-2xl border border-[#DC0000]/35 bg-[#FAF6F6]/95 dark:bg-[#100307]/90">
        {/* Step Selector Tabs */}
        <div
          role="tablist"
          aria-label="Six-step offensive focus slider"
          className="grid grid-cols-3 sm:grid-cols-6 border-b border-[#DC0000]/25"
        >
          {FOCUS_SLIDER_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.stepNumber}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col items-start gap-1 border-r border-b sm:border-b-0 last:border-r-0 border-[#DC0000]/20 px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#FF3B3B] ${
                  isActive
                    ? 'bg-[#DC0000] text-[#F5F5F5]'
                    : 'text-[#523B40] hover:bg-[#DC0000]/10 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5]'
                }`}
              >
                <span className="font-mono text-xs font-bold tabular-nums">
                  STEP {step.stepNumber}
                </span>
                <span className="w-full truncate text-xs font-medium">
                  {step.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Content Panel */}
        <div
          key={currentStep.stepNumber}
          data-testid="capabilities-slider-panel"
          className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 transition-opacity duration-300"
        >
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Large Outlined Crimson Step Number */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-crimson-outline font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums select-none">
                  {currentStep.stepNumber}
                </span>
                <span className="font-mono text-xs tracking-[0.16em] text-[#DC0000] dark:text-[#FF3B3B]">
                  {currentStep.subtitle}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#140508] dark:text-[#F5F5F5]">
                {currentStep.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/85">
                {currentStep.summary}
              </p>

              {/* Terminal Command Box */}
              <div className="mt-5 overflow-x-auto rounded-xl border border-[#DC0000]/30 bg-[#080204] px-4 py-3 font-mono text-xs sm:text-sm text-[#FF3B3B]">
                <code>{currentStep.command}</code>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-[#DC0000]/20 pt-5">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous focus step"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC0000]/40 text-[#140508] transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000] hover:text-[#F5F5F5] dark:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="font-mono text-sm font-bold text-[#140508] dark:text-[#F5F5F5] tabular-nums">
                  {activeIndex + 1} <span className="text-[#523B40] dark:text-[#A1A1AA]">/ {FOCUS_SLIDER_STEPS.length}</span>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next focus step"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC0000]/40 text-[#140508] transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000] hover:text-[#F5F5F5] dark:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Six Segmented Progress Bars */}
              <div className="flex items-center gap-2" aria-hidden="true">
                {FOCUS_SLIDER_STEPS.map((s, idx) => (
                  <span
                    key={s.stepNumber}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      idx === activeIndex
                        ? 'bg-[#DC0000] dark:bg-[#FF3B3B]'
                        : 'bg-[#DC0000]/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DC0000]/25 bg-[#F2E8EA]/70 p-6 dark:bg-[#080204]/80">
            <div>
              <h4 className="font-mono text-xs font-semibold tracking-[0.18em] text-[#DC0000] dark:text-[#FF3B3B]">
                KEY TECHNIQUES
              </h4>
              <ul className="mt-4 space-y-3">
                {currentStep.methodology.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#140508] dark:text-[#F5F5F5]/90"
                  >
                    <span className="font-mono text-[#DC0000] dark:text-[#FF3B3B]">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#DC0000]/20 pt-4">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#523B40] dark:text-[#A1A1AA]">
                OPERATIONAL OUTCOME
              </div>
              <p className="mt-1 text-sm font-medium text-[#140508] dark:text-[#F5F5F5]">
                {currentStep.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
