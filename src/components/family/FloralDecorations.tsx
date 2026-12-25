import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const FloralDecorations: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const lanterns = [
    { x: 46, y: 118 },
    { x: 100, y: 142 },
    { x: 260, y: 142 },
    { x: 314, y: 118 },
  ];

  const marigolds = [
    { x: 30, y: 186, r: 10 },
    { x: 64, y: 200, r: 9 },
    { x: 98, y: 188, r: 8.5 },
    { x: 262, y: 188, r: 8.5 },
    { x: 296, y: 200, r: 9 },
    { x: 330, y: 186, r: 10 },
  ];

  return (
    <svg
      viewBox="0 0 360 640"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="famLanternGlow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8d6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#f5b942" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f5b942" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bananaLeafGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4d9e3d" />
          <stop offset="100%" stopColor="#266322" />
        </linearGradient>
      </defs>

      {/* Banana Trees (Vaazhai Maram) Flanking Left & Right Mandapam Pillars */}
      {[12, 348].map((bx, idx) => {
        const dir = idx === 0 ? 1 : -1;
        return (
          <g key={`banana-${bx}`} className="fam-marigold" transform={`translate(${bx}, 320)`}>
            {/* Trunk */}
            <rect x="-5" y="20" width="10" height="260" rx="4" fill="#4f7c34" opacity="0.88" />
            {/* Lush Banana Leaves */}
            <path d={`M0 28 Q${dir * 38} -10 ${dir * 54} 24 Q${dir * 24} 38 0 28 Z`} fill="url(#bananaLeafGrad)" />
            <path d={`M0 36 Q${dir * 42} 14 ${dir * 58} 56 Q${dir * 24} 58 0 36 Z`} fill="#3b822e" />
            <path d={`M0 18 Q${dir * 20} -32 ${dir * 36} -8 Q${dir * 16} 12 0 18 Z`} fill="#58a846" />
          </g>
        );
      })}

      {/* Mango Leaf Thoranam (Maavilai Thoranam) across the Arch */}
      <g className="fam-marigold">
        <path d="M24 166 Q180 202 336 166" fill="none" stroke="#926227" strokeWidth="2" />
        {Array.from({ length: 15 }, (_, i) => {
          const t = i / 14;
          const x = 32 + t * 296;
          const y = 167 + Math.sin(t * Math.PI) * 18;
          return (
            <g key={`mango-${i}`} transform={`translate(${x}, ${y})`}>
              <path d="M0 0 Q-5 12 0 22 Q5 12 0 0 Z" fill={i % 2 === 0 ? '#2f7a2c' : '#419438'} />
              {i % 3 === 1 && <circle cx="0" cy="4" r="3.2" fill="#f59e0b" />}
            </g>
          );
        })}
      </g>

      {/* Twinkling Fairy Light Strings */}
      <g className="fam-fairy-lights">
        {[52, 86, 122, 158, 202, 238, 274, 308].map((lx, i) => (
          <g key={`fairy-${lx}`}>
            <line x1={lx} y1="0" x2={lx} y2={62 + (i % 3) * 14} stroke="#f5df96" strokeWidth="0.7" opacity="0.5" />
            <circle cx={lx} cy={62 + (i % 3) * 14} r="2" fill="#fff7d6" opacity="0.9" />
          </g>
        ))}
      </g>

      {/* Hanging Traditional Brass Lanterns */}
      {lanterns.map((l, idx) => (
        <motion.g
          key={`lantern-${idx}`}
          className="fam-lantern"
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [idx % 2 === 0 ? -1.4 : 1.4, idx % 2 === 0 ? 1.4 : -1.4, idx % 2 === 0 ? -1.4 : 1.4] }
          }
          transition={{ duration: 4.2 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: `${l.x}px 0px` }}
        >
          <line x1={l.x} y1="0" x2={l.x} y2={l.y} stroke="#b8892a" strokeWidth="1.4" />
          <circle cx={l.x} cy={l.y + 14} r="28" fill="url(#famLanternGlow2)" />
          <path
            d={`M${l.x - 8} ${l.y + 4} L${l.x + 8} ${l.y + 4} L${l.x + 11} ${l.y + 22} L${l.x - 11} ${l.y + 22} Z`}
            fill="#ffe599"
            stroke="#9c6f1d"
            strokeWidth="1.2"
          />
          <polygon
            points={`${l.x - 9},${l.y + 4} ${l.x},${l.y - 4} ${l.x + 9},${l.y + 4}`}
            fill="#b8892a"
          />
        </motion.g>
      ))}

      {/* Marigold Flower Clusters */}
      {marigolds.map((m, idx) => (
        <g key={`mari-${idx}`} className="fam-marigold" transform={`translate(${m.x}, ${m.y})`}>
          <circle cx="0" cy="0" r={m.r} fill="#f59e0b" opacity="0.94" />
          <circle cx="-6" cy="7" r={m.r * 0.75} fill="#fbbf24" opacity="0.9" />
          <circle cx="6" cy="7" r={m.r * 0.75} fill="#ea580c" opacity="0.86" />
        </g>
      ))}

      {/* Traditional Brass Kuthu Vilakku (Standing Oil Lamps) on Left & Right */}
      {[20, 340].map((kx) => (
        <g key={`vilakku-${kx}`} className="fam-lantern" transform={`translate(${kx}, 512)`}>
          <circle cx="0" cy="-6" r="22" fill="url(#famLanternGlow2)" />
          {/* Flame */}
          <path d="M0 -14 Q-4 -6 0 -2 Q4 -6 0 -14 Z" fill="#fff3b0" />
          {/* Brass Oil Cup & Stem */}
          <ellipse cx="0" cy="0" rx="10" ry="3.5" fill="#d4af37" />
          <rect x="-2" y="2" width="4" height="44" fill="#b8892a" />
          <ellipse cx="0" cy="48" rx="11" ry="4" fill="#9c6f1d" />
        </g>
      ))}
    </svg>
  );
};
