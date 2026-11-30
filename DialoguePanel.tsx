import React from 'react';
import { X } from 'lucide-react';
import type { DialogueMessage } from '../types/game';
import { ItemIllustration } from './ItemIllustration';

interface Props {
  dialogue: DialogueMessage;
  onAction?: (actionType: NonNullable<DialogueMessage['onActionType']>) => void;
  onClose: () => void;
}

export const DialoguePanel: React.FC<Props> = ({ dialogue, onAction, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-[#472B30]/45 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={dialogue.title}
    >
      <div className="w-full max-w-xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b-2 border-[#68434A] bg-[#FFF1D6] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2 text-xs text-[#68434A]">
            <span className="font-bold text-[#472B30]">{dialogue.speaker}</span>
            <span aria-hidden="true">·</span>
            <span>{dialogue.role}</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] hover:bg-[#F3B8AE]"
            aria-label="Close Dialogue"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-3">
            {dialogue.rewardItem && (
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#68434A] bg-[#FFF1D6] shrink-0">
                <ItemIllustration itemId={dialogue.rewardItem} size={44} />
              </div>
            )}
            <div className="space-y-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#472B30]">
                {dialogue.title}
              </h3>
              {dialogue.lines.map((line, i) => (
                <p key={i} className="text-sm leading-relaxed text-[#472B30]">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            {dialogue.actionLabel && dialogue.onActionType && onAction && (
              <button
                onClick={() => onAction(dialogue.onActionType!)}
                className="rounded-xl border-2 border-[#472B30] bg-[#A9C5A0] px-4 py-2 text-xs font-bold text-[#472B30] hover:bg-[#95B88B]"
              >
                {dialogue.actionLabel}
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-xl border-2 border-[#472B30] bg-[#F5D989] px-4 py-2 text-xs font-bold text-[#472B30] hover:bg-[#EACA72]"
            >
              Continue (E)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
