import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Hand } from 'lucide-react';
import type { Direction } from '../types/game';

interface Props {
  onDirectionChange: (dir: Direction, pressed: boolean) => void;
  onInteract: () => void;
  interactLabel: string | null;
}

export const MobileControls: React.FC<Props> = ({
  onDirectionChange,
  onInteract,
  interactLabel,
}) => {
  const bindDir = (dir: Direction) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      onDirectionChange(dir, true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      onDirectionChange(dir, false);
    },
    onPointerLeave: () => onDirectionChange(dir, false),
    onPointerCancel: () => onDirectionChange(dir, false),
  });

  return (
    <div
      className="flex md:hidden w-full max-w-[820px] items-center justify-between px-2 pt-1 select-none touch-none"
      aria-label="Touch Movement Controls"
    >
      {/* D-Pad */}
      <div className="grid grid-cols-3 gap-1.5 w-[144px]">
        <div />
        <button
          type="button"
          {...bindDir('up')}
          className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] active:bg-[#F5D989]"
          aria-label="Move Up"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div />
        <button
          type="button"
          {...bindDir('left')}
          className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] active:bg-[#F5D989]"
          aria-label="Move Left"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          {...bindDir('down')}
          className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] active:bg-[#F5D989]"
          aria-label="Move Down"
        >
          <ArrowDown className="h-5 w-5" />
        </button>
        <button
          type="button"
          {...bindDir('right')}
          className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] active:bg-[#F5D989]"
          aria-label="Move Right"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {/* Large Touch Interact Button */}
      <button
        type="button"
        onClick={onInteract}
        disabled={!interactLabel}
        className={`flex items-center gap-2 rounded-2xl border-2 border-[#472B30] px-5 py-4 text-sm font-bold shadow-[0_3px_0_#472B30] active:translate-y-0.5 active:shadow-none ${
          interactLabel
            ? 'bg-[#F5D989] text-[#472B30]'
            : 'bg-[#E8D2BA] text-[#68434A]/60 opacity-75'
        }`}
      >
        <Hand className="h-5 w-5" aria-hidden="true" />
        <span className="max-w-[120px] truncate">{interactLabel || 'Interact'}</span>
      </button>
    </div>
  );
};
