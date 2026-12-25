import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AtmosphericOverlayProps {
  variant?: 'gold' | 'petals' | 'celebration';
  intensity?: 'low' | 'medium' | 'high';
}

export const AtmosphericOverlay: React.FC<AtmosphericOverlayProps> = ({
  variant = 'petals',
  intensity = 'medium',
}) => {
  const prefersReducedMotion = useReducedMotion();

  const moteCount = intensity === 'high' ? 22 : intensity === 'medium' ? 14 : 8;
  const petalCount = variant === 'gold' ? 0 : intensity === 'high' ? 14 : 9;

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
        size: 10 + (i % 4) * 3,
        duration: 6.5 + (i % 4) * 1.4,
        delay: (i % 5) * 0.8,
        drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 12),
        isMarigold: variant === 'celebration' && i % 3 === 0,
      })),
    [petalCount, variant],
  );

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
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

      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute -top-6 rounded-tl-full rounded-br-full opacity-80"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.72,
            background: p.isMarigold
              ? 'linear-gradient(135deg, #f7b733 0%, #e57a1a 100%)'
              : 'linear-gradient(135deg, #fbd3dc 0%, #e88ca1 100%)',
            boxShadow: '0 2px 6px rgba(120, 40, 60, 0.18)',
          }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            rotate: [0, 140, 290, 420],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
