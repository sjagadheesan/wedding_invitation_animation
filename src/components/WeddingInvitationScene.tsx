import React from 'react';
import { motion } from 'framer-motion';
import archScrollImg from '../assets/illustrations/royal-arch-scroll.jpg';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const WeddingInvitationScene: React.FC = () => {
  const { bride, groom, brideParents, groomParents, wording } = weddingConfig;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#efe8ee]">
      {/* Royal arch & blank parchment scroll background */}
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 6.5, ease: 'easeOut' }}
      >
        <img
          src={archScrollImg}
          alt="Royal ornamental wedding invitation arch and parchment scroll"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </motion.div>

      <AtmosphericOverlay variant="petals" intensity="low" />

      {/* Typography overlaid cleanly inside the center parchment scroll */}
      <div className="absolute inset-0 z-30 flex items-center justify-center px-[18%] pt-[28%] pb-[17%]">
        <div className="flex w-full max-w-[270px] flex-col items-center text-center text-[#3a1a27]">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#8a5d1c]"
          >
            Wedding Invitation
          </motion.p>

          {/* Bride's Parents */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-2 space-y-0.5 text-[10px] sm:text-[11px] leading-tight text-[#432330]"
          >
            <p className="font-semibold">
              {brideParents.father}, <span className="font-normal">{brideParents.fatherQualification}</span>
            </p>
            <p className="text-[9px] sm:text-[10px] text-[#6d4554]">
              ({brideParents.fatherAffiliation})
            </p>
            <p className="font-serif-elegant italic text-[10px]">&amp;</p>
            <p className="font-semibold">
              {brideParents.mother}, <span className="font-normal">{brideParents.motherQualification}</span>
            </p>
            <p className="text-[9px] sm:text-[10px] text-[#6d4554]">{brideParents.location}</p>
          </motion.div>

          {/* Cordial Invite Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.9 }}
            className="mt-2.5 font-serif-elegant italic text-[10px] sm:text-[11.5px] leading-snug text-[#4e2a38]"
          >
            {wording.invitationMessage}
          </motion.p>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.5, duration: 0.9 }}
            className="mt-2.5"
          >
            <h2 className="font-calligraphy text-2xl sm:text-[28px] leading-none text-[#6e1f38]">
              {bride.name}
            </h2>
            <p className="mt-0.5 text-[9.5px] sm:text-[10px] font-medium text-[#5c3645]">
              {bride.qualification} &middot; {bride.organization}
            </p>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.1, duration: 0.6 }}
            className="my-1 font-serif-elegant italic text-xs text-[#8a5d1c]"
          >
            with
          </motion.span>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.4, duration: 0.9 }}
          >
            <h2 className="font-calligraphy text-2xl sm:text-[28px] leading-none text-[#6e1f38]">
              {groom.name}
            </h2>
            <p className="mt-0.5 text-[9.5px] sm:text-[10px] font-medium text-[#5c3645]">
              {groom.qualification} &middot; {groom.organization}
            </p>
          </motion.div>

          {/* Groom's Parents */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.3, duration: 0.8 }}
            className="mt-2 border-t border-amber-700/20 pt-1.5 text-[9.5px] sm:text-[10.5px] leading-tight text-[#4a2634]"
          >
            <p>
              S/o <span className="font-semibold">{groomParents.father}</span>
            </p>
            <p className="font-semibold">{groomParents.mother}</p>
            <p className="text-[9px] text-[#6d4554]">{groomParents.location}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
