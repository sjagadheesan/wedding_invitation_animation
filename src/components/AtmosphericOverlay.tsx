import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AtmosphericOverlayProps {
  variant?: 'gold' | 'petals' | 'celebration' | 'red-roses';
  intensity?: 'low' | 'medium' | 'high';
}

export const AtmosphericOverlay: React.FC<AtmosphericOverlayProps> = ({
  variant = 'petals',
  intensity = 'medium',
}) => {
  const prefersReducedMotion = useReducedMotion();

  const moteCount = intensity === 'high' ? 22 : intensity === 'medium' ? 14 : 8;
  const petalCount = variant === 'gold' ? 0 : intensity === 'high' ? 16 : 10;

  const motes = useMemo(
    () =>
      Array.from({ length: moteCount }, (_, i) => ({
        id: `mote-${i}`,
        left: `${(i * 37 + 11) % 94 + 3}%`,
        top: `${(i * 53 + 7) % 88 + 6}%`,
        size: 3 + (i % 4) * 1.5,
        duration: 4 + (i % 5) * 1.1,
        delay: (i % 6) * 0.45,
      })),
    [moteCount],
  );

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: `petal-${i}`,
        left: `${(i * 29 + 5) % 92 + 4}%`,
        size: variant === 'red-roses' ? 14 + (i % 4) * 4 : 10 + (i % 4) * 3,
        duration: 6.2 + (i % 4) * 1.3,
        delay: (i % 6) * 0.65,
        drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 12),
        isMarigold: variant === 'celebration' && i % 3 === 0,
        isFullRose: variant === 'red-roses' && i % 2 === 0,
      })),
    [petalCount, variant],
  );

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-30" aria-hidden="true">
      {motes.map((m) => (
        <motion.span
          key={m.id}
          className="absolute rounded-full bg-amber-200/80 shadow-[0_0_10px_rgba(245,215,120,0.9)]"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
          }}
          animate={{
            opacity: [0.15, 0.85, 0.2],
            y: [0, -18, 0],
            scale: [0.8, 1.25, 0.85],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {petals.map((p) =>
        p.isFullRose ? (
          <motion.svg
            key={p.id}
            viewBox="0 0 32 32"
            className="absolute -top-8 drop-shadow-[0_3px_6px_rgba(80,10,24,0.35)]"
            style={{
              left: p.left,
              width: p.size + 4,
              height: p.size + 4,
            }}
            animate={{
              y: ['0vh', '105vh'],
              x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
              rotate: [0, 120, 250, 360],
              opacity: [0, 0.95, 0.9, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Outer crimson petals */}
            <circle cx="16" cy="10" r="6.5" fill="#c81e3a" />
            <circle cx="10" cy="16" r="6.5" fill="#b91c34" />
            <circle cx="22" cy="16" r="6.5" fill="#d92644" />
            <circle cx="16" cy="22" r="6.5" fill="#a8152b" />
            {/* Inner rose swirl */}
            <circle cx="16" cy="16" r="5.5" fill="#e11d48" />
            <path
              d="M16 12.5 C19 12.5, 20 16, 17 18 C14 19.5, 12.5 16.5, 14.5 14.5 C16 13.2, 18 14.5, 16.8 16.2"
              fill="none"
              stroke="#881326"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </motion.svg>
        ) : (
          <motion.span
            key={p.id}
            className="absolute -top-6 rounded-tl-full rounded-br-full opacity-85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 0.72,
              background:
                variant === 'red-roses'
                  ? 'linear-gradient(135deg, #f43f5e 0%, #9f1239 100%)'
                  : p.isMarigold
                    ? 'linear-gradient(135deg, #f7b733 0%, #e57a1a 100%)'
                    : 'linear-gradient(135deg, #fbd3dc 0%, #e88ca1 100%)',
              boxShadow: '0 2px 6px rgba(120, 20, 40, 0.25)',
            }}
            animate={{
              y: ['0vh', '105vh'],
              x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
              rotate: [0, 140, 290, 420],
              opacity: [0, 0.9, 0.85, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ),
      )}
    </div>
  );
};
