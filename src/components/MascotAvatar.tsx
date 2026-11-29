import React, { useState } from 'react';

interface MascotAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-14 h-14',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
};

export const MASCOT_IMAGE_URL = '/src/assets/images/home_mascot_owl_1795862311976.jpg';
export const HERO_BANNER_URL = '/src/assets/images/home_hero_banner_1795862316211.jpg';
export const CHEST_IMAGE_URL = '/src/assets/images/rewards_treasure_chest_1795862316382.jpg';

export const MascotAvatar: React.FC<MascotAvatarProps> = ({ size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-3xl overflow-hidden border-[2.5px] border-[#231B2E] bg-[#FFF8E6] shadow-[0_4px_0_#231B2E] shrink-0 flex items-center justify-center ${className}`}
    >
      {!imgError ? (
        <img
          src={MASCOT_IMAGE_URL}
          alt="Professor Owl, the Brain Master India mascot"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <svg viewBox="0 0 100 100" className="w-full h-full p-2" aria-label="Professor Owl">
          <circle cx="50" cy="54" r="34" fill="#F4A261" stroke="#231B2E" strokeWidth="4" />
          <circle cx="38" cy="48" r="11" fill="#FFF" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="62" cy="48" r="11" fill="#FFF" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="38" cy="48" r="5" fill="#231B2E" />
          <circle cx="62" cy="48" r="5" fill="#231B2E" />
          <polygon points="45,56 55,56 50,66" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
        </svg>
      )}
    </div>
  );
};
