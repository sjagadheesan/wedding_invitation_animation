import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import goldenTempleFamilyImg from '../assets/illustrations/webp/golden-temple-family.webp';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';
import { ReplayInvitationButton } from './family/ReplayInvitationButton';

interface FamilyClosingSceneProps {
  isCompleted: boolean;
  onReplay: () => void;
}

export const FamilyClosingScene: React.FC<FamilyClosingSceneProps> = ({
  isCompleted,
  onReplay,
}) => {
  const { bride, groom } = weddingConfig;
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        '.fam-stage-wrap',
        { scale: 1.06, opacity: 0 },
        { scale: 1.0, opacity: 1, duration: 1.25, ease: 'power2.out' },
        0,
      );

      tl.to(
        '.fam-stage-wrap',
        { scale: 1.04, duration: 5.5, ease: 'sine.inOut' },
        1.25,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full w-full overflow-hidden bg-[#2b0f18]">
      {/* Blurred warm temple backdrop */}
      <img
        src={goldenTempleFamilyImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl select-none"
        draggable={false}
      />

      {/* Main Golden Temple Family Portrait */}
      <div className="fam-stage-wrap relative z-10 flex h-full w-full items-center justify-center">
        <img
          src={goldenTempleFamilyImg}
          alt={`Friends & Family portrait for ${bride.name} and ${groom.name}`}
          className="h-full w-full object-contain select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          draggable={false}
        />
      </div>

      {/* Warm Pulsing Temple & Lamp Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20"
        animate={prefersReducedMotion ? undefined : { opacity: [0.18, 0.4, 0.18] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 224, 150, 0.24) 0%, transparent 62%)',
        }}
      />

      {/* Floating Petals & Golden Particles */}
      <AtmosphericOverlay variant="celebration" intensity="medium" />

      {isCompleted && <ReplayInvitationButton onReplay={onReplay} />}
    </div>
  );
};
