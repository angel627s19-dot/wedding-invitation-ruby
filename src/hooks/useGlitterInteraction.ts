import { useCallback, useEffect, useRef, useState } from 'react';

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
  cleared: number; // 0 = anchored, 1 = blown away
}

interface SparkMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const RUBY_GLITTER_COLORS = [
  '#9E102B', // Ruby Red
  '#D6B779', // Champagne Gold
  '#F7F0E8', // Warm Ivory reflection
  '#681326', // Bordeaux
  '#C99491', // Soft Rose
  '#500817', // Deep Burgundy
];

interface UseGlitterOptions {
  blowLevel: number;
  isMicListening: boolean;
  onFirstInteract?: () => void;
  onComplete: () => void;
}

export function useGlitterInteraction({
  blowLevel,
  isMicListening,
  onFirstInteract,
  onComplete,
}: UseGlitterOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [unlocking, setUnlocking] = useState(false);

  const blowLevelRef = useRef(0);
  const micListeningRef = useRef(false);
  const progressRef = useRef(0);
  const completedRef = useRef(false);
  const interactedRef = useRef(false);
  const pointerRef = useRef({ x: -999, y: -999, prevX: -999, prevY: -999, active: false });

  useEffect(() => {
    blowLevelRef.current = blowLevel;
  }, [blowLevel]);

  useEffect(() => {
    micListeningRef.current = isMicListening;
  }, [isMicListening]);

  const triggerReveal = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    progressRef.current = 100;
    setProgress(100);
    setUnlocking(true);
    setTimeout(onComplete, 950);
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: GlitterParticle[] = [];
    const motes: SparkMote[] = [];

    const initParticles = () => {
      particles.length = 0;
      const area = width * height;
      const count = reducedMotion
        ? 450
        : Math.min(2400, Math.max(1200, Math.floor(area / 360)));

      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = Math.random();
        let color = RUBY_GLITTER_COLORS[0];
        if (r > 0.9) color = RUBY_GLITTER_COLORS[2];
        else if (r > 0.72) color = RUBY_GLITTER_COLORS[1];
        else if (r > 0.56) color = RUBY_GLITTER_COLORS[4];
        else if (r > 0.34) color = RUBY_GLITTER_COLORS[3];
        else if (r > 0.16) color = RUBY_GLITTER_COLORS[5];

        particles.push({
          x,
          y,
          homeX: x,
          homeY: y,
          vx: 0,
          vy: 0,
          size: r > 0.91 ? 2.1 + Math.random() * 1.8 : 0.9 + Math.random() * 1.5,
          baseAlpha: 0.45 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.055,
          color,
          isStar: r > 0.93,
          cleared: 0,
        });
      }
    };

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const disperseAt = (x: number, y: number, intensity = 1) => {
      if (!interactedRef.current) {
        interactedRef.current = true;
        onFirstInteract?.();
      }

      const trailCount = Math.min(10, Math.round(4 * intensity));
      for (let i = 0; i < trailCount; i++) {
        if (motes.length > 260) break;
        const a = Math.random() * Math.PI * 2;
        const sp = 0.7 + Math.random() * 2.5;
        motes.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.35,
          life: 0,
          maxLife: 24 + Math.random() * 22,
          size: 1.2 + Math.random() * 2.1,
          color: Math.random() > 0.35 ? '#D6B779' : '#F7F0E8',
        });
      }

      const radius = Math.min(width, height) < 520 ? 105 : 135;
      const radSq = radius * radius;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - x;
        const dy = p.y - y;
        const dSq = dx * dx + dy * dy;
        if (dSq < radSq) {
          const dist = Math.sqrt(dSq) || 1;
          const factor = 1 - dist / radius;
          const swirl = Math.atan2(dy, dx) + 0.32;
          const force = factor * 6.5 * intensity;
          p.vx += Math.cos(swirl) * force + (Math.random() - 0.5) * 1.4;
          p.vy += Math.sin(swirl) * force - 0.5;
          p.cleared = Math.min(1, p.cleared + 0.22 * factor * intensity);
        }
      }

      if (!completedRef.current) {
        progressRef.current = Math.min(100, progressRef.current + 1.85 * intensity);
        setProgress(Math.round(progressRef.current));
        if (progressRef.current >= 100) {
          triggerReveal();
        }
      }
    };

    const handlePointer = (clientX: number, clientY: number, isTap: boolean) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const prev = pointerRef.current;
      const moved = prev.prevX > -500 ? Math.hypot(x - prev.prevX, y - prev.prevY) : 14;
      pointerRef.current = { x, y, prevX: x, prevY: y, active: true };
      const intensity = isTap ? 2.4 : Math.min(1.9, Math.max(0.55, moved / 16));
      disperseAt(x, y, intensity);
    };

    const onMouseMove = (e: MouseEvent) => handlePointer(e.clientX, e.clientY, false);
    const onMouseDown = (e: MouseEvent) => handlePointer(e.clientX, e.clientY, true);
    const onTouchStart = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        handlePointer(e.touches[i].clientX, e.touches[i].clientY, true);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        handlePointer(e.touches[i].clientX, e.touches[i].clientY, false);
      }
    };
    const onLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.prevX = -999;
      pointerRef.current.prevY = -999;
    };

    canvas.addEventListener('mousemove', onMouseMove, { passive: true });
    canvas.addEventListener('mousedown', onMouseDown, { passive: true });
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    let tick = 0;

    const drawStar = (x: number, y: number, r: number, color: string, alpha: number) => {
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
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Blow-to-reveal physics when Web Audio breath is detected
      const blow = micListeningRef.current ? blowLevelRef.current : 0;
      if (blow > 0.08 && !completedRef.current) {
        if (!interactedRef.current) {
          interactedRef.current = true;
          onFirstInteract?.();
        }
        const originX = width * 0.5;
        const originY = height * 0.72;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const angle = Math.atan2(p.y - originY, p.x - originX);
          const wind = (1.6 + Math.random() * 2.4) * blow;
          p.vx += Math.cos(angle) * wind + (Math.random() - 0.5) * 1.2;
          p.vy += Math.sin(angle) * wind - 1.1 * blow;
          p.cleared = Math.min(1, p.cleared + 0.032 * blow);
        }

        // Spawn golden breath sparkles
        if (motes.length < 240 && Math.random() < 0.75) {
          motes.push({
            x: originX + (Math.random() - 0.5) * width * 0.55,
            y: originY + (Math.random() - 0.5) * 90,
            vx: (Math.random() - 0.5) * 3.5,
            vy: -2.2 - Math.random() * 3.8,
            life: 0,
            maxLife: 28 + Math.random() * 20,
            size: 1.4 + Math.random() * 2.1,
            color: Math.random() > 0.35 ? '#D6B779' : '#F7F0E8',
          });
        }

        progressRef.current = Math.min(100, progressRef.current + blow * 2.45);
        setProgress(Math.round(progressRef.current));
        if (progressRef.current >= 100) {
          triggerReveal();
        }
      }

      // Soft warm spotlight following pointer
      if (pointerRef.current.active && pointerRef.current.x > 0) {
        const g = ctx.createRadialGradient(
          pointerRef.current.x,
          pointerRef.current.y,
          4,
          pointerRef.current.x,
          pointerRef.current.y,
          130
        );
        g.addColorStop(0, 'rgba(214, 183, 121, 0.25)');
        g.addColorStop(0.55, 'rgba(158, 16, 43, 0.14)');
        g.addColorStop(1, 'rgba(18, 13, 16, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      const isOpening = completedRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (isOpening) {
          const angle = Math.atan2(p.y - height * 0.5, p.x - width * 0.5);
          p.vx += Math.cos(angle) * 0.5 + (Math.random() - 0.5) * 0.4;
          p.vy += Math.sin(angle) * 0.5 - 0.2;
          p.x += p.vx;
          p.y += p.vy;
          p.cleared = Math.min(1, p.cleared + 0.04);
        } else {
          p.vx *= 0.92;
          p.vy *= 0.92;
          const spring = 0.014 * (1 - p.cleared * 0.85);
          p.vx += (p.homeX - p.x) * spring;
          p.vy += (p.homeY - p.y) * spring;
          p.x += p.vx;
          p.y += p.vy;
          p.cleared = Math.max(0, p.cleared - 0.0008);
        }

        const twinkle = 0.52 + 0.48 * Math.sin(tick * p.speed + p.phase);
        const maskOpacity = isOpening ? Math.max(0, 1 - p.cleared * 1.15) : 1 - p.cleared * 0.72;
        const alpha = Math.max(0, Math.min(1, p.baseAlpha * twinkle * maskOpacity));
        if (alpha <= 0.02) continue;

        if (p.isStar && twinkle > 0.72) {
          drawStar(p.x, p.y, p.size, p.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.life += 1;
        if (m.life >= m.maxLife) {
          motes.splice(i, 1);
          continue;
        }
        m.x += m.vx;
        m.y += m.vy;
        m.vx *= 0.96;
        m.vy *= 0.96;
        const lifeRatio = 1 - m.life / m.maxLife;
        drawStar(m.x, m.y, m.size * lifeRatio, m.color, lifeRatio * 0.92);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [onFirstInteract, triggerReveal]);

  return {
    canvasRef,
    progress,
    unlocking,
    triggerReveal,
  };
}
