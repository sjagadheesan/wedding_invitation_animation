import React, { useRef } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ChevronDown, Pause, Play, RotateCcw } from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import { useAnimationTimeline } from './hooks/useAnimationTimeline';
import { PalaceDoors } from './components/PalaceDoors';
import { GaneshaScene } from './components/GaneshaScene';
import { WeddingInvitationScene } from './components/WeddingInvitationScene';
import { CouplePortraitScene } from './components/CouplePortraitScene';
import { WeddingCeremonyScene } from './components/WeddingCeremonyScene';
import { ReceptionScene } from './components/ReceptionScene';
import { FamilyClosingScene } from './components/FamilyClosingScene';
import { MusicControl, type MusicControlHandle } from './components/MusicControl';
import { EventDetails } from './components/EventDetails';
import { AtmosphericOverlay } from './components/AtmosphericOverlay';

export const App: React.FC = () => {
  const timeline = useAnimationTimeline();
  const musicRef = useRef<MusicControlHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const handleOpenInvitation = () => {
    timeline.start();
    musicRef.current?.playWithFade();
  };

  const handleReplay = () => {
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    timeline.replay();
    musicRef.current?.playWithFade();
  };

  const handleTogglePlayPause = () => {
    if (timeline.status === 'playing') {
      timeline.pause();
    } else {
      timeline.resume();
    }
  };

  const activeSceneId = timeline.currentScene.id;
  const isIdle = timeline.status === 'idle';
  const isDoorsOpening = timeline.status !== 'idle' && activeSceneId === 'palace-doors';

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen w-full text-[#2c1820]"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, #3c1e2e 0%, #24121d 55%, #160b12 100%)',
        }}
      >
        {/* Cinematic Hero Stage */}
        <main className="flex min-h-screen flex-col items-center justify-center px-3 py-4 sm:px-6 sm:py-6">
          {/* Top Controls Bar */}
          <div className="mb-3 flex w-full max-w-[420px] items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-1.5">
              {!isIdle && (
                <>
                  <button
                    type="button"
                    onClick={handleTogglePlayPause}
                    aria-label={timeline.status === 'playing' ? 'Pause invitation' : 'Play invitation'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-300/45 bg-[#2d1523]/85 text-amber-100 shadow transition hover:border-amber-300 cursor-pointer"
                  >
                    {timeline.status === 'playing' ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay invitation"
                    title="Replay from beginning"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-300/45 bg-[#2d1523]/85 text-amber-100 shadow transition hover:border-amber-300 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
              <span className="ml-1 font-serif-elegant text-xs sm:text-sm tracking-wide text-amber-200/90">
                {isIdle ? 'Royal Wedding Invitation' : timeline.currentScene.label}
              </span>
            </div>

            <MusicControl ref={musicRef} />
          </div>

          {/* 9:16 Vertical Royal Stage */}
          <div
            ref={stageRef}
            className="relative aspect-[9/16] w-full max-w-[420px] max-h-[82vh] overflow-hidden rounded-[28px] border-2 border-amber-400/55 bg-[#24121d] shadow-[0_25px_70px_rgba(0,0,0,0.65),0_0_40px_rgba(212,175,55,0.18)]"
          >
            {/* Continuous End-to-End Red Rose Flower & Petal Fall */}
            <AtmosphericOverlay variant="red-roses" intensity="medium" />

            {/* Layered Scenes */}
            <AnimatePresence mode="sync">
              {(isIdle || activeSceneId === 'palace-doors') && (
                <motion.div
                  key="palace-doors-layer"
                  className="absolute inset-0 z-20"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                >
                  <PalaceDoors
                    isIdle={isIdle}
                    isOpening={isDoorsOpening}
                    onOpen={handleOpenInvitation}
                  />
                </motion.div>
              )}

              {/* Keep Ganesha immediately visible behind doors as they open */}
              {(isDoorsOpening || activeSceneId === 'ganesha') && (
                <motion.div
                  key="ganesha-layer"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                >
                  <GaneshaScene />
                </motion.div>
              )}

              {activeSceneId === 'wedding-invitation' && (
                <motion.div
                  key="invitation-layer"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                >
                  <WeddingInvitationScene />
                </motion.div>
              )}

              {activeSceneId === 'couple-portrait' && (
                <motion.div
                  key="portrait-layer"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                >
                  <CouplePortraitScene />
                </motion.div>
              )}

              {activeSceneId === 'wedding-ceremony' && (
                <motion.div
                  key="ceremony-layer"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                >
                  <WeddingCeremonyScene />
                </motion.div>
              )}

              {activeSceneId === 'reception' && (
                <motion.div
                  key="reception-layer"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                >
                  <ReceptionScene />
                </motion.div>
              )}

              {activeSceneId === 'family-closing' && (
                <motion.div
                  key="family-layer"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                >
                  <FamilyClosingScene
                    isCompleted={timeline.status === 'completed'}
                    onReplay={handleReplay}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Scroll cue to Event Details */}
          <a
            href="#event-details"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-amber-200/80 transition hover:text-amber-100"
          >
            <span>Event Details, Countdown &amp; Location</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </main>

        {/* Readable Wedding & Reception Details */}
        <EventDetails onReplay={handleReplay} />

        <footer className="border-t border-amber-400/15 py-6 text-center text-xs text-amber-200/60">
          <p>
            {weddingConfig.bride.name} &amp; {weddingConfig.groom.name} &middot;{' '}
            {weddingConfig.wedding.date}
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
};

export default App;
