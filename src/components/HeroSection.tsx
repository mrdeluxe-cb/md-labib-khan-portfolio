import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Facebook,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  DYNAMIC_HEADLINES,
  HERO_METADATA_GRID,
  HERO_STATS,
  MARQUEE_TOPICS,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import {
  advanceTypewriterState,
  createInitialTypewriterState,
  getVisibleHeadlineText,
} from '../utils/portfolioLogic';
import {
  clearSavedProfilePhoto,
  compressProfileImage,
  getSyncSavedProfilePhoto,
  loadSavedProfilePhoto,
  saveProfilePhoto,
} from '../utils/profileStorage';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { AssemblyCascade } from './AssemblyCascade';

interface HeroSectionProps {
  reducedMotion: boolean;
  loaderDone: boolean;
  isDark: boolean;
}

const DEFAULT_HERO_PHOTO =
  '/assets/aistudio/a2d60ca6-8f6c-4688-ae47-a196a4e4d96a_D0915ACF-4C65-470C-8084-1B2CFA3AB8D5_84042bcb.jpeg';
const PROFILE_FIT_KEY = 'mdlabibkhan-profile-fit';

function AnimatedStatNumber({
  target,
  suffix,
  start,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  start: boolean;
  reducedMotion: boolean;
}) {
  const [count, setCount] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!start || reducedMotion) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [start, target, reducedMotion]);

  return (
    <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#DC0000] dark:text-[#FF3B3B] tabular-nums">
      {count}
      <span>{suffix}</span>
    </span>
  );
}

export function HeroSection({ reducedMotion, loaderDone, isDark }: HeroSectionProps) {
  const [twState, setTwState] = useState(() => createInitialTypewriterState(DYNAMIC_HEADLINES));
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [profileGlitch, setProfileGlitch] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string>(() => {
    return getSyncSavedProfilePhoto() || DEFAULT_HERO_PHOTO;
  });
  const [photoFit, setPhotoFit] = useState<'cover' | 'contain'>(() => {
    if (typeof window === 'undefined') return 'cover';
    return window.localStorage.getItem(PROFILE_FIT_KEY) === 'contain' ? 'contain' : 'cover';
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { ref: statsRef, isVisible: statsVisible } = useInViewOnce(0.12);

  const isCustomPhoto = profilePhoto !== DEFAULT_HERO_PHOTO;

  useEffect(() => {
    let active = true;
    loadSavedProfilePhoto().then((saved) => {
      if (active && saved) {
        setProfilePhoto(saved);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const tickDelay =
      twState.phase === 'typing'
        ? 55
        : twState.phase === 'deleting'
          ? 30
          : 90;

    const timer = window.setTimeout(() => {
      setTwState((prev) =>
        advanceTypewriterState(
          prev,
          DYNAMIC_HEADLINES,
          30,
          () => Math.random() < 0.35,
        ),
      );
    }, tickDelay);

    return () => window.clearTimeout(timer);
  }, [twState, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      const y = Math.min(160, window.scrollY);
      setParallaxOffset(y * 0.08);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  // Sudden subtle profile micro-glitch every 5.5s - 10.5s
  useEffect(() => {
    if (reducedMotion) {
      setProfileGlitch(false);
      return;
    }

    let scheduleTimer = 0;
    let burstTimer = 0;

    const scheduleNext = (initial = false) => {
      const delay = initial ? 3200 : 5500 + Math.floor(Math.random() * 5000);
      scheduleTimer = window.setTimeout(() => {
        setProfileGlitch(true);
        burstTimer = window.setTimeout(() => {
          setProfileGlitch(false);
          scheduleNext(false);
        }, 280);
      }, delay);
    };

    scheduleNext(true);

    return () => {
      window.clearTimeout(scheduleTimer);
      window.clearTimeout(burstTimer);
    };
  }, [reducedMotion]);

  const handlePhotoSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressProfileImage(file, 900);
      setProfilePhoto(compressed);
      await saveProfilePhoto(compressed);
    } catch {
      // Ignore invalid image read errors
    }
  };

  const handleToggleFit = () => {
    setPhotoFit((prev) => {
      const next = prev === 'cover' ? 'contain' : 'cover';
      try {
        window.localStorage.setItem(PROFILE_FIT_KEY, next);
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleResetPhoto = async () => {
    setProfilePhoto(DEFAULT_HERO_PHOTO);
    await clearSavedProfilePhoto();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const visibleHeadline = reducedMotion
    ? 'ETHICAL HACKER.'
    : getVisibleHeadlineText(twState, DYNAMIC_HEADLINES);

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-4 pt-8 pb-14 sm:px-6 sm:pt-14 sm:pb-20"
    >
      {/* Top-to-Hero Falling & Fragmenting Assembly Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 65%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 65%, transparent 100%)',
        }}
      >
        <AssemblyCascade reducedMotion={reducedMotion} isDark={isDark} />
      </div>

      {/* Hero Split */}
      <div
        className={`relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10 transition-all duration-700 ${
          loaderDone ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-95'
        }`}
      >
        {/* Left Column */}
        <div className="flex flex-col justify-center lg:col-span-7 order-2 lg:order-1">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#DC0000] dark:text-[#FF3B3B]">
            [ ETHICAL HACKER / AUTHORIZED SECURITY RESEARCH ]
          </p>

          <h1
            className={`mt-4 font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#140508] dark:text-[#F5F5F5] text-balance ${
              profileGlitch && !reducedMotion ? 'animate-glitch-burst' : ''
            }`}
          >
            MD Labib Khan
          </h1>

          {/* Dynamic Headline Rotator with stable container height */}
          <div
            aria-live="polite"
            data-testid="dynamic-headline-rotator"
            className="mt-4 flex min-h-[4.25rem] sm:min-h-[3.25rem] items-center"
          >
            <p
              className={`font-mono text-xl sm:text-2xl font-bold tracking-wide text-[#DC0000] dark:text-[#FF3B3B] ${
                twState.glitchActive && !reducedMotion ? 'animate-glitch-burst' : ''
              }`}
            >
              <span>{visibleHeadline}</span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.12em] bg-[#DC0000] dark:bg-[#FF3B3B]"
              />
            </p>
            <noscript>
              <span className="font-mono text-xl sm:text-2xl font-bold tracking-wide text-[#FF3B3B]">
                ETHICAL HACKER. OFFENSIVE SECURITY PRACTITIONER. ASPIRING RED TEAMER.
              </span>
            </noscript>
          </div>

          <p className="mt-3 font-mono text-xs tracking-[0.15em] text-[#523B40] dark:text-[#A1A1AA]">
            ETHICAL HACKER · OFFENSIVE SECURITY PRACTITIONER · ASPIRING RED TEAMER · SECURITY RESEARCHER
          </p>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/85">
            I explore systems, analyze attack surfaces, study vulnerabilities, and develop
            practical offensive security skills through authorized labs, security research,
            and hands-on experimentation.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#arsenal"
              className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-[#FF3B3B]/70 bg-[#DC0000] px-6 font-mono text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase whitespace-nowrap shrink-0 shadow-[0_0_26px_rgba(220,0,0,0.42)] transition-all duration-150 hover:bg-[#FF2020] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
            >
              <span>Explore My Arsenal</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#operations"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#DC0000]/45 bg-[#FAF6F6]/70 px-5 font-mono text-xs font-semibold tracking-wider text-[#140508] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000]/10 dark:bg-[#100307]/85 dark:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
            >
              <span>Active Labs</span>
            </a>
          </div>

          {/* FOLLOW ME Row (matching IMG_4944 & IMG_4952 social icon tiles) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#523B40] dark:text-[#A1A1AA] mr-1">
              FOLLOW ME
            </span>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MD Labib Khan on GitHub"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#DC0000]/35 bg-[#FAF6F6]/80 px-3.5 font-mono text-xs text-[#140508] transition-colors hover:border-[#FF3B3B] hover:text-[#DC0000] dark:bg-[#100307]/90 dark:text-[#F5F5F5] dark:hover:text-[#FF3B3B] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MD Labib Khan on LinkedIn"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#DC0000]/35 bg-[#FAF6F6]/80 px-3.5 font-mono text-xs text-[#140508] transition-colors hover:border-[#FF3B3B] hover:text-[#DC0000] dark:bg-[#100307]/90 dark:text-[#F5F5F5] dark:hover:text-[#FF3B3B] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MD Labib Khan on Facebook"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#DC0000]/35 bg-[#FAF6F6]/80 px-3.5 font-mono text-xs text-[#140508] transition-colors hover:border-[#FF3B3B] hover:text-[#DC0000] dark:bg-[#100307]/90 dark:text-[#F5F5F5] dark:hover:text-[#FF3B3B] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
            >
              <Facebook className="h-4 w-4" />
              <span>Facebook</span>
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              aria-label="Email MD Labib Khan"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC0000]/35 bg-[#FAF6F6]/80 text-[#140508] transition-colors hover:border-[#FF3B3B] hover:text-[#DC0000] dark:bg-[#100307]/90 dark:text-[#F5F5F5] dark:hover:text-[#FF3B3B] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right / Top Balanced Profile Pic Frame */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end justify-center">
          <div
            style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
            className="flex flex-col items-center"
          >
            <div
              data-testid="profile-portrait-frame"
              className={`crimson-glow-border relative h-56 w-56 sm:h-64 sm:w-64 lg:h-80 lg:w-80 xl:h-[340px] xl:w-[340px] overflow-hidden rounded-3xl border-2 border-[#DC0000]/70 bg-[#100307] shadow-[0_0_38px_rgba(220,0,0,0.32)] ${
                profileGlitch && !reducedMotion ? 'animate-profile-glitch' : ''
              }`}
            >
              <img
                src={profilePhoto}
                alt="MD Labib Khan profile portrait"
                referrerPolicy="no-referrer"
                className={`h-full w-full transition-all duration-700 ${
                  photoFit === 'contain'
                    ? 'object-contain object-center p-2 opacity-100'
                    : 'object-cover object-[center_20%] opacity-100 hover:scale-[1.03]'
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080204]/80 via-transparent to-[#080204]/30"
              />

              {/* Subtle falling/breaking Assembly micro-stream inside top of profile card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-3/4 opacity-85"
                style={{
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, transparent 100%)',
                }}
              >
                <AssemblyCascade reducedMotion={reducedMotion} isDark={true} compact />
              </div>

              {/* Sudden subtle horizontal slice tear during micro-glitch */}
              {profileGlitch && !reducedMotion && (
                <div
                  aria-hidden="true"
                  className="animate-profile-tear pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-transparent via-[#FF3B3B]/45 to-transparent mix-blend-screen"
                />
              )}

              {/* Subtle HUD Telemetry Corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-[#080204]/55 px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-[#FF3B3B] backdrop-blur-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B3B] animate-pulse" />
                <span>x86_64 // ASM</span>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[9px] tracking-[0.18em] text-[#F5F5F5]/75"
              >
                RING-0<span className="hidden sm:inline"> · ACTIVE</span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoSelect}
                aria-label="Upload profile picture"
                className="sr-only"
              />

              {/* Subtle framing & swap controls in bottom-right corner so face stays unobstructed */}
              <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100">
                <button
                  type="button"
                  onClick={handleToggleFit}
                  aria-label="Toggle photo framing"
                  className="inline-flex h-7 items-center rounded-lg border border-[#FF3B3B]/55 bg-[#080204]/80 px-2 font-mono text-[10px] font-medium text-[#F5F5F5] backdrop-blur-md transition-colors hover:bg-[#DC0000] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
                >
                  {photoFit === 'cover' ? 'Full' : 'Fill'}
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Set custom profile photo"
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-[#FF3B3B]/55 bg-[#080204]/80 px-2 font-mono text-[10px] font-medium text-[#F5F5F5] backdrop-blur-md transition-colors hover:bg-[#DC0000] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
                >
                  <Camera className="h-3 w-3" />
                  <span>Change</span>
                </button>
                {isCustomPhoto && (
                  <button
                    type="button"
                    onClick={handleResetPhoto}
                    aria-label="Reset profile photo"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#FF3B3B]/50 bg-[#080204]/80 text-[#F5F5F5] backdrop-blur-md transition-colors hover:bg-[#DC0000]"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA]">
              <ShieldAlert className="h-3 w-3 text-[#FF3B3B]" />
              <span>MD Labib Khan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metadata Strip */}
      <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#DC0000]/25 py-5 sm:grid-cols-4">
        {HERO_METADATA_GRID.map((item) => (
          <div key={item.label}>
            <div className="font-mono text-[11px] tracking-[0.16em] text-[#523B40] dark:text-[#A1A1AA]">
              {item.label}
            </div>
            <div className="mt-1 font-display text-base sm:text-lg font-bold text-[#140508] dark:text-[#F5F5F5]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Animated Mouse Scroll Indicator (matching IMG_4945) */}
      <div className="mt-6 flex justify-center" aria-hidden="true">
        <div className="flex h-9 w-5 justify-center rounded-full border border-[#DC0000]/55 pt-1.5">
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-[#FF3B3B]" />
        </div>
      </div>

      {/* Marquee Topic Ribbon + Outlined Statement Banner */}
      <div className="mt-6 overflow-hidden border-b border-[#DC0000]/20 pb-8">
        <div className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, idx) => (
            <span
              key={`${topic}-${idx}`}
              className="inline-flex items-center gap-6 font-mono text-xs tracking-[0.16em] text-[#523B40] dark:text-[#A1A1AA]"
            >
              <span>{topic}</span>
              <span aria-hidden="true" className="text-[#DC0000] dark:text-[#FF3B3B]">✦</span>
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 text-center">
          <span aria-hidden="true" className="text-sm text-[#DC0000] dark:text-[#FF3B3B]">✦</span>
          <span className="text-crimson-outline font-display text-3xl sm:text-5xl font-extrabold tracking-tight select-none">
            Hack Ethically
          </span>
          <span aria-hidden="true" className="text-sm text-[#DC0000] dark:text-[#FF3B3B]">✦</span>
        </div>
      </div>

      {/* AT A GLANCE — 4-Card Animated Statistics Grid */}
      <div ref={statsRef} className="mt-14">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#DC0000] dark:text-[#FF3B3B]">
          AT A GLANCE
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#140508] dark:text-[#F5F5F5]">
          Small steps, sharp offensive discipline
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/95 p-6 text-center transition-all duration-300 hover:border-[#FF3B3B]/65 hover:shadow-[0_0_24px_rgba(220,0,0,0.18)] dark:bg-[#100307]/90"
            >
              <AnimatedStatNumber
                target={stat.value}
                suffix={stat.suffix}
                start={statsVisible}
                reducedMotion={reducedMotion}
              />
              <div className="mt-2 font-display text-sm font-semibold text-[#140508] dark:text-[#F5F5F5]">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-[#523B40] dark:text-[#A1A1AA]">
                {stat.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
