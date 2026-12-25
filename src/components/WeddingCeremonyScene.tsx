import React from 'react';
import { motion } from 'framer-motion';
import weddingCeremonyImg from '../assets/illustrations/wedding-ceremony.jpg';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const WeddingCeremonyScene: React.FC = () => {
  const { wedding } = weddingConfig;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f6efe6]">
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 6.0, ease: 'easeOut' }}
      >
        <img
          src={weddingCeremonyImg}
          alt="Traditional Indian wedding ceremony mandap"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </motion.div>

      <AtmosphericOverlay variant="celebration" intensity="high" />

      {/* Upper Parchment Header Card (sits cleanly in the open upper ~25% of frame) */}
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.45, duration: 0.9, ease: 'easeOut' }}
        className="absolute inset-x-0 top-5 z-30 flex justify-center px-5"
      >
        <div className="parchment-card w-full max-w-[310px] rounded-2xl border border-amber-500/45 px-4 py-3 text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#7a1e38]">
            {wedding.title}
          </p>
          <div className="mx-auto my-1.5 h-px w-20 bg-gradient-to-r from-transparent via-amber-600/60 to-transparent" />
          <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#2d1620]">
            {wedding.date}
          </p>
          <p className="text-xs font-medium text-[#6b3446]">{wedding.time}</p>
          <p className="mt-1 font-display text-xs font-semibold text-[#3f1c2b]">
            {wedding.venue}
          </p>
          <p className="text-[11px] text-[#5e3b48]">{wedding.location}</p>
        </div>
      </motion.div>
    </div>
  );
};
