import React, { useState } from 'react';
import { Home, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import type { AudioSettings } from '../types/game';

interface Props {
  audioSettings: AudioSettings;
  reducedMotion: boolean;
  onResume: () => void;
  onToggleMute: () => void;
  onChangeVolume: (vol: number) => void;
  onToggleReducedMotion: () => void;
  onRestartConfirm: () => void;
}

export const PauseModal: React.FC<Props> = ({
  audioSettings,
  reducedMotion,
  onResume,
  onToggleMute,
  onChangeVolume,
  onToggleReducedMotion,
  onRestartConfirm,
}) => {
  const [confirmRestart, setConfirmRestart] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#472B30]/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Pause Menu"
    >
      <div className="w-full max-w-md rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between border-b-2 border-[#68434A] bg-[#E8D2BA] px-5 py-3">
          <h2 className="font-display text-xl font-bold text-[#472B30]">Post Office Paused</h2>
          <button
            onClick={onResume}
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF9EB]"
            aria-label="Resume Game"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <button
            onClick={onResume}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#A9C5A0] py-2.5 text-sm font-bold text-[#472B30] hover:bg-[#96B98C]"
          >
            <Play className="h-4 w-4" />
            Resume Delivery
          </button>

          {/* Controls */}
          <div className="rounded-xl border border-[#68434A]/30 bg-[#FFF1D6] p-3 text-xs text-[#472B30] space-y-1">
            <p className="font-bold">Controls</p>
            <p>Move: WASD / Arrow Keys · Run: Hold Shift</p>
            <p>Interact: E / Space / Enter · Journal: J · Satchel: I · Map: M</p>
          </div>

          {/* Sound Settings */}
          <div className="rounded-xl border border-[#68434A]/30 bg-[#FFF1D6] p-3 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#472B30]">Sound</span>
              <button
                onClick={onToggleMute}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#68434A] bg-[#FFF9EB] px-2.5 py-1 text-xs font-bold text-[#472B30]"
              >
                {audioSettings.muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{audioSettings.muted ? 'Muted' : 'On'}</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={100}
                value={Math.round(audioSettings.volume * 100)}
                onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                className="w-full accent-[#68434A]"
              />
              <span className="font-mono-postal text-xs font-semibold text-[#68434A] w-10 text-right">
                {Math.round(audioSettings.volume * 100)}%
              </span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-[#68434A]/15">
              <span className="text-xs font-bold text-[#472B30]">Reduced Motion</span>
              <button
                onClick={onToggleReducedMotion}
                className={`rounded-lg border border-[#68434A] px-2.5 py-1 text-xs font-bold ${
                  reducedMotion ? 'bg-[#F5D989]' : 'bg-[#FFF9EB]'
                }`}
              >
                {reducedMotion ? 'On' : 'Off'}
              </button>
            </div>
          </div>

          {/* Restart with confirmation */}
          {!confirmRestart ? (
            <button
              onClick={() => setConfirmRestart(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF1D6] py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#F3B8AE]/60"
            >
              <RotateCcw className="h-4 w-4" />
              Restart Game
            </button>
          ) : (
            <div className="rounded-xl border-2 border-[#C96A5E] bg-[#F3B8AE]/40 p-3 space-y-2 text-center">
              <p className="text-xs font-bold text-[#472B30]">
                Reset all collected items and puzzle progress?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfirmRestart(false)}
                  className="flex-1 rounded-lg border border-[#68434A] bg-[#FFF9EB] py-1.5 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={onRestartConfirm}
                  className="flex-1 rounded-lg border border-[#472B30] bg-[#C96A5E] text-[#FFF9EB] py-1.5 text-xs font-bold"
                >
                  Confirm Restart
                </button>
              </div>
            </div>
          )}

          <a
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] py-2.5 text-xs font-bold text-[#472B30] hover:bg-[#FFF1D6]"
          >
            <Home className="h-4 w-4" />
            Return Home (/)
          </a>
        </div>
      </div>
    </div>
  );
};
