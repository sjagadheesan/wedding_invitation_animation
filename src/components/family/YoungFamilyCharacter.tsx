import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface YoungFamilyCharacterProps {
  variant: 'boy' | 'girl';
  x: number;
  y: number;
  delay?: number;
}

export const YoungFamilyCharacter: React.FC<YoungFamilyCharacterProps> = ({
  variant,
  x,
  y,
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (variant === 'boy') {
    return (
      <motion.g
        transform={`translate(${x}, ${y})`}
        animate={prefersReducedMotion ? undefined : { y: [y, y - 1.5, y] }}
        transition={{ duration: 3.9, delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M-11 15 Q-12 3 0 3 Q12 3 11 15 Z" fill="#1e1418" />
        <ellipse cx="0" cy="18" rx="9.5" ry="11" fill="#e5af89" />
        <circle cx="-3.2" cy="17" r="1.2" fill="#1e1418" />
        <circle cx="3.2" cy="17" r="1.2" fill="#1e1418" />
        <path d="M-3 23 Q0 26 3 23" stroke="#9e554d" strokeWidth="1.2" fill="none" />
        <path d="M-13 31 L13 31 L15 92 L-15 92 Z" fill="#f5c96b" stroke="#d4af37" strokeWidth="0.9" />
        <rect x="-11" y="92" width="22" height="44" rx="2" fill="#faf5ec" stroke="#d4af37" strokeWidth="0.8" />
      </motion.g>
    );
  }

  return (
    <motion.g
      transform={`translate(${x}, ${y})`}
      animate={prefersReducedMotion ? undefined : { y: [y, y - 1.5, y] }}
      transition={{ duration: 4.1, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <ellipse cx="0" cy="16" rx="11.5" ry="12" fill="#1e1418" />
      <path d="M-8 10 Q0 5 8 10" stroke="#fff7ed" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="18" rx="9" ry="10.5" fill="#eab794" />
      <circle cx="0" cy="13" r="1.2" fill="#b91c1c" />
      <circle cx="-3" cy="17" r="1.15" fill="#1e1418" />
      <circle cx="3" cy="17" r="1.15" fill="#1e1418" />
      <path d="M-2.8 23 Q0 25.5 2.8 23" stroke="#a64452" strokeWidth="1.15" fill="none" />
      <path d="M-10 30 L10 30 L9 58 L-9 58 Z" fill="#f5c96b" stroke="#d4af37" strokeWidth="0.8" />
      <path d="M-10 58 L10 58 L22 128 Q0 134 -22 128 Z" fill="#eb6491" />
      <path d="M-19 122 Q0 127 19 122" stroke="#f5df96" strokeWidth="2.2" fill="none" />
    </motion.g>
  );
};
