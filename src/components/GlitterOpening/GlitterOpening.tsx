import { AnimatePresence, motion } from 'framer-motion';
import { Mic, X } from 'lucide-react';
import { weddingData } from '../../data/weddingData';
import { useGlitterInteraction } from '../../hooks/useGlitterInteraction';
import { useMicrophone } from '../../hooks/useMicrophone';

interface GlitterOpeningProps {
  onReveal: () => void;
  onFirstInteract?: () => void;
}

export function GlitterOpening({ onReveal, onFirstInteract }: GlitterOpeningProps) {
  const {
    status: micStatus,
    blowLevel,
    errorMessage,
    openExplanation,
    cancelExplanation,
    requestMicrophone,
    stopMicrophone,
  } = useMicrophone();

  const handleComplete = () => {
    stopMicrophone();
    onReveal();
  };

  const { canvasRef, progress, unlocking, triggerReveal } = useGlitterInteraction({
    blowLevel,
    isMicListening: micStatus === 'listening',
    onFirstInteract,
    onComplete: handleComplete,
  });

  return (
    <motion.section
      aria-label="The Hidden Invitation"
      initial={{ opacity: 0 }}
      animate={{ opacity: unlocking ? 0 : 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#160206] select-none touch-none"
    >
      {/* Desktop blurred dark ruby flanking ambience matching Screenshot 1 */}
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
          aria-label="Touch, brush, or blow on the glitter to reveal the invitation"
        />

        {/* Top Copy matching Screenshot 1 */}
        <div className="pointer-events-none relative z-20 flex flex-col items-center text-center pt-3">
          <p className="font-editorial text-lg sm:text-xl italic tracking-wide text-[#F7F0E8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {weddingData.screen01Glitter.topPrompt}
          </p>
          <span className="mt-3 font-title text-xs tracking-[0.55em] pl-[0.55em] text-[#D6B779] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {weddingData.couple.initialsDisplay}
          </span>
        </div>

        {/* Bottom Copy matching Screenshot 1 ("Touch the glitter / and watch it fall away") */}
        <div className="relative z-20 flex flex-col items-center text-center pb-2">
          <h1
            className="pointer-events-none font-script text-[54px] sm:text-[62px] text-[#F7F0E8] leading-[0.95]"
            style={{
              textShadow: '0 0 20px rgba(255, 195, 165, 0.55), 0 4px 16px rgba(0, 0, 0, 0.85)',
            }}
          >
            {micStatus === 'listening' ? 'Blow on the glitter' : 'Touch the glitter'}
          </h1>

          <p className="pointer-events-none mt-2 font-editorial text-base sm:text-lg italic text-[#F7F0E8]/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {micStatus === 'listening'
              ? weddingData.screen01Glitter.micBlowPrompt
              : 'and watch it fall away'}
          </p>

          {/* Discreet whisper-quiet Mic & Tap-to-Reveal controls */}
          <div className="mt-5 flex items-center gap-4 text-[11px] font-sans-ui tracking-[0.16em] text-[#F7F0E8]/65 uppercase">
            {micStatus === 'listening' ? (
              <span className="inline-flex items-center gap-1.5 text-[#D6B779]">
                <Mic className="h-3 w-3 animate-pulse" />
                Listening…
              </span>
            ) : (
              <button
                type="button"
                onClick={openExplanation}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D6B779]"
              >
                <Mic className="h-3 w-3" />
                <span>Blow</span>
              </button>
            )}

            <span className="text-[#D6B779]/35">·</span>

            <button
              type="button"
              onClick={() => {
                onFirstInteract?.();
                triggerReveal();
              }}
              className="transition-colors hover:text-[#D6B779]"
            >
              {weddingData.screen01Glitter.fallbackLabel}
            </button>
          </div>

          {errorMessage && (
            <p className="mt-2 max-w-[260px] font-sans-ui text-[11px] text-[#C99491]">
              {errorMessage}
            </p>
          )}
        </div>
      </div>

      {/* Microphone Permission Explanation Dialog */}
      <AnimatePresence>
        {micStatus === 'explaining' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mic-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#120D10]/85 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              className="relative w-full max-w-sm rounded-2xl border border-[#D6B779]/45 bg-[#321018] p-7 text-center shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={cancelExplanation}
                aria-label="Close microphone explanation"
                className="absolute top-3.5 right-3.5 rounded-full p-1.5 text-[#D6B779]/75 hover:bg-[#D6B779]/10 hover:text-[#D6B779]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B779]/45 bg-[#500817] text-[#D6B779]">
                <Mic className="h-5 w-5" />
              </div>

              <h2
                id="mic-dialog-title"
                className="mt-4 font-title text-xl tracking-wide text-[#F7F0E8]"
              >
                {weddingData.screen01Glitter.micExplainTitle}
              </h2>
              <p className="mt-2.5 font-editorial text-base leading-relaxed text-[#F7F0E8]/80">
                {weddingData.screen01Glitter.micExplainBody}
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => void requestMicrophone()}
                  className="w-full rounded-full border border-[#D6B779]/70 bg-gradient-to-r from-[#9E102B] to-[#681326] py-2.5 font-sans-ui text-xs tracking-[0.2em] text-[#F7F0E8] uppercase transition-all hover:brightness-110"
                >
                  Allow Microphone
                </button>
                <button
                  type="button"
                  onClick={cancelExplanation}
                  className="w-full rounded-full border border-[#D6B779]/25 py-2 font-sans-ui text-xs tracking-[0.18em] text-[#F7F0E8]/75 uppercase hover:text-[#F7F0E8]"
                >
                  Use Touch Instead
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
