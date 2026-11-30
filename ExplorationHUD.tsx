import React from 'react';
import { Backpack, BookOpen, Map as MapIcon, Pause, Volume2, VolumeX } from 'lucide-react';
import type { AreaId, AudioSettings, WorldObject } from '../types/game';
import { AREA_META } from '../data/gameData';

interface Props {
  area: AreaId;
  inventoryCount: number;
  journalCount: number;
  nearestObj: WorldObject | null;
  audioSettings: AudioSettings;
  onOpenInventory: () => void;
  onOpenJournal: () => void;
  onOpenMap: () => void;
  onOpenPause: () => void;
  onToggleMute: () => void;
  onInteract: () => void;
}

export const ExplorationHUD: React.FC<Props> = ({
  area,
  inventoryCount,
  journalCount,
  nearestObj,
  audioSettings,
  onOpenInventory,
  onOpenJournal,
  onOpenMap,
  onOpenPause,
  onToggleMute,
  onInteract,
}) => {
  const areaInfo = AREA_META[area];

  return (
    <div className="w-full max-w-[820px] mx-auto space-y-2">
      {/* Top compact HUD bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] px-3 py-2 shadow-sm">
        <div className="min-w-0">
          <h1 className="font-display text-sm sm:text-base font-bold text-[#472B30] truncate">
            {areaInfo.name}
          </h1>
          <p className="text-[11px] text-[#68434A] truncate">{areaInfo.subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenJournal}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#68434A] bg-[#FFF1D6] px-2.5 py-1.5 text-xs font-bold text-[#472B30] hover:bg-[#F5D989] whitespace-nowrap"
            aria-label="Open Clue Journal (J)"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Journal ({journalCount})</span>
          </button>
          <button
            type="button"
            onClick={onOpenInventory}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#68434A] bg-[#FFF1D6] px-2.5 py-1.5 text-xs font-bold text-[#472B30] hover:bg-[#F5D989] whitespace-nowrap"
            aria-label="Open Satchel (I)"
          >
            <Backpack className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Satchel ({inventoryCount})</span>
          </button>
          <button
            type="button"
            onClick={onOpenMap}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#68434A] bg-[#FFF1D6] px-2.5 py-1.5 text-xs font-bold text-[#472B30] hover:bg-[#F5D989] whitespace-nowrap"
            aria-label="Open Town Map (M)"
          >
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Map</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF1D6] text-[#472B30] hover:bg-[#F5D989]"
            aria-label={audioSettings.muted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {audioSettings.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenPause}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF1D6] text-[#472B30] hover:bg-[#F3B8AE]"
            aria-label="Pause Menu (Esc)"
          >
            <Pause className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom contextual interaction prompt bar */}
      <div className="flex items-center justify-between gap-2 min-h-[38px] rounded-xl border border-[#68434A]/40 bg-[#FFF9EB]/90 px-3 py-1.5 text-xs text-[#68434A]">
        {nearestObj ? (
          <div className="flex w-full items-center justify-between gap-2">
            <span className="font-semibold text-[#472B30] truncate">
              Near: {nearestObj.label}
            </span>
            <button
              type="button"
              onClick={onInteract}
              className="rounded-lg border-2 border-[#472B30] bg-[#F5D989] px-3 py-1 text-xs font-bold text-[#472B30] hover:bg-[#EACA72] whitespace-nowrap shrink-0"
            >
              E · {nearestObj.promptVerb}
            </button>
          </div>
        ) : (
          <div className="flex w-full items-center justify-between gap-2 text-[11px]">
            <span>Move: WASD / Arrows · Interact: E</span>
            <span className="hidden sm:inline font-mono-postal">
              J: Journal · I: Satchel · M: Map · Esc: Pause
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
