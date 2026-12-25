import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';

export const ClosingMessage: React.FC = () => {
  const { wording, bride, groom } = weddingConfig;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-5 z-30 flex justify-center px-5">
      <div className="parchment-card w-full max-w-[320px] rounded-2xl border border-amber-500/50 px-4 py-3 text-center">
        <div className="fam-closing-heading">
          <p className="font-serif-elegant text-xs sm:text-sm italic text-[#6d2940]">
            {wording.closingPrefix}
          </p>
          <h2 className="mt-0.5 font-calligraphy text-3xl sm:text-4xl leading-none text-[#5a1a30]">
            {wording.closingAudience}
          </h2>
        </div>
        <div className="mx-auto my-1.5 h-px w-24 bg-gradient-to-r from-transparent via-amber-600/65 to-transparent" />
        <p className="fam-closing-names font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9b6b20]">
          {bride.name.toUpperCase()} &amp; {groom.name.toUpperCase()}
        </p>
      </div>
    </div>
  );
};
