import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { AmbientParticles } from './AmbientParticles';

gsap.registerPlugin(ScrollTrigger);

interface Experience11ClosingProps {
  onReplay: () => void;
}

export function Experience11Closing({ onReplay }: Experience11ClosingProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.closing-reveal',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.15,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      aria-label="Final Wedding Message"
      className="relative overflow-hidden bg-[#100C0C] py-28 sm:py-36 px-5 sm:px-8 text-center"
    >
      {/* Flowing velvet & silk backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${weddingConfig.assets.silkBackdrop})` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(162, 13, 37, 0.28) 0%, rgba(69, 7, 15, 0.72) 48%, rgba(16, 12, 12, 0.98) 100%)',
        }}
      />

      <AmbientParticles density={32} />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Framed couple keepsake portrait */}
        <div className="closing-reveal relative mb-10 w-52 sm:w-64 overflow-hidden rounded-t-full rounded-b-2xl border border-[#D6B77A]/45 p-2 luxury-card-surface shadow-[0_24px_75px_rgba(0,0,0,0.85)]">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-xl">
            <img
              src={weddingConfig.assets.spotlightCouple}
              alt={`${weddingConfig.couple.brideFirstName} and ${weddingConfig.couple.groomFirstName}`}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#100C0C]/80 to-transparent" />
        </div>

        <p className="closing-reveal font-editorial text-2xl sm:text-4xl font-light italic leading-relaxed text-[#F5EBDD]">
          “{weddingConfig.closing.headline}”
        </p>

        <p className="closing-reveal mt-4 font-editorial text-lg sm:text-xl tracking-wide text-[#D6B77A]">
          {weddingConfig.closing.subtext}
        </p>

        <div className="closing-reveal my-8 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A]/70 to-transparent" />

        <span className="closing-reveal font-sans-clean text-[11px] tracking-[0.38em] text-[#C58F83] uppercase">
          {weddingConfig.closing.signOff}
        </span>

        <p className="closing-reveal mt-3 gold-foil-text font-script text-5xl sm:text-6xl leading-tight">
          {weddingConfig.couple.brideFirstName} &amp; {weddingConfig.couple.groomFirstName}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="closing-reveal mt-10 inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/35 bg-[#100C0C]/65 px-5 py-2.5 font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase backdrop-blur-md transition-all hover:border-[#D6B77A] hover:bg-[#D6B77A]/15"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{weddingConfig.closing.replayLabel}</span>
        </button>

        <p className="mt-14 font-sans-clean text-[10px] tracking-[0.34em] text-[#F5EBDD]/35 uppercase">
          {weddingConfig.brandSignature} · {weddingConfig.couple.hashtag}
        </p>
      </div>
    </footer>
  );
}
