import React from 'react';
import { motion } from 'framer-motion';
import couplePortraitImg from '../assets/illustrations/couple-portrait.jpg';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const CouplePortraitScene: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f5eef3]">
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.0, y: 8 }}
        animate={{ scale: 1.08, y: -6 }}
        transition={{ duration: 5.5, ease: 'easeOut' }}
      >
        <img
          src={couplePortraitImg}
          alt={`${weddingConfig.bride.name} and ${weddingConfig.groom.name} portrait`}
          className="h-full w-full object-cover object-top select-none"
          draggable={false}
        />
      </motion.div>

      <AtmosphericOverlay variant="petals" intensity="medium" />

      {/* Bottom romantic name banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1.0 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#2a121f]/88 via-[#2a121f]/45 to-transparent px-6 pb-8 pt-16 text-center"
      >
        <p className="font-serif-elegant text-[11px] uppercase tracking-[0.26em] text-amber-200/90">
          Two Hearts, One Forever
        </p>
        <h2 className="mt-1 font-calligraphy text-3xl sm:text-4xl text-amber-50 drop-shadow">
          {weddingConfig.bride.name} &amp; {weddingConfig.groom.name}
        </h2>
      </motion.div>
    </div>
  );
};
