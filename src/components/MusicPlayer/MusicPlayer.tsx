import { AnimatePresence, motion } from 'framer-motion';
import { Menu, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { weddingData } from '../../data/weddingData';

interface MusicPlayerProps {
  showNav: boolean;
  isPlaying: boolean;
  onToggleAudio: () => void;
  onReplay: () => void;
}

const SECTIONS = [
  { id: 'invitation-reveal', label: 'The Reveal' },
  { id: 'wedding-message', label: 'Dear Friends' },
  { id: 'save-the-date', label: 'Save the Date' },
  { id: 'the-evening', label: 'The Evening' },
  { id: 'where', label: 'Where' },
  { id: 'dress-code', label: 'Dress Code' },
  { id: 'wishes', label: 'A Few Wishes' },
  { id: 'countdown', label: 'Until We Meet' },
];

export function MusicPlayer({
  showNav,
  isPlaying,
  onToggleAudio,
  onReplay,
}: MusicPlayerProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="fixed top-4 right-4 z-[65] flex items-center gap-2 sm:top-5 sm:right-5 [transform:translateZ(0)]">
        {weddingData.audio.enabled && (
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B779]/30 bg-[#160206]/65 text-[#D6B779] backdrop-blur-md transition-all hover:border-[#D6B779]"
          >
            {isPlaying ? (
              <Volume2 className="h-4 w-4 text-[#D6B779]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#F7F0E8]/70" />
            )}
          </button>
        )}

        {showNav && (
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open invitation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B779]/30 bg-[#160206]/65 text-[#D6B779] backdrop-blur-md transition-all hover:border-[#D6B779]"
          >
            <Menu className="h-4 w-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#120D10]/94 p-6 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-6 right-6 rounded-full border border-[#D6B779]/40 p-2.5 text-[#D6B779] hover:bg-[#D6B779]/15"
            >
              <X className="h-5 w-5" />
            </button>

            <nav aria-label="Invitation sections" className="flex w-full max-w-sm flex-col items-center text-center">
              <span className="font-title text-xs tracking-[0.34em] text-[#D6B779] uppercase">
                The Ruby Hour
              </span>
              <div className="my-4 h-px w-16 bg-[#D6B779]/45" />

              <ul className="flex w-full flex-col gap-2.5">
                {SECTIONS.map((sec, idx) => (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(sec.id)}
                      className="flex w-full items-center justify-center gap-3 py-1 font-title text-lg tracking-[0.18em] text-[#F7F0E8]/85 uppercase transition-colors hover:text-[#D6B779]"
                    >
                      <span className="font-sans-ui text-[10px] text-[#D6B779]/55">
                        0{idx + 2}
                      </span>
                      <span>{sec.label}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReplay();
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#D6B779]/45 px-5 py-2.5 font-sans-ui text-xs tracking-[0.2em] text-[#D6B779] uppercase hover:bg-[#D6B779]/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Glitter Opening</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
