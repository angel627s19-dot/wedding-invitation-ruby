import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../../data/weddingData';
import { AmbientParticles } from '../AmbientParticles';

interface InvitationRevealProps {
  active: boolean;
}

export function InvitationReveal({ active }: InvitationRevealProps) {
  const [opened, setOpened] = useState(false);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLImageElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setOpened(true);
      if (leftCurtainRef.current) leftCurtainRef.current.style.transform = 'translateX(-84%)';
      if (rightCurtainRef.current) rightCurtainRef.current.style.transform = 'translateX(84%)';
      if (veilRef.current) veilRef.current.style.opacity = '0';
      if (stageRef.current) stageRef.current.style.opacity = '1';
      return;
    }

    const tl = gsap.timeline({
      onStart: () => {
        setTimeout(() => setOpened(true), 180);
      },
    });

    // Stage 1: Dissolve residual ruby shimmer veil
    if (veilRef.current) {
      tl.fromTo(
        veilRef.current,
        { opacity: 0.72 },
        { opacity: 0, duration: 1.25, ease: 'power2.out' },
        0
      );
    }

    // Stage 2: Velvet curtains sweep smoothly apart
    if (leftCurtainRef.current && rightCurtainRef.current) {
      tl.fromTo(
        leftCurtainRef.current,
        { x: '0%' },
        { x: '-84%', duration: 2.3, ease: 'power3.inOut' },
        0.12
      ).fromTo(
        rightCurtainRef.current,
        { x: '0%' },
        { x: '84%', duration: 2.3, ease: 'power3.inOut' },
        0.12
      );
    }

    // Stage 3: Diagonal rose-gold spotlight beam sweeps & brightens across stage
    if (beamRef.current) {
      tl.fromTo(
        beamRef.current,
        { opacity: 0, rotate: -10, scale: 0.85 },
        { opacity: 0.8, rotate: 0, scale: 1, duration: 2.0, ease: 'power2.out' },
        0.35
      ).to(beamRef.current, { opacity: 0.24, duration: 1.6, ease: 'power1.out' }, 2.6);
    }

    // Stage 4: Spinning luminous stage floor ring during the waltz twirl
    if (ringRef.current) {
      tl.fromTo(
        ringRef.current,
        { opacity: 0, scale: 0.78, rotate: 0 },
        { opacity: 0.9, scale: 1, rotate: 180, duration: 2.6, ease: 'power2.out' },
        0.4
      ).to(ringRef.current, { opacity: 0, duration: 1.1, ease: 'power1.out' }, 2.9);
    }

    // Stage 5: Reveal final rose-gold embrace (film-ruby-last.jpg) with smooth camera push-in
    if (stageRef.current) {
      tl.fromTo(
        stageRef.current,
        { opacity: 0, scale: 1.08, filter: 'brightness(0.75) blur(2px)' },
        {
          opacity: 1,
          scale: 1.0,
          filter: 'brightness(1) blur(0px)',
          duration: 2.2,
          ease: 'power2.out',
        },
        0.55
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
      className="relative flex min-h-[100dvh] w-full items-stretch justify-center overflow-hidden bg-[#160206]"
    >
      {/* Desktop ambient blurred flanking stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block bg-cover bg-center scale-110 blur-[28px] brightness-[0.38] saturate-125"
        style={{ backgroundImage: `url(${weddingData.assets.coupleSpotlight})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 22%, rgba(16, 2, 5, 0.9) 78%)',
        }}
      />

      {/* Centered Theatrical Spotlight Column */}
      <div
        className="relative flex min-h-[100dvh] w-full md:w-[clamp(340px,56.25vh,430px)] flex-col items-center justify-start overflow-hidden bg-[#120408]"
        style={{ boxShadow: '0 0 90px 32px rgba(14, 1, 4, 0.92)' }}
      >
        {/* Stage Image (film-ruby-last.jpg) settling into embrace */}
        <img
          ref={stageRef}
          src={weddingData.assets.coupleSpotlight}
          alt={`${weddingData.couple.brideFirstName} and ${weddingData.couple.groomFirstName}`}
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />

        {/* Spinning Luminous Floor Pedestal Ring during Twirl Beat */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[5%] flex justify-center"
          style={{ perspective: '680px' }}
        >
          <div
            ref={ringRef}
            className="h-56 w-56 sm:h-64 sm:w-64 rounded-full"
            style={{
              transform: 'rotateX(74deg)',
              background:
                'conic-gradient(from 0deg, rgba(243,220,174,0.85) 0deg, rgba(201,148,145,0.2) 95deg, rgba(247,240,232,0.9) 180deg, rgba(201,148,145,0.15) 280deg, rgba(243,220,174,0.85) 360deg)',
              maskImage: 'radial-gradient(circle, transparent 62%, black 66%, black 70%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(circle, transparent 62%, black 66%, black 70%, transparent 75%)',
              filter: 'blur(1.5px)',
            }}
          />
        </div>

        {/* Dynamic Diagonal Rose-Gold Spotlight Sweep */}
        <div
          ref={beamRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-24 h-[120%] w-[140%] origin-top-left"
          style={{
            background:
              'conic-gradient(from 132deg at 18% 8%, transparent 0deg, rgba(247, 240, 232, 0.06) 10deg, rgba(201, 148, 145, 0.28) 20deg, rgba(243, 220, 174, 0.24) 26deg, transparent 42deg)',
            filter: 'blur(14px)',
          }}
        />

        {/* Floating Golden & Rose Dust Motes inside the Spotlight */}
        <AmbientParticles density={30} />

        {/* Upper Dark Stage Mask for crisp typography contrast above the couple */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(18, 4, 8, 0.85) 0%, rgba(18, 4, 8, 0.5) 30%, rgba(18, 4, 8, 0.14) 55%, rgba(18, 4, 8, 0.05) 82%, rgba(18, 4, 8, 0.85) 100%)',
          }}
        />

        {/* Residual Ruby Glitter Shimmer Veil Dissolving Away */}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-cover bg-center mix-blend-screen"
          style={{ backgroundImage: `url(${weddingData.assets.rubyGlitter})` }}
        />

        {/* Left & Right Velvet Curtains Parting Smoothly */}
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

        {/* Overlaid Editorial Typography sitting cleanly in upper spotlight mist */}
        <div className="relative z-20 flex w-full flex-col items-center px-3 pt-[6.5svh] pb-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={opened ? { opacity: 0.94, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="font-editorial text-[18px] sm:text-[19px] italic text-[#F7F0E8] drop-shadow-[0_2px_12px_rgba(0,0,0,0.92)]"
          >
            Together with their families
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, clipPath: 'inset(-30% 100% -40% 0)' }}
            animate={
              opened
                ? { opacity: 1, clipPath: 'inset(-30% -8% -40% -8%)' }
                : { opacity: 0, clipPath: 'inset(-30% 100% -40% 0)' }
            }
            transition={{ duration: 1.35, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-script text-[clamp(74px,21vw,112px)] md:text-[clamp(80px,13svh,114px)] text-[#FFF6EE] leading-[0.82] [text-shadow:0_0_24px_rgba(255,170,150,0.35),0_6px_30px_rgba(20,0,4,0.8)]"
          >
            {weddingData.couple.brideFirstName}
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, scale: 0.65 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.65 }}
            transition={{ duration: 0.85, delay: 1.15 }}
            className="my-1 font-editorial italic font-medium text-[clamp(36px,10.5vw,56px)] md:text-[clamp(40px,6.5svh,56px)] leading-none text-[#F3DCAE] drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)]"
          >
            &amp;
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, clipPath: 'inset(-30% 100% -40% 0)' }}
            animate={
              opened
                ? { opacity: 1, clipPath: 'inset(-30% -8% -40% -8%)' }
                : { opacity: 0, clipPath: 'inset(-30% 100% -40% 0)' }
            }
            transition={{ duration: 1.35, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-[clamp(74px,21vw,112px)] md:text-[clamp(80px,13svh,114px)] text-[#FFF6EE] leading-[0.82] [text-shadow:0_0_24px_rgba(255,170,150,0.35),0_6px_30px_rgba(20,0,4,0.8)]"
          >
            {weddingData.couple.groomFirstName}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={opened ? { opacity: 0.94, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1.0, delay: 2.0 }}
            className="mt-5 sm:mt-6 font-editorial text-[18px] sm:text-[19px] italic text-[#F7F0E8] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
          >
            {weddingData.screen02Reveal.inviteLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 1.0, delay: 2.3 }}
            className="mt-4 sm:mt-5 flex flex-col items-center gap-2"
          >
            <p className="font-title text-[19px] sm:text-[21px] tracking-[0.32em] pl-[0.32em] leading-none text-[#F3DCAE] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              12 06 2027
            </p>
            <p className="font-editorial text-[17px] sm:text-[18px] italic leading-[1.35] text-[#F7F0E8]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              {weddingData.screen02Reveal.venueShort}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
