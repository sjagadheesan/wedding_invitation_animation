import React from 'react';
import { motion } from 'framer-motion';
import ganeshaImg from '../assets/illustrations/ganesha-lotus.jpg';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const GaneshaScene: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f4edf6]">
      {/* Ken Burns gentle zoom */}
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 4.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={ganeshaImg}
          alt="Lord Ganesha seated on a blooming pink lotus"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </motion.div>

      {/* Soft pulsing devotional halo */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 232, 168, 0.42) 0%, transparent 55%)',
        }}
      />

      <AtmosphericOverlay variant="petals" intensity="medium" />

      {/* Devotional Blessing Caption */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 1.1 }}
        className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex flex-col items-center px-6 text-center"
      >
        <div className="rounded-full border border-amber-400/50 bg-[#faf6ef]/88 px-5 py-2 shadow-lg backdrop-blur-sm">
          <p className="font-serif-elegant text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#5e2739]">
            Sri Ganeshaya Namah
          </p>
        </div>
      </motion.div>
    </div>
  );
};
