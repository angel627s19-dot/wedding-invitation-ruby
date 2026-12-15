import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { AmbientParticles } from './AmbientParticles';

interface Experience03CurtainRevealProps {
  active: boolean;
}

export function Experience03CurtainReveal({ active }: Experience03CurtainRevealProps) {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setCurtainsOpen(true), 220);
    return () => clearTimeout(timer);
  }, [active]);

  const scrollToCouple = () => {
    document.getElementById('couple')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="curtain-reveal"
      ref={stageRef}
      aria-label="Cinematic Curtain Reveal"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#100C0C] px-4 pt-24 pb-16 sm:px-8 sm:py-24"
    >
      {/* Flowing dark burgundy silk foundation */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: `url(${weddingConfig.assets.silkBackdrop})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#100C0C]/85 via-[#45070F]/35 to-[#100C0C]" />

      {/* Center golden spotlight beam */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={curtainsOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
        transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 flex items-start justify-center"
      >
        <div className="spotlight-cone h-[88%] w-[680px] max-w-full" />
      </motion.div>

      <AmbientParticles density={34} />

      {/* Main editorial spotlight composition */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={curtainsOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 1.1, delay: 0.65 }}
          className="font-editorial text-sm sm:text-base italic tracking-[0.22em] text-[#F5EBDD]/85"
        >
          {weddingConfig.curtainReveal.familyLine}
        </motion.p>

        {/* Couple Names in flowing gold script & serif */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={curtainsOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 1.25, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 sm:mt-4"
        >
          <h2 className="gold-foil-text font-script text-5xl sm:text-7xl md:text-8xl leading-[1.15] drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)]">
            {weddingConfig.couple.brideFirstName} &amp; {weddingConfig.couple.groomFirstName}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={curtainsOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 1.1, delay: 1.1 }}
          className="mt-2 max-w-lg font-editorial text-base sm:text-lg tracking-wide text-[#F5EBDD]/85"
        >
          {weddingConfig.curtainReveal.invitationLine}
        </motion.p>

        {/* Spotlight Portrait Stage with smooth camera-like zoom */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={curtainsOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-7 sm:mt-9 w-full max-w-[330px] sm:max-w-[390px] overflow-hidden rounded-t-[190px] rounded-b-2xl border border-[#D6B77A]/40 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
        >
          <div className="aspect-[3/4] w-full overflow-hidden bg-[#100C0C]">
            <motion.img
              src={weddingConfig.assets.spotlightCouple}
              alt={`${weddingConfig.couple.brideFullName} and ${weddingConfig.couple.groomFullName}`}
              initial={{ scale: 1.16 }}
              animate={curtainsOpen ? { scale: 1.0 } : { scale: 1.16 }}
              transition={{ duration: 4.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover object-center"
            />
          </div>
          {/* Subtle inner golden rim & lower silk dissolve */}
          <div className="pointer-events-none absolute inset-0 rounded-t-[190px] rounded-b-2xl ring-1 ring-inset ring-[#D6B77A]/25" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#100C0C] via-[#100C0C]/60 to-transparent" />
        </motion.div>

        {/* Date & Estate stamp */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={curtainsOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 1.1, delay: 1.35 }}
          className="mt-7 flex flex-col items-center gap-1.5"
        >
          <p className="font-display text-lg sm:text-xl tracking-[0.3em] text-[#D6B77A]">
            {weddingConfig.curtainReveal.dateLabel}
          </p>
          <p className="font-sans-clean text-xs tracking-[0.26em] text-[#F5EBDD]/70 uppercase">
            {weddingConfig.curtainReveal.locationLabel}
          </p>
        </motion.div>

        {/* Scroll cue */}
        <motion.button
          type="button"
          onClick={scrollToCouple}
          initial={{ opacity: 0 }}
          animate={curtainsOpen ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-8 flex flex-col items-center gap-2 text-[#D6B77A]/85 transition-colors hover:text-[#D6B77A]"
        >
          <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase">
            {weddingConfig.curtainReveal.scrollCue}
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </div>

      {/* Left & Right Velvet Curtains Sweeping Apart */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={curtainsOpen ? { x: '-102%' } : { x: '0%' }}
        transition={{ duration: 2.0, ease: [0.65, 0, 0.35, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden shadow-[24px_0_70px_rgba(0,0,0,0.95)]"
      >
        <div
          className="h-full w-full bg-cover bg-right"
          style={{ backgroundImage: `url(${weddingConfig.assets.velvetCurtain})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100C0C]/65 via-transparent to-[#100C0C]/55" />
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#D6B77A]/20 via-[#D6B77A]/70 to-[#D6B77A]/20" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={curtainsOpen ? { x: '102%' } : { x: '0%' }}
        transition={{ duration: 2.0, ease: [0.65, 0, 0.35, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden shadow-[-24px_0_70px_rgba(0,0,0,0.95)]"
      >
        <div
          className="h-full w-full bg-cover bg-left"
          style={{ backgroundImage: `url(${weddingConfig.assets.velvetCurtain})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#100C0C]/65 via-transparent to-[#100C0C]/55" />
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#D6B77A]/20 via-[#D6B77A]/70 to-[#D6B77A]/20" />
      </motion.div>
    </section>
  );
}
