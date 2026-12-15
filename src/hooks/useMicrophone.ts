import { useCallback, useEffect, useRef, useState } from 'react';

export type MicStatus = 'idle' | 'explaining' | 'requesting' | 'listening' | 'denied' | 'unsupported';

interface UseMicrophoneResult {
  status: MicStatus;
  blowLevel: number; // 0..1 normalized breath intensity
  errorMessage: string | null;
  openExplanation: () => void;
  cancelExplanation: () => void;
  requestMicrophone: () => Promise<void>;
  stopMicrophone: () => void;
}

/**
 * Web Audio API blow-to-reveal detector.
 * Never requests microphone access on initial load; only initializes after explicit user consent.
 */
export function useMicrophone(): UseMicrophoneResult {
  const [status, setStatus] = useState<MicStatus>('idle');
  const [blowLevel, setBlowLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);

  const stopMicrophone = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setBlowLevel(0);
  }, []);

  useEffect(() => {
    return () => stopMicrophone();
  }, [stopMicrophone]);

  const openExplanation = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setStatus('unsupported');
      setErrorMessage('Microphone blow detection is not supported in this browser. Touch & drag works seamlessly.');
      return;
    }
    setStatus('explaining');
    setErrorMessage(null);
  }, []);

  const cancelExplanation = useCallback(() => {
    setStatus('idle');
  }, []);

  const requestMicrophone = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setStatus('unsupported');
      setErrorMessage('Microphone access is unavailable here. Simply brush or tap the glitter.');
      return;
    }

    setStatus('requesting');
    setErrorMessage(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      streamRef.current = stream;
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const timeData = new Uint8Array(analyser.fftSize);
      const sampleRate = ctx.sampleRate || 44100;
      const binHz = sampleRate / analyser.fftSize;

      setStatus('listening');

      const analyze = () => {
        analyser.getByteFrequencyData(freqData);
        analyser.getByteTimeDomainData(timeData);

        // RMS time-domain amplitude
        let sumSq = 0;
        for (let i = 0; i < timeData.length; i++) {
          const centered = (timeData[i] - 128) / 128;
          sumSq += centered * centered;
        }
        const rms = Math.sqrt(sumSq / timeData.length);

        // Breath turbulence sits heavily in low-to-mid broadband spectrum (60Hz - 850Hz)
        const lowBin = Math.max(1, Math.floor(60 / binHz));
        const midBin = Math.min(freqData.length - 1, Math.ceil(850 / binHz));
        let breathSum = 0;
        for (let b = lowBin; b <= midBin; b++) {
          breathSum += freqData[b];
        }
        const avgBreath = breathSum / Math.max(1, midBin - lowBin + 1) / 255;

        // Combine RMS and broadband breath signature with noise floor threshold
        const rawScore = rms * 1.45 + avgBreath * 0.85;
        const normalized = Math.max(0, Math.min(1, (rawScore - 0.11) / 0.42));
        setBlowLevel(normalized);

        rafRef.current = requestAnimationFrame(analyze);
      };

      rafRef.current = requestAnimationFrame(analyze);
    } catch {
      stopMicrophone();
      setStatus('denied');
      setErrorMessage('Microphone permission was declined — touch, drag, or tap the glitter to reveal.');
    }
  }, [stopMicrophone]);

  return {
    status,
    blowLevel,
    errorMessage,
    openExplanation,
    cancelExplanation,
    requestMicrophone,
    stopMicrophone,
  };
}
