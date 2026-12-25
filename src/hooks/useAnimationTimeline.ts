import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig, type SceneTiming } from '../config/weddingConfig';

export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'completed';

export interface TimelineState {
  status: PlaybackStatus;
  elapsedSec: number;
  totalDurationSec: number;
  progress: number;
  currentScene: SceneTiming;
  currentSceneIndex: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  replay: () => void;
  jumpToScene: (index: number) => void;
}

export function useAnimationTimeline(): TimelineState {
  const { totalDurationSec, scenes } = weddingConfig.animation;
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastTickRef.current = null;
  }, []);

  useEffect(() => {
    if (status !== 'playing') {
      stopLoop();
      return;
    }

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const deltaSec = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;

      setElapsedSec((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDurationSec) {
          setStatus('completed');
          return totalDurationSec;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [status, totalDurationSec, stopLoop]);

  const start = useCallback(() => {
    setElapsedSec(0);
    setStatus('playing');
  }, []);

  const pause = useCallback(() => {
    setStatus((prev) => (prev === 'playing' ? 'paused' : prev));
  }, []);

  const resume = useCallback(() => {
    setStatus((prev) => {
      if (prev === 'completed') {
        setElapsedSec(0);
        return 'playing';
      }
      return prev === 'paused' || prev === 'idle' ? 'playing' : prev;
    });
  }, []);

  const replay = useCallback(() => {
    setElapsedSec(0);
    setStatus('playing');
  }, []);

  const jumpToScene = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(scenes.length - 1, index));
      setElapsedSec(scenes[clamped].startSec + 0.05);
      setStatus('playing');
    },
    [scenes],
  );

  const currentSceneIndex = Math.max(
    0,
    scenes.findIndex((scene, idx) => {
      const isLast = idx === scenes.length - 1;
      return isLast
        ? elapsedSec >= scene.startSec
        : elapsedSec >= scene.startSec && elapsedSec < scene.endSec;
    }),
  );

  return {
    status,
    elapsedSec,
    totalDurationSec,
    progress: Math.min(1, elapsedSec / totalDurationSec),
    currentScene: scenes[currentSceneIndex],
    currentSceneIndex,
    start,
    pause,
    resume,
    replay,
    jumpToScene,
  };
}
