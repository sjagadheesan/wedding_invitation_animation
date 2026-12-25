import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

function calculateTimeLeft(targetMs: number): CountdownState {
  const now = Date.now();
  const diff = targetMs - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCompleted: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isCompleted: false,
  };
}

export function useCountdown(): CountdownState {
  const targetMs = new Date(weddingConfig.countdown.targetIso).getTime();
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => calculateTimeLeft(targetMs));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetMs));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetMs]);

  return timeLeft;
}
