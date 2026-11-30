import React from 'react';
import type { ItemId } from '../types/game';

interface Props {
  itemId: ItemId;
  size?: number;
}

export const ItemIllustration: React.FC<Props> = ({ itemId, size = 44 }) => {
  switch (itemId) {
    case 'undelivered_parcel':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="7" y="13" width="34" height="24" rx="3" fill="#FFF1D6" stroke="#68434A" strokeWidth="2.5" />
          <path d="M24 13V37M7 25H41" stroke="#C7B6DB" strokeWidth="4" />
          <circle cx="24" cy="25" r="5" fill="#F3B8AE" stroke="#68434A" strokeWidth="2" />
          <path d="M12 19H18M30 31H36" stroke="#68434A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'workshop_key':
    case 'small_brass_key':
    case 'music_box_key':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle
            cx="16"
            cy="24"
            r="8"
            fill={itemId === 'music_box_key' ? '#C7B6DB' : '#F5D989'}
            stroke="#68434A"
            strokeWidth="2.5"
          />
          <circle cx="16" cy="24" r="3" fill="#FFF9EB" stroke="#68434A" strokeWidth="2" />
          <path d="M24 24H40M33 24V31M38 24V29" stroke="#68434A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'torn_letter':
    case 'operators_note':
    case 'address_fragment':
    case 'secret_letter':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M10 10H34L38 15V37L32 34L26 38L19 34L10 38V10Z"
            fill={itemId === 'secret_letter' ? '#EAE1F4' : '#FFF9EB'}
            stroke="#68434A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M15 17H31M15 23H29M15 29H24" stroke="#68434A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="31" cy="29" r="3" fill="#F3B8AE" />
        </svg>
      );
    case 'starlight_stamp':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="9" y="9" width="30" height="30" rx="2" fill="#C7B6DB" stroke="#68434A" strokeWidth="2.5" strokeDasharray="3 2" />
          <rect x="13" y="13" width="22" height="22" fill="#FFF1D6" stroke="#68434A" strokeWidth="1.5" />
          <path d="M24 16L26.5 21.5L32 22L27.8 25.8L29 31.5L24 28.5L19 31.5L20.2 25.8L16 22L21.5 21.5L24 16Z" fill="#F5D989" stroke="#68434A" strokeWidth="1.5" />
        </svg>
      );
    case 'torn_photo':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="9" y="10" width="30" height="28" fill="#FFF9EB" stroke="#68434A" strokeWidth="2.5" />
          <rect x="13" y="14" width="22" height="16" fill="#E8D2BA" stroke="#68434A" strokeWidth="1.5" />
          <circle cx="24" cy="20" r="3.5" fill="#68434A" />
          <path d="M18 29C19 25 29 25 30 29" stroke="#68434A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'fragment_1':
    case 'fragment_2':
    case 'fragment_3':
    case 'fragment_4': {
      const fill =
        itemId === 'fragment_1'
          ? '#F5D989'
          : itemId === 'fragment_2'
          ? '#F3B8AE'
          : itemId === 'fragment_3'
          ? '#A9C5A0'
          : '#C7B6DB';
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill={fill} stroke="#68434A" strokeWidth="2.5" />
          <path d="M22 30V15L32 13V27" stroke="#68434A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="30" r="3.5" fill="#68434A" />
          <circle cx="29" cy="27" r="3.5" fill="#68434A" />
        </svg>
      );
    }
    case 'final_seal':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="15" fill="#F3B8AE" stroke="#68434A" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="10" fill="#FFF1D6" stroke="#68434A" strokeWidth="1.5" />
          <path d="M23 28V18L29 17V25" stroke="#68434A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="21" cy="28" r="2.5" fill="#68434A" />
        </svg>
      );
  }
};
