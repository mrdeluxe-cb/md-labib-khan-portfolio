import { useEffect, useRef, useState } from 'react';

interface AtmosphereCanvasProps {
  reducedMotion: boolean;
  isDark: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function AtmosphereCanvas({ reducedMotion, isDark }: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  // Desktop mouse-responsive spotlight + trailing reticle via CSS transition (no second RAF loop)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setHasFinePointer(finePointer);
    if (!finePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--spot-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--spot-y', `${e.clientY}px`);
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
        cursorRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Network connection patterns & floating crimson particles (throttled ~24fps for low CPU overhead)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastDraw = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 768 ? 18 : 34;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: (i * 193) % width,
      y: (i * 317) % height,
      vx: (i % 2 === 0 ? 1 : -1) * (0.22 + (i % 5) * 0.06),
      vy: (i % 3 === 0 ? -1 : 1) * (0.18 + (i % 4) * 0.05),
      radius: 1.2 + (i % 3) * 0.55,
      alpha: 0.25 + (i % 4) * 0.12,
    }));

    const drawFrame = (timestamp: number) => {
      if (!reducedMotion && timestamp - lastDraw < 40) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastDraw = timestamp;

      ctx.clearRect(0, 0, width, height);

      const lineBase = isDark ? '220, 0, 0' : '140, 0, 20';
      const nodeColor = isDark ? '255, 59, 59' : '180, 0, 25';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeColor}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 21000) {
            const strength = 1 - distSq / 21000;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${strength * (isDark ? 0.22 : 0.1)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isDark]);

  return (
    <>
      {/* Fixed layered dark-red radial illumination + grid + streaks + scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark
              ? 'bg-[radial-gradient(ellipse_85%_65%_at_50%_-10%,rgba(101,0,13,0.72),rgba(69,0,9,0.42)_45%,#080204_85%)]'
              : 'bg-[radial-gradient(ellipse_85%_65%_at_50%_-10%,rgba(220,0,0,0.09),rgba(101,0,13,0.04)_48%,#FAF6F6_85%)]'
          }`}
        />

        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-[radial-gradient(circle_at_85%_80%,rgba(101,0,13,0.35),transparent_55%),radial-gradient(circle_at_12%_55%,rgba(69,0,9,0.4),transparent_50%)]'
              : 'bg-[radial-gradient(circle_at_85%_80%,rgba(220,0,0,0.05),transparent_55%)]'
          }`}
        />

        <div className="cyber-grid-layer absolute -inset-12 opacity-80" />

        <div
          className={`animate-crimson-streak absolute -left-1/4 top-1/4 h-[2px] w-1/2 ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#FF2020]/60 to-transparent shadow-[0_0_24px_rgba(255,32,32,0.5)]'
              : 'bg-gradient-to-r from-transparent via-[#DC0000]/25 to-transparent'
          }`}
        />
        <div
          className={`animate-crimson-streak-delayed absolute -left-1/4 top-2/3 h-[1px] w-2/3 ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#DC0000]/50 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#65000D]/20 to-transparent'
          }`}
        />

        <canvas
          ref={canvasRef}
          data-testid="network-atmosphere-canvas"
          className="absolute inset-0 h-full w-full"
        />

        <div className="noise-overlay absolute inset-0 opacity-35" />
        <div className="scanlines-bg absolute inset-0 opacity-60" />

        {!reducedMotion && isDark && (
          <div className="animate-scanline-sweep absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-[#DC0000]/[0.06] to-transparent" />
        )}

        <div className="crimson-spotlight absolute inset-0 transition-opacity duration-300" />
      </div>

      {/* Desktop tactical reticle cursor (non-blocking, preserves native cursor & controls) */}
      {hasFinePointer && !reducedMotion && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 hidden h-8 w-8 rounded-full border border-[#FF3B3B]/45 opacity-0 transition-transform duration-75 ease-out md:block"
          style={{
            boxShadow: isDark ? '0 0 14px rgba(220, 0, 0, 0.35)' : '0 0 10px rgba(220, 0, 0, 0.15)',
          }}
        >
          <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3B3B]" />
        </div>
      )}
    </>
  );
}
