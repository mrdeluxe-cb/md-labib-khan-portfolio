import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceTypewriterState,
  createInitialTypewriterState,
  getRandomGlitchIntervalMs,
  getVisibleHeadlineText,
  shouldDeferGlitchOverlay,
  validateContactForm,
  wrapSliderIndex,
} from './portfolioLogic';
import { DYNAMIC_HEADLINES } from '../data/portfolioData';

test('typewriter starts with full first headline visible and cycles cleanly through all 8', () => {
  assert.equal(DYNAMIC_HEADLINES.length, 8);
  assert.equal(DYNAMIC_HEADLINES[0], 'ETHICAL HACKER.');
  assert.equal(DYNAMIC_HEADLINES[7], 'BREAK. ANALYZE. UNDERSTAND.');

  let state = createInitialTypewriterState(DYNAMIC_HEADLINES);
  assert.equal(state.phase, 'pausing');
  assert.equal(getVisibleHeadlineText(state, DYNAMIC_HEADLINES), 'ETHICAL HACKER.');

  // Advance past pause ticks into deleting
  for (let i = 0; i < 3; i++) {
    state = advanceTypewriterState(state, DYNAMIC_HEADLINES, 2);
  }
  assert.equal(state.phase, 'deleting');

  while (state.phase === 'deleting') {
    state = advanceTypewriterState(state, DYNAMIC_HEADLINES, 2);
  }
  assert.equal(state.headlineIndex, 1);
  assert.equal(state.phase, 'typing');

  for (let i = 0; i < DYNAMIC_HEADLINES[1].length; i++) {
    state = advanceTypewriterState(state, DYNAMIC_HEADLINES, 2);
  }
  assert.equal(getVisibleHeadlineText(state, DYNAMIC_HEADLINES), DYNAMIC_HEADLINES[1]);
});

test('getRandomGlitchIntervalMs stays strictly between 20s and 35s', () => {
  assert.equal(getRandomGlitchIntervalMs(() => 0), 20000);
  assert.equal(getRandomGlitchIntervalMs(() => 1), 35000);
  const mid = getRandomGlitchIntervalMs(() => 0.5);
  assert.ok(mid >= 20000 && mid <= 35000);
});

test('shouldDeferGlitchOverlay respects active input, modals, menus, and reduced motion', () => {
  assert.equal(
    shouldDeferGlitchOverlay({
      isInputFocused: false,
      isModalOpen: false,
      isMenuOpen: false,
      isReducedMotion: false,
    }),
    false,
  );
  assert.equal(
    shouldDeferGlitchOverlay({
      isInputFocused: true,
      isModalOpen: false,
      isMenuOpen: false,
      isReducedMotion: false,
    }),
    true,
  );
  assert.equal(
    shouldDeferGlitchOverlay({
      isInputFocused: false,
      isModalOpen: true,
      isMenuOpen: false,
      isReducedMotion: false,
    }),
    true,
  );
  assert.equal(
    shouldDeferGlitchOverlay({
      isInputFocused: false,
      isModalOpen: false,
      isMenuOpen: true,
      isReducedMotion: false,
    }),
    true,
  );
  assert.equal(
    shouldDeferGlitchOverlay({
      isInputFocused: false,
      isModalOpen: false,
      isMenuOpen: false,
      isReducedMotion: true,
    }),
    true,
  );
});

test('wrapSliderIndex handles forward and backward wrapping for 6-step slider', () => {
  assert.equal(wrapSliderIndex(0, 6), 0);
  assert.equal(wrapSliderIndex(6, 6), 0);
  assert.equal(wrapSliderIndex(-1, 6), 5);
  assert.equal(wrapSliderIndex(4, 6), 4);
});

test('validateContactForm rejects invalid inputs and accepts complete authorized requests', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: '',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Alex Mercer',
    email: 'alex@security.org',
    topic: 'Security Research Collaboration',
    message: 'Looking to collaborate on an authorized web application security lab.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
