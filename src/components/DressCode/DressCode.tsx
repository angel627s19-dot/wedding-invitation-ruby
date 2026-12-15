import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { weddingData } from '../../data/weddingData';

export function DressCode() {
  const { screen07DressCode } = weddingData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedSwatch, setSelectedSwatch] = useState<string>(
    screen07DressCode.palette[2]?.id ?? 'ruby'
  );
  const touchStartX = useRef<number | null>(null);

  const fabrics = screen07DressCode.fabrics;

  const goTo = (nextIdx: number, dir: number) => {
    setDirection(dir);
    setActiveIndex((nextIdx + fabrics.length) % fabrics.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 36) {
      if (dx < 0) goTo(activeIndex + 1, 1);
      else goTo(activeIndex - 1, -1);
    }
  };

  const activeFabric = fabrics[activeIndex];

  return (
    <section
      id="dress-code"
      aria-label="Dress Code"
      className="section-silk relative overflow-hidden py-16 sm:py-20 px-5 text-center"
    >
      <div className="relative z-10 mx-auto max-w-sm flex flex-col items-center">
        <h2 className="font-script text-[52px] sm:text-[60px] text-[#F7F0E8] leading-none">
          Dress code
        </h2>
        <p className="mt-1 font-editorial text-base sm:text-lg italic text-[#F7F0E8]/85">
          {screen07DressCode.subheading}
        </p>

        {/* Compact Catalogue Slider */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative mt-7 flex items-center justify-center gap-3 w-full"
        >
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1, -1)}
            aria-label="Previous fabric look"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B779]/35 bg-[#120D10]/55 text-[#D6B779] transition-colors hover:border-[#D6B779]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="relative w-[205px] sm:w-[225px] aspect-[4/5] overflow-hidden rounded-xl border border-[#D6B779]/45 bg-[#1B070C] shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeFabric.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={activeFabric.image}
                  alt={`${activeFabric.name} evening fabric inspiration`}
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#D6B779]/40" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120D10]/95 via-[#120D10]/60 to-transparent px-3 pt-8 pb-3.5 text-center">
                  <h3 className="gold-foil-text font-title text-sm tracking-[0.22em] uppercase">
                    {activeFabric.name}
                  </h3>
                  <p className="mt-0.5 font-editorial text-xs italic text-[#F7F0E8]/80">
                    {activeFabric.subtitle}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1, 1)}
            aria-label="Next fabric look"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B779]/35 bg-[#120D10]/55 text-[#D6B779] transition-colors hover:border-[#D6B779]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Catalogue Look Dots */}
        <div className="mt-4 flex items-center gap-2">
          {fabrics.map((fab, idx) => (
            <button
              key={fab.id}
              type="button"
              onClick={() => goTo(idx, idx >= activeIndex ? 1 : -1)}
              aria-label={`View ${fab.name}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex
                  ? 'w-5 bg-[#D6B779]'
                  : 'w-1.5 bg-[#D6B779]/35 hover:bg-[#D6B779]/65'
              }`}
            />
          ))}
        </div>

        {/* Compact Permitted Silk Palette Swatches */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          {screen07DressCode.palette.map((swatch) => {
            const isSelected = selectedSwatch === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSwatch(swatch.id)}
                className="group flex flex-col items-center gap-1.5 focus:outline-none"
              >
                <span
                  className={`relative h-10 w-10 overflow-hidden rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'scale-110 ring-2 ring-[#D6B779] ring-offset-2 ring-offset-[#321018]'
                      : 'ring-1 ring-[#D6B779]/40 group-hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-45 mix-blend-soft-light grayscale"
                    style={{ backgroundImage: `url(${weddingData.assets.silkBackdrop})` }}
                  />
                </span>
                <span
                  className={`font-editorial text-xs tracking-wide transition-colors ${
                    isSelected ? 'text-[#D6B779]' : 'text-[#F7F0E8]/75'
                  }`}
                >
                  {swatch.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
