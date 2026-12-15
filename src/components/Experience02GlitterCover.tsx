import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

interface Experience02GlitterCoverProps {
  onReveal: () => void;
  onFirstInteraction?: () => void;
}

interface GlitterParticle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  color: string;
  isStar: boolean;
  dispersed: number; // 0 = anchored shimmer, 1 = blown away
}

interface SparkTrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface LightBurst {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const GLITTER_PALETTE = [
  '#D6B77A', // Champagne Gold
  '#F5EBDD', // Warm Ivory sparkle
  '#A20D25', // Dark Crimson glitter
  '#C58F83', // Soft Rose Gold
  '#790E1C', // Velvet Red
  '#EBD5A7', // Pale Gold highlight
];

export function Experience02GlitterCover({
  onReveal,
  onFirstInteraction,
}: Experience02GlitterCoverProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const revealedRef = useRef(false);
  const interactionStartedRef = useRef(false);
  const energyRef = useRef(0);
  const pointerRef = useRef({ x: -999, y: -999, prevX: -999, prevY: -999, active: false });

  const triggerRevealSequence = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setIsUnlocking(true);
    setRevealProgress(100);
    setTimeout(() => {
      onReveal();
    }, 1050);
  }, [onReveal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const glitterParticles: GlitterParticle[] = [];
    const trailParticles: SparkTrailParticle[] = [];
    const bursts: LightBurst[] = [];

    const buildParticles = () => {
      glitterParticles.length = 0;
      const area = width * height;
      // Mobile-tuned dense shimmer while staying smooth at 60fps
      const count = reducedMotion
        ? 450
        : Math.min(2400, Math.max(1150, Math.floor(area / 420)));

      for (let i = 0; i < count; i++) {
        // Weighted slightly denser in upper & center bands like the reference glitter veil
        const x = Math.random() * width;
        const y = Math.pow(Math.random(), 0.88) * height;
        const r = Math.random();
        let color = GLITTER_PALETTE[2];
        if (r > 0.86) color = GLITTER_PALETTE[1];
        else if (r > 0.62) color = GLITTER_PALETTE[0];
        else if (r > 0.45) color = GLITTER_PALETTE[5];
        else if (r > 0.3) color = GLITTER_PALETTE[3];
        else if (r > 0.14) color = GLITTER_PALETTE[4];

        glitterParticles.push({
          x,
          y,
          homeX: x,
          homeY: y,
          vx: 0,
          vy: 0,
          size: r > 0.9 ? 2.2 + Math.random() * 1.9 : 0.9 + Math.random() * 1.6,
          baseAlpha: 0.42 + Math.random() * 0.58,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.055,
          color,
          isStar: r > 0.92,
          dispersed: 0,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const emitInteractionEffect = (x: number, y: number, intensity = 1) => {
      if (!interactionStartedRef.current) {
        interactionStartedRef.current = true;
        onFirstInteraction?.();
      }

      // Add golden light burst
      if (bursts.length < 18 && Math.random() < 0.42 * intensity) {
        bursts.push({
          x,
          y,
          radius: 8,
          maxRadius: 72 + Math.random() * 68,
          alpha: 0.55,
        });
      }

      // Add golden sparkle trail motes
      const trailCount = Math.min(10, Math.round(4 * intensity));
      for (let i = 0; i < trailCount; i++) {
        if (trailParticles.length > 260) break;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.6;
        trailParticles.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          life: 0,
          maxLife: 24 + Math.random() * 26,
          size: 1.2 + Math.random() * 2.4,
          color: Math.random() > 0.35 ? '#D6B77A' : '#F5EBDD',
        });
      }

      // Displace & disperse glitter around touch/cursor
      const influenceRadius = Math.min(width, height) < 640 ? 115 : 145;
      for (let i = 0; i < glitterParticles.length; i++) {
        const p = glitterParticles[i];
        const dx = p.x - x;
        const dy = p.y - y;
        const distSq = dx * dx + dy * dy;
        if (distSq < influenceRadius * influenceRadius) {
          const dist = Math.sqrt(distSq) || 1;
          const force = (1 - dist / influenceRadius) * 6.8 * intensity;
          const swirlAngle = Math.atan2(dy, dx) + 0.35;
          p.vx += Math.cos(swirlAngle) * force + (Math.random() - 0.5) * 1.6;
          p.vy += Math.sin(swirlAngle) * force - 0.45;
          p.dispersed = Math.min(1, p.dispersed + 0.16 * (1 - dist / influenceRadius) * intensity);
        }
      }

      // Accumulate reveal progress
      if (!revealedRef.current) {
        energyRef.current = Math.min(100, energyRef.current + 1.65 * intensity);
        setRevealProgress(Math.round(energyRef.current));
        if (energyRef.current >= 100) {
          triggerRevealSequence();
        }
      }
    };

    const updatePointer = (clientX: number, clientY: number, isTapBurst = false) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const prev = pointerRef.current;
      const movedDist =
        prev.prevX > -500 ? Math.hypot(x - prev.prevX, y - prev.prevY) : 12;

      pointerRef.current = { x, y, prevX: x, prevY: y, active: true };
      const intensity = isTapBurst ? 2.4 : Math.min(1.9, Math.max(0.55, movedDist / 16));
      emitInteractionEffect(x, y, intensity);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY, false);
    };

    const handleMouseDown = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY, true);
    };

    const handleTouchStart = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        updatePointer(e.touches[i].clientX, e.touches[i].clientY, true);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        updatePointer(e.touches[i].clientX, e.touches[i].clientY, false);
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.prevX = -999;
      pointerRef.current.prevY = -999;
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mousedown', handleMouseDown, { passive: true });
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;
    let time = 0;

    const drawFourPointStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.1);
      ctx.quadraticCurveTo(x, y, x + r * 2.1, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.1);
      ctx.quadraticCurveTo(x, y, x - r * 2.1, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.1);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Soft ambient golden glow following active pointer
      if (pointerRef.current.active && pointerRef.current.x > 0) {
        const g = ctx.createRadialGradient(
          pointerRef.current.x,
          pointerRef.current.y,
          4,
          pointerRef.current.x,
          pointerRef.current.y,
          150
        );
        g.addColorStop(0, 'rgba(214, 183, 122, 0.24)');
        g.addColorStop(0.5, 'rgba(162, 13, 37, 0.12)');
        g.addColorStop(1, 'rgba(16, 12, 12, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw expanding golden light bursts
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.radius += (b.maxRadius - b.radius) * 0.12;
        b.alpha *= 0.91;
        if (b.alpha < 0.02) {
          bursts.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, `rgba(245, 235, 221, ${b.alpha * 0.6})`);
        grad.addColorStop(0.45, `rgba(214, 183, 122, ${b.alpha * 0.35})`);
        grad.addColorStop(1, 'rgba(214, 183, 122, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw main glitter veil
      const unlocking = revealedRef.current;
      for (let i = 0; i < glitterParticles.length; i++) {
        const p = glitterParticles[i];

        if (unlocking) {
          // Dramatic outward cascade when invitation opens
          const cx = width * 0.5;
          const cy = height * 0.5;
          const angle = Math.atan2(p.y - cy, p.x - cx);
          p.vx += Math.cos(angle) * 0.48 + (Math.random() - 0.5) * 0.4;
          p.vy += Math.sin(angle) * 0.48 - 0.18;
          p.x += p.vx;
          p.y += p.vy;
          p.dispersed = Math.min(1, p.dispersed + 0.035);
        } else {
          // Gentle elastic spring back partially, keeping dispersed haze reduced
          p.vx *= 0.92;
          p.vy *= 0.92;
          const restoreStrength = 0.015 * (1 - p.dispersed * 0.82);
          p.vx += (p.homeX - p.x) * restoreStrength;
          p.vy += (p.homeY - p.y) * restoreStrength;
          p.x += p.vx;
          p.y += p.vy;
          p.dispersed = Math.max(0, p.dispersed - 0.0012);
        }

        const twinkle = 0.55 + 0.45 * Math.sin(time * p.speed + p.phase);
        const fadeOut = unlocking ? Math.max(0, 1 - p.dispersed * 1.1) : 1 - p.dispersed * 0.55;
        const alpha = Math.max(0, Math.min(1, p.baseAlpha * twinkle * fadeOut));
        if (alpha <= 0.02) continue;

        if (p.isStar && twinkle > 0.72) {
          drawFourPointStar(p.x, p.y, p.size, p.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Update & draw golden sparkle trail
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const tp = trailParticles[i];
        tp.life += 1;
        if (tp.life >= tp.maxLife) {
          trailParticles.splice(i, 1);
          continue;
        }
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.vx *= 0.96;
        tp.vy *= 0.96;
        const progress = 1 - tp.life / tp.maxLife;
        drawFourPointStar(tp.x, tp.y, tp.size * progress, tp.color, progress * 0.92);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [onFirstInteraction, triggerRevealSequence]);

  return (
    <motion.section
      ref={containerRef}
      aria-label="Interactive Glitter Invitation Cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: isUnlocking ? 0 : 1, scale: isUnlocking ? 1.04 : 1 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-30 flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#100C0C] px-6 py-10 sm:py-14 select-none touch-none"
    >
      {/* Underlying rich velvet curtain preview revealed softly as glitter parts */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center transition-all duration-500"
        style={{
          backgroundImage: `url(${weddingConfig.assets.velvetCurtain})`,
          opacity: 0.25 + (revealProgress / 100) * 0.5,
          transform: `scale(${1.05 - (revealProgress / 100) * 0.04})`,
        }}
      />

      {/* Deep crimson velvet vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(162, 13, 37, 0.32) 0%, rgba(69, 7, 15, 0.78) 54%, rgba(16, 12, 12, 0.96) 100%)',
        }}
      />

      {/* Interactive Glitter Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer"
        aria-label="Touch or brush across the glitter to unveil the wedding invitation"
      />

      {/* Double Golden Editorial Border Frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-7 z-20 border border-[#D6B77A]/35">
        <div className="absolute inset-1.5 border border-[#D6B77A]/15" />
      </div>

      {/* Top Whisper */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.2 }}
        className="pointer-events-none relative z-20 flex flex-col items-center text-center pt-2"
      >
        <p className="font-editorial text-xs sm:text-sm italic tracking-[0.2em] text-[#F5EBDD]/80">
          {weddingConfig.cover.topWhisper}
        </p>
        <div className="mt-3 h-px w-12 bg-[#D6B77A]/50" />
      </motion.div>

      {/* Center Luxury Invitation Typography */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.25, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 flex max-w-2xl flex-col items-center text-center px-3"
      >
        <span className="font-display text-[11px] sm:text-xs tracking-[0.38em] text-[#D6B77A] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
          {weddingConfig.cover.eyebrow}
        </span>
        <span className="mt-2 font-sans-clean text-[10px] sm:text-[11px] tracking-[0.3em] text-[#F5EBDD]/75 uppercase">
          {weddingConfig.cover.subEyebrow}
        </span>

        <h1 className="mt-7 sm:mt-9 flex flex-col items-center">
          <span className="gold-foil-text font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-[0.14em] uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
            {weddingConfig.couple.brideFirstName}
          </span>
          <span className="my-2 sm:my-3 font-script text-4xl sm:text-5xl md:text-6xl text-[#D6B77A] drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
            &amp;
          </span>
          <span className="gold-foil-text font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-[0.14em] uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
            {weddingConfig.couple.groomFirstName}
          </span>
        </h1>

        <div className="mt-7 flex items-center gap-3 text-xs tracking-[0.28em] text-[#F5EBDD]/75 uppercase">
          <span className="h-px w-8 bg-[#D6B77A]/50" />
          <span>{weddingConfig.curtainReveal.dateLabel}</span>
          <span className="h-px w-8 bg-[#D6B77A]/50" />
        </div>
      </motion.div>

      {/* Bottom Interactive Prompt + Reveal Meter */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.55 }}
        className="relative z-20 flex flex-col items-center text-center pb-2"
      >
        <div className="pointer-events-none flex items-center gap-2 text-[#D6B77A]">
          <Sparkles className="h-4 w-4 animate-gentle-glow" />
          <p className="font-editorial text-lg sm:text-xl italic tracking-wide text-[#F5EBDD] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {weddingConfig.cover.interactionPrompt}
          </p>
        </div>

        {/* Subtle golden unveil progress bar */}
        <div className="pointer-events-none mt-3.5 h-[2px] w-44 overflow-hidden rounded-full bg-[#F5EBDD]/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C58F83] via-[#D6B77A] to-[#F5EBDD] transition-all duration-150"
            style={{ width: `${Math.max(6, revealProgress)}%` }}
          />
        </div>

        <button
          type="button"
          onClick={() => {
            if (!interactionStartedRef.current) {
              interactionStartedRef.current = true;
              onFirstInteraction?.();
            }
            triggerRevealSequence();
          }}
          className="mt-4 rounded-full border border-[#D6B77A]/35 bg-[#100C0C]/65 px-5 py-1.5 font-sans-clean text-[10px] tracking-[0.24em] text-[#D6B77A]/90 uppercase backdrop-blur-md transition-all hover:border-[#D6B77A] hover:bg-[#D6B77A]/15"
        >
          {weddingConfig.cover.fallbackActionLabel}
        </button>
      </motion.div>
    </motion.section>
  );
}
