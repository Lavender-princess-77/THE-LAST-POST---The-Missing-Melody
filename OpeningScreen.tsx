import React, { useState } from 'react';
import { Volume2, VolumeX, HelpCircle, Compass, Play, RotateCcw, X } from 'lucide-react';
import type { AudioSettings } from '../types/game';

interface Props {
  hasSavedProgress: boolean;
  audioSettings: AudioSettings;
  reducedMotion: boolean;
  onStartGame: (resumeSaved: boolean) => void;
  onToggleMute: () => void;
  onChangeVolume: (vol: number) => void;
  onToggleReducedMotion: () => void;
}

export const OpeningScreen: React.FC<Props> = ({
  hasSavedProgress,
  audioSettings,
  reducedMotion,
  onStartGame,
  onToggleMute,
  onChangeVolume,
  onToggleReducedMotion,
}) => {
  const [modal, setModal] = useState<'HOW_TO_PLAY' | 'SOUND' | null>(null);

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10">
      <div className="w-full max-w-4xl space-y-5">

        {/* Illustrated Storybook Title Card */}
        <section className="rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Illustrated Post Office Scene */}
            <div className="md:col-span-6 relative bg-[#E8D2BA] border-b-2 md:border-b-0 md:border-r-2 border-[#68434A] p-6 flex items-center justify-center min-h-[260px] overflow-hidden">
              <svg
                viewBox="0 0 360 280"
                className="w-full max-w-[340px] h-auto"
                role="img"
                aria-label="Illustration of The Little Post Office at dusk with a warm glowing window and floating envelopes"
              >
                {/* Evening sky backdrop */}
                <rect x="12" y="12" width="336" height="256" rx="14" fill="#68434A" />
                <circle cx="290" cy="58" r="22" fill="#F5D989" opacity="0.9" />
                <circle cx="80" cy="48" r="2.5" fill="#FFF9EB" />
                <circle cx="142" cy="36" r="2" fill="#FFF9EB" />
                <circle cx="220" cy="46" r="3" fill="#C7B6DB" />

                {/* Rolling sage hills */}
                <path d="M 12 220 Q 110 175 210 212 T 348 205 L 348 268 L 12 268 Z" fill="#A9C5A0" />

                {/* Little Post Office Cottage */}
                <rect x="85" y="110" width="190" height="125" rx="4" fill="#FFF1D6" stroke="#472B30" strokeWidth="4" />
                {/* Sloped Roof */}
                <polygon points="68,116 180,48 292,116" fill="#F3B8AE" stroke="#472B30" strokeWidth="4" strokeLinejoin="round" />
                {/* Chimney */}
                <rect x="225" y="58" width="22" height="36" fill="#C96A5E" stroke="#472B30" strokeWidth="3" />

                {/* Warm Glowing Window */}
                <rect x="110" y="138" width="66" height="54" rx="4" fill="#F5D989" stroke="#472B30" strokeWidth="3.5" />
                <line x1="143" y1="138" x2="143" y2="192" stroke="#472B30" strokeWidth="3" />
                <line x1="110" y1="165" x2="176" y2="165" stroke="#472B30" strokeWidth="3" />

                {/* Postal Door */}
                <rect x="200" y="148" width="46" height="87" rx="4" fill="#B98A60" stroke="#472B30" strokeWidth="3.5" />
                <circle cx="236" cy="194" r="4" fill="#F5D989" stroke="#472B30" strokeWidth="2" />

                {/* Signboard */}
                <rect x="142" y="96" width="76" height="22" rx="4" fill="#FFF9EB" stroke="#472B30" strokeWidth="3" />
                <text x="180" y="111" textAnchor="middle" fill="#472B30" fontSize="10" fontWeight="700" fontFamily="monospace">
                  POST #404
                </text>

                {/* Cute Mailbox */}
                <rect x="50" y="196" width="8" height="40" fill="#472B30" />
                <rect x="38" y="176" width="32" height="22" rx="8" fill="#C7B6DB" stroke="#472B30" strokeWidth="3" />
                <rect x="44" y="184" width="16" height="4" fill="#472B30" />

                {/* Floating Animated Envelopes */}
                <g className="animate-letter-drift">
                  <rect x="42" y="88" width="28" height="20" rx="3" fill="#FFF9EB" stroke="#472B30" strokeWidth="2.5" />
                  <path d="M42 88 L56 99 L70 88" fill="none" stroke="#C96A5E" strokeWidth="2" />
                </g>
                <g className="animate-float-slow">
                  <rect x="288" y="120" width="28" height="20" rx="3" fill="#FFF9EB" stroke="#472B30" strokeWidth="2.5" />
                  <path d="M288 120 L302 131 L316 120" fill="none" stroke="#7B6399" strokeWidth="2" />
                  <text x="302" y="108" textAnchor="middle" fill="#F5D989" fontSize="16" fontWeight="700">♪</text>
                </g>
              </svg>
            </div>

            {/* Title, Premise & Primary Controls */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#68434A]">
                  Lost-Address Delivery Adventure · Custom 404 Experience
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#472B30] text-balance">
                  The Last Post
                </h1>
                <p className="font-display text-lg font-medium text-[#68434A]">
                  The Missing Melody
                </p>
                <p className="text-sm leading-relaxed text-[#472B30]/90">
                  Beyond the broken links of the internet sits a tiny postal town that delivers forgotten songs and unsent letters. One morning, Parcel #404 arrived with no address—and the music stopped. Step inside as temporary postmaster to recover four lost musical fragments, route impossible parcels, and finish a delivery that has waited too long.
                </p>
              </div>

              <div className="space-y-3">
                {hasSavedProgress ? (
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => onStartGame(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#A9C5A0] px-5 py-3 text-sm font-bold text-[#472B30] hover:bg-[#96B98C] transition-colors whitespace-nowrap"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Continue Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartGame(false)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF1D6] px-4 py-3 text-sm font-bold text-[#472B30] hover:bg-[#F5D989] transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>New Shift</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onStartGame(false)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#F5D989] px-6 py-3.5 text-base font-bold text-[#472B30] hover:bg-[#EACA72] transition-colors shadow-[0_3px_0_#472B30] active:translate-y-0.5 active:shadow-none whitespace-nowrap"
                  >
                    <Compass className="h-5 w-5" aria-hidden="true" />
                    <span>Start Delivery</span>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setModal('HOW_TO_PLAY')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF1D6] px-3 py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#E8D2BA] transition-colors whitespace-nowrap"
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>How to Play</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModal('SOUND')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF1D6] px-3 py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#E8D2BA] transition-colors whitespace-nowrap"
                  >
                    {audioSettings.muted ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>Sound Settings</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* How to Play Modal */}
      {modal === 'HOW_TO_PLAY' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#472B30]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="How to Play"
        >
          <div className="w-full max-w-lg rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#472B30]">How to Play</h2>
              <button
                onClick={() => setModal(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF1D6]"
                aria-label="Close How to Play"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-sm text-[#472B30]">
              <p><strong>Move:</strong> W A S D or Arrow Keys (hold Shift to hurry). On touch screens, use the on-screen directional pad.</p>
              <p><strong>Interact:</strong> Press <kbd className="rounded border border-[#68434A] bg-[#FFF1D6] px-1.5 py-0.5 font-mono-postal text-xs">E</kbd> (or Space / Enter / Tap Interact) near people, desks, doors, and glowing mission stations (<span className="font-mono-postal font-bold">M1–M5</span>).</p>
              <p><strong>Journal, Satchel & Map:</strong> Press <kbd className="rounded border border-[#68434A] bg-[#FFF1D6] px-1.5 py-0.5 font-mono-postal text-xs">J</kbd> for your Clue Journal, <kbd className="rounded border border-[#68434A] bg-[#FFF1D6] px-1.5 py-0.5 font-mono-postal text-xs">I</kbd> for Satchel, <kbd className="rounded border border-[#68434A] bg-[#FFF1D6] px-1.5 py-0.5 font-mono-postal text-xs">M</kbd> for Town Map, and <kbd className="rounded border border-[#68434A] bg-[#FFF1D6] px-1.5 py-0.5 font-mono-postal text-xs">Esc</kbd> to Pause.</p>
              <p><strong>Five Connected Missions + Secret Mystery:</strong> Sort the Misfiled Letters (Post Office), repair the Broken Signal & route parcels on the Impossible Parcel Conveyor (Workshop), restore The Missing Melody at the Chime Altar (Music Garden), decode the Secret Mailbox destination, and deliver Parcel #404 at the Starlight Final Mailbox!</p>
            </div>
            <button
              onClick={() => setModal(null)}
              className="w-full rounded-xl border-2 border-[#472B30] bg-[#F5D989] py-2.5 text-sm font-bold text-[#472B30]"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {/* Sound & Accessibility Settings Modal */}
      {modal === 'SOUND' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#472B30]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Sound and Motion Settings"
        >
          <div className="w-full max-w-md rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#472B30]">Sound & Accessibility</h2>
              <button
                onClick={() => setModal(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF1D6]"
                aria-label="Close Sound Settings"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#472B30]">
              <p className="text-xs text-[#68434A]">
                All music and sound effects are synthesized live via Web Audio API and begin only after you start or unmute. All puzzles include full visual cues so the game works silently too.
              </p>

              <div className="flex items-center justify-between">
                <span className="font-semibold">Audio Output</span>
                <button
                  onClick={onToggleMute}
                  className={`rounded-lg border-2 border-[#68434A] px-3 py-1.5 text-xs font-bold ${
                    audioSettings.muted ? 'bg-[#F3B8AE]' : 'bg-[#C7E1CF]'
                  }`}
                >
                  {audioSettings.muted ? 'Muted' : 'Enabled'}
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor="title-volume">Master Volume</label>
                  <span className="font-mono-postal">{Math.round(audioSettings.volume * 100)}%</span>
                </div>
                <input
                  id="title-volume"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(audioSettings.volume * 100)}
                  onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                  className="w-full accent-[#68434A]"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#68434A]/20">
                <span className="font-semibold">Reduced Motion</span>
                <button
                  onClick={onToggleReducedMotion}
                  className={`rounded-lg border-2 border-[#68434A] px-3 py-1.5 text-xs font-bold ${
                    reducedMotion ? 'bg-[#F5D989]' : 'bg-[#FFF1D6]'
                  }`}
                >
                  {reducedMotion ? 'On' : 'Off'}
                </button>
              </div>
            </div>

            <button
              onClick={() => setModal(null)}
              className="w-full rounded-xl border-2 border-[#472B30] bg-[#A9C5A0] py-2.5 text-sm font-bold text-[#472B30]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
