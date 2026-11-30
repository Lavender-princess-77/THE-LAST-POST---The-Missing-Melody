import React from 'react';
import { CheckCircle2, Circle, Lock, Clock, Music, KeyRound } from 'lucide-react';
import type { ProgressionFlags } from '../types/game';
import {
  MISSIONS,
  getCurrentMission,
  getMissionStatus,
  isMissionCompleted,
  isSecretMailboxUnlocked,
} from '../data/gameData';

interface Props {
  flags: ProgressionFlags;
  fragmentsCount: number;
  onOpenJournal: () => void;
}

export const MissionTrackerBar: React.FC<Props> = ({
  flags,
  fragmentsCount,
  onOpenJournal,
}) => {
  const current = getCurrentMission(flags);
  const completedCount = MISSIONS.filter((m) => isMissionCompleted(m.id, flags)).length;
  const mysteryReady = isSecretMailboxUnlocked(flags);
  const mysteryDone = flags.secretMailboxOpened;

  return (
    <section
      aria-label="Mission Progress Tracker"
      className="w-full max-w-[820px] mx-auto rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] px-3 py-2 shadow-sm space-y-1.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          {MISSIONS.map((m) => {
            const status = getMissionStatus(m.id, flags);
            const statusLabel =
              status === 'completed'
                ? 'Completed'
                : status === 'in_progress'
                ? 'In Progress'
                : status === 'available'
                ? 'Available'
                : 'Locked';

            const badge = (
              <button
                key={m.id}
                type="button"
                onClick={onOpenJournal}
                title={`${m.title} (${statusLabel})`}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold transition-colors whitespace-nowrap ${
                  status === 'completed'
                    ? 'border-[#5B7E52] bg-[#C7E1CF] text-[#472B30]'
                    : status === 'in_progress'
                    ? 'border-[#C96A5E] bg-[#F3B8AE]/65 text-[#472B30]'
                    : status === 'available'
                    ? 'border-[#472B30] bg-[#F5D989] text-[#472B30]'
                    : 'border-[#68434A]/30 bg-[#FFF1D6] text-[#68434A]/70'
                }`}
              >
                {status === 'completed' ? (
                  <CheckCircle2 className="h-3 w-3 text-[#5B7E52]" aria-hidden="true" />
                ) : status === 'in_progress' ? (
                  <Clock className="h-3 w-3 text-[#472B30]" aria-hidden="true" />
                ) : status === 'available' ? (
                  <Circle className="h-3 w-3 text-[#472B30]" aria-hidden="true" />
                ) : (
                  <Lock className="h-3 w-3 text-[#68434A]/70" aria-hidden="true" />
                )}
                <span className="font-mono-postal">M{m.id}</span>
                <span className="hidden md:inline font-normal text-[10px] opacity-85">
                  · {statusLabel}
                </span>
              </button>
            );

            if (m.id === 4) {
              return (
                <React.Fragment key="m4-and-mystery">
                  {badge}
                  <button
                    type="button"
                    onClick={onOpenJournal}
                    title={`Secret Mailbox Address Mystery (${
                      mysteryDone ? 'Solved' : mysteryReady ? 'Available' : 'Locked'
                    })`}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold transition-colors whitespace-nowrap ${
                      mysteryDone
                        ? 'border-[#5B7E52] bg-[#C7E1CF] text-[#472B30]'
                        : mysteryReady
                        ? 'border-[#472B30] bg-[#C7B6DB] text-[#472B30]'
                        : 'border-[#68434A]/30 bg-[#FFF1D6] text-[#68434A]/70'
                    }`}
                  >
                    {mysteryDone ? (
                      <CheckCircle2 className="h-3 w-3 text-[#5B7E52]" aria-hidden="true" />
                    ) : mysteryReady ? (
                      <KeyRound className="h-3 w-3 text-[#472B30]" aria-hidden="true" />
                    ) : (
                      <Lock className="h-3 w-3 text-[#68434A]/70" aria-hidden="true" />
                    )}
                    <span className="font-mono-postal">Address</span>
                  </button>
                </React.Fragment>
              );
            }

            return badge;
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#472B30]">
          <Music className="h-3.5 w-3.5 text-[#7B6399]" aria-hidden="true" />
          <span className="font-mono-postal">{fragmentsCount}/4 Fragments</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-postal">{completedCount}/5 Missions</span>
        </div>
      </div>

      <p className="text-xs text-[#472B30] truncate">
        <span className="font-bold text-[#68434A]">Current Objective: </span>
        <span>
          {flags.mission5FinalDelivery
            ? 'All 5 missions complete! Explore freely or uncover optional garden secrets.'
            : mysteryReady && !mysteryDone
            ? 'Find the overgrown Secret Mailbox behind the northeast Music Garden hedges and solve the Address Mystery to unlock Mission 5.'
            : current.shortObjective}
        </span>
      </p>
    </section>
  );
};
