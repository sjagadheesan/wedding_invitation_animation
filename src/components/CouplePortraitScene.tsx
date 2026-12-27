import React from 'react';
import { motion } from 'framer-motion';
import foreverFloralArchImg from '../assets/illustrations/webp/forever-floral-arch.webp';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const CouplePortraitScene: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#2b0f18]">
      {/* Blurred warm backdrop so full portrait fits cleanly on 9:16 */}
      <img
        src={foreverFloralArchImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl select-none"
        draggable={false}
      />

      {/* Main Couple Portrait Beneath the Floral Arch */}
      <motion.div
        className="relative z-10 flex h-full w-full items-center justify-center"
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 5.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={foreverFloralArchImg}
          alt={`${weddingConfig.bride.name} and ${weddingConfig.groom.name} beneath the floral arch`}
          className="h-full w-full object-contain select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          draggable={false}
        />
      </motion.div>

      {/* Soft pulsing golden lamp & arch glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20"
        animate={{ opacity: [0.18, 0.4, 0.18] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 224, 150, 0.22) 0%, transparent 62%)',
        }}
      />

      <AtmosphericOverlay variant="red-roses" intensity="high" />
    </div>
  );
};
