import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FemaleFamilyCharacterProps {
  x: number;
  y: number;
  sareeTop: string;
  sareeBottom: string;
  palluSide?: 'left' | 'right';
  hasJasmine?: boolean;
  scale?: number;
  delay?: number;
}

export const FemaleFamilyCharacter: React.FC<FemaleFamilyCharacterProps> = ({
  x,
  y,
  sareeTop,
  sareeBottom,
  palluSide = 'left',
  hasJasmine = true,
  scale = 1,
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const gradId = `saree-${x}-${y}`;

  return (
    <motion.g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      animate={prefersReducedMotion ? undefined : { y: [y, y - 1.5, y] }}
      transition={{ duration: 4.3, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sareeTop} />
          <stop offset="100%" stopColor={sareeBottom} />
        </linearGradient>
      </defs>

      {/* Hair & Jasmine Gajra */}
      <ellipse cx="0" cy="21" rx="13.5" ry="14.5" fill="#23161a" />
      {hasJasmine && (
        <path
          d="M-11 14 Q0 8 11 14"
          stroke="#fff7ed"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {/* Face */}
      <ellipse cx="0" cy="23" rx="10.5" ry="12.5" fill="#e4b08a" />
      {/* Gold Jhumkas */}
      <circle cx="-11" cy="25" r="2" fill="#f5df96" />
      <circle cx="11" cy="25" r="2" fill="#f5df96" />
      {/* Bindi, Eyes & Smile */}
      <circle cx="0" cy="17" r="1.5" fill="#b91c1c" />
      <circle cx="-3.8" cy="22" r="1.3" fill="#23161a" />
      <circle cx="3.8" cy="22" r="1.3" fill="#23161a" />
      <path d="M-3 29 Q0 31.5 3 29" stroke="#a64452" strokeWidth="1.2" fill="none" />
      {/* Gold Necklace */}
      <path d="M-7 36 Q0 42 7 36" stroke="#f5df96" strokeWidth="2.1" fill="none" />

      {/* Traditional Silk Saree & Gold Zari Pallu */}
      <path d="M-16 39 L16 39 L22 220 L-22 220 Z" fill={`url(#${gradId})`} />
      {palluSide === 'left' ? (
        <path d="M-14 41 L16 140" stroke="#f5df96" strokeWidth="5.5" opacity="0.9" />
      ) : (
        <path d="M14 41 L-16 140" stroke="#f5df96" strokeWidth="5.5" opacity="0.9" />
      )}
    </motion.g>
  );
};
