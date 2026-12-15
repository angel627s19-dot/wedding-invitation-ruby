import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function calculateTimeLeft(targetIso: string): CountdownState {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export function useCountdown(targetIso: string): CountdownState {
  const [state, setState] = useState<CountdownState>(() => calculateTimeLeft(targetIso));

  useEffect(() => {
    const id = setInterval(() => {
      setState(calculateTimeLeft(targetIso));
    }, 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return state;
}
