import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import tamilReceptionImg from '../assets/illustrations/webp/tamil-reception-stage.webp';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const ReceptionScene: React.FC = () => {
  const { bride, groom } = weddingConfig;
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Gentle cinematic zoom on the Tamil temple reception invitation
      tl.fromTo(
        '.rec-stage-img',
        { scale: 1.07, opacity: 0 },
        { scale: 1.0, opacity: 1, duration: 1.2, ease: 'power2.out' },
        0,
      );

      tl.to(
        '.rec-stage-img',
        { scale: 1.04, duration: 5.2, ease: 'sine.inOut' },
        1.2,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full w-full overflow-hidden bg-[#2b0f18]">
      {/* Blurred warm backdrop so any aspect difference fills seamlessly */}
      <img
        src={tamilReceptionImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl select-none"
        draggable={false}
      />

      {/* Main Tamil Temple Wedding Reception Illustration */}
      <div className="rec-stage-img relative z-10 flex h-full w-full items-center justify-center">
        <img
          src={tamilReceptionImg}
          alt={`Grand Reception invitation for ${bride.name} and ${groom.name}`}
          className="h-full w-full object-contain select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          draggable={false}
        />
      </div>

      {/* Warm Pulsing Lamp & Arch Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20"
        animate={prefersReducedMotion ? undefined : { opacity: [0.22, 0.45, 0.22] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(255, 224, 150, 0.22) 0%, transparent 62%)',
        }}
      />

      {/* Floating Petals & Golden Particles */}
      <AtmosphericOverlay variant="celebration" intensity="medium" />
    </div>
  );
};
