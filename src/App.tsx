import { AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ClosingScene } from './components/ClosingScene/ClosingScene';
import { CustomCursor } from './components/CustomCursor';
import { DressCode } from './components/DressCode/DressCode';
import { GlitterOpening } from './components/GlitterOpening/GlitterOpening';
import { InteractiveBook } from './components/InteractiveBook/InteractiveBook';
import { InvitationReveal } from './components/InvitationReveal/InvitationReveal';
import { MusicPlayer } from './components/MusicPlayer/MusicPlayer';
import { VenueSection } from './components/VenueSection/VenueSection';
import { WeddingMessage } from './components/WeddingMessage/WeddingMessage';
import { WeddingTimeline } from './components/WeddingTimeline/WeddingTimeline';
import { Wishes } from './components/Wishes/Wishes';
import { weddingData } from './data/weddingData';

export function App() {
  const [revealed, setRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const { theme } = weddingData;
    root.style.setProperty('--ruby-red', theme.rubyRed);
    root.style.setProperty('--deep-burgundy', theme.deepBurgundy);
    root.style.setProperty('--bordeaux', theme.bordeaux);
    root.style.setProperty('--velvet-wine', theme.velvetWine);
    root.style.setProperty('--champagne-gold', theme.champagneGold);
    root.style.setProperty('--warm-ivory', theme.warmIvory);
    root.style.setProperty('--midnight-black', theme.midnightBlack);
    root.style.setProperty('--soft-rose', theme.softRose);
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.body.style.overflow = revealed ? '' : 'hidden';
    if (revealed) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const raf = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
      const t = window.setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }), 80);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
        document.body.style.overflow = '';
      };
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [revealed]);

  const fadeVolumeTo = useCallback((audio: HTMLAudioElement, target: number) => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
    }
    fadeTimerRef.current = window.setInterval(() => {
      const diff = target - audio.volume;
      if (Math.abs(diff) <= 0.04) {
        audio.volume = target;
        if (fadeTimerRef.current !== null) window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
        if (target === 0) audio.pause();
      } else {
        audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(diff) * 0.04));
      }
    }, 40);
  }, []);

  const ensureAudio = useCallback(() => {
    if (!weddingData.audio.enabled || !weddingData.audio.src) return null;
    if (!audioRef.current) {
      const audio = new Audio(weddingData.audio.src);
      audio.loop = true;
      audio.volume = 0.55;
      audio.preload = 'auto';
      audio.addEventListener('error', () => {
        setIsPlaying(false);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const attemptAutoplay = useCallback(() => {
    if (userPausedRef.current) return;
    const audio = ensureAudio();
    if (!audio || !audio.paused) return;

    audio.volume = 0.55;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        // Browser autoplay policy blocked unmuted audio before user gesture;
        // the first pointer/touch/click listener below will start it immediately.
        setIsPlaying(false);
      });
  }, [ensureAudio]);

  // Attempt immediate unmuted autoplay on open AND unlock cleanly on the very first touch/pointer gesture if browser blocks it
  useEffect(() => {
    if (!weddingData.audio.enabled) return;

    attemptAutoplay();

    const unlockOnGesture = () => {
      if (userPausedRef.current) return;
      const audio = ensureAudio();
      if (audio && audio.paused) {
        audio.volume = 0.55;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {});
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockOnGesture, { capture: true, passive: true });
    window.addEventListener('click', unlockOnGesture, { capture: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { capture: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture, { capture: true });
      window.removeEventListener('touchstart', unlockOnGesture, { capture: true });
      window.removeEventListener('click', unlockOnGesture, { capture: true });
      window.removeEventListener('keydown', unlockOnGesture, { capture: true });
    };
  }, [attemptAutoplay, ensureAudio]);

  const toggleAudio = useCallback(() => {
    const audio = ensureAudio();
    if (!audio) return;
    if (isPlaying) {
      userPausedRef.current = true;
      setIsPlaying(false);
      fadeVolumeTo(audio, 0);
    } else {
      userPausedRef.current = false;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          fadeVolumeTo(audio, 0.55);
        })
        .catch(() => setIsPlaying(false));
    }
  }, [ensureAudio, fadeVolumeTo, isPlaying]);

  const handleReveal = useCallback(() => {
    setRevealed(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setRevealed(false);
  }, []);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) window.clearInterval(fadeTimerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative min-h-[100dvh] bg-[#120D10] text-[#F7F0E8]">
      <CustomCursor />

      <MusicPlayer
        showNav={revealed}
        isPlaying={isPlaying}
        onToggleAudio={toggleAudio}
        onReplay={handleReplay}
      />

      <AnimatePresence mode="wait">
        {!revealed && (
          <GlitterOpening
            key="glitter-opening"
            onFirstInteract={attemptAutoplay}
            onReveal={handleReveal}
          />
        )}
      </AnimatePresence>

      {revealed && (
        <main>
          <InvitationReveal active={revealed} />
          <WeddingMessage />
          <InteractiveBook />
          <WeddingTimeline />
          <VenueSection />
          <DressCode />
          <Wishes />
          <ClosingScene onReplay={handleReplay} />
        </main>
      )}
    </div>
  );
}

export default App;
