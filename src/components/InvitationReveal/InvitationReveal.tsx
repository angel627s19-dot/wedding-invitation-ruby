import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../../data/weddingData';

interface InvitationRevealProps {
  active: boolean;
}

export function InvitationReveal({ active }: InvitationRevealProps) {
  const [opened, setOpened] = useState(false);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setOpened(true);
      if (leftCurtainRef.current) leftCurtainRef.current.style.transform = 'translateX(-72%)';
      if (rightCurtainRef.current) rightCurtainRef.current.style.transform = 'translateX(72%)';
      return;
    }

    const tl = gsap.timeline({
      onStart: () => {
        setTimeout(() => setOpened(true), 180);
      },
    });

    if (leftCurtainRef.current && rightCurtainRef.current) {
      tl.to(leftCurtainRef.current, { x: '-74%', duration: 2.2, ease: 'power3.inOut' }, 0.15).to(
        rightCurtainRef.current,
        { x: '74%', duration: 2.2, ease: 'power3.inOut' },
        0.15
      );
    }

    return () => {
      tl.kill();
    };
  }, [active]);

  return (
    <section
      id="invitation-reveal"
      aria-label="Cinematic Invitation Reveal"
      className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#160206]"
    >
      {/* Desktop ambient blurred flanking curtains */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block bg-cover bg-center scale-110 blur-[28px] brightness-[0.4] saturate-125"
        style={{ backgroundImage: `url(${weddingData.assets.velvetCurtain})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 22%, rgba(16, 2, 5, 0.9) 78%)',
        }}
      />

      {/* Centered Theatrical Spotlight Column (edge-to-edge on mobile, safe width on Duo/Tablet/Desktop) */}
      <div
        className="relative flex h-full w-full md:w-[clamp(340px,56.25vh,430px)] flex-col items-center justify-start overflow-hidden bg-[#120408]"
        style={{ boxShadow: '0 0 90px 32px rgba(14, 1, 4, 0.92)' }}
      >
        {/* Couple Spotlight Positioned Cleanly in Lower Stage so Typography Never Collides with Faces */}
        <motion.img
          src={weddingData.assets.coupleSpotlight}
          alt={`${weddingData.couple.brideFirstName} and ${weddingData.couple.groomFirstName}`}
          initial={{ scale: 1.08 }}
          animate={opened ? { scale: 1.0 } : { scale: 1.08 }}
          transition={{ duration: 4.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-0 h-[68%] w-full object-cover object-top"
        />

        {/* Upper Dark Stage Mask & Soft Seamless Blend Over Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, #120408 0%, #120408 26%, rgba(18, 4, 8, 0.78) 44%, rgba(18, 4, 8, 0.16) 66%, rgba(18, 4, 8, 0.85) 100%)',
          }}
        />

        {/* Left & Right Velvet Curtains */}
        <div
          ref={leftCurtainRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden"
        >
          <div
            className="h-full w-full bg-cover bg-right"
            style={{ backgroundImage: `url(${weddingData.assets.velvetCurtain})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120205]/55 via-transparent to-[#120205]/45" />
        </div>

        <div
          ref={rightCurtainRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden"
        >
          <div
            className="h-full w-full bg-cover bg-left"
            style={{ backgroundImage: `url(${weddingData.assets.velvetCurtain})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#120205]/55 via-transparent to-[#120205]/45" />
        </div>

        {/* Overlaid Editorial Typography sitting cleanly above the couple */}
        <div className="relative z-20 flex w-full flex-col items-center px-6 pt-8 sm:pt-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={opened ? { opacity: 0.95, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="font-editorial text-base sm:text-lg italic text-[#F7F0E8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
          >
            Together with their families
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, clipPath: 'inset(-25% 100% -25% 0)' }}
            animate={
              opened
                ? { opacity: 1, clipPath: 'inset(-25% 0% -25% 0)' }
                : { opacity: 0, clipPath: 'inset(-25% 100% -25% 0)' }
            }
            transition={{ duration: 1.35, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pt-2 font-script text-[54px] sm:text-[68px] md:text-[74px] text-[#F7F0E8] leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            {weddingData.couple.brideFirstName}
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.85, delay: 1.15 }}
            className="-my-1 font-editorial italic text-2xl sm:text-3xl text-[#F3DCAE] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          >
            &amp;
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, clipPath: 'inset(-25% 100% -25% 0)' }}
            animate={
              opened
                ? { opacity: 1, clipPath: 'inset(-25% 0% -25% 0)' }
                : { opacity: 0, clipPath: 'inset(-25% 100% -25% 0)' }
            }
            transition={{ duration: 1.35, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="pt-2 font-script text-[54px] sm:text-[68px] md:text-[74px] text-[#F7F0E8] leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            {weddingData.couple.groomFirstName}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={opened ? { opacity: 0.92, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 1.0, delay: 2.0 }}
            className="mt-2.5 font-editorial text-sm sm:text-base italic text-[#F7F0E8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
          >
            {weddingData.screen02Reveal.inviteLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 1.0, delay: 2.3 }}
            className="mt-2.5 flex flex-col items-center gap-0.5"
          >
            <p className="font-title text-base sm:text-lg tracking-[0.34em] pl-[0.34em] text-[#F3DCAE] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              12 06 2027
            </p>
            <p className="font-editorial text-xs sm:text-sm italic text-[#F7F0E8]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              {weddingData.screen02Reveal.venueShort}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
