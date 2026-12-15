import { AnimatePresence, motion } from 'framer-motion';
import { Menu, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

interface FloatingControlsProps {
  showNav: boolean;
  isPlaying: boolean;
  onToggleAudio: () => void;
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { id: 'curtain-reveal', label: 'Our Invitation' },
  { id: 'couple', label: 'The Couple' },
  { id: 'details', label: 'Wedding Details' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'rsvp', label: 'RSVP' },
];

export function FloatingControls({
  showNav,
  isPlaying,
  onToggleAudio,
  onReplayIntro,
}: FloatingControlsProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="fixed top-4 right-4 z-[65] flex items-center gap-2.5 sm:top-6 sm:right-6 [transform:translateZ(0)]">
        {weddingConfig.audio.enabled && (
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            className="luxury-glass-panel group flex items-center gap-2 rounded-full px-3.5 py-2 text-xs tracking-[0.18em] text-[#F5EBDD] uppercase transition-all duration-300 hover:border-[#D6B77A]/70 hover:shadow-[0_0_24px_rgba(214,183,122,0.25)]"
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#D6B77A]" />
                <span className="hidden sm:inline">Playing</span>
                <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                  <span className="w-0.5 bg-[#D6B77A] animate-[pulse_0.9s_ease-in-out_infinite] h-2" />
                  <span className="w-0.5 bg-[#D6B77A] animate-[pulse_0.6s_ease-in-out_infinite] h-3" />
                  <span className="w-0.5 bg-[#D6B77A] animate-[pulse_1.1s_ease-in-out_infinite] h-1.5" />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#C58F83] group-hover:text-[#D6B77A]" />
                <span className="hidden sm:inline text-[#F5EBDD]/80">Sound Off</span>
              </>
            )}
          </button>
        )}

        {showNav && (
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open invitation navigation"
            className="luxury-glass-panel flex items-center gap-2 rounded-full px-3.5 py-2 text-xs tracking-[0.18em] text-[#F5EBDD] uppercase transition-all duration-300 hover:border-[#D6B77A]/70"
          >
            <Menu className="h-3.5 w-3.5 text-[#D6B77A]" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        )}
      </div>

      {/* Monogram badge top-left when main invitation is visible */}
      {showNav && (
        <a
          href="#curtain-reveal"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('curtain-reveal');
          }}
          className="fixed top-4 left-4 z-[65] sm:top-6 sm:left-6 luxury-glass-panel rounded-full px-4 py-2 font-display text-xs tracking-[0.26em] text-[#D6B77A] transition-opacity hover:border-[#D6B77A]/70 [transform:translateZ(0)]"
        >
          {weddingConfig.couple.monogram}
        </a>
      )}

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#100C0C]/90 backdrop-blur-xl p-6"
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="absolute top-6 right-6 rounded-full border border-[#D6B77A]/35 p-2.5 text-[#D6B77A] transition-colors hover:bg-[#D6B77A]/10"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.nav
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Invitation sections"
              className="flex w-full max-w-md flex-col items-center text-center"
            >
              <span className="mb-2 font-sans-clean text-[10px] tracking-[0.38em] text-[#D6B77A]/80 uppercase">
                {weddingConfig.couple.brideFirstName} &amp; {weddingConfig.couple.groomFirstName}
              </span>
              <div className="mb-7 h-px w-20 bg-gradient-to-r from-transparent via-[#D6B77A]/60 to-transparent" />

              <ul className="flex w-full flex-col gap-3">
                {NAV_ITEMS.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="group flex w-full items-center justify-center gap-3 py-1.5 font-display text-lg sm:text-xl tracking-[0.2em] text-[#F5EBDD]/85 uppercase transition-colors hover:text-[#D6B77A]"
                    >
                      <span className="text-[10px] text-[#D6B77A]/50 font-sans-clean">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#D6B77A]/40 to-transparent" />

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onReplayIntro();
                }}
                className="mt-6 flex items-center gap-2 rounded-full border border-[#D6B77A]/35 px-5 py-2.5 text-xs tracking-[0.22em] text-[#D6B77A] uppercase transition-all hover:border-[#D6B77A] hover:bg-[#D6B77A]/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Intro &amp; Glitter</span>
              </button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
