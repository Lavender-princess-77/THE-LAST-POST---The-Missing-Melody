import React from 'react';
import { BookOpen, CheckCircle2, Circle, Clock, Lock, X } from 'lucide-react';
import type { JournalEntry, ProgressionFlags } from '../types/game';
import { MISSIONS, getMissionStatus, isSecretMailboxUnlocked } from '../data/gameData';

interface Props {
  entries: JournalEntry[];
  clues: string[];
  flags: ProgressionFlags;
  onClose: () => void;
}

export const JournalModal: React.FC<Props> = ({ entries, clues, flags, onClose }) => {
  const secretReady = isSecretMailboxUnlocked(flags);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#472B30]/60 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Postmaster Clue Journal"
    >
      <div className="w-full max-w-2xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#68434A] bg-[#F5D989]/70 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#472B30]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#472B30]">
                Postmaster’s Clue Journal
              </h2>
              <p className="text-xs text-[#68434A]">
                Missions, address mystery & discovered clues
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] hover:bg-[#F3B8AE] shrink-0"
            aria-label="Close Journal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* 5 Connected Missions + Secret Mailbox Mystery Checklist */}
          <section className="space-y-2">
            <h3 className="font-display text-sm font-bold text-[#472B30]">
              Connected Missions & Address Mystery
            </h3>
            <div className="space-y-2">
              {MISSIONS.map((m) => {
                const status = getMissionStatus(m.id, flags);
                const statusText =
                  status === 'completed'
                    ? 'Completed'
                    : status === 'in_progress'
                    ? `In Progress · ${m.areaLabel}`
                    : status === 'available'
                    ? `Available · ${m.areaLabel}`
                    : m.id === 5 && secretReady && !flags.secretMailboxOpened
                    ? 'Locked · Solve Secret Mailbox First'
                    : `Locked · ${m.areaLabel}`;

                const card = (
                  <div
                    key={m.id}
                    className={`flex items-start gap-2.5 rounded-xl border-2 px-3 py-2.5 text-xs ${
                      status === 'completed'
                        ? 'border-[#5B7E52] bg-[#C7E1CF]/45'
                        : status === 'in_progress'
                        ? 'border-[#C96A5E] bg-[#F3B8AE]/35'
                        : status === 'available'
                        ? 'border-[#472B30] bg-[#F5D989]/40'
                        : 'border-[#68434A]/30 bg-[#FFF1D6] opacity-80'
                    }`}
                  >
                    {status === 'completed' ? (
                      <CheckCircle2 className="h-4 w-4 text-[#5B7E52] shrink-0 mt-0.5" />
                    ) : status === 'in_progress' ? (
                      <Clock className="h-4 w-4 text-[#C96A5E] shrink-0 mt-0.5" />
                    ) : status === 'available' ? (
                      <Circle className="h-4 w-4 text-[#472B30] shrink-0 mt-0.5" />
                    ) : (
                      <Lock className="h-4 w-4 text-[#68434A]/60 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#472B30]">{m.title}</span>
                        <span className="font-mono-postal text-[11px] font-semibold text-[#68434A]">
                          {statusText}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[#472B30]/85">{m.shortObjective}</p>
                    </div>
                  </div>
                );

                if (m.id === 4) {
                  return (
                    <React.Fragment key="m4-with-mystery">
                      {card}
                      <div
                        className={`flex items-start gap-2.5 rounded-xl border-2 px-3 py-2.5 text-xs ${
                          flags.secretMailboxOpened
                            ? 'border-[#5B7E52] bg-[#C7E1CF]/45'
                            : secretReady
                            ? 'border-[#472B30] bg-[#C7B6DB]/45'
                            : 'border-[#68434A]/30 bg-[#FFF1D6] opacity-80'
                        }`}
                      >
                        {flags.secretMailboxOpened ? (
                          <CheckCircle2 className="h-4 w-4 text-[#5B7E52] shrink-0 mt-0.5" />
                        ) : secretReady ? (
                          <Circle className="h-4 w-4 text-[#472B30] shrink-0 mt-0.5" />
                        ) : (
                          <Lock className="h-4 w-4 text-[#68434A]/60 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-[#472B30]">
                              Mystery · The Secret Mailbox (Address Deduction)
                            </span>
                            <span className="font-mono-postal text-[11px] font-semibold text-[#68434A]">
                              {flags.secretMailboxOpened
                                ? 'Solved'
                                : secretReady
                                ? 'Required Before M5 · Music Garden'
                                : 'Locked · Finish M1–M4'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[#472B30]/85">
                            Locate the overgrown Secret Mailbox behind the northeast garden hedges and connect earlier clues to enter Recipient Name, House Number, and Street.
                          </p>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                }

                return card;
              })}
            </div>
          </section>

          {/* Discovered Story Entries */}
          <section className="space-y-2">
            <h3 className="font-display text-sm font-bold text-[#472B30]">
              Discovered Notes ({entries.length})
            </h3>
            <div className="space-y-2">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-[#68434A]/35 bg-[#FFF1D6] p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#472B30]">{entry.title}</span>
                    <span className="text-[11px] text-[#68434A]">{entry.source}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#472B30]/90">{entry.text}</p>
                </div>
              ))}
            </div>
          </section>

          {clues.length > 0 && (
            <section className="rounded-xl border border-[#68434A]/30 bg-[#E8D2BA]/40 p-3">
              <h3 className="text-xs font-bold text-[#472B30] mb-1.5">Quick Clue Summary</h3>
              <ul className="list-disc pl-4 space-y-1 text-xs text-[#472B30]">
                {clues.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
