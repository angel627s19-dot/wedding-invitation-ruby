import { motion } from 'framer-motion';
import { weddingData } from '../../data/weddingData';
import { useGlitterInteraction } from '../../hooks/useGlitterInteraction';

interface GlitterOpeningProps {
  onReveal: () => void;
  onFirstInteract?: () => void;
}

export function GlitterOpening({ onReveal, onFirstInteract }: GlitterOpeningProps) {
  const { canvasRef, progress, unlocking, triggerReveal } = useGlitterInteraction({
    blowLevel: 0,
    isMicListening: false,
    onFirstInteract,
    onComplete: onReveal,
  });

  return (
    <motion.section
      aria-label="The Hidden Invitation"
      initial={{ opacity: 0 }}
      animate={{ opacity: unlocking ? 0 : 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#160206] select-none touch-none"
    >
      {/* Desktop blurred dark ruby flanking ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block bg-cover bg-center scale-110 blur-[28px] brightness-[0.38] saturate-125"
        style={{ backgroundImage: `url(${weddingData.assets.rubyGlitter})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 22%, rgba(16, 2, 5, 0.88) 78%)',
        }}
      />

      {/* Centered theatrical glitter column (edge-to-edge on mobile, safe width on Duo/Tablet/Desktop) */}
      <div
        className="relative flex h-full w-full md:w-[clamp(340px,56.25vh,430px)] md:h-full flex-col items-center justify-between overflow-hidden bg-[#2b040b] px-5 sm:px-6 py-7 sm:py-11"
        style={{ boxShadow: '0 0 90px 32px rgba(14, 1, 4, 0.92)' }}
      >
        {/* Velvet curtains emerging softly behind cleared glitter */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
          style={{
            backgroundImage: `url(${weddingData.assets.velvetCurtain})`,
            opacity: 0.18 + (progress / 100) * 0.7,
          }}
        />
        {/* Deep ruby glitter macro surface */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
          style={{
            backgroundImage: `url(${weddingData.assets.rubyGlitter})`,
            opacity: Math.max(0.2, 0.88 - (progress / 100) * 0.65),
          }}
        />
        {/* Soft dark top/bottom edge vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(16,2,5,0.65) 0%, transparent 25%, transparent 72%, rgba(16,2,5,0.82) 100%)',
          }}
        />

        {/* Interactive Canvas Glitter Particle Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10 h-full w-full cursor-pointer"
          aria-label="Slide your finger on the glitter or tap to see the invitation"
        />

        {/* Top Copy */}
        <div className="pointer-events-none relative z-20 flex flex-col items-center text-center pt-3">
          <p className="font-editorial text-lg sm:text-xl italic tracking-wide text-[#F7F0E8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {weddingData.screen01Glitter.topPrompt}
          </p>
          <span className="mt-3 font-title text-xs tracking-[0.55em] pl-[0.55em] text-[#D6B779] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {weddingData.couple.initialsDisplay}
          </span>
        </div>

        {/* Bottom Prompt: Slide finger on the glitter or tap to see the invitation */}
        <div className="relative z-20 flex flex-col items-center text-center pb-2">
          <h1
            className="pointer-events-none font-script text-[52px] sm:text-[60px] text-[#F7F0E8] leading-[0.95]"
            style={{
              textShadow: '0 0 20px rgba(255, 195, 165, 0.55), 0 4px 16px rgba(0, 0, 0, 0.85)',
            }}
          >
            {weddingData.screen01Glitter.bottomHeadline}
          </h1>

          <p className="pointer-events-none mt-2 max-w-[290px] font-editorial text-base sm:text-lg italic text-[#F7F0E8]/92 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {weddingData.screen01Glitter.bottomSubtext}
          </p>

          <button
            type="button"
            onClick={() => {
              onFirstInteract?.();
              triggerReveal();
            }}
            className="mt-4 rounded-full border border-[#D6B779]/40 bg-[#160206]/60 px-5 py-1.5 font-sans-ui text-[10px] tracking-[0.2em] text-[#D6B779] uppercase backdrop-blur-sm transition-all hover:border-[#D6B779] hover:bg-[#D6B779]/15"
          >
            {weddingData.screen01Glitter.fallbackLabel}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
