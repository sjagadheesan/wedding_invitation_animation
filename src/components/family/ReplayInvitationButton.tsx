import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface ReplayInvitationButtonProps {
  onReplay: () => void;
}

export const ReplayInvitationButton: React.FC<ReplayInvitationButtonProps> = ({ onReplay }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.0 }}
      className="absolute inset-0 z-40 flex flex-col items-center justify-end bg-gradient-to-t from-[#2a121f]/88 via-[#2a121f]/25 to-transparent pb-8 px-6 text-center"
    >
      <p className="mb-3 font-serif-elegant text-sm text-[#faf6ef]">
        We look forward to celebrating with you
      </p>
      <button
        type="button"
        onClick={onReplay}
        className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-[#5a2236] px-6 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-amber-50 shadow-xl transition hover:bg-[#702a43] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
      >
        <RotateCcw className="h-4 w-4 text-amber-300" />
        Replay Invitation
      </button>
    </motion.div>
  );
};
