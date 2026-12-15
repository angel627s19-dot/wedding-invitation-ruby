import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

gsap.registerPlugin(ScrollTrigger);

export function Experience08Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const photos = weddingConfig.gallery.photos;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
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

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-label="Photo Gallery"
      className="relative overflow-hidden bg-[#100C0C] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetBackdrop})` }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 sm:mb-16 flex flex-col items-center text-center">
          <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
            {weddingConfig.gallery.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
            {weddingConfig.gallery.heading}
          </h2>
          <p className="mt-4 max-w-lg font-editorial text-lg italic text-[#F5EBDD]/75">
            {weddingConfig.gallery.subheading}
          </p>
          <div className="mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
        </div>

        {/* Editorial Masonry-inspired Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => {
            const aspectClass =
              photo.aspect === 'landscape'
                ? 'aspect-[4/3]'
                : photo.aspect === 'tall'
                ? 'aspect-[3/4]'
                : 'aspect-[4/5]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="gallery-item group relative flex flex-col overflow-hidden rounded-2xl border border-[#D6B77A]/30 bg-[#1B080B] text-left transition-all duration-500 hover:border-[#D6B77A]/75 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
              >
                <div className={`w-full overflow-hidden ${aspectClass}`}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Editorial vignette & hover caption */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100C0C]/90 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute top-3.5 right-3.5 rounded-full border border-[#D6B77A]/40 bg-[#100C0C]/60 p-2 text-[#D6B77A] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="font-sans-clean text-[10px] tracking-[0.28em] text-[#D6B77A] uppercase">
                    {photo.category}
                  </span>
                  <p className="mt-1 font-editorial text-lg text-[#F5EBDD]">
                    {photo.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Touch Swipe & Keyboard Navigation */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#100C0C]/95 backdrop-blur-xl p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 rounded-full border border-[#D6B77A]/40 bg-[#100C0C]/70 p-2.5 text-[#D6B77A] transition-colors hover:bg-[#D6B77A]/15"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-20 rounded-full border border-[#D6B77A]/35 bg-[#100C0C]/70 p-3 text-[#D6B77A] transition-all hover:border-[#D6B77A] hover:bg-[#D6B77A]/15"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-20 rounded-full border border-[#D6B77A]/35 bg-[#100C0C]/70 p-3 text-[#D6B77A] transition-all hover:border-[#D6B77A] hover:bg-[#D6B77A]/15"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={photos[activeIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-h-[88dvh] max-w-4xl flex-col items-center"
            >
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[74dvh] w-auto max-w-full rounded-xl border border-[#D6B77A]/35 object-contain shadow-[0_28px_80px_rgba(0,0,0,0.9)]"
              />
              <div className="mt-4 text-center">
                <span className="font-sans-clean text-[10px] tracking-[0.3em] text-[#D6B77A] uppercase">
                  {activeIndex + 1} / {photos.length} · {photos[activeIndex].category}
                </span>
                <p className="mt-1 font-editorial text-xl text-[#F5EBDD]">
                  {photos[activeIndex].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
