import { DYNAMIC_HEADLINES } from '../data/portfolioData';

export interface TypewriterState {
  headlineIndex: number;
  charIndex: number;
  phase: 'typing' | 'pausing' | 'deleting';
  pauseTicks: number;
  glitchActive: boolean;
}

export function createInitialTypewriterState(
  headlines: readonly string[] = DYNAMIC_HEADLINES,
): TypewriterState {
  const first = headlines.length > 0 ? headlines[0] : 'ETHICAL HACKER.';
  return {
    headlineIndex: 0,
    charIndex: first.length,
    phase: 'pausing',
    pauseTicks: 0,
    glitchActive: false,
  };
}

export function advanceTypewriterState(
  prev: TypewriterState,
  headlines: readonly string[] = DYNAMIC_HEADLINES,
  pauseDurationTicks = 18,
  shouldGlitchFn: () => boolean = () => false,
): TypewriterState {
  const safeHeadlines = headlines.length > 0 ? headlines : ['ETHICAL HACKER.'];
  const currentHeadline = safeHeadlines[prev.headlineIndex % safeHeadlines.length];

  if (prev.phase === 'typing') {
    if (prev.charIndex < currentHeadline.length) {
      return {
        ...prev,
        charIndex: prev.charIndex + 1,
        glitchActive: prev.charIndex === currentHeadline.length - 1 ? shouldGlitchFn() : false,
      };
    }
    return {
      ...prev,
      phase: 'pausing',
      pauseTicks: 0,
      glitchActive: false,
    };
  }

  if (prev.phase === 'pausing') {
    if (prev.pauseTicks < pauseDurationTicks) {
      return {
        ...prev,
        pauseTicks: prev.pauseTicks + 1,
        glitchActive: false,
      };
    }
    return {
      ...prev,
      phase: 'deleting',
      glitchActive: shouldGlitchFn(),
    };
  }

  // deleting
  if (prev.charIndex > 0) {
    return {
      ...prev,
      charIndex: prev.charIndex - 1,
      glitchActive: false,
    };
  }

  return {
    headlineIndex: (prev.headlineIndex + 1) % safeHeadlines.length,
    charIndex: 0,
    phase: 'typing',
    pauseTicks: 0,
    glitchActive: true,
  };
}

export function getVisibleHeadlineText(
  state: TypewriterState,
  headlines: readonly string[] = DYNAMIC_HEADLINES,
): string {
  const safeHeadlines = headlines.length > 0 ? headlines : ['ETHICAL HACKER.'];
  const current = safeHeadlines[state.headlineIndex % safeHeadlines.length];
  return current.slice(0, state.charIndex);
}

export function getRandomGlitchIntervalMs(randomFn: () => number = Math.random): number {
  const minMs = 20000;
  const maxMs = 35000;
  const r = Math.min(1, Math.max(0, randomFn()));
  return Math.round(minMs + r * (maxMs - minMs));
}

export interface DeferGlitchCheck {
  isInputFocused: boolean;
  isModalOpen: boolean;
  isMenuOpen: boolean;
  isReducedMotion: boolean;
}

export function shouldDeferGlitchOverlay(check: DeferGlitchCheck): boolean {
  return check.isInputFocused || check.isModalOpen || check.isMenuOpen || check.isReducedMotion;
}

export function wrapSliderIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormPayload, string>>;
}

export function validateContactForm(payload: ContactFormPayload): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormPayload, string>> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your name or handle (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload.email.trim() || !emailRegex.test(payload.email.trim())) {
    errors.email = 'Please provide a valid email address for a reply.';
  }

  if (!payload.topic.trim()) {
    errors.topic = 'Please select an inquiry scope.';
  }

  if (!payload.message.trim() || payload.message.trim().length < 15) {
    errors.message = 'Please describe your authorized scope or inquiry (min 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
