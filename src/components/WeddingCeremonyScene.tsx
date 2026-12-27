import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import maroonGoldWeddingImg from '../assets/illustrations/webp/maroon-gold-wedding.webp';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const WeddingCeremonyScene: React.FC = () => {
  const { bride, groom } = weddingConfig;
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        '.cer-portrait',
        { scale: 1.06, opacity: 0 },
        { scale: 1.0, opacity: 1, duration: 1.2, ease: 'power2.out' },
        0,
      );

      tl.to(
        '.cer-portrait',
        { scale: 1.04, duration: 5.0, ease: 'sine.inOut' },
        1.2,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full w-full overflow-hidden bg-[#2b0f18]">
      {/* Blurred warm maroon-gold backdrop */}
      <img
        src={maroonGoldWeddingImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl select-none"
        draggable={false}
      />

      {/* Full Maroon & Gold Wedding Ceremony Invitation */}
      <div className="cer-portrait relative z-10 flex h-full w-full items-center justify-center">
        <img
          src={maroonGoldWeddingImg}
          alt={`Wedding Ceremony invitation for ${bride.name} and ${groom.name}`}
          className="h-full w-full object-contain select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          draggable={false}
        />
      </div>

      {/* Warm Pulsing Auspicious Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20"
        animate={prefersReducedMotion ? undefined : { opacity: [0.18, 0.4, 0.18] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(255, 232, 172, 0.24) 0%, transparent 60%)',
        }}
      />

      <AtmosphericOverlay variant="celebration" intensity="medium" />
    </div>
  );
};
