import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import receptionCoupleStageImg from '../assets/illustrations/reception-couple-stage.jpg';
import { weddingConfig } from '../config/weddingConfig';
import { AtmosphericOverlay } from './AtmosphericOverlay';

export const ReceptionScene: React.FC = () => {
  const { reception, bride, groom } = weddingConfig;
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Grand stage gentle zoom & parallax
      tl.fromTo(
        '.rec-stage-img',
        { scale: 1.0, y: 10 },
        { scale: 1.07, y: -6, duration: 6.2, ease: 'power1.out' },
        0,
      );

      // 2. Chandeliers & hanging floral garlands descend gently
      tl.fromTo(
        '.rec-chandelier',
        { y: -36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.25, stagger: 0.16, ease: 'power2.out' },
        0.2,
      );

      // 3. Fairy lights shimmer in
      tl.fromTo(
        '.rec-fairy-lights',
        { opacity: 0 },
        { opacity: 0.9, duration: 1.3, ease: 'sine.inOut' },
        0.35,
      );

      // 4. Decorative reception panel entrance
      tl.fromTo(
        '.rec-panel',
        { y: -18, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out' },
        0.7,
      );

      // 5. Couple portrait caption reveal at bottom
      tl.fromTo(
        '.rec-caption',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
        1.4,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full w-full overflow-hidden bg-[#231b3d]">
      {/* Painterly Reception Couple & Royal Arch Stage */}
      <div className="rec-stage-img absolute inset-0 h-full w-full">
        <img
          src={receptionCoupleStageImg}
          alt={`${bride.name} in pink lehenga and ${groom.name} in royal-blue sherwani at the grand reception`}
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </div>

      {/* Twilight Lavender-Blue & Golden Stage Lighting Grade */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 224, 155, 0.16) 0%, rgba(56, 38, 96, 0.24) 60%, rgba(22, 16, 46, 0.56) 100%)',
        }}
      />

      {/* Warm Pulsing Stage Spotlight behind the Couple */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={prefersReducedMotion ? undefined : { opacity: [0.28, 0.55, 0.28] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 54%, rgba(255, 232, 175, 0.36) 0%, transparent 52%)',
        }}
      />

      {/* Ornate Crystal Chandeliers, Hanging Garlands & Fairy Lights SVG Overlay */}
      <svg
        viewBox="0 0 360 640"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="chandelierGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#f5cf6e" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f5cf6e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm Golden Fairy-Light Curtain */}
        <g className="rec-fairy-lights">
          {[42, 74, 108, 144, 180, 216, 252, 286, 318].map((lx, idx) => {
            const drop = 56 + ((idx % 3) * 18);
            return (
              <g key={`fairy-${lx}`}>
                <line
                  x1={lx}
                  y1="0"
                  x2={lx}
                  y2={drop}
                  stroke="#f5df96"
                  strokeWidth="0.7"
                  opacity="0.45"
                />
                <circle cx={lx} cy={drop} r="2.2" fill="#fff7d6" opacity="0.9" />
                <circle cx={lx} cy={drop * 0.55} r="1.5" fill="#ffe7a3" opacity="0.75" />
              </g>
            );
          })}
        </g>

        {/* Left & Right Hanging Pink/White Floral Garlands */}
        <g className="rec-chandelier">
          {[28, 332].map((gx) => (
            <g key={`garland-${gx}`} transform={`translate(${gx}, 0)`}>
              <line x1="0" y1="0" x2="0" y2="112" stroke="#e9d8be" strokeWidth="1.5" />
              {[18, 34, 50, 66, 82, 98].map((gy, j) => (
                <circle
                  key={gy}
                  cx={(j % 2 === 0 ? -1 : 1) * 2.5}
                  cy={gy}
                  r={j % 2 === 0 ? 5.5 : 4.2}
                  fill={j % 3 === 0 ? '#f8c3d0' : '#fff7f2'}
                  opacity="0.92"
                />
              ))}
              <circle cx="0" cy="112" r="5" fill="#f5df96" />
            </g>
          ))}
        </g>

        {/* Grand Center Crystal Chandelier */}
        <g className="rec-chandelier" transform="translate(180, 0)">
          <circle cx="0" cy="48" r="58" fill="url(#chandelierGlow)" />
          <line x1="0" y1="0" x2="0" y2="26" stroke="#f5df96" strokeWidth="2.2" />
          {/* Upper tier */}
          <path d="M-44 34 Q0 52 44 34" fill="none" stroke="#f5df96" strokeWidth="2" />
          <path d="M-30 42 Q0 64 30 42" fill="none" stroke="#fff4d6" strokeWidth="1.3" />
          {[-38, -24, -10, 10, 24, 38].map((cx, idx) => (
            <g key={`c1-${idx}`} transform={`translate(${cx}, ${34 + (idx % 2) * 3})`}>
              <line x1="0" y1="0" x2="0" y2="14" stroke="#f5df96" strokeWidth="0.9" />
              <polygon points="0,14 -2.4,19 0,23 2.4,19" fill="#fff9e2" />
            </g>
          ))}
          {/* Lower finial */}
          <polygon points="0,56 -4,64 0,72 4,64" fill="#fff4c4" />
        </g>
      </svg>

      {/* Floating Petals & Golden Light Particles */}
      <AtmosphericOverlay variant="celebration" intensity="high" />

      {/* Ornate Ivory & Gold Reception Details Panel */}
      <div className="rec-panel absolute inset-x-0 top-5 z-30 flex justify-center px-5">
        <div className="parchment-card w-full max-w-[312px] rounded-2xl border border-amber-400/60 px-4 py-3 text-center">
          <div className="flex items-center justify-center gap-2">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#35235c]">
              {reception.title}
            </p>
            {reception.provisional && (
              <span className="rounded-full border border-amber-400/80 bg-amber-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-amber-900">
                Provisional
              </span>
            )}
          </div>
          <div className="mx-auto my-1.5 h-px w-24 bg-gradient-to-r from-transparent via-amber-600/65 to-transparent" />
          <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#2a1c36]">
            {reception.date}
          </p>
          <p className="text-xs font-medium text-[#4e3866]">{reception.time}</p>
          <p className="mt-1 font-display text-xs font-semibold text-[#2e1e40]">
            {reception.venue}
          </p>
          <p className="text-[11px] text-[#55426b]">{reception.location}</p>
        </div>
      </div>

      {/* Bottom Celebratory Portrait Caption */}
      <div className="rec-caption pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#191233]/88 via-[#191233]/40 to-transparent px-6 pb-6 pt-12 text-center">
        <p className="font-serif-elegant text-[11px] uppercase tracking-[0.25em] text-amber-200/90">
          Evening of Joy &amp; Blessings
        </p>
        <p className="mt-0.5 font-calligraphy text-2xl sm:text-3xl text-amber-50 drop-shadow">
          {bride.name} &amp; {groom.name}
        </p>
      </div>
    </div>
  );
};
