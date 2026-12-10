import { useEffect, useRef } from 'react';

interface AssemblyCascadeProps {
  reducedMotion: boolean;
  isDark: boolean;
  compact?: boolean;
}

interface AssemblyInstruction {
  x: number;
  y: number;
  vy: number;
  text: string;
  alpha: number;
  breakY: number;
  fractured: boolean;
  glitchTimer: number;
}

interface BrokenShard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  alpha: number;
  rotation: number;
  vRot: number;
  highlight: boolean;
}

const ASSEMBLY_SNIPPETS = [
  'MOV RAX, [RBP-0x8]',
  'XOR RDI, RDI',
  'PUSH RBP',
  'SUB RSP, 0x20',
  'SYSCALL',
  'LEA RSI, [RIP+0x14]',
  'CALL 0x4011a0',
  'CMP EAX, 0x0',
  'JNE 0x40124c',
  'POP RDX',
  'INT 0x80',
  'RET',
  'NOP ; 0x90',
  'MOV ECX, 0x7f',
  'TEST RAX, RAX',
  'JMP [RAX+0x10]',
];

const GLITCH_CHARS = ['0', '1', 'x', 'F', 'A', '#', ':', ';', '[', ']'];

export function AssemblyCascade({ reducedMotion, isDark, compact = false }: AssemblyCascadeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth || 600;
    let height = canvas.parentElement?.clientHeight || 400;
    let rafId = 0;
    let lastDraw = 0;
    let lastWaveTime = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || 600;
      height = parent?.clientHeight || 400;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const instructions: AssemblyInstruction[] = [];
    const shards: BrokenShard[] = [];

    const spawnWave = (count: number) => {
      for (let i = 0; i < count; i++) {
        const text = ASSEMBLY_SNIPPETS[Math.floor(Math.random() * ASSEMBLY_SNIPPETS.length)];
        const margin = compact ? 14 : 40;
        const maxX = Math.max(margin + 40, width - margin - (compact ? 95 : 145));
        const x = margin + Math.random() * (maxX - margin);
        instructions.push({
          x,
          y: -12 - Math.random() * (compact ? 26 : 60),
          vy: compact ? 0.65 + Math.random() * 0.55 : 0.95 + Math.random() * 0.8,
          text,
          alpha: compact ? 0.28 + Math.random() * 0.16 : 0.2 + Math.random() * 0.14,
          breakY: height * (0.32 + Math.random() * 0.34),
          fractured: false,
          glitchTimer: 0,
        });
      }
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);
      ctx.font = compact
        ? '600 10px "JetBrains Mono", monospace'
        : '600 11px "JetBrains Mono", monospace';
      const staticColor = isDark ? 'rgba(255, 59, 59, 0.16)' : 'rgba(184, 0, 21, 0.12)';
      ctx.fillStyle = staticColor;
      const sampleCount = compact ? 3 : 6;
      for (let i = 0; i < sampleCount; i++) {
        const x = 18 + ((i * 173) % Math.max(80, width - 140));
        const y = 26 + i * (compact ? 32 : 44);
        ctx.fillText(ASSEMBLY_SNIPPETS[i % ASSEMBLY_SNIPPETS.length], x, y);
      }
      return () => window.removeEventListener('resize', resize);
    }

    // Seed initial subtle wave right away
    spawnWave(compact ? 2 : 5);

    const drawFrame = (timestamp: number) => {
      if (timestamp - lastDraw < 42) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastDraw = timestamp;

      // Periodically release new Assembly code bursts from the top ("একটু পর পর")
      const waveInterval = compact ? 2400 : 1900;
      if (timestamp - lastWaveTime > waveInterval) {
        lastWaveTime = timestamp;
        const maxActive = compact ? 6 : 14;
        if (instructions.length < maxActive) {
          spawnWave(compact ? 1 + (Math.random() > 0.5 ? 1 : 0) : 2 + Math.floor(Math.random() * 2));
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.font = compact
        ? '600 10px "JetBrains Mono", monospace'
        : '600 11.5px "JetBrains Mono", monospace';
      ctx.textBaseline = 'top';

      const charStep = compact ? 6.2 : 7.1;

      for (let i = instructions.length - 1; i >= 0; i--) {
        const inst = instructions[i];
        inst.y += inst.vy;

        // Occasional micro-jitter glitch on falling line
        let jitterX = 0;
        if (inst.glitchTimer > 0) {
          inst.glitchTimer -= 1;
          jitterX = (Math.random() - 0.5) * 6;
        } else if (Math.random() < 0.015) {
          inst.glitchTimer = 3;
        }

        // Break instruction into falling/drifting character shards once past breakY
        if (!inst.fractured && inst.y >= inst.breakY) {
          inst.fractured = true;
          for (let c = 0; c < inst.text.length; c++) {
            const ch = inst.text[c];
            if (ch === ' ') continue;
            const spread = (c - inst.text.length / 2) * 0.14;
            shards.push({
              x: inst.x + c * charStep,
              y: inst.y,
              vx: spread + (Math.random() - 0.5) * 0.9,
              vy: inst.vy * (0.75 + Math.random() * 0.85),
              char: Math.random() < 0.18 ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : ch,
              alpha: inst.alpha * 1.15,
              rotation: 0,
              vRot: (Math.random() - 0.5) * 0.09,
              highlight: c < 3 || Math.random() < 0.2,
            });
          }
          instructions.splice(i, 1);
          continue;
        }

        if (inst.y > height + 20) {
          instructions.splice(i, 1);
          continue;
        }

        // Fade softly near very top & near fracture point
        const fadeIn = Math.min(1, Math.max(0, (inst.y + 10) / 36));
        const finalAlpha = inst.alpha * fadeIn;

        const baseColor = isDark
          ? `rgba(255, 59, 59, ${finalAlpha})`
          : `rgba(184, 0, 21, ${finalAlpha * 0.85})`;
        const accentColor = isDark
          ? `rgba(245, 245, 245, ${finalAlpha * 0.72})`
          : `rgba(101, 0, 13, ${finalAlpha})`;

        if (inst.glitchTimer > 0) {
          ctx.fillStyle = accentColor;
          ctx.fillText(inst.text, inst.x + jitterX + 1.5, inst.y);
        }
        ctx.fillStyle = baseColor;
        ctx.fillText(inst.text, inst.x + jitterX, inst.y);
      }

      // Render & update fractured character shards
      for (let i = shards.length - 1; i >= 0; i--) {
        const s = shards[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.028; // subtle gravity as pieces break apart
        s.rotation += s.vRot;
        s.alpha -= compact ? 0.011 : 0.0085;

        if (s.alpha <= 0.01 || s.y > height + 24) {
          shards.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        if (s.highlight) {
          ctx.fillStyle = isDark
            ? `rgba(245, 245, 245, ${s.alpha * 0.8})`
            : `rgba(101, 0, 13, ${s.alpha})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(220, 0, 0, ${s.alpha})`
            : `rgba(184, 0, 21, ${s.alpha * 0.85})`;
        }
        ctx.fillText(s.char, 0, 0);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isDark, compact]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid={compact ? 'profile-assembly-cascade' : 'hero-assembly-cascade'}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
