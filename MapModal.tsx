import React from 'react';
import { Lock, MapPin, X, CheckCircle2 } from 'lucide-react';
import type { AreaId, ProgressionFlags } from '../types/game';
import { AREA_META } from '../data/gameData';

interface Props {
  currentArea: AreaId;
  flags: ProgressionFlags;
  onTravel: (area: AreaId) => void;
  onClose: () => void;
}

export const MapModal: React.FC<Props> = ({ currentArea, flags, onTravel, onClose }) => {
  const nodes: Array<{
    id: AreaId;
    unlocked: boolean;
    completed: boolean;
    hint: string;
  }> = [
    {
      id: 'post_office',
      unlocked: true,
      completed: flags.mission1MusicBox,
      hint: 'Mission 1 (Misfiled Letters), Reception Desk, Parcel #404 & Locked Cabinet',
    },
    {
      id: 'workshop',
      unlocked: flags.workshopUnlocked || flags.mission1MusicBox,
      completed: flags.mission2Frequency && flags.mission3RhythmParcel,
      hint:
        flags.workshopUnlocked || flags.mission1MusicBox
          ? 'Mission 2 (Broken Signal) & Mission 3 (Impossible Parcel Route)'
          : 'Locked · Complete Mission 1 (Misfiled Letters) for the Brass Workshop Key',
    },
    {
      id: 'garden',
      unlocked: flags.mission3RhythmParcel,
      completed: flags.mission5FinalDelivery,
      hint: flags.mission3RhythmParcel
        ? 'Mission 4 (Chime Altar), Secret Mailbox Mystery & Mission 5 (Final Delivery)'
        : 'Locked · Complete Mission 3 (Impossible Parcel Route) in Workshop',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#472B30]/60 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Postal Town Map"
    >
      <div className="w-full max-w-2xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#68434A] bg-[#C7E1CF] px-4 py-3 sm:px-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#472B30]">
              Postal Town Map
            </h2>
            <p className="text-xs text-[#472B30]">
              Click any unlocked district to travel directly
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] hover:bg-[#F3B8AE] shrink-0"
            aria-label="Close Town Map"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {nodes.map((node, index) => {
              const meta = AREA_META[node.id];
              const isHere = currentArea === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  disabled={!node.unlocked}
                  onClick={() => {
                    onTravel(node.id);
                    onClose();
                  }}
                  className={`flex flex-col items-start justify-between rounded-xl border-2 p-4 text-left transition-transform ${
                    isHere
                      ? 'border-[#472B30] bg-[#F5D989] shadow-sm'
                      : node.unlocked
                      ? 'border-[#68434A] bg-[#FFF1D6] hover:-translate-y-0.5 hover:bg-[#E8D2BA]'
                      : 'border-[#68434A]/30 bg-[#FFF9EB] opacity-65 cursor-not-allowed'
                  }`}
                >
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-postal text-xs font-bold text-[#68434A]">
                        0{index + 1}
                      </span>
                      {isHere ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#472B30]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          Here
                        </span>
                      ) : !node.unlocked ? (
                        <Lock className="h-4 w-4 text-[#68434A]" aria-label="Locked" />
                      ) : node.completed ? (
                        <CheckCircle2 className="h-4 w-4 text-[#5B7E52]" aria-label="Completed" />
                      ) : null}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#472B30]">
                      {meta.shortName}
                    </h3>
                    <p className="text-xs text-[#68434A] leading-snug">{node.hint}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#68434A]/30 bg-[#FFF1D6] px-4 py-3 text-xs text-[#472B30] flex flex-wrap items-center justify-between gap-2">
            <span>
              Journey: Misfiled Letters (Post Office) → Broken Signal & Parcel Route (Workshop) → Missing Melody, Secret Mailbox & Final Delivery (Garden)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
