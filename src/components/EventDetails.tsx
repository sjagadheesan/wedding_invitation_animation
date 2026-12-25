import React from 'react';
import { Calendar, Clock, Info, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { Countdown } from './Countdown';
import { ShareButton } from './ShareButton';

interface EventDetailsProps {
  onReplay: () => void;
}

export const EventDetails: React.FC<EventDetailsProps> = ({ onReplay }) => {
  const { bride, groom, brideParents, groomParents, wedding, reception, venue, wording } =
    weddingConfig;

  return (
    <section
      id="event-details"
      aria-label="Wedding Details"
      className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6"
    >
      {/* Countdown */}
      <Countdown />

      {/* Couple & Parents Card */}
      <div className="rounded-3xl border border-amber-500/35 bg-[#faf6ef] p-6 sm:p-8 shadow-xl">
        <div className="text-center">
          <p className="font-display text-xs uppercase tracking-[0.26em] text-[#8a5d1c]">
            Together With Their Families
          </p>
          <p className="mx-auto mt-2 max-w-xl font-serif-elegant italic text-base sm:text-lg text-[#4e2a38]">
            &ldquo;{wording.invitationMessage}&rdquo;
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Bride & Bride's Parents */}
          <div className="rounded-2xl border border-amber-600/20 bg-white/75 p-5 text-center shadow-sm">
            <span className="inline-block rounded-full bg-[#f3cbd3]/55 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-[#6e1f38]">
              The Bride
            </span>
            <h3 className="mt-2 font-calligraphy text-3xl text-[#6e1f38]">{bride.name}</h3>
            <p className="text-xs font-semibold text-[#5a3644]">{bride.qualification}</p>
            <p className="mt-0.5 text-xs text-[#6d4554]">{bride.organization}</p>

            <div className="mx-auto my-3 h-px w-16 bg-amber-500/35" />

            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a5d1c]">
              Daughter of
            </p>
            <p className="mt-1 text-sm font-semibold text-[#3a1a27]">
              {brideParents.father}, {brideParents.fatherQualification}
            </p>
            <p className="text-xs text-[#6d4554]">{brideParents.fatherAffiliation}</p>
            <p className="mt-1 text-sm font-semibold text-[#3a1a27]">
              {brideParents.mother}, {brideParents.motherQualification}
            </p>
            <p className="text-xs text-[#6d4554]">{brideParents.location}</p>
          </div>

          {/* Groom & Groom's Parents */}
          <div className="rounded-2xl border border-amber-600/20 bg-white/75 p-5 text-center shadow-sm">
            <span className="inline-block rounded-full bg-[#e6e0ee] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-[#3b2d54]">
              The Groom
            </span>
            <h3 className="mt-2 font-calligraphy text-3xl text-[#3b2d54]">{groom.name}</h3>
            <p className="text-xs font-semibold text-[#4a395f]">{groom.qualification}</p>
            <p className="mt-0.5 text-xs text-[#5d4b75]">{groom.organization}</p>

            <div className="mx-auto my-3 h-px w-16 bg-amber-500/35" />

            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a5d1c]">
              Son of
            </p>
            <p className="mt-1 text-sm font-semibold text-[#3a1a27]">{groomParents.father}</p>
            <p className="mt-1 text-sm font-semibold text-[#3a1a27]">{groomParents.mother}</p>
            <p className="text-xs text-[#6d4554]">{groomParents.location}</p>
          </div>
        </div>
      </div>

      {/* Wedding & Reception Events */}
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Official Wedding Event */}
        <article className="flex flex-col justify-between rounded-3xl border border-amber-500/40 bg-[#faf6ef] p-6 shadow-lg">
          <div>
            <div className="flex items-center gap-2 text-[#7a1e38]">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <h3 className="font-display text-lg font-semibold">{wedding.title}</h3>
            </div>
            <div className="mt-4 space-y-2.5 text-sm text-[#3f1f2c]">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{wedding.date}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{wedding.time}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">{wedding.venue}</p>
                  <p className="text-xs text-[#6d4554]">{wedding.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-600/40 bg-[#5a2236] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-50 shadow transition hover:bg-[#702a43]"
            >
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              View Location
            </a>
          </div>
        </article>

        {/* Reception Event (Configurable, Provisional) */}
        <article className="flex flex-col justify-between rounded-3xl border border-amber-500/40 bg-[#faf6ef] p-6 shadow-lg">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#30235a]">
                <Sparkles className="h-4 w-4 text-amber-600" />
                <h3 className="font-display text-lg font-semibold">{reception.title}</h3>
              </div>
              {reception.provisional && (
                <span className="rounded-full border border-amber-400/70 bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-900">
                  Provisional
                </span>
              )}
            </div>

            <div className="mt-4 space-y-2.5 text-sm text-[#3f1f2c]">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{reception.date}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{reception.time}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">{reception.venue}</p>
                  <p className="text-xs text-[#6d4554]">{reception.location}</p>
                </div>
              </div>
            </div>

            {reception.provisional && reception.provisionalNote && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-300/60 bg-amber-50/90 p-2.5 text-[11px] leading-snug text-amber-950">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                <span>{reception.provisionalNote}</span>
              </div>
            )}
          </div>

          <div className="mt-5">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-600/40 bg-[#30235a] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-50 shadow transition hover:bg-[#3f2f73]"
            >
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              View Location
            </a>
          </div>
        </article>
      </div>

      {/* Share & Replay Actions + Closing */}
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-amber-500/35 bg-[#faf6ef] p-6 text-center shadow-lg">
        <p className="font-serif-elegant text-base italic text-[#5e2739]">
          {wording.closingFull}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ShareButton />
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-amber-600/40 bg-[#5a2236] px-5 py-2.5 text-sm font-medium text-amber-50 shadow-md transition hover:bg-[#702a43] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 text-amber-300" />
            <span>Replay Story</span>
          </button>
        </div>
      </div>
    </section>
  );
};
