import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import archScrollImg from '../assets/illustrations/royal-arch-scroll.jpg';
import ganeshaPosterImg from '../assets/illustrations/webp/ganesha-temple-poster.webp';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const WeddingInvitationScene: React.FC = () => {
  const { bride, groom, brideParents, groomParents, wording } = weddingConfig;
  const prefersReducedMotion = useReducedMotion();

  const blessingPetals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: `blessing-petal-${i}`,
        startX: (i - 5.5) * 14,
        driftX: (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 18),
        delay: i * 0.45,
        duration: 4.8 + (i % 3) * 0.9,
        size: 8 + (i % 3) * 2.5,
        isJasmine: i % 3 === 0,
      })),
    [],
  );

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f2dfc2]">
      {/* Painterly Royal Temple Arch & Parchment Scroll */}
      <motion.div
        className="absolute inset-0 h-full w-full"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 6.5, ease: 'easeOut' }}
      >
        <img
          src={archScrollImg}
          alt="Royal Tamil Nadu temple arch and parchment scroll"
          className="h-full w-full object-cover object-center select-none"
          style={{ filter: 'sepia(0.14) saturate(1.22) contrast(1.04)' }}
          draggable={false}
        />
      </motion.div>

      <AtmosphericOverlay variant="petals" intensity="low" />

      {/* Flower Petals Flowing Downward from Lord Ganesha */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[9%] bottom-0 z-20 overflow-hidden"
          aria-hidden="true"
        >
          {blessingPetals.map((p) => (
            <motion.span
              key={p.id}
              className="absolute left-1/2 top-0 rounded-tl-full rounded-br-full"
              style={{
                width: p.size,
                height: p.size * 0.72,
                marginLeft: p.startX,
                background: p.isJasmine
                  ? 'linear-gradient(135deg, #fffdf9 0%, #f5e6c8 100%)'
                  : 'linear-gradient(135deg, #fbb6c8 0%, #e15b7c 100%)',
                boxShadow: '0 2px 5px rgba(80, 20, 35, 0.18)',
              }}
              initial={{ y: 0, x: 0, opacity: 0, rotate: 0, scale: 0.7 }}
              animate={{
                y: ['0%', '620%'],
                x: [0, p.driftX * 0.6, p.driftX],
                opacity: [0, 0.92, 0.85, 0],
                rotate: [0, 160, 340],
                scale: [0.7, 1, 0.85],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Top Center Full Lord Ganesha Medallion */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="pointer-events-none absolute inset-x-0 top-[4.5%] z-30 flex flex-col items-center"
      >
        <div className="relative h-[74px] w-[74px] sm:h-[82px] sm:w-[82px] overflow-hidden rounded-full border-2 border-[#c89228] bg-[#4a1220] shadow-[0_6px_22px_rgba(74,24,18,0.48),0_0_20px_rgba(245,196,82,0.6)]">
          <img
            src={ganeshaPosterImg}
            alt="Lord Ganesha"
            className="h-full w-full scale-[1.22] object-cover object-[50%_52%] select-none"
            draggable={false}
          />
        </div>

        {/* Highlighted WEDDING INVITATION Banner */}
        <div className="mt-1.5 rounded-full border border-amber-300/80 bg-[#5a1122] px-5 py-1 shadow-[0_4px_14px_rgba(40,6,14,0.45)]">
          <h1 className="font-display text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-amber-100">
            Wedding Invitation
          </h1>
        </div>
      </motion.div>

      {/* Invitation Text Fixed Inside the Painted Parchment Sheet (below top rod, above bottom rod) */}
      <div className="absolute inset-x-[26%] top-[44.5%] bottom-[12%] z-30 flex items-start justify-center pt-1">
        <div
          className="flex w-full flex-col items-center text-center text-[#24090e]"
          style={{ textShadow: '0 1px 1px rgba(255, 249, 232, 0.95)' }}
        >
          {/* Bride's Parents */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="space-y-[1px] leading-tight"
          >
            <p className="font-serif-elegant text-[10px] sm:text-[11px] font-bold text-[#2b0b12]">
              {brideParents.father}, {brideParents.fatherQualification}
            </p>
            <p className="font-serif-elegant text-[8px] sm:text-[9px] font-semibold text-[#471b24]">
              ({brideParents.fatherAffiliation})
            </p>
            <p className="font-serif-elegant italic text-[8.5px] font-bold text-[#7a4b14]">&amp;</p>
            <p className="font-serif-elegant text-[10px] sm:text-[11px] font-bold text-[#2b0b12]">
              {brideParents.mother}, {brideParents.motherQualification}
            </p>
            <p className="font-serif-elegant text-[8px] sm:text-[9px] font-semibold text-[#471b24]">
              {brideParents.location}
            </p>
          </motion.div>

          {/* Cordial Invitation Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="mt-1 px-1 font-serif-elegant italic text-[8.5px] sm:text-[9.5px] font-semibold leading-tight text-[#3b121b]"
          >
            {wording.invitationMessage}
          </motion.p>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.0, duration: 0.8 }}
            className="mt-1"
          >
            <h2 className="font-calligraphy text-[21px] sm:text-[24px] leading-none text-[#630b1c] drop-shadow-[0_1px_2px_rgba(255,244,214,0.95)]">
              {bride.name}
            </h2>
            <p className="mt-0.5 font-serif-elegant text-[7.5px] sm:text-[8.5px] font-bold leading-tight text-[#3d141d]">
              {bride.qualification} - {bride.organization}
            </p>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.5 }}
            className="my-0.5 font-serif-elegant italic text-[9.5px] font-bold text-[#6b1020]"
          >
            with
          </motion.span>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.9, duration: 0.8 }}
          >
            <h2 className="font-calligraphy text-[21px] sm:text-[24px] leading-none text-[#630b1c] drop-shadow-[0_1px_2px_rgba(255,244,214,0.95)]">
              {groom.name}
            </h2>
            <p className="mt-0.5 font-serif-elegant text-[7.5px] sm:text-[8.5px] font-bold leading-tight text-[#3d141d]">
              {groom.qualification} - {groom.organization}
            </p>
          </motion.div>

          {/* Groom's Parents */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.6, duration: 0.7 }}
            className="mt-1 border-t border-[#8a5816]/45 pt-1 font-serif-elegant text-[8.5px] sm:text-[9.5px] leading-tight text-[#2b0b12]"
          >
            <p className="font-bold">S/o {groomParents.father}</p>
            <p className="font-bold">{groomParents.mother}</p>
            <p className="text-[8px] font-semibold text-[#471b24]">{groomParents.location}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
