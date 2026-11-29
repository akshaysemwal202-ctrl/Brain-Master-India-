import React, { useEffect, useState } from 'react';
import { GameLogo } from './GameLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState(18);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setPercent(55), 180);
    const t2 = window.setTimeout(() => setPercent(88), 450);
    const t3 = window.setTimeout(() => setPercent(100), 700);
    const t4 = window.setTimeout(() => setFadingOut(true), 860);
    const t5 = window.setTimeout(() => onComplete(), 1080);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Brain Master India"
      className={`fixed inset-0 z-50 bg-sky-dots flex flex-col items-center justify-center px-6 transition-opacity duration-200 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-xs flex flex-col items-center text-center">
        <GameLogo variant="splash" className="animate-pop" />

        <div className="mt-6 w-full">
          <div className="flex items-center justify-between text-xs font-display font-bold text-[#231B2E] mb-2">
            <span>Loading Puzzles...</span>
            <span className="tabular-nums">{percent}%</span>
          </div>
          <div className="w-full h-4 rounded-full bg-[#FFFDF8] border-[2.5px] border-[#231B2E] shadow-[0_3px_0_#231B2E] overflow-hidden">
            <div
              style={{ width: `${percent}%` }}
              className="h-full bg-gradient-to-r from-[#FF8C24] via-[#FFD166] to-[#2EC4B6] transition-all duration-200"
            />
          </div>
          <p className="text-xs font-semibold text-[#574B66] mt-3">
            550 Original Brain-Teasers · 11 Chapters
          </p>
        </div>
      </div>
    </div>
  );
};
