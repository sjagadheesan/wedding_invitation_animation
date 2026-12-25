import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export interface MusicControlHandle {
  playWithFade: () => void;
  fadeOut: () => void;
}

export const MusicControl = React.forwardRef<MusicControlHandle>((_, ref) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const clearFade = () => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearFade();
      audioRef.current?.pause();
    };
  }, []);

  const fadeTo = (targetVol: number, onComplete?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();
    const step = 0.04;
    fadeIntervalRef.current = window.setInterval(() => {
      const currentAudio = audioRef.current;
      if (!currentAudio) {
        clearFade();
        return;
      }
      const current = currentAudio.volume;
      if (Math.abs(current - targetVol) <= step) {
        currentAudio.volume = targetVol;
        clearFade();
        onComplete?.();
      } else {
        currentAudio.volume = Math.max(
          0,
          Math.min(1, current + (current < targetVol ? step : -step)),
        );
      }
    }, 60);
  };

  const playWithFade = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHasError(false);
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeTo(weddingConfig.audio.defaultVolume);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const fadeOut = () => {
    const audio = audioRef.current;
    if (!audio || !isPlaying) return;
    fadeTo(0, () => {
      audio.pause();
      setIsPlaying(false);
    });
  };

  useImperativeHandle(ref, () => ({
    playWithFade,
    fadeOut,
  }));

  const toggleMusic = () => {
    if (isPlaying) {
      fadeOut();
    } else {
      playWithFade();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      >
        <source src={weddingConfig.audio.src} type="audio/mp4" />
        <source src={weddingConfig.audio.fallbackSrc} type="audio/wav" />
      </audio>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
        title={
          hasError
            ? 'Tap to retry audio'
            : isPlaying
              ? `Pause ${weddingConfig.audio.label}`
              : `Play ${weddingConfig.audio.label}`
        }
        className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-[#2d1523]/85 px-3 py-1.5 text-xs font-medium text-amber-100 shadow-md backdrop-blur-md transition hover:border-amber-300 hover:bg-[#3e1d30] cursor-pointer"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-amber-300" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-amber-200/70" />
        )}
        <span className="hidden sm:inline">
          {isPlaying ? 'Music On' : 'Music Off'}
        </span>
      </button>
    </>
  );
});

MusicControl.displayName = 'MusicControl';
