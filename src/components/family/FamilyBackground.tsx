import React from 'react';
import coupleBaseImg from '../../assets/illustrations/couple-wedding-base.jpg';

export const FamilyBackground: React.FC = () => {
  return (
    <div className="fam-palace-bg absolute inset-0 overflow-hidden">
      {/* Traditional Tamil Mandapam Arch & Carved Pillars */}
      <img
        src={coupleBaseImg}
        alt="Traditional Tamil wedding mandapam architecture"
        className="h-full w-full object-cover object-center select-none"
        style={{ filter: 'sepia(0.18) saturate(1.12) brightness(1.02)' }}
        draggable={false}
      />

      {/* Warm Golden Mandapam Illumination */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(255, 242, 204, 0.4) 0%, rgba(235, 192, 132, 0.22) 55%, rgba(68, 24, 40, 0.28) 100%)',
        }}
      />

      {/* Traditional White Kolam on the Mandapam Floor */}
      <svg
        viewBox="0 0 360 640"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g transform="translate(180, 588)" opacity="0.82">
          <ellipse cx="0" cy="0" rx="88" ry="22" fill="none" stroke="#fffaf0" strokeWidth="1.8" strokeDasharray="5 4" />
          <ellipse cx="0" cy="0" rx="64" ry="15" fill="none" stroke="#fffaf0" strokeWidth="1.5" />
          <path
            d="M-42 0 Q-21 -12 0 0 Q21 12 42 0 Q21 -12 0 0 Q-21 12 -42 0 Z"
            fill="none"
            stroke="#fffaf0"
            strokeWidth="1.4"
          />
          <circle cx="0" cy="0" r="4" fill="#d97706" opacity="0.8" />
          {[-50, -25, 25, 50].map((kx) => (
            <circle key={kx} cx={kx} cy="0" r="2.2" fill="#fffaf0" />
          ))}
        </g>
      </svg>

      {/* Decorative Antique-Gold Inner Frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-[22px] border border-amber-400/45 shadow-[inset_0_0_24px_rgba(212,175,55,0.2)]" />
    </div>
  );
};
