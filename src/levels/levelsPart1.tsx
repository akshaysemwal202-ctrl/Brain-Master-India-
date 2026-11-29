import React, { useRef, useState } from 'react';
import type { PuzzleLevelProps } from '../types/game';
import { soundEngine } from '../utils/sound';
import { DraggableObj, distance, stageStyle, clientToStage } from './stageUtils';

/* ============================================================================
 * LEVEL 1: The Ripest Mango (Hidden Object + Drag Leaf)
 * Goal: Find and tap the BIGGEST mango! (Hidden behind a draggable leafy bush!)
 * ============================================================================ */
export const Level01Mango: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [bushPos, setBushPos] = useState({ x: 255, y: 175 });
  const [solved, setSolved] = useState(false);

  const bushMovedAway = distance(bushPos, { x: 255, y: 175 }) > 58;

  const renderMango = (size: number, color = '#FFB703', blush = '#FB8500') => (
    <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-sm" style={{ maxWidth: size }}>
      <path d="M52 10 Q66 2 74 14 Q62 22 52 16 Z" fill="#52B788" stroke="#231B2E" strokeWidth="4" />
      <path d="M50 18 L52 6" stroke="#6B4423" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M52 18 C78 18 90 46 82 76 C76 96 58 105 42 102 C22 98 14 78 18 52 C22 28 34 18 52 18 Z"
        fill={color}
        stroke="#231B2E"
        strokeWidth="4.5"
      />
      <path
        d="M64 28 C76 38 78 60 72 78"
        fill="none"
        stroke={blush}
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.65"
      />
      <ellipse cx="36" cy="40" rx="6" ry="11" fill="#FFF" opacity="0.55" transform="rotate(-18 36 40)" />
    </svg>
  );

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#BCE7FD] via-[#DCF4FF] to-[#B7E4C7]">
      {/* Sunny clouds */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <circle cx="54" cy="52" r="24" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
        <ellipse cx="290" cy="56" rx="34" ry="18" fill="#FFF" stroke="#231B2E" strokeWidth="3" />
        <ellipse cx="314" cy="60" rx="22" ry="14" fill="#FFF" />
        {/* Orchard grass */}
        <path d="M0 365 Q180 340 360 365 L360 440 L0 440 Z" fill="#74C69D" stroke="#231B2E" strokeWidth="3.5" />
        {/* Tree trunk & canopy */}
        <path d="M150 375 L162 230 L198 230 L214 375 Z" fill="#8D5524" stroke="#231B2E" strokeWidth="4" />
        <path d="M168 250 L110 190" stroke="#8D5524" strokeWidth="14" strokeLinecap="round" />
        <path d="M192 250 L250 185" stroke="#8D5524" strokeWidth="14" strokeLinecap="round" />
        <circle cx="115" cy="170" r="68" fill="#40916C" stroke="#231B2E" strokeWidth="4" />
        <circle cx="185" cy="135" r="76" fill="#52B788" stroke="#231B2E" strokeWidth="4" />
        <circle cx="255" cy="175" r="68" fill="#40916C" stroke="#231B2E" strokeWidth="4" />
        <circle cx="180" cy="195" r="65" fill="#52B788" />
      </svg>

      {/* Small Mango */}
      <button
        type="button"
        aria-label="Small mango"
        onClick={() => onWrong('Too tiny! Look for a much bigger mango.')}
        style={stageStyle(95, 195, 48, 54, 15)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        {renderMango(48)}
      </button>

      {/* Medium Mango */}
      <button
        type="button"
        aria-label="Medium mango"
        onClick={() => onWrong('Good size, but is there an even bigger one?')}
        style={stageStyle(178, 125, 62, 68, 15)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        {renderMango(62)}
      </button>

      {/* Large Decoy Mango on grass */}
      <button
        type="button"
        aria-label="Large mango on grass"
        onClick={() => onWrong('Almost! Check behind the thick green leaves on the tree.')}
        style={stageStyle(110, 355, 76, 82, 15)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        {renderMango(76)}
      </button>

      {/* GIANT KING MANGO hidden behind the right leafy cluster */}
      <button
        type="button"
        aria-label="Giant King Mango"
        disabled={!bushMovedAway || solved}
        onClick={() => {
          if (!bushMovedAway || solved) return;
          setSolved(true);
          soundEngine.playPop();
          onWin('Aha! You found the giant King Mango hiding in the leaves!');
        }}
        style={stageStyle(255, 178, 108, 114, 14)}
        className={`cursor-pointer transition-transform ${
          bushMovedAway ? 'hover:scale-105 active:scale-95' : 'pointer-events-none'
        }`}
      >
        {renderMango(108, '#FFC300', '#FF5400')}
      </button>

      {/* Draggable Thick Leaf Cluster covering the King Mango */}
      <DraggableObj
        stageRef={stageRef}
        pos={bushPos}
        onChange={setBushPos}
        onTap={() => {
          soundEngine.playWhoosh();
          onWrong('Hmm, these leaves look movable! Try dragging them aside.');
        }}
        width={126}
        height={118}
        zIndex={25}
        bounds={{ minX: 40, maxX: 320, minY: 60, maxY: 390 }}
        ariaLabel="Thick green leaf cluster"
      >
        <svg viewBox="0 0 130 120" className="w-full h-full drop-shadow-md">
          <circle cx="42" cy="64" r="34" fill="#2D6A4F" stroke="#231B2E" strokeWidth="4" />
          <circle cx="88" cy="66" r="34" fill="#2D6A4F" stroke="#231B2E" strokeWidth="4" />
          <circle cx="65" cy="44" r="36" fill="#40916C" stroke="#231B2E" strokeWidth="4" />
          <circle cx="64" cy="70" r="30" fill="#52B788" />
          <path d="M52 40 Q65 30 78 40" fill="none" stroke="#95D5B2" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 2: Wake Up the Sleepy Owl (Drag Dark Cloud Away from Sun)
 * ============================================================================ */
export const Level02SleepyOwl: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [cloudPos, setCloudPos] = useState({ x: 180, y: 92 });
  const [clockRing, setClockRing] = useState(false);
  const [awake, setAwake] = useState(false);

  const sunUncovered = distance(cloudPos, { x: 180, y: 92 }) > 95;

  const handleCloudMove = (next: { x: number; y: number }) => {
    setCloudPos(next);
    if (!awake && distance(next, { x: 180, y: 92 }) > 95) {
      setAwake(true);
      soundEngine.playPop();
      setTimeout(() => {
        onWin('Good morning! Bright sunlight woke Professor Owl right up!');
      }, 450);
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden transition-colors duration-500 ${
        awake
          ? 'bg-gradient-to-b from-[#72C8FF] via-[#BCE7FD] to-[#E9F5DB]'
          : 'bg-gradient-to-b from-[#1D2D44] via-[#3E5C76] to-[#4A5759]'
      }`}
    >
      {/* Hidden Morning Sun */}
      <div style={stageStyle(180, 92, 92, 92, 8)} className="pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 100 100" className={`w-full h-full ${awake ? 'scale-110 transition-transform duration-300' : ''}`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="8"
              x2="50"
              y2="18"
              stroke="#FFD166"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="28" fill="#FFD166" stroke="#231B2E" strokeWidth="4" />
          <circle cx="42" cy="46" r="3" fill="#231B2E" />
          <circle cx="58" cy="46" r="3" fill="#231B2E" />
          <path d="M42 56 Q50 64 58 56" fill="none" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Draggable Big Dark Cloud */}
      <DraggableObj
        stageRef={stageRef}
        pos={cloudPos}
        onChange={handleCloudMove}
        width={156}
        height={98}
        zIndex={25}
        bounds={{ minX: 25, maxX: 335, minY: 40, maxY: 380 }}
        ariaLabel="Dark rain cloud"
      >
        <svg viewBox="0 0 160 100" className="w-full h-full drop-shadow-lg">
          <path
            d="M34 80 C16 80 8 66 14 52 C18 40 30 36 42 38 C48 20 68 12 86 18 C100 14 118 22 124 38 C140 38 150 50 148 64 C146 76 134 80 120 80 Z"
            fill={sunUncovered ? '#CBD5E1' : '#475569'}
            stroke="#231B2E"
            strokeWidth="4.5"
          />
          <path d="M44 62 Q58 56 72 62" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </DraggableObj>

      {/* Branch & Owl */}
      <div style={stageStyle(180, 290, 280, 175, 12)} className="pointer-events-none">
        <svg viewBox="0 0 280 175" className="w-full h-full">
          {/* Tree branch */}
          <path d="M10 142 Q140 124 270 146" stroke="#6B4423" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M10 142 Q140 124 270 146" stroke="#231B2E" strokeWidth="4" fill="none" />
          {/* Owl body */}
          <ellipse cx="140" cy="88" rx="52" ry="56" fill="#E09F3E" stroke="#231B2E" strokeWidth="4.5" />
          <ellipse cx="140" cy="100" rx="34" ry="38" fill="#FFF3B0" />
          {/* Ear tufts */}
          <polygon points="96,46 112,26 122,48" fill="#B5651D" stroke="#231B2E" strokeWidth="4" />
          <polygon points="184,46 168,26 158,48" fill="#B5651D" stroke="#231B2E" strokeWidth="4" />
          {/* Eyes */}
          <circle cx="120" cy="72" r="18" fill="#FFF" stroke="#231B2E" strokeWidth="4" />
          <circle cx="160" cy="72" r="18" fill="#FFF" stroke="#231B2E" strokeWidth="4" />
          {awake ? (
            <>
              <circle cx="120" cy="72" r="8" fill="#231B2E" />
              <circle cx="123" cy="69" r="3" fill="#FFF" />
              <circle cx="160" cy="72" r="8" fill="#231B2E" />
              <circle cx="163" cy="69" r="3" fill="#FFF" />
            </>
          ) : (
            <>
              <path d="M108 74 Q120 84 132 74" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
              <path d="M148 74 Q160 84 172 74" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
            </>
          )}
          {/* Beak */}
          <polygon points="133,82 147,82 140,96" fill="#FF8C24" stroke="#231B2E" strokeWidth="3.5" />
          {/* Zzz if asleep */}
          {!awake && (
            <text x="200" y="45" fontSize="22" fontWeight="800" fill="#FFF" stroke="#231B2E" strokeWidth="1">
              Zzz...
            </text>
          )}
        </svg>
      </div>

      {/* Tap Owl decoy */}
      <button
        type="button"
        aria-label="Tap sleeping owl"
        onClick={() => {
          if (!awake) onWrong('Shh! Tapping does not wake him — it is still dark outside!');
        }}
        style={stageStyle(180, 275, 115, 115, 16)}
        className="cursor-pointer bg-transparent"
      />

      {/* Alarm Clock Decoy */}
      <button
        type="button"
        aria-label="Alarm clock"
        onClick={() => {
          if (awake) return;
          setClockRing(true);
          soundEngine.playBoing();
          onWrong('The alarm rang loudly, but he ignores it in the dark!');
          setTimeout(() => setClockRing(false), 500);
        }}
        style={stageStyle(76, 376, 78, 78, 18)}
        className={`cursor-pointer transition-transform ${clockRing ? 'animate-shake' : 'hover:scale-105'}`}
      >
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <circle cx="24" cy="24" r="12" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
          <circle cx="66" cy="24" r="12" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
          <circle cx="45" cy="50" r="28" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
          <circle cx="45" cy="50" r="21" fill="#FFF" stroke="#231B2E" strokeWidth="3" />
          <line x1="45" y1="50" x2="45" y2="36" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
          <line x1="45" y1="50" x2="57" y2="54" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
};

/* ============================================================================
 * LEVEL 3: Count the Spiced Tea Cups (Hidden Cups Behind Teapot & Newspaper)
 * Total: 5 visible + 2 behind brass teapot + 1 under newspaper = 8 cups!
 * ============================================================================ */
export const Level03TeaCups: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [potPos, setPotPos] = useState({ x: 108, y: 175 });
  const [paperPos, setPaperPos] = useState({ x: 258, y: 235 });
  const [answer, setAnswer] = useState<number>(5);

  const renderClayCup = (key: string, x: number, y: number) => (
    <div key={key} style={stageStyle(x, y, 42, 46, 12)} className="pointer-events-none">
      <svg viewBox="0 0 50 56" className="w-full h-full">
        <path d="M18 10 Q16 4 20 2 M30 10 Q28 4 32 2" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M8 16 L42 16 L36 50 L14 50 Z" fill="#D97742" stroke="#231B2E" strokeWidth="3.5" strokeLinejoin="round" />
        <ellipse cx="25" cy="16" rx="17" ry="5" fill="#9A4E24" stroke="#231B2E" strokeWidth="3" />
        <ellipse cx="25" cy="16" rx="12" ry="3" fill="#C68B59" />
      </svg>
    </div>
  );

  const handleCheck = () => {
    if (answer === 8) {
      soundEngine.playPop();
      onWin('Sharp eyes! 5 in the open + 2 behind the teapot + 1 under the paper = 8 cups!');
    } else if (answer === 5) {
      onWrong('Not just 5! Try moving the teapot and the newspaper.');
    } else {
      onWrong(`Not ${answer}! Count every cup on the table carefully.`);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#FFF6E5]">
      {/* Wooden tea stall counter */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <rect x="0" y="0" width="360" height="120" fill="#FFE5B4" />
        <rect x="16" y="105" width="328" height="225" rx="18" fill="#E0A96D" stroke="#231B2E" strokeWidth="4" />
        <rect x="28" y="117" width="304" height="201" rx="12" fill="#ECC18D" />
        <text x="180" y="54" textAnchor="middle" fontSize="22" fontWeight="800" fill="#7F4F24">
          ROYAL TEA STALL
        </text>
      </svg>

      {/* 5 Visible Cups */}
      {renderClayCup('v1', 70, 268)}
      {renderClayCup('v2', 124, 272)}
      {renderClayCup('v3', 180, 266)}
      {renderClayCup('v4', 186, 168)}
      {renderClayCup('v5', 260, 158)}

      {/* 2 Hidden Cups behind Teapot */}
      {renderClayCup('h1', 88, 178)}
      {renderClayCup('h2', 128, 182)}

      {/* 1 Hidden Cup under Newspaper */}
      {renderClayCup('h3', 260, 240)}

      {/* Draggable Brass Teapot */}
      <DraggableObj
        stageRef={stageRef}
        pos={potPos}
        onChange={setPotPos}
        width={116}
        height={96}
        zIndex={24}
        bounds={{ minX: 55, maxX: 305, minY: 75, maxY: 310 }}
        ariaLabel="Brass teapot"
      >
        <svg viewBox="0 0 120 100" className="w-full h-full drop-shadow-md">
          <path d="M26 52 Q8 42 16 26" fill="none" stroke="#F4A261" strokeWidth="9" strokeLinecap="round" />
          <path d="M90 36 Q112 36 110 56 Q108 72 90 70" fill="none" stroke="#231B2E" strokeWidth="7" />
          <ellipse cx="60" cy="60" rx="36" ry="30" fill="#FFB703" stroke="#231B2E" strokeWidth="4.5" />
          <ellipse cx="60" cy="32" rx="22" ry="8" fill="#FB8500" stroke="#231B2E" strokeWidth="4" />
          <circle cx="60" cy="22" r="7" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
          <ellipse cx="46" cy="54" rx="7" ry="12" fill="#FFF" opacity="0.45" />
        </svg>
      </DraggableObj>

      {/* Draggable Newspaper */}
      <DraggableObj
        stageRef={stageRef}
        pos={paperPos}
        onChange={setPaperPos}
        width={108}
        height={84}
        zIndex={23}
        bounds={{ minX: 55, maxX: 305, minY: 75, maxY: 310 }}
        ariaLabel="Folded newspaper"
      >
        <svg viewBox="0 0 110 86" className="w-full h-full drop-shadow-md">
          <rect x="6" y="8" width="98" height="70" rx="8" fill="#F8FAFC" stroke="#231B2E" strokeWidth="4" />
          <rect x="16" y="18" width="78" height="12" rx="3" fill="#334155" />
          <rect x="16" y="38" width="34" height="28" rx="3" fill="#CBD5E1" stroke="#231B2E" strokeWidth="2" />
          <line x1="58" y1="42" x2="90" y2="42" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="58" y1="52" x2="86" y2="52" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="58" y1="62" x2="90" y2="62" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </DraggableObj>

      {/* Clean Bottom Number Picker */}
      <div
        style={stageStyle(180, 386, 326, 76, 30)}
        className="flex items-center justify-between gap-2 px-3 bg-white rounded-2xl border-[2.5px] border-[#231B2E] shadow-[0_4px_0_#231B2E]"
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setAnswer((n) => Math.max(1, n - 1));
          }}
          className="w-11 h-11 rounded-xl bg-[#FFE5B4] border-2 border-[#231B2E] font-display font-bold text-xl cursor-pointer active:translate-y-0.5"
          aria-label="Decrease count"
        >
          -
        </button>
        <div className="text-center">
          <div className="text-[11px] font-bold text-[#6B5B7B]">Cups Counted</div>
          <div className="font-display font-bold text-2xl tabular-nums text-[#231B2E] leading-none">{answer}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setAnswer((n) => Math.min(15, n + 1));
          }}
          className="w-11 h-11 rounded-xl bg-[#FFE5B4] border-2 border-[#231B2E] font-display font-bold text-xl cursor-pointer active:translate-y-0.5"
          aria-label="Increase count"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleCheck}
          className="h-11 px-4 rounded-xl bg-[#2EC4B6] border-2 border-[#231B2E] font-display font-bold text-sm text-[#231B2E] cursor-pointer active:translate-y-0.5 whitespace-nowrap"
        >
          Check
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * LEVEL 4: Cool Down the Hot Tea (Swipe / Wave Fan Back and Forth)
 * ============================================================================ */
export const Level04CoolTea: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [temp, setTemp] = useState(100);
  const [fanPos, setFanPos] = useState({ x: 278, y: 318 });
  const [solved, setSolved] = useState(false);
  const lastXRef = useRef<number | null>(null);
  const swipeDistRef = useRef(0);

  const coolDown = (amount: number) => {
    if (solved) return;
    setTemp((prev) => {
      const next = Math.max(40, prev - amount);
      if (next <= 40 && !solved) {
        setSolved(true);
        soundEngine.playPop();
        setTimeout(() => {
          onWin('Ah, perfect 40°C! Now the spiced tea is delicious to sip!');
        }, 350);
      }
      return next;
    });
  };

  const handleFanMove = (next: { x: number; y: number }) => {
    setFanPos(next);
    // Check if waving near steam area (x: 90..270, y: 80..260)
    if (next.x > 70 && next.x < 290 && next.y > 70 && next.y < 270) {
      if (lastXRef.current !== null) {
        const dx = Math.abs(next.x - lastXRef.current);
        swipeDistRef.current += dx;
        if (swipeDistRef.current > 36) {
          swipeDistRef.current = 0;
          soundEngine.playWhoosh();
          coolDown(8);
        }
      }
      lastXRef.current = next.x;
    }
  };

  // Also allow direct swiping back and forth over the steam zone!
  const handleSteamPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
    if (lastXRef.current !== null) {
      const dx = Math.abs(pt.x - lastXRef.current);
      swipeDistRef.current += dx;
      if (swipeDistRef.current > 42) {
        swipeDistRef.current = 0;
        soundEngine.playWhoosh();
        coolDown(8);
      }
    }
    lastXRef.current = pt.x;
  };

  const steamOpacity = Math.max(0, (temp - 40) / 60);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#FFF9EC] to-[#FDE2B8]">
      {/* Temperature Meter */}
      <div
        style={stageStyle(180, 44, 240, 46, 20)}
        className="flex items-center justify-between px-4 bg-white rounded-2xl border-2 border-[#231B2E] shadow-[0_3px_0_#231B2E]"
      >
        <span className="font-display font-bold text-sm text-[#231B2E]">Tea Temp</span>
        <div className="flex-1 mx-3 h-3.5 rounded-full bg-[#E2E8F0] border border-[#231B2E] overflow-hidden">
          <div
            style={{ width: `${Math.max(10, ((temp - 40) / 60) * 100)}%` }}
            className={`h-full transition-all duration-150 ${
              temp > 75 ? 'bg-[#EF476F]' : temp > 55 ? 'bg-[#FF8C24]' : 'bg-[#2EC4B6]'
            }`}
          />
        </div>
        <span className="font-display font-bold text-base tabular-nums text-[#231B2E]">{temp}°C</span>
      </div>

      {/* Interactive Steam Swipe Zone */}
      <div
        onPointerMove={handleSteamPointerMove}
        onPointerUp={() => {
          lastXRef.current = null;
        }}
        style={stageStyle(175, 165, 220, 145, 16)}
        className="touch-none cursor-ew-resize flex items-center justify-center"
      >
        <svg viewBox="0 0 220 140" className="w-full h-full pointer-events-none" style={{ opacity: steamOpacity }}>
          <path d="M68 125 Q46 92 74 62 Q94 38 66 15" fill="none" stroke="#EF476F" strokeWidth="9" strokeLinecap="round" opacity="0.65" />
          <path d="M110 130 Q88 94 116 62 Q138 35 108 10" fill="none" stroke="#FF8C24" strokeWidth="10" strokeLinecap="round" opacity="0.75" />
          <path d="M152 125 Q130 92 158 62 Q178 38 150 15" fill="none" stroke="#EF476F" strokeWidth="9" strokeLinecap="round" opacity="0.65" />
        </svg>
      </div>

      {/* Steaming Tea Cup */}
      <div style={stageStyle(175, 290, 150, 140, 14)} className="pointer-events-none">
        <svg viewBox="0 0 160 150" className="w-full h-full">
          <ellipse cx="80" cy="130" rx="68" ry="14" fill="#E2E8F0" stroke="#231B2E" strokeWidth="4" />
          <path d="M118 58 Q148 58 144 86 Q140 108 112 104" fill="none" stroke="#231B2E" strokeWidth="10" strokeLinecap="round" />
          <path d="M118 58 Q144 58 140 86 Q137 104 112 101" fill="none" stroke="#FFF" strokeWidth="5" strokeLinecap="round" />
          <path d="M32 42 L124 42 L112 122 Q80 134 44 122 Z" fill="#D97742" stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
          <ellipse cx="78" cy="42" rx="46" ry="13" fill="#8C4A27" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="78" cy="43" rx="38" ry="9" fill="#C68B59" />
          {/* Cute face on cup */}
          <circle cx="62" cy="82" r="4.5" fill="#231B2E" />
          <circle cx="94" cy="82" r="4.5" fill="#231B2E" />
          {temp <= 45 ? (
            <path d="M68 95 Q78 106 88 95" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
          ) : (
            <circle cx="78" cy="98" r="6" fill="#EF476F" stroke="#231B2E" strokeWidth="3" />
          )}
        </svg>
      </div>

      {/* Salt Shaker Decoy */}
      <button
        type="button"
        aria-label="Salt shaker"
        onClick={() => onWrong('Whoa! Salt in sweet spiced tea? Definitely not!')}
        style={stageStyle(62, 345, 58, 76, 18)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <rect x="16" y="10" width="28" height="14" rx="5" fill="#94A3B8" stroke="#231B2E" strokeWidth="3.5" />
          <path d="M14 24 L46 24 L50 70 Q30 76 10 70 Z" fill="#FFFFFF" stroke="#231B2E" strokeWidth="3.5" />
          <text x="30" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#231B2E">
            SALT
          </text>
        </svg>
      </button>

      {/* Draggable Woven Bamboo Hand Fan */}
      <DraggableObj
        stageRef={stageRef}
        pos={fanPos}
        onChange={handleFanMove}
        onTap={() => onWrong('Wave this fan back and forth across the hot steam!')}
        width={96}
        height={108}
        zIndex={25}
        bounds={{ minX: 40, maxX: 320, minY: 60, maxY: 390 }}
        ariaLabel="Woven hand fan"
      >
        <svg viewBox="0 0 100 112" className="w-full h-full drop-shadow-md">
          <rect x="45" y="70" width="10" height="36" rx="4" fill="#8D5524" stroke="#231B2E" strokeWidth="3.5" />
          <path
            d="M50 12 C80 12 92 38 86 64 C80 78 64 80 50 76 C36 80 20 78 14 64 C8 38 20 12 50 12 Z"
            fill="#FFD166"
            stroke="#231B2E"
            strokeWidth="4"
          />
          <path d="M26 42 L74 42 M24 56 L76 56 M50 18 L50 74" stroke="#E07A5F" strokeWidth="3.5" />
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 5: Beat the Traffic Jam (Drag the Green Flag to the Auto-Rickshaw!)
 * ============================================================================ */
export const Level05TrafficJam: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [flagPos, setFlagPos] = useState({ x: 308, y: 242 });
  const [truckShake, setTruckShake] = useState(false);
  const [solved, setSolved] = useState(false);

  const rickshawCenter = { x: 64, y: 256 };

  const handleFlagMove = (next: { x: number; y: number }) => {
    setFlagPos(next);
    if (!solved && distance(next, rickshawCenter) < 64) {
      setSolved(true);
      soundEngine.playPop();
      setTimeout(() => {
        onWin('Brilliant! If the rickshaw cannot reach the flag, bring the flag to the rickshaw!');
      }, 300);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#A8DADC] via-[#D8F3DC] to-[#95D5B2]">
      {/* Road & Scenery */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* City skyline */}
        <rect x="20" y="75" width="44" height="80" fill="#F4A261" stroke="#231B2E" strokeWidth="3.5" />
        <rect x="74" y="55" width="52" height="100" fill="#E9C46A" stroke="#231B2E" strokeWidth="3.5" />
        <rect x="242" y="65" width="54" height="90" fill="#E76F51" stroke="#231B2E" strokeWidth="3.5" />
        {/* Road */}
        <rect x="0" y="195" width="360" height="128" fill="#475569" stroke="#231B2E" strokeWidth="4" />
        <line x1="0" y1="258" x2="360" y2="258" stroke="#FFD166" strokeWidth="5" strokeDasharray="18 14" />
        {/* Traffic light */}
        <rect x="172" y="96" width="16" height="98" fill="#334155" stroke="#231B2E" strokeWidth="3" />
        <rect x="158" y="60" width="44" height="72" rx="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
        <circle cx="180" cy="79" r="9" fill="#EF476F" />
        <circle cx="180" cy="100" r="9" fill="#475569" />
        <circle cx="180" cy="120" r="9" fill="#475569" />
      </svg>

      {/* Yellow Auto-Rickshaw */}
      <button
        type="button"
        aria-label="Yellow auto-rickshaw"
        onClick={() => {
          soundEngine.playBoing();
          onWrong('Honk! Honk! The big trucks are blocking the entire road.');
        }}
        style={stageStyle(64, 256, 98, 80, 15)}
        className="cursor-pointer active:translate-x-1 transition-transform"
      >
        <svg viewBox="0 0 110 90" className="w-full h-full">
          <path d="M18 30 Q22 14 50 14 L74 14 Q90 14 96 42 L96 64 L14 64 L14 44 Z" fill="#1B4332" stroke="#231B2E" strokeWidth="4" />
          <rect x="14" y="42" width="84" height="24" rx="6" fill="#FFD166" stroke="#231B2E" strokeWidth="4" />
          <rect x="64" y="22" width="24" height="18" rx="4" fill="#BCE7FD" stroke="#231B2E" strokeWidth="3" />
          <circle cx="30" cy="68" r="11" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="80" cy="68" r="11" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="30" cy="68" r="4" fill="#E2E8F0" />
          <circle cx="80" cy="68" r="4" fill="#E2E8F0" />
        </svg>
      </button>

      {/* Stuck Heavy Truck */}
      <button
        type="button"
        aria-label="Heavy blocking truck"
        onClick={() => {
          setTruckShake(true);
          onWrong('Way too heavy! This giant truck will not budge an inch.');
          setTimeout(() => setTruckShake(false), 400);
        }}
        style={stageStyle(196, 248, 126, 92, 16)}
        className={`cursor-pointer ${truckShake ? 'animate-shake' : ''}`}
      >
        <svg viewBox="0 0 140 100" className="w-full h-full">
          <rect x="10" y="18" width="86" height="54" rx="8" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
          <path d="M96 34 L122 34 L132 52 L132 72 L96 72 Z" fill="#3A86FF" stroke="#231B2E" strokeWidth="4" />
          <rect x="102" y="40" width="18" height="14" rx="2" fill="#BCE7FD" stroke="#231B2E" strokeWidth="3" />
          <text x="53" y="51" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFF">
            HEAVY
          </text>
          <circle cx="34" cy="76" r="12" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="110" cy="76" r="12" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
        </svg>
      </button>

      {/* Draggable Green Finish Flag */}
      <DraggableObj
        stageRef={stageRef}
        pos={flagPos}
        onChange={handleFlagMove}
        onTap={() => onWrong('This flag looks light enough to carry! Try dragging it.')}
        width={74}
        height={94}
        zIndex={26}
        bounds={{ minX: 30, maxX: 330, minY: 45, maxY: 390 }}
        ariaLabel="Green finish flag"
      >
        <svg viewBox="0 0 76 96" className="w-full h-full drop-shadow-md">
          <rect x="16" y="10" width="8" height="78" rx="4" fill="#6B4423" stroke="#231B2E" strokeWidth="3.5" />
          <path d="M24 14 L68 24 L24 44 Z" fill="#2EC4B6" stroke="#231B2E" strokeWidth="4" strokeLinejoin="round" />
          <text x="36" y="33" fontSize="11" fontWeight="800" fill="#231B2E">
            GO
          </text>
        </svg>
      </DraggableObj>
    </div>
  );
};
