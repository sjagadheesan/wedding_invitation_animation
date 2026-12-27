import React from 'react';
import { motion } from 'framer-motion';
import ganeshaPosterImg from '../assets/illustrations/webp/ganesha-temple-poster.webp';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const GaneshaScene: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#2b0f18]">
      {/* Warm blurred backdrop so full poster fits cleanly on 9:16 */}
      <img
        src={ganeshaPosterImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl select-none"
        draggable={false}
      />

      {/* Ken Burns gentle zoom (immediately visible behind opening doors) */}
      <motion.div
        className="relative z-10 flex h-full w-full items-center justify-center"
        initial={{ scale: 1.06, opacity: 1 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 4.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={ganeshaPosterImg}
          alt="Ornate Ganesha Temple Devotional Poster - Sri Ganeshaya Namah"
          className="h-full w-full object-contain select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          draggable={false}
        />
      </motion.div>

      {/* Soft pulsing devotional halo */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20"
        animate={{ opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 232, 168, 0.32) 0%, transparent 55%)',
        }}
      />

      <AtmosphericOverlay variant="petals" intensity="medium" />
    </div>
  );
};
