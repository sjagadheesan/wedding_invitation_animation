
import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const ShareButton: React.FC = () => {
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const handleShare = async () => {
    const url = window.location.origin + window.location.pathname;

    const shareText = [
      `Wedding Invitation: ${weddingConfig.bride.name} and ${weddingConfig.groom.name}`,
      `Date: ${weddingConfig.wedding.date}`,
      `Time: ${weddingConfig.wedding.time}`,
      `Venue: ${weddingConfig.wedding.venue}, ${weddingConfig.wedding.location}`,
    ].join('\n');

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${weddingConfig.bride.name} & ${weddingConfig.groom.name} | Wedding Invitation`,
          text: shareText,
          url: url,
        });

        setSharedFeedback(true);
        window.setTimeout(() => setSharedFeedback(false), 2500);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }
      }
    }

    const whatsappMessage = `${shareText}\nOpen Invitation: ${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/30 bg-[#1f6b47] px-5 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-[#19593a] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
    >
      {sharedFeedback ? (
        <>
          <Check className="h-4 w-4" />
          <span>Shared!</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          <span>Share Invitation</span>
        </>
      )}
    </button>
  );
};
