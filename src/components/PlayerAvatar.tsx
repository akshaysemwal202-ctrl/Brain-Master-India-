import React from 'react';
import type { AvatarId } from '../types/game';
import { MascotAvatar } from './MascotAvatar';
import { CartoonPropSvg, type CartoonPropId } from '../levels/cartoonArt';

export interface AvatarOption {
  id: AvatarId;
  label: string;
  bgClass: string;
  propId?: CartoonPropId;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: 'owl', label: 'Professor Owl', bgClass: 'bg-[#FFF3CC]' },
  { id: 'tiger', label: 'Royal Tiger', bgClass: 'bg-[#FFE5D9]', propId: 'tiger' },
  { id: 'crown', label: 'Golden Crown', bgClass: 'bg-[#FEF3C7]', propId: 'crown' },
  { id: 'rocket', label: 'Sky Kite', bgClass: 'bg-[#E0F2FE]', propId: 'kite' },
  { id: 'peacock', label: 'Peacock Pride', bgClass: 'bg-[#DCFCE7]', propId: 'peacock' },
  { id: 'cricket', label: 'Trophy Champ', bgClass: 'bg-[#F3E8FF]', propId: 'trophy' },
  { id: 'chai', label: 'Tea Master', bgClass: 'bg-[#FFEDD5]', propId: 'teacup' },
  { id: 'lotus', label: 'Lotus Bloom', bgClass: 'bg-[#FCE7F3]', propId: 'lotus' },
];

interface PlayerAvatarProps {
  avatarId: AvatarId;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PlayerAvatarProps['size']>, string> = {
  xs: 'w-9 h-9 p-1',
  sm: 'w-12 h-12 p-1.5',
  md: 'w-16 h-16 p-2',
  lg: 'w-20 h-20 p-2.5',
};

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  avatarId,
  size = 'md',
  className = '',
}) => {
  if (avatarId === 'owl') {
    if (size === 'xs') {
      return (
        <div
          className={`w-9 h-9 rounded-full overflow-hidden border-[2.5px] border-[#231B2E] shadow-[0_2px_0_#231B2E] bg-[#FFF3CC] shrink-0 flex items-center justify-center ${className}`}
        >
          <MascotAvatar size="sm" className="w-full h-full border-0 shadow-none" />
        </div>
      );
    }
    return <MascotAvatar size={size} className={className} />;
  }

  const option = AVATAR_OPTIONS.find((item) => item.id === avatarId) || AVATAR_OPTIONS[1];
  const propId: CartoonPropId = option.propId || 'crown';

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${option.bgClass} rounded-full overflow-hidden border-[3px] border-[#231B2E] shadow-[0_3px_0_#231B2E] flex items-center justify-center shrink-0 ${className}`}
      aria-label={option.label}
    >
      <CartoonPropSvg id={propId} className="w-full h-full" />
    </div>
  );
};
