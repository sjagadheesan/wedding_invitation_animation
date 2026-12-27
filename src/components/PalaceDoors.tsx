import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import palaceDoorsImg from '../assets/illustrations/palace-doors.jpg';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

interface PalaceDoorsProps {
  isIdle: boolean;
  isOpening: boolean;
  onOpen: () => void;
}

export const PalaceDoors: React.FC<PalaceDoorsProps> = ({ isIdle, isOpening, onOpen }) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#2b1b26]">
      {/* Outer Stone Archway Frame (stays grounded while inner doors swing open) */}
      <motion.div
        className="absolute inset-0"
        animate={isOpening ? { scale: 1.12, opacity: 0.15 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={palaceDoorsImg}
          alt="Antique carved Indian palace doors"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </motion.div>

      {/* Left Door Leaf */}
      <motion.div
        className="absolute inset-0 origin-left"
        style={{
          clipPath: 'inset(14% 50% 10% 14%)',
          transformStyle: 'preserve-3d',
        }}
        animate={
          isOpening
            ? { rotateY: -78, x: '-8%', opacity: 0 }
            : { rotateY: 0, x: '0%', opacity: 1 }
        }
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={palaceDoorsImg}
          alt=""
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </motion.div>

      {/* Right Door Leaf */}
      <motion.div
        className="absolute inset-0 origin-right"
        style={{
          clipPath: 'inset(14% 14% 10% 50%)',
          transformStyle: 'preserve-3d',
        }}
        animate={
          isOpening
            ? { rotateY: 78, x: '8%', opacity: 0 }
            : { rotateY: 0, x: '0%', opacity: 1 }
        }
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={palaceDoorsImg}
          alt=""
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </motion.div>

      {/* Golden light beam expanding through the opening doors */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={
          isOpening
            ? { opacity: [0, 0.95, 0.35], scale: [0.4, 1.35, 1.6] }
            : { opacity: 0.12, scale: 1 }
        }
        transition={{ duration: 2.3, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 245, 214, 0.92) 0%, rgba(212, 175, 55, 0.45) 36%, transparent 72%)',
        }}
      />

      <AtmosphericOverlay variant="gold" intensity="medium" />

      {/* Initial Welcome Overlay & CTA */}
      {isIdle && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-between px-6 py-10 text-center bg-gradient-to-b from-[#23121c]/65 via-transparent to-[#23121c]/85"
        >
          <div className="mt-2 space-y-1.5">
            <p className="font-serif-elegant text-xs sm:text-sm uppercase tracking-[0.28em] text-amber-200/95">
              {weddingConfig.wording.openingSubtitle}
            </p>
            <h1 className="font-calligraphy text-3xl sm:text-4xl text-amber-50 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              <span className="whitespace-nowrap">{weddingConfig.bride.name}</span> &amp;{' '}
              <span className="whitespace-nowrap">{weddingConfig.groom.name}</span>
            </h1>
            <p className="font-serif-elegant text-sm text-amber-100/90 tracking-wide">
              {weddingConfig.wedding.date}
            </p>
          </div>

          <div className="mb-4 flex flex-col items-center gap-3">
            <motion.button
              type="button"
              onClick={onOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2.5 rounded-full border border-amber-300/70 bg-gradient-to-r from-[#5a2236] via-[#742c44] to-[#5a2236] px-7 py-3.5 text-sm sm:text-base font-medium tracking-wider text-amber-50 shadow-[0_10px_30px_rgba(20,6,14,0.65),0_0_20px_rgba(212,175,55,0.35)] transition hover:border-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-amber-300 transition-transform group-hover:rotate-12" />
              <span className="font-display uppercase tracking-[0.16em]">
                {weddingConfig.wording.openButton}
              </span>
            </motion.button>
            <p className="text-[11px] tracking-wide text-amber-100/75">
              Tap to begin the royal invitation &amp; traditional music
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};
