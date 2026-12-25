import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ElderlyFamilyCharacterProps {
  x: number;
  y: number;
  hasBeard?: boolean;
  stoleSide?: 'left' | 'right';
  hairTone?: string;
  delay?: number;
}

export const ElderlyFamilyCharacter: React.FC<ElderlyFamilyCharacterProps> = ({
  x,
  y,
  hasBeard = true,
  stoleSide = 'left',
  hairTone = '#dcd9d4',
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.g
      transform={`translate(${x}, ${y})`}
      animate={prefersReducedMotion ? undefined : { y: [y, y - 1.5, y] }}
      transition={{ duration: 4.6, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Hair */}
      <path d="M-15 20 Q-16 3 0 3 Q16 3 15 20 Z" fill={hairTone} />
      {/* Head & Ears */}
      <circle cx="-13" cy="24" r="3" fill="#d9a17b" />
      <circle cx="13" cy="24" r="3" fill="#d9a17b" />
      <ellipse cx="0" cy="24" rx="13" ry="15" fill="#dfaa85" />
      {/* Eyebrows & Eyes */}
      <path d="M-8 19 Q-4.5 17 -1.5 19" stroke="#8a8681" strokeWidth="1.2" fill="none" />
      <path d="M1.5 19 Q4.5 17 8 19" stroke="#8a8681" strokeWidth="1.2" fill="none" />
      <circle cx="-4.5" cy="22" r="1.4" fill="#23161a" />
      <circle cx="4.5" cy="22" r="1.4" fill="#23161a" />
      {/* Moustache / Beard */}
      {hasBeard ? (
        <path d="M-10 29 Q0 38 10 29" fill="#cfccc7" opacity="0.88" />
      ) : (
        <path d="M-8 31 Q0 35 8 31" stroke="#c8c5c0" strokeWidth="2.4" fill="none" />
      )}
      <path d="M-3.5 31 Q0 33.5 3.5 31" stroke="#8f4c43" strokeWidth="1.2" fill="none" />

      {/* Traditional Cream/Ivory Kurta & Veshti */}
      <path
        d="M-22 43 L22 43 L26 260 L-26 260 Z"
        fill="#faf4e8"
        stroke="#d4af37"
        strokeWidth="1"
      />
      <line x1="0" y1="43" x2="0" y2="145" stroke="#e2cfa8" strokeWidth="1.2" />
      {/* Gold-bordered Angavastram */}
      {stoleSide === 'left' ? (
        <path d="M-16 44 Q-4 100 -14 165" stroke="#f5df96" strokeWidth="6" fill="none" opacity="0.9" />
      ) : (
        <path d="M16 44 Q4 100 14 165" stroke="#f5df96" strokeWidth="6" fill="none" opacity="0.9" />
      )}
    </motion.g>
  );
};
