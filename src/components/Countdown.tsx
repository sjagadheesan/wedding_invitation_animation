import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { useCountdown } from '../hooks/useCountdown';

export const Countdown: React.FC = () => {
  const { days, hours, minutes, seconds, isCompleted } = useCountdown();

  if (isCompleted) {
    return (
      <div className="rounded-2xl border border-amber-500/35 bg-[#faf6ef] p-6 text-center shadow-sm">
        <p className="font-serif-elegant text-lg font-semibold text-[#5a1f34]">
          {weddingConfig.countdown.completedMessage}
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-b from-[#faf6ef] to-[#f4eadb] p-5 sm:p-6 shadow-md">
      <p className="text-center font-display text-xs uppercase tracking-[0.26em] text-[#8a5d1c]">
        Counting Down to the Muhurtham
      </p>
      <p className="mt-1 text-center font-serif-elegant text-sm text-[#5c3645]">
        {weddingConfig.wedding.date} &middot; {weddingConfig.wedding.time} (IST)
      </p>

      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
        {units.map((u) => (
          <div
            key={u.label}
            className="flex flex-col items-center rounded-xl border border-amber-600/25 bg-white/80 px-2 py-3 shadow-inner"
          >
            <span className="font-display text-2xl sm:text-3xl font-bold text-[#5a1f34] tabular-nums">
              {String(u.value).padStart(2, '0')}
            </span>
            <span className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-widest text-[#7c5933]">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
