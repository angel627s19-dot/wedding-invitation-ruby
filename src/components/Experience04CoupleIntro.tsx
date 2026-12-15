import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { AmbientParticles } from './AmbientParticles';

gsap.registerPlugin(ScrollTrigger);

export function Experience04CoupleIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.25, y: 28 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (textColRef.current) {
        gsap.fromTo(
          textColRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textColRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="couple"
      ref={sectionRef}
      aria-label="Couple Introduction"
      className="relative overflow-hidden bg-[#100C0C] py-24 sm:py-32 px-5 sm:px-8"
    >
      {/* Flowing velvet & crimson atmospheric backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${weddingConfig.assets.silkBackdrop})` }}
      />
      <div className="pointer-events-none absolute inset-0 velvet-vignette opacity-85" />
      <AmbientParticles density={18} />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-14 sm:mb-20 flex flex-col items-center text-center">
          <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
            {weddingConfig.coupleSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
            {weddingConfig.coupleSection.heading}
          </h2>
          <div className="mt-5 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Couple Portrait */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              ref={imageWrapRef}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#D6B77A]/35 p-2.5 luxury-card-surface"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl">
                <img
                  src={weddingConfig.assets.coupleEditorial}
                  alt={`${weddingConfig.couple.brideFullName} and ${weddingConfig.couple.groomFullName}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#D6B77A]/20" />
            </div>
          </div>

          {/* Bride & Groom Editorial Profiles */}
          <div ref={textColRef} className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="font-script text-3xl sm:text-4xl text-[#D6B77A] leading-snug">
              “{weddingConfig.coupleSection.quote}”
            </p>

            {/* The Bride */}
            <div className="mt-10 w-full">
              <span className="font-sans-clean text-[10px] tracking-[0.36em] text-[#C58F83] uppercase">
                {weddingConfig.couple.brideTitle}
              </span>
              <h3 className="mt-2 gold-foil-text font-display text-2xl sm:text-4xl tracking-[0.14em] uppercase">
                {weddingConfig.couple.brideFullName}
              </h3>
              <p className="mt-3 max-w-lg font-editorial text-lg leading-relaxed text-[#F5EBDD]/80">
                {weddingConfig.couple.brideBio}
              </p>
            </div>

            {/* Thin Champagne-Gold Divider with Ampersand */}
            <div className="my-8 flex w-full max-w-md items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D6B77A]/60 to-[#D6B77A]/20" />
              <span className="font-script text-4xl text-[#D6B77A]">&amp;</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D6B77A]/60 to-[#D6B77A]/20" />
            </div>

            {/* The Groom */}
            <div className="w-full">
              <span className="font-sans-clean text-[10px] tracking-[0.36em] text-[#C58F83] uppercase">
                {weddingConfig.couple.groomTitle}
              </span>
              <h3 className="mt-2 gold-foil-text font-display text-2xl sm:text-4xl tracking-[0.14em] uppercase">
                {weddingConfig.couple.groomFullName}
              </h3>
              <p className="mt-3 max-w-lg font-editorial text-lg leading-relaxed text-[#F5EBDD]/80">
                {weddingConfig.couple.groomBio}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
