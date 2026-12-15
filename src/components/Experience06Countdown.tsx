import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, passed: false };
}

export function Experience06Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(weddingConfig.countdown.targetIsoDate)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(computeTimeLeft(weddingConfig.countdown.targetIsoDate));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="relative overflow-hidden bg-[#45070F] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetBackdrop})` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(162, 13, 37, 0.25) 0%, rgba(69, 7, 15, 0.85) 58%, rgba(16, 12, 12, 0.98) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
          {weddingConfig.countdown.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
          {weddingConfig.countdown.heading}
        </h2>
        <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />

        {timeLeft.passed ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="luxury-glass-panel mx-auto mt-12 max-w-xl rounded-2xl px-8 py-10"
          >
            <p className="gold-foil-text font-script text-4xl sm:text-5xl">
              {weddingConfig.countdown.completedHeadline}
            </p>
            <p className="mt-4 font-editorial text-xl text-[#F5EBDD]/85">
              {weddingConfig.countdown.completedSubtext}
            </p>
          </motion.div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="luxury-glass-panel flex flex-col items-center justify-center rounded-2xl px-4 py-7 sm:py-9"
              >
                <div className="relative h-14 sm:h-16 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={unit.value}
                      initial={{ opacity: 0.35, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="gold-foil-text font-display text-4xl sm:text-5xl md:text-6xl font-normal tabular-nums tracking-wider"
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="my-2.5 h-px w-10 bg-[#D6B77A]/35" />
                <span className="font-sans-clean text-[10px] sm:text-xs tracking-[0.34em] text-[#F5EBDD]/75 uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
