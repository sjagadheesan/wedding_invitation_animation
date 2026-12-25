import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { AtmosphericOverlay } from './AtmosphericOverlay';
import { FamilyBackground } from './family/FamilyBackground';
import { FloralDecorations } from './family/FloralDecorations';
import { FamilyCharacters } from './family/FamilyCharacters';
import { GroomCharacter } from './family/GroomCharacter';
import { BrideCharacter } from './family/BrideCharacter';
import { ClosingMessage } from './family/ClosingMessage';
import { ReplayInvitationButton } from './family/ReplayInvitationButton';

interface FamilyClosingSceneProps {
  isCompleted: boolean;
  onReplay: () => void;
}

export const FamilyClosingScene: React.FC<FamilyClosingSceneProps> = ({
  isCompleted,
  onReplay,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Phase 1: Palace background & carved pillars reveal
      tl.fromTo(
        '.fam-palace-bg',
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1.0, duration: 1.1, ease: 'power2.out' },
        0,
      );

      // Phase 2: Lanterns, fairy lights & floral decorations
      tl.fromTo(
        '.fam-lantern',
        { y: -26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power2.out' },
        0.3,
      );
      tl.fromTo(
        '.fam-fairy-lights',
        { opacity: 0 },
        { opacity: 0.9, duration: 1.0, ease: 'sine.inOut' },
        0.4,
      );
      tl.fromTo(
        '.fam-marigold',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.85, stagger: 0.06, ease: 'back.out(1.4)' },
        0.55,
      );

      // Phase 3: Coordinated family members entrance
      tl.fromTo(
        '.fam-back-elders',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, ease: 'power2.out' },
        0.85,
      );
      tl.fromTo(
        '.fam-left-women',
        { x: -28, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
        1.1,
      );
      tl.fromTo(
        '.fam-right-women',
        { x: 28, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
        1.15,
      );
      tl.fromTo(
        '.fam-front-kids',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, ease: 'power2.out' },
        1.4,
      );

      // Phase 4: Groom then Bride grand reveal in the center
      tl.fromTo(
        '.fam-groom-center',
        { scale: 0.94, y: 14, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
        1.65,
      );
      tl.fromTo(
        '.fam-bride-center',
        { scale: 0.94, y: 14, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 1.05, ease: 'power3.out' },
        1.95,
      );

      // Phase 5: Slow camera zoom-out to reveal complete family portrait
      tl.fromTo(
        '.fam-stage-wrap',
        { scale: 1.04 },
        { scale: 1.0, duration: 3.6, ease: 'sine.inOut' },
        2.6,
      );

      // Phase 6: Closing message reveal
      tl.fromTo(
        '.fam-closing-heading',
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
        2.35,
      );
      tl.fromTo(
        '.fam-closing-names',
        { y: 6, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power2.out' },
        2.95,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full w-full overflow-hidden bg-[#f5e3ca]">
      <div className="fam-stage-wrap relative h-full w-full">
        <FamilyBackground />
        <FloralDecorations />
        <GroomCharacter />
        <BrideCharacter />
        <FamilyCharacters />
        <AtmosphericOverlay variant="celebration" intensity="high" />
      </div>

      <ClosingMessage />
      {isCompleted && <ReplayInvitationButton onReplay={onReplay} />}
    </div>
  );
};
