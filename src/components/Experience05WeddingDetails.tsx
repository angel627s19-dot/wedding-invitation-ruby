import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Sparkles, Wine } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { weddingConfig, type EventDetail } from '../config/weddingConfig';

gsap.registerPlugin(ScrollTrigger);

function FloralCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`h-12 w-12 text-[#D6B77A]/55 ${className}`}
    >
      <path
        d="M6 58C6 30 20 14 58 6C42 18 32 30 28 48C26 34 18 24 6 58Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M16 42C22 30 32 22 46 18"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

function EventInvitationCard({ event }: { event: EventDetail }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="event-card luxury-card-surface group relative overflow-hidden rounded-2xl border border-[#D6B77A]/40 p-7 sm:p-10 transition-transform duration-300 ease-out"
    >
      {/* Double-inset invitation border */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D6B77A]/20" />
      <FloralCorner className="pointer-events-none absolute top-3 left-3 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
      <FloralCorner className="pointer-events-none absolute bottom-3 right-3 rotate-180 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B77A]/45 bg-[#45070F]/70 text-[#D6B77A] shadow-[0_0_24px_rgba(214,183,122,0.2)]">
          {event.icon === 'ceremony' ? (
            <Sparkles className="h-5 w-5" />
          ) : (
            <Wine className="h-5 w-5" />
          )}
        </div>

        <span className="mt-5 font-sans-clean text-[10px] tracking-[0.34em] text-[#C58F83] uppercase">
          {event.subtitle}
        </span>
        <h3 className="mt-2 gold-foil-text font-display text-2xl sm:text-3xl tracking-[0.12em] uppercase">
          {event.title}
        </h3>
        <div className="my-5 h-px w-20 bg-gradient-to-r from-transparent via-[#D6B77A]/70 to-transparent" />

        <div className="w-full space-y-4 text-sm sm:text-base text-[#F5EBDD]/90">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-[#D6B77A]">
              <Calendar className="h-4 w-4" />
              <span className="font-sans-clean text-xs tracking-[0.22em] uppercase">Date</span>
            </div>
            <p className="font-editorial text-xl text-[#F5EBDD]">{event.date}</p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-[#D6B77A]">
              <Clock className="h-4 w-4" />
              <span className="font-sans-clean text-xs tracking-[0.22em] uppercase">Time</span>
            </div>
            <p className="font-editorial text-xl text-[#F5EBDD]">{event.time}</p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-[#D6B77A]">
              <MapPin className="h-4 w-4" />
              <span className="font-sans-clean text-xs tracking-[0.22em] uppercase">Venue</span>
            </div>
            <p className="font-editorial text-xl text-[#F5EBDD]">{event.venue}</p>
            <p className="max-w-xs font-sans-clean text-xs leading-relaxed text-[#F5EBDD]/70">
              {event.address}
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-sm font-editorial text-base italic leading-relaxed text-[#F5EBDD]/75">
          {event.description}
        </p>

        <div className="mt-6 rounded-full border border-[#D6B77A]/30 bg-[#100C0C]/50 px-4 py-1.5 font-sans-clean text-[11px] tracking-[0.18em] text-[#D6B77A] uppercase">
          {event.dressCode}
        </div>
      </div>
    </div>
  );
}

export function Experience05WeddingDetails() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.event-card',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="details"
      ref={sectionRef}
      aria-label="Wedding Details"
      className="relative overflow-hidden bg-[#100C0C] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetBackdrop})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#100C0C] via-[#45070F]/35 to-[#100C0C]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-14 sm:mb-16 flex flex-col items-center text-center">
          <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
            THE CELEBRATION
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
            Wedding Details
          </h2>
          <div className="mt-5 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {weddingConfig.events.map((event) => (
            <EventInvitationCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
