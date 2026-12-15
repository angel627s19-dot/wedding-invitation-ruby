import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { weddingData } from '../../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

export function WeddingTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (trackRef.current) {
        gsap.fromTo(
          trackRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 80%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.fromTo(
        '.evening-row',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="the-evening"
      ref={sectionRef}
      aria-label="The Evening Programme"
      className="relative bg-[#160206]"
    >
      {/* Top Scalloped White Lace Trim sitting above the pearl paper */}
      <div className="lace-edge-top" aria-hidden="true" />

      <div className="section-pearl relative z-10">
        <div className="mx-auto max-w-[360px] py-16 sm:py-24 px-5 text-center">
        <h2 className="font-script text-[54px] sm:text-[62px] text-[#9E102B] leading-none">
          The evening
        </h2>
        <p className="mt-1.5 font-editorial text-base sm:text-lg italic text-[#3B0710]/85">
          {weddingData.screen05Evening.subheading}
        </p>

        {/* Minimalist 2-Column Vertical Timeline matching Screenshot 7 */}
        <div className="relative mx-auto mt-10 max-w-[320px] text-left">
          <div
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-[78px] w-px bg-[#9E102B]/20"
          />
          <div
            ref={trackRef}
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-[78px] w-px origin-top bg-gradient-to-b from-[#D6B779] to-[#9E102B]"
          />

          <div className="space-y-8">
            {weddingData.screen05Evening.events.map((ev) => (
              <div
                key={ev.id}
                className="evening-row grid grid-cols-[64px_1fr] gap-7 items-baseline"
              >
                <span className="font-title text-[22px] text-[#9E102B] tracking-wide text-right">
                  {ev.time.replace(/\s*(AM|PM)$/i, '')}
                </span>

                <div>
                  <h3 className="font-script text-[36px] text-[#3B0710] leading-[0.95]">
                    {ev.title}
                  </h3>
                  <p className="mt-1 font-editorial text-[15px] leading-snug text-[#3B0710]/80">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Bottom Scalloped White Lace Trim */}
      <div className="lace-edge-bottom" aria-hidden="true" />
    </section>
  );
}
