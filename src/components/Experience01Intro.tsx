import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

interface Experience01IntroProps {
  onComplete: () => void;
}

export function Experience01Intro({ onComplete }: Experience01IntroProps) {
  const [phase, setPhase] = useState<'glow' | 'line1' | 'line2' | 'exit'>('glow');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPhase('line2');
      const fastTimer = setTimeout(onComplete, 1800);
      return () => clearTimeout(fastTimer);
    }

    const t1 = setTimeout(() => setPhase('line1'), 650);
    const t2 = setTimeout(() => setPhase('line2'), 2800);
    const t3 = setTimeout(() => setPhase('exit'), 5200);
    const t4 = setTimeout(onComplete, 6000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <motion.section
      aria-label="Cinematic Introduction"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#100C0C] px-6 text-center"
    >
      {/* Slowly emerging velvet backdrop */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.42, scale: 1 }}
        transition={{ duration: 3.4, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetBackdrop})` }}
      />

      {/* Deep burgundy gradient atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(121, 14, 28, 0.42) 0%, rgba(69, 7, 15, 0.82) 48%, rgba(16, 12, 12, 0.98) 100%)',
        }}
      />

      {/* Subtle golden light bloom */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.65, 0.45], scale: [0.6, 1.15, 1] }}
        transition={{ duration: 3.8, ease: 'easeOut' }}
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 183, 122, 0.35) 0%, rgba(162, 13, 37, 0.14) 55%, transparent 75%)',
        }}
      />

      {/* Subtle curtain shadows on edges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ duration: 2.5 }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-cover bg-right opacity-40 mix-blend-multiply"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetCurtain})` }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ duration: 2.5 }}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-cover bg-left opacity-40 mix-blend-multiply"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetCurtain})` }}
      />

      {/* Cinematic copy */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <motion.span
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 0.7, letterSpacing: '0.36em' }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="mb-8 font-display text-[10px] sm:text-xs text-[#D6B77A] uppercase"
        >
          {weddingConfig.couple.monogram}
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={
            phase === 'line1' || phase === 'line2' || phase === 'exit'
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 14, filter: 'blur(6px)' }
          }
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-2xl sm:text-3xl md:text-4xl font-light italic tracking-wide text-[#F5EBDD] leading-relaxed"
        >
          “{weddingConfig.intro.lineOne}”
        </motion.p>

        {/* Decorative golden line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            phase === 'line1' || phase === 'line2' || phase === 'exit'
              ? { scaleX: 1, opacity: 1 }
              : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="my-7 h-px w-36 origin-center bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={
            phase === 'line2' || phase === 'exit'
              ? { opacity: 0.95, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 14, filter: 'blur(6px)' }
          }
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-xl sm:text-2xl md:text-3xl font-normal tracking-wide text-[#D6B77A] leading-relaxed"
        >
          {weddingConfig.intro.lineTwo}
        </motion.p>
      </div>

      {/* Skip Intro */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 rounded-full border border-[#D6B77A]/35 bg-[#100C0C]/55 px-4 py-2 font-sans-clean text-[11px] tracking-[0.22em] text-[#F5EBDD]/80 uppercase backdrop-blur-md transition-all hover:border-[#D6B77A] hover:text-[#D6B77A]"
      >
        {weddingConfig.intro.skipLabel} →
      </button>
    </motion.section>
  );
}
