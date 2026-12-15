import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { weddingConfig } from '../config/weddingConfig';

gsap.registerPlugin(ScrollTrigger);

export function Experience07OurStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.story-milestone').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="Our Story Timeline"
      className="relative overflow-hidden bg-[#100C0C] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${weddingConfig.assets.silkBackdrop})` }}
      />
      <div className="pointer-events-none absolute inset-0 velvet-vignette opacity-80" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-16 sm:mb-20 flex flex-col items-center text-center">
          <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
            {weddingConfig.story.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
            {weddingConfig.story.heading}
          </h2>
          <p className="mt-4 max-w-xl font-editorial text-lg italic text-[#F5EBDD]/75">
            {weddingConfig.story.subheading}
          </p>
          <div className="mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Base dim track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 lg:left-1/2 w-px -translate-x-1/2 bg-[#D6B77A]/15"
          />
          {/* Animated champagne-gold scroll line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 lg:left-1/2 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-[#D6B77A] via-[#C58F83] to-[#D6B77A]"
          />

          <div className="space-y-14 sm:space-y-20">
            {weddingConfig.story.milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <article
                  key={milestone.id}
                  className="story-milestone relative grid grid-cols-1 items-center gap-6 pl-12 lg:grid-cols-2 lg:gap-14 lg:pl-0"
                >
                  {/* Golden node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 lg:top-1/2 lg:left-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-20 flex h-4 w-4 items-center justify-center rounded-full border border-[#D6B77A] bg-[#45070F] shadow-[0_0_16px_rgba(214,183,122,0.75)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D6B77A]" />
                  </div>

                  {/* Photo column */}
                  <div className={isEven ? 'lg:pr-8' : 'lg:order-2 lg:pl-8'}>
                    <div className="overflow-hidden rounded-2xl border border-[#D6B77A]/35 p-2 luxury-card-surface">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                        <img
                          src={milestone.image}
                          alt={milestone.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative column */}
                  <div
                    className={`flex flex-col ${
                      isEven
                        ? 'lg:pl-8 lg:text-left lg:items-start'
                        : 'lg:order-1 lg:pr-8 lg:text-right lg:items-end'
                    }`}
                  >
                    <span className="font-sans-clean text-[10px] tracking-[0.36em] text-[#C58F83] uppercase">
                      {milestone.chapter} · {milestone.location}
                    </span>
                    <h3 className="mt-2 gold-foil-text font-display text-2xl sm:text-3xl tracking-[0.08em]">
                      {milestone.title}
                    </h3>
                    <p className="mt-1.5 font-sans-clean text-xs tracking-[0.24em] text-[#D6B77A]/90 uppercase">
                      {milestone.date}
                    </p>
                    <div className="my-4 h-px w-16 bg-[#D6B77A]/40" />
                    <p className="max-w-md font-editorial text-lg leading-relaxed text-[#F5EBDD]/82">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
