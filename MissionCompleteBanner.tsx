import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ItemIllustration } from './ItemIllustration';
import type { ItemId } from '../types/game';

interface Props {
  missionNumber: number;
  headline?: string;
  rewardItem: ItemId;
  rewardTitle: string;
  nextObjective: string;
  continueLabel?: string;
  onContinue: () => void;
}

export const MissionCompleteBanner: React.FC<Props> = ({
  missionNumber,
  headline,
  rewardItem,
  rewardTitle,
  nextObjective,
  continueLabel = 'Continue Exploring',
  onContinue,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border-3 border-[#5B7E52] bg-[#C7E1CF]/65 p-4 sm:p-5 space-y-3 shadow-md"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#472B30] bg-[#FFF9EB] shrink-0">
          <ItemIllustration itemId={rewardItem} size={42} />
        </div>
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#472B30]">
            <CheckCircle2 className="h-4 w-4 text-[#5B7E52]" aria-hidden="true" />
            <span>{headline || `Mission ${missionNumber} Complete!`}</span>
            <Sparkles className="h-3.5 w-3.5 text-[#68434A]" aria-hidden="true" />
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-[#472B30]">
            Recovered: {rewardTitle}
          </h3>
        </div>
      </div>

      <div className="rounded-xl border border-[#68434A]/40 bg-[#FFF9EB] px-3.5 py-2.5 text-xs text-[#472B30]">
        <span className="font-bold uppercase tracking-wider text-[#5B7E52]">Next Objective: </span>
        <span>{nextObjective}</span>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#F5D989] px-5 py-2.5 text-sm font-bold text-[#472B30] hover:bg-[#EACA72] transition-colors"
        >
          <span>{continueLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
