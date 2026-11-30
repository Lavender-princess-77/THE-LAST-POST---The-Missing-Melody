import React from 'react';
import { X, Lock } from 'lucide-react';
import { ITEMS } from '../data/gameData';
import type { ItemId } from '../types/game';
import { ItemIllustration } from './ItemIllustration';

interface Props {
  inventory: ItemId[];
  clues: string[];
  onClose: () => void;
}

const ORDERED_ITEM_IDS: ItemId[] = [
  'undelivered_parcel',
  'workshop_key',
  'torn_letter',
  'starlight_stamp',
  'small_brass_key',
  'torn_photo',
  'operators_note',
  'music_box_key',
  'fragment_1',
  'fragment_2',
  'fragment_3',
  'fragment_4',
  'address_fragment',
  'final_seal',
  'secret_letter',
];

export const InventoryModal: React.FC<Props> = ({ inventory, clues, onClose }) => {
  const ownedSet = new Set(inventory);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#472B30]/60 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Satchel Inventory"
    >
      <div className="w-full max-w-3xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#68434A] bg-[#F3B8AE]/60 px-4 py-3 sm:px-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#472B30]">
              Postal Satchel
            </h2>
            <p className="text-xs text-[#68434A]">
              {inventory.length} of {ORDERED_ITEM_IDS.length} items recovered
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] text-[#472B30] hover:bg-[#F3B8AE] shrink-0"
            aria-label="Close Satchel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ORDERED_ITEM_IDS.map((id) => {
              const item = ITEMS[id];
              const owned = ownedSet.has(id);
              return (
                <div
                  key={id}
                  className={`flex items-start gap-3 rounded-xl border-2 p-3 ${
                    owned
                      ? 'border-[#68434A] bg-[#FFF1D6]'
                      : 'border-[#68434A]/25 bg-[#FFF9EB] opacity-60'
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#68434A]/40 bg-[#FFF9EB] shrink-0">
                    {owned ? (
                      <ItemIllustration itemId={id} size={40} />
                    ) : (
                      <Lock className="h-5 w-5 text-[#68434A]/40" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#472B30] truncate">
                      {owned ? item.name : 'Undiscovered Item'}
                    </h3>
                    <p className="text-[11px] font-medium text-[#68434A]">
                      {owned ? item.subtitle : 'Keep exploring the town'}
                    </p>
                    {owned && (
                      <p className="mt-1 text-xs text-[#472B30]/90 leading-snug">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {clues.length > 0 && (
            <div className="rounded-xl border-2 border-[#68434A]/40 bg-[#FFF1D6] p-4">
              <h3 className="font-display text-sm font-bold text-[#472B30] mb-2">
                Field Notes & Clues
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-xs text-[#472B30]">
                {clues.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
