import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { weddingConfig } from '../config/weddingConfig';

gsap.registerPlugin(ScrollTrigger);

export function Experience09Location() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.location-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.16,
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
      id="location"
      ref={sectionRef}
      aria-label="Venue Location and Map"
      className="relative overflow-hidden bg-[#100C0C] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${weddingConfig.assets.silkBackdrop})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#100C0C] via-[#45070F]/45 to-[#100C0C]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 sm:mb-16 flex flex-col items-center text-center">
          <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
            {weddingConfig.venue.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
            {weddingConfig.venue.heading}
          </h2>
          <div className="mt-5 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Venue Photography & Details */}
          <div className="location-reveal lg:col-span-6 luxury-card-surface flex flex-col overflow-hidden rounded-2xl border border-[#D6B77A]/35">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={weddingConfig.assets.venueImage}
                alt={weddingConfig.venue.name}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-center gap-2 text-[#D6B77A]">
                  <MapPin className="h-4 w-4" />
                  <span className="font-sans-clean text-[10px] tracking-[0.3em] uppercase">
                    {weddingConfig.venue.cityCountry}
                  </span>
                </div>
                <h3 className="mt-2 gold-foil-text font-display text-2xl sm:text-3xl tracking-[0.06em]">
                  {weddingConfig.venue.name}
                </h3>
                <p className="mt-2 font-sans-clean text-sm text-[#F5EBDD]/80">
                  {weddingConfig.venue.address}
                </p>
                <p className="mt-4 font-editorial text-lg leading-relaxed text-[#F5EBDD]/80">
                  {weddingConfig.venue.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#D6B77A]/20 pt-5">
                <p className="font-editorial text-sm italic text-[#C58F83]">
                  {weddingConfig.venue.conciergeNote}
                </p>
                <a
                  href={weddingConfig.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#D6B77A] bg-gradient-to-r from-[#790E1C] to-[#45070F] px-6 py-3 font-sans-clean text-xs tracking-[0.22em] text-[#F5EBDD] uppercase shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-all hover:shadow-[0_0_28px_rgba(214,183,122,0.35)] hover:brightness-110"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D6B77A]" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D6B77A]/80" />
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Interactive Frame */}
          <div className="location-reveal lg:col-span-6 flex flex-col overflow-hidden rounded-2xl border border-[#D6B77A]/35 luxury-card-surface p-2.5">
            <div className="relative isolate h-[360px] sm:h-[420px] lg:h-full w-full overflow-hidden rounded-xl bg-[#16080B]">
              {/* Luxury coordinate backdrop visible behind / if map iframe is blocked */}
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#23060B] via-[#140709] to-[#100C0C]">
                <MapPin className="h-7 w-7 text-[#D6B77A]/75" />
                <p className="mt-3 font-display text-sm tracking-[0.22em] text-[#D6B77A] uppercase">
                  {weddingConfig.venue.name}
                </p>
                <p className="mt-1.5 font-sans-clean text-xs text-[#F5EBDD]/65">
                  {weddingConfig.venue.coordinates.lat.toFixed(4)}° N,{' '}
                  {weddingConfig.venue.coordinates.lng.toFixed(4)}° E
                </p>
              </div>
              <iframe
                title={`Map of ${weddingConfig.venue.name}`}
                src={weddingConfig.venue.embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full w-full border-0 opacity-90 contrast-110 saturate-75"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 z-20 rounded-xl ring-1 ring-inset ring-[#D6B77A]/25" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
