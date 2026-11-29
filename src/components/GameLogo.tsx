import React from 'react';

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/file_00000000314c8208b743b59bc4e06bbc_83425d87.png';

interface GameLogoProps {
  variant?: 'header' | 'home' | 'splash';
  className?: string;
}

export const GameLogo: React.FC<GameLogoProps> = ({ variant = 'home', className = '' }) => {
  if (variant === 'header') {
    return (
      <div
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FDFBF5] border-2 border-[#231B2E] shadow-[0_2px_0_#231B2E] p-0.5 overflow-hidden flex items-center justify-center shrink-0 ${className}`}
      >
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Brain Master India logo"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (variant === 'splash') {
    return (
      <div
        className={`w-48 h-48 sm:w-56 sm:h-56 rounded-[2rem] bg-[#FDFBF5] border-[3.5px] border-[#231B2E] shadow-[0_8px_0_#231B2E] p-2.5 overflow-hidden flex items-center justify-center ${className}`}
      >
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Brain Master India official logo"
          decoding="sync"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-[#FDFBF5] border-[3px] border-[#231B2E] shadow-[0_5px_0_#231B2E] p-1.5 overflow-hidden flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_URL}
        alt="Brain Master India official logo"
        decoding="async"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
