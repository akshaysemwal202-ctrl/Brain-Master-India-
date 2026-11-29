import React from 'react';

const CONFETTI_PIECES = [
  { left: '8%', color: '#FF8C24', delay: '0ms', size: 11, shape: 'rounded-sm' },
  { left: '16%', color: '#2EC4B6', delay: '80ms', size: 10, shape: 'rounded-full' },
  { left: '24%', color: '#FFD166', delay: '40ms', size: 12, shape: 'rounded-sm' },
  { left: '33%', color: '#EF476F', delay: '140ms', size: 10, shape: 'rounded-full' },
  { left: '42%', color: '#3A86FF', delay: '20ms', size: 11, shape: 'rounded-sm' },
  { left: '50%', color: '#FF8C24', delay: '110ms', size: 13, shape: 'rounded-full' },
  { left: '58%', color: '#8AC926', delay: '60ms', size: 10, shape: 'rounded-sm' },
  { left: '67%', color: '#FFD166', delay: '160ms', size: 12, shape: 'rounded-full' },
  { left: '75%', color: '#EF476F', delay: '30ms', size: 11, shape: 'rounded-sm' },
  { left: '84%', color: '#2EC4B6', delay: '100ms', size: 10, shape: 'rounded-full' },
  { left: '91%', color: '#3A86FF', delay: '70ms', size: 12, shape: 'rounded-sm' },
];

export const ConfettiBurst: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          style={{
            left: piece.left,
            top: '-16px',
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
          }}
          className={`absolute block border border-[#231B2E] animate-confetti ${piece.shape}`}
        />
      ))}
    </div>
  );
};
