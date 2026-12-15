import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { weddingData } from '../../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

export function WeddingMessage() {
  const sectionRef = useRef<HTMLElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.current || !noteRef.current) return;
    if (reducedMotion) {
      gsap.set(noteRef.current, { y: -84 });
      return;
    }

    // Scrub letter smoothly upward out of the envelope as the guest scrolls slightly lower
    const ctx = gsap.context(() => {
      gsap.fromTo(
        noteRef.current,
        { y: 46 },
        {
          y: -86,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'center 46%',
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="wedding-message"
      ref={sectionRef}
      aria-label="Wedding Invitation Message"
      className="section-silk relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 px-5"
    >
      <div className="relative z-10 mx-auto flex max-w-[330px] sm:max-w-[360px] flex-col items-center">
        <div className="relative w-full aspect-[896/997]">
          {/* Base Bordeaux Lace Envelope Image */}
          <img
            src={weddingData.assets.bordeauxEnvelope}
            alt="Bordeaux floral lace wedding envelope"
            className="pointer-events-none relative z-0 h-full w-full object-contain drop-shadow-[0_24px_50px_rgba(0,0,0,0.72)]"
          />

          {/* V-Pocket Clip Mask matching the front lace V-cut of envelope-bordeaux.webp */}
          <div
            className="absolute inset-x-[19.8%] top-[12.6%] bottom-[37.5%] z-10 overflow-visible"
            style={{
              clipPath: 'polygon(-14% -160%, 114% -160%, 114% 63%, 50% 100%, -14% 63%)',
            }}
          >
            {/* Cream Paper Letter Card popping out of the envelope on scroll */}
            <div
              ref={noteRef}
              className="ruby-paper-card relative mx-auto w-full rounded-[2px] px-4 sm:px-5 pt-6 pb-20 text-center"
            >
              <div className="pointer-events-none absolute inset-[6px] border border-[#9E102B]/30" />

              <img
                src={weddingData.assets.pearlPin}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 h-7 w-7 object-contain drop-shadow-[0_4px_8px_rgba(18,13,16,0.45)]"
              />

              <h2 className="relative z-10 font-script text-[30px] sm:text-[35px] text-[#9E102B] leading-[1.04]">
                {weddingData.screen03Message.heading}
              </h2>

              <p className="relative z-10 mt-2.5 font-editorial text-[13px] sm:text-[14px] leading-snug text-[#3B0710]/90">
                We would love to celebrate this day with you.
              </p>

              <p className="relative z-10 mt-3.5 font-script text-[28px] sm:text-[32px] text-[#9E102B] leading-[1.04]">
                {weddingData.couple.brideFirstName} &amp; {weddingData.couple.groomFirstName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
