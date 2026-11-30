import React, { useState } from 'react';
import { Home, Music, RotateCcw, Compass, Film, CheckCircle2, Circle } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';
import type { GameSaveState } from '../types/game';
import { MISSIONS, isMissionCompleted } from '../data/gameData';
import { DeliveryCinematic } from './DeliveryCinematic';

interface Props {
  gameState: GameSaveState;
  fragmentsCount: number;
  reducedMotion: boolean;
  onPlayAgain: () => void;
  onExploreAgain: () => void;
}

export const EndingScreen: React.FC<Props> = ({
  gameState,
  fragmentsCount,
  reducedMotion,
  onPlayAgain,
  onExploreAgain,
}) => {
  const [showCinematic, setShowCinematic] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  const missionsCompleted = MISSIONS.filter((m) => isMissionCompleted(m.id, gameState.flags)).length;

  const destination = gameState.solvedAddress || {
    recipient: 'Clara Finch',
    houseNumber: '404',
    street: 'Starlight Lane',
  };

  const optionalDiscoveries = [
    { label: 'Locked Cedar Cabinet', done: gameState.flags.drawerUnlocked },
    { label: 'Address Clue Desk', done: gameState.flags.addressRecovered },
    { label: 'Garden Pipe Organ', done: gameState.flags.optionalInstrumentPlayed },
    { label: 'Starlight Shelf Stamp', done: gameState.inventory.includes('starlight_stamp') },
  ];
  const optionalDoneCount = optionalDiscoveries.filter((d) => d.done).length;

  if (showCinematic) {
    return (
      <main className="flex-1 flex items-center justify-center px-3 py-6 sm:px-6">
        <DeliveryCinematic
          reducedMotion={reducedMotion}
          onFinish={() => setShowCinematic(false)}
        />
      </main>
    );
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-6 sm:py-10">
      <div className="w-full max-w-4xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden">
        {/* Top banner */}
        <div className="border-b-2 border-[#68434A] bg-[#C7E1CF]/65 px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-postal text-xs font-bold text-[#472B30]">
            DELIVERY COMPLETE — 404 · {destination.houseNumber} {destination.street.toUpperCase()}
          </p>
          <button
            type="button"
            onClick={() => setShowCinematic(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] px-3 py-1 text-xs font-bold text-[#472B30] hover:bg-[#F5D989]"
          >
            <Film className="h-3.5 w-3.5" />
            <span>Replay Delivery Cinematic</span>
          </button>
        </div>

        {/* Split-Layout Completion Screen */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Panel: Scene Illustration, Recipient & Story Message */}
          <div className="md:col-span-6 p-6 flex flex-col justify-between gap-4 border-b-2 md:border-b-0 md:border-r-2 border-[#68434A] bg-[#FFF1D6]/60">
            <div className="rounded-xl border-2 border-[#68434A] bg-[#472B30] p-4 flex items-center justify-center">
              <svg
                viewBox="0 0 420 190"
                className="w-full max-w-[360px] h-auto"
                role="img"
                aria-label="House of Unfinished Songs at 404 Starlight Lane glowing warmly beneath starlight"
              >
                <rect x="0" y="0" width="420" height="190" rx="10" fill="#472B30" />
                <circle cx="350" cy="42" r="20" fill="#F5D989" />
                <circle cx="65" cy="36" r="2.5" fill="#FFF9EB" />
                <circle cx="145" cy="52" r="2" fill="#C7B6DB" />
                <path d="M 0 152 Q 110 124 220 146 T 420 142 L 420 190 L 0 190 Z" fill="#A9C5A0" />
                {/* House of Unfinished Songs */}
                <rect x="200" y="68" width="136" height="86" fill="#FFF1D6" stroke="#FFF9EB" strokeWidth="2" />
                <polygon points="186,72 268,26 350,72" fill="#F3B8AE" stroke="#FFF9EB" strokeWidth="2" />
                <rect x="220" y="94" width="38" height="32" fill="#F5D989" />
                <line x1="239" y1="94" x2="239" y2="126" stroke="#472B30" strokeWidth="2" />
                <line x1="220" y1="110" x2="258" y2="110" stroke="#472B30" strokeWidth="2" />
                <rect x="280" y="98" width="30" height="56" fill="#B98A60" />
                {/* Mailbox */}
                <rect x="136" y="118" width="6" height="34" fill="#FFF1D6" />
                <rect x="123" y="102" width="32" height="20" rx="6" fill="#C7B6DB" stroke="#FFF9EB" strokeWidth="2" />
                {/* Parcel #404 */}
                <rect x="76" y="116" width="26" height="19" rx="3" fill="#FFF1D6" stroke="#F5D989" strokeWidth="2" />
                <path d="M89 116V135M76 125H102" stroke="#C7B6DB" strokeWidth="3" />
                {/* Floating Notes */}
                <text x="100" y="76" fill="#F5D989" fontSize="22" className={reducedMotion ? '' : 'animate-float-slow'}>♪</text>
                <text x="155" y="54" fill="#C7E1CF" fontSize="22" className={reducedMotion ? '' : 'animate-letter-drift'}>♫</text>
                <text x="366" y="92" fill="#C7B6DB" fontSize="18" className={reducedMotion ? '' : 'animate-float-slow'}>✦</text>
              </svg>
            </div>

            <div className="space-y-2">
              <div className="rounded-xl border border-[#68434A]/35 bg-[#FFF9EB] px-3.5 py-2.5 text-xs">
                <p className="font-mono-postal font-bold text-[#68434A]">RECIPIENT & DESTINATION</p>
                <p className="mt-0.5 font-display text-base font-bold text-[#472B30]">
                  {destination.recipient} · {destination.houseNumber} {destination.street}
                </p>
                <p className="text-[#68434A]">House of Unfinished Songs</p>
              </div>

              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#472B30]">
                The Missing Melody Has Finally Found Its Home.
              </h1>
              <p className="text-xs sm:text-sm leading-relaxed text-[#472B30]/90">
                As Parcel #404 opens on the porch of Starlight Lane, all four recovered melody fragments weave into one complete violin song, lighting every window along the lane.
              </p>
            </div>
          </div>

          {/* Right Panel: Stats & Actions */}
          <div className="md:col-span-6 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#472B30]">
                Postmaster Shift Summary
              </h2>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border-2 border-[#5B7E52] bg-[#C7E1CF]/50 p-3">
                  <span className="font-mono-postal text-[11px] text-[#472B30]">MISSIONS</span>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#472B30]">
                    {missionsCompleted} / 5
                  </p>
                </div>
                <div className="rounded-xl border-2 border-[#68434A] bg-[#F5D989]/55 p-3">
                  <span className="font-mono-postal text-[11px] text-[#472B30]">MELODY FRAGMENTS</span>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#472B30]">
                    {fragmentsCount} / 4
                  </p>
                </div>
                <div className="rounded-xl border-2 border-[#68434A]/60 bg-[#FFF1D6] p-3">
                  <span className="font-mono-postal text-[11px] text-[#68434A]">ITEMS COLLECTED</span>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#472B30]">
                    {gameState.inventory.length} / 15
                  </p>
                </div>
                <div className="rounded-xl border-2 border-[#68434A]/60 bg-[#C7B6DB]/35 p-3">
                  <span className="font-mono-postal text-[11px] text-[#472B30]">OPTIONAL SECRETS</span>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#472B30]">
                    {optionalDoneCount} / {optionalDiscoveries.length}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#68434A]/35 bg-[#FFF1D6] p-3 space-y-1.5">
                <p className="text-xs font-bold text-[#472B30]">Optional Discoveries</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {optionalDiscoveries.map((item) => (
                    <div key={item.label} className="flex items-center gap-1.5 text-[#472B30]">
                      {item.done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#5B7E52] shrink-0" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-[#68434A]/50 shrink-0" />
                      )}
                      <span className={item.done ? 'font-semibold' : 'text-[#68434A]'}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#68434A]/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.unlock();
                    audioEngine.playFinaleMelody();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#C7B6DB] px-4 py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#B8A3D0] whitespace-nowrap"
                >
                  <Music className="h-4 w-4" />
                  <span>Replay Final Melody</span>
                </button>
                <button
                  type="button"
                  onClick={onExploreAgain}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#A9C5A0] px-4 py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#95B88B] whitespace-nowrap"
                >
                  <Compass className="h-4 w-4" />
                  <span>Explore Again</span>
                </button>
              </div>

              {confirmReset ? (
                <div className="rounded-xl border-2 border-[#C96A5E] bg-[#F3B8AE]/45 p-3 space-y-2 text-xs">
                  <p className="font-bold text-[#472B30]">
                    Reset all missions and start a fresh shift?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onPlayAgain}
                      className="flex-1 rounded-lg border-2 border-[#472B30] bg-[#F5D989] py-1.5 font-bold text-[#472B30] hover:bg-[#EACA72]"
                    >
                      Yes, Start New Shift
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] py-1.5 font-bold text-[#472B30]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#F5D989] px-4 py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#EACA72] whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Play Again</span>
                  </button>
                  <a
                    href="/"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF1D6] px-4 py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#E8D2BA] whitespace-nowrap"
                  >
                    <Home className="h-4 w-4" />
                    <span>Return Home</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
