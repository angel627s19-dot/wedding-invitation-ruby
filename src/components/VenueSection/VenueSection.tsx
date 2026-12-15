import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Car, Hotel, MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { weddingData } from '../../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

export function VenueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const archImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (archImgRef.current) {
        gsap.fromTo(
          archImgRef.current,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { screen06Venue } = weddingData;

  return (
    <section
      id="where"
      ref={sectionRef}
      aria-label="Venue and Location"
      className="relative overflow-hidden bg-[#160206] py-24 sm:py-28 px-5 text-center"
    >
      <div className="relative z-10 mx-auto flex max-w-[380px] flex-col items-center">
        <h2 className="font-script text-[56px] sm:text-[64px] text-[#F7F0E8] leading-none">
          Where
        </h2>

        {/* Signature Arched Venue Photo */}
        <div className="relative mt-8 w-full max-w-[300px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 rounded-t-full rounded-b-[4px] border border-[#D6B779]/55"
          />
          <div className="aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[4px] bg-[#2B060E] shadow-[0_24px_65px_rgba(0,0,0,0.8)]">
            <img
              ref={archImgRef}
              src={weddingData.assets.venueImage}
              alt={screen06Venue.venueName}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Venue Name, Address & Gold Pill Button matching Screenshot 8 */}
        <h3 className="mt-8 font-title text-2xl sm:text-[28px] tracking-wide text-[#F3DCAE]">
          {screen06Venue.venueName}
        </h3>
        <p className="mt-1.5 font-editorial text-base italic text-[#F7F0E8]/85">
          {screen06Venue.address}
        </p>

        <a
          href={screen06Venue.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center rounded-full px-10 py-3 font-sans-ui text-xs font-medium tracking-[0.12em] text-[#2A0409] shadow-[0_10px_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.55)] transition-transform duration-300 hover:scale-[1.02]"
          style={{
            background: 'linear-gradient(135deg, #f3dcae 0%, #d6b779 55%, #b58d4b 100%)',
          }}
        >
          Get directions
        </a>

        {/* Rounded-Square Sepia/Ruby Google Map matching Screenshot 8 */}
        <div className="mt-7 relative isolate aspect-[4/3] w-full max-w-[340px] overflow-hidden rounded-xl border border-[#D6B779]/40 bg-[#1B070C] shadow-[0_18px_50px_rgba(0,0,0,0.75)]">
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-4 text-center">
            <MapPin className="h-6 w-6 text-[#D6B779]/75" />
            <p className="mt-2 font-title text-xs tracking-[0.18em] text-[#D6B779] uppercase">
              {screen06Venue.venueName}
            </p>
            <p className="mt-1 font-sans-ui text-[11px] text-[#F7F0E8]/60">
              {screen06Venue.coordinates.lat.toFixed(4)}° N,{' '}
              {screen06Venue.coordinates.lng.toFixed(4)}° E
            </p>
          </div>
          <iframe
            title={`Map of ${screen06Venue.venueName}`}
            src={screen06Venue.embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative z-10 h-full w-full border-0 bg-[#1B070C] opacity-100 sepia-[0.38] hue-rotate-[-18deg] saturate-[0.95] contrast-[1.04]"
            allowFullScreen
          />
        </div>

        {/* Concise Travel Notes */}
        <div className="mt-8 grid w-full max-w-[340px] grid-cols-1 gap-3 text-left sm:grid-cols-2">
          <div className="rounded-xl border border-[#D6B779]/25 bg-[#26060D]/75 p-4">
            <div className="flex items-center gap-1.5 text-[#D6B779]">
              <Car className="h-3.5 w-3.5" />
              <span className="font-sans-ui text-[10px] tracking-[0.2em] uppercase">
                {screen06Venue.travel.byCarTitle}
              </span>
            </div>
            <p className="mt-1.5 font-editorial text-sm leading-snug text-[#F7F0E8]/80">
              {screen06Venue.travel.byCarText}
            </p>
          </div>

          <div className="rounded-xl border border-[#D6B779]/25 bg-[#26060D]/75 p-4">
            <div className="flex items-center gap-1.5 text-[#D6B779]">
              <Hotel className="h-3.5 w-3.5" />
              <span className="font-sans-ui text-[10px] tracking-[0.2em] uppercase">
                {screen06Venue.travel.stayTitle}
              </span>
            </div>
            <p className="mt-1.5 font-editorial text-sm leading-snug text-[#F7F0E8]/80">
              {screen06Venue.travel.stayText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
