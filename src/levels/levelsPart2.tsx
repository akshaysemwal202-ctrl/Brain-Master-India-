import React, { useRef, useState } from 'react';
import type { PuzzleLevelProps } from '../types/game';
import { soundEngine } from '../utils/sound';
import { DraggableObj, distance, stageStyle, clientToStage } from './stageUtils';

/* ============================================================================
 * LEVEL 6: Light All Five Festival Lamps (Drag Lit Lamp to Unlit Lamps)
 * ============================================================================ */
export const Level06FestivalLamps: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [litPos, setLitPos] = useState({ x: 70, y: 245 });
  const [litLamps, setLitLamps] = useState<boolean[]>([false, false, false, false]);
  const [solved, setSolved] = useState(false);

  const lampCoords = [
    { x: 145, y: 170 },
    { x: 255, y: 170 },
    { x: 165, y: 288 },
    { x: 278, y: 288 },
  ];

  const handleLitDrag = (next: { x: number; y: number }) => {
    setLitPos(next);
    if (solved) return;
    let changed = false;
    const updated = [...litLamps];
    lampCoords.forEach((coord, idx) => {
      if (!updated[idx] && distance(next, coord) < 48) {
        updated[idx] = true;
        changed = true;
      }
    });
    if (changed) {
      soundEngine.playPop();
      setLitLamps(updated);
      if (updated.every(Boolean)) {
        setSolved(true);
        setTimeout(() => {
          onWin('All 5 festival lamps are glowing! Sharing one flame lights them all.');
        }, 400);
      }
    }
  };

  const renderLampSvg = (isLit: boolean) => (
    <svg viewBox="0 0 84 78" className="w-full h-full drop-shadow-sm">
      {isLit && (
        <>
          <circle cx="42" cy="24" r="22" fill="#FFD166" opacity="0.35" />
          <path
            d="M42 6 C52 20 54 30 42 36 C30 30 32 20 42 6 Z"
            fill="#FF8C24"
            stroke="#231B2E"
            strokeWidth="3"
          />
          <path d="M42 16 C47 24 47 30 42 33 C37 30 37 24 42 16 Z" fill="#FFF3B0" />
        </>
      )}
      <path d="M12 42 Q42 36 72 42 C68 64 56 72 42 72 C28 72 16 64 12 42 Z" fill="#C85A32" stroke="#231B2E" strokeWidth="4" />
      <ellipse cx="42" cy="42" rx="30" ry="7" fill="#9A3F20" stroke="#231B2E" strokeWidth="3.5" />
      <path d="M22 54 Q42 62 62 54" fill="none" stroke="#FFD166" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#1A1635] via-[#2B235A] to-[#432C7A]">
      {/* Decorative night stars & arch */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <circle cx="52" cy="48" r="3" fill="#FFD166" />
        <circle cx="130" cy="36" r="2.5" fill="#FFF" />
        <circle cx="290" cy="52" r="3.5" fill="#FFD166" />
        <circle cx="322" cy="96" r="2.5" fill="#FFF" />
        {/* Courtyard shelves */}
        <rect x="24" y="198" width="312" height="14" rx="6" fill="#B5651D" stroke="#231B2E" strokeWidth="3.5" />
        <rect x="24" y="316" width="312" height="14" rx="6" fill="#B5651D" stroke="#231B2E" strokeWidth="3.5" />
      </svg>

      {/* Progress readout */}
      <div
        style={stageStyle(180, 48, 170, 38, 18)}
        className="flex items-center justify-center rounded-xl bg-[#2B235A] border-2 border-[#FFD166] font-display font-bold text-sm text-[#FFD166]"
      >
        Lit Lamps: {1 + litLamps.filter(Boolean).length} / 5
      </div>

      {/* 4 Unlit Lamps */}
      {lampCoords.map((coord, idx) => (
        <button
          key={idx}
          type="button"
          aria-label={`Festival lamp ${idx + 2}`}
          onClick={() => {
            if (!litLamps[idx]) {
              onWrong('This lamp has no fire yet! Bring a flame close to it.');
            }
          }}
          style={stageStyle(coord.x, coord.y, 76, 70, 14)}
          className="cursor-pointer"
        >
          {renderLampSvg(litLamps[idx])}
        </button>
      ))}

      {/* Empty Matchbox Decoy */}
      <button
        type="button"
        aria-label="Empty matchbox"
        onClick={() => onWrong('Rattle rattle... The matchbox is completely empty!')}
        style={stageStyle(86, 382, 86, 54, 16)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <svg viewBox="0 0 92 56" className="w-full h-full">
          <rect x="6" y="8" width="80" height="40" rx="6" fill="#EF476F" stroke="#231B2E" strokeWidth="3.5" />
          <rect x="14" y="14" width="64" height="28" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="2.5" />
          <text x="46" y="32" textAnchor="middle" fontSize="10" fontWeight="800" fill="#231B2E">
            MATCHES
          </text>
        </svg>
      </button>

      {/* Draggable Lit Lamp */}
      <DraggableObj
        stageRef={stageRef}
        pos={litPos}
        onChange={handleLitDrag}
        width={78}
        height={72}
        zIndex={28}
        bounds={{ minX: 40, maxX: 320, minY: 70, maxY: 390 }}
        ariaLabel="Lit clay lamp"
      >
        {renderLampSvg(true)}
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 7: Spot the Odd Peacock (Rub off Fake Blue Paint to Reveal Gold Tail!)
 * ============================================================================ */
export const Level07OddPeacock: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [rubCount, setRubCount] = useState(0);
  const [solved, setSolved] = useState(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const accumRef = useRef(0);
  const didRubRef = useRef(false);

  const peacocks = [
    { id: 0, x: 84, y: 140, isGold: false },
    { id: 1, x: 180, y: 140, isGold: false },
    { id: 2, x: 276, y: 140, isGold: false },
    { id: 3, x: 84, y: 292, isGold: false },
    { id: 4, x: 180, y: 292, isGold: false },
    { id: 5, x: 276, y: 292, isGold: true },
  ];

  const paintOpacity = Math.max(0, 1 - rubCount / 5);
  const revealed = rubCount >= 5;

  const handleRubDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (revealed || solved) return;
    didRubRef.current = false;
    lastPtRef.current = clientToStage(e.clientX, e.clientY, stageRef.current);
  };

  const handleRubMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    if (revealed || solved) return;
    const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
    if (lastPtRef.current) {
      accumRef.current += distance(pt, lastPtRef.current);
      if (accumRef.current > 22) {
        accumRef.current = 0;
        didRubRef.current = true;
        soundEngine.playWhoosh();
        setRubCount((c) => Math.min(5, c + 1));
      }
    }
    lastPtRef.current = pt;
  };

  const renderPeacock = (isGold: boolean, blueCoatOpacity: number) => (
    <svg viewBox="0 0 96 112" className="w-full h-full">
      {/* Tail fan */}
      <circle
        cx="48"
        cy="48"
        r="38"
        fill={isGold ? '#FFD166' : '#2EC4B6'}
        stroke="#231B2E"
        strokeWidth="4"
      />
      {/* Fake blue paint coat on the gold peacock */}
      {isGold && blueCoatOpacity > 0 && (
        <circle
          cx="48"
          cy="48"
          r="36"
          fill="#2EC4B6"
          opacity={blueCoatOpacity}
        />
      )}
      {/* Feather eyes */}
      {[26, 48, 70].map((cx, i) => (
        <circle
          key={i}
          cx={cx}
          cy={i === 1 ? 24 : 32}
          r="7"
          fill={isGold && blueCoatOpacity < 0.35 ? '#FF8C24' : '#3A86FF'}
          stroke="#231B2E"
          strokeWidth="2.5"
        />
      ))}
      {/* Peacock body */}
      <ellipse cx="48" cy="74" rx="18" ry="22" fill="#1D4ED8" stroke="#231B2E" strokeWidth="3.5" />
      <circle cx="48" cy="48" r="12" fill="#1D4ED8" stroke="#231B2E" strokeWidth="3.5" />
      <circle cx="44" cy="46" r="2.5" fill="#FFF" />
      <circle cx="52" cy="46" r="2.5" fill="#FFF" />
      <polygon points="44,52 52,52 48,58" fill="#FFD166" stroke="#231B2E" strokeWidth="2" />
      {/* Tiny blue paint drip clue on the fake peacock */}
      {isGold && blueCoatOpacity > 0.2 && (
        <circle cx="76" cy="86" r="4.5" fill="#2EC4B6" stroke="#231B2E" strokeWidth="2" />
      )}
    </svg>
  );

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#E0F7FA] to-[#C8E6C9]">
      {/* Subtle garden label */}
      <div
        style={stageStyle(180, 42, 260, 36, 12)}
        className="flex items-center justify-center font-display font-bold text-sm text-[#1B4332]"
      >
        {revealed ? 'Golden peacock revealed! Tap it!' : 'Look closely for a sneaky disguise...'}
      </div>

      {peacocks.map((p) => (
        <div
          key={p.id}
          role="button"
          tabIndex={0}
          aria-label={`Peacock ${p.id + 1}`}
          onPointerDown={p.isGold ? handleRubDown : undefined}
          onPointerMove={p.isGold ? handleRubMove : undefined}
          onPointerUp={() => {
            lastPtRef.current = null;
          }}
          onClick={() => {
            if (p.isGold) {
              if (revealed && !solved) {
                setSolved(true);
                soundEngine.playPop();
                onWin('Busted! That peacock painted its golden feathers blue to blend in!');
              } else if (!didRubRef.current) {
                onWrong('Notice that tiny paint drop? Try rubbing its feathers back and forth!');
              }
              didRubRef.current = false;
            } else {
              onWrong('These feathers are real teal! Check the other peacocks closely.');
            }
          }}
          style={stageStyle(p.x, p.y, 92, 108, 16)}
          className="cursor-pointer touch-none hover:scale-105 transition-transform"
        >
          {renderPeacock(p.isGold, p.isGold ? paintOpacity : 1)}
        </div>
      ))}
    </div>
  );
};

/* ============================================================================
 * LEVEL 8: Dual-Lock Palace Gate (True Multi-Touch OR Brass Weight Helper)
 * ============================================================================ */
export const Level08DualLockGate: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [leftPointers, setLeftPointers] = useState<number[]>([]);
  const [rightPointers, setRightPointers] = useState<number[]>([]);
  const [potPos, setPotPos] = useState({ x: 180, y: 374 });
  const [opened, setOpened] = useState(false);

  const leftBtnPos = { x: 66, y: 245 };
  const rightBtnPos = { x: 294, y: 245 };

  const potOnLeft = distance(potPos, leftBtnPos) < 42;
  const potOnRight = distance(potPos, rightBtnPos) < 42;

  const leftActive = leftPointers.length > 0 || potOnLeft;
  const rightActive = rightPointers.length > 0 || potOnRight;

  const checkUnlock = (lActive: boolean, rActive: boolean) => {
    if (lActive && rActive && !opened) {
      setOpened(true);
      soundEngine.playPop();
      setTimeout(() => {
        onWin('Click-clack! Both royal locks pressed together — the gate swings open!');
      }, 450);
    }
  };

  const handleLeftDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    soundEngine.playTap();
    const next = [...leftPointers, e.pointerId];
    setLeftPointers(next);
    checkUnlock(next.length > 0 || potOnLeft, rightActive);
  };

  const handleLeftUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const next = leftPointers.filter((id) => id !== e.pointerId);
    setLeftPointers(next);
    if (!opened && !rightActive && !potOnRight) {
      onWrong('Both locks must be pressed at the SAME time! Use two fingers or the heavy pot.');
    }
  };

  const handleRightDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    soundEngine.playTap();
    const next = [...rightPointers, e.pointerId];
    setRightPointers(next);
    checkUnlock(leftActive, next.length > 0 || potOnRight);
  };

  const handleRightUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const next = rightPointers.filter((id) => id !== e.pointerId);
    setRightPointers(next);
    if (!opened && !leftActive && !potOnLeft) {
      onWrong('Hold both locks simultaneously — use two fingers or drop the heavy brass pot on one!');
    }
  };

  const handlePotMove = (next: { x: number; y: number }) => {
    setPotPos(next);
    const lNow = leftPointers.length > 0 || distance(next, leftBtnPos) < 42;
    const rNow = rightPointers.length > 0 || distance(next, rightBtnPos) < 42;
    checkUnlock(lNow, rNow);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#FCEFB4] to-[#E2C290]">
      {/* Palace archway & doors */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Background treasure inside gate */}
        <rect x="96" y="102" width="168" height="220" rx="12" fill="#2B235A" />
        <circle cx="180" cy="240" r="56" fill="#FFD166" opacity="0.28" />
        <text x="180" y="218" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFD166">
          OPEN!
        </text>
        {/* Left & Right Gate Doors */}
        <rect
          x={opened ? 46 : 96}
          y="102"
          width="84"
          height="220"
          fill="#9E2A2B"
          stroke="#231B2E"
          strokeWidth="4"
          className="transition-all duration-500"
        />
        <rect
          x={opened ? 230 : 180}
          y="102"
          width="84"
          height="220"
          fill="#9E2A2B"
          stroke="#231B2E"
          strokeWidth="4"
          className="transition-all duration-500"
        />
        {/* Pillars */}
        <rect x="24" y="88" width="76" height="248" rx="8" fill="#F4A261" stroke="#231B2E" strokeWidth="4" />
        <rect x="260" y="88" width="76" height="248" rx="8" fill="#F4A261" stroke="#231B2E" strokeWidth="4" />
        {/* Arch top */}
        <path d="M16 96 Q180 18 344 96 Z" fill="#E76F51" stroke="#231B2E" strokeWidth="4" />
        {/* Indicator Lights */}
        <circle cx="148" cy="68" r="10" fill={leftActive ? '#2EC4B6' : '#475569'} stroke="#231B2E" strokeWidth="3" />
        <circle cx="212" cy="68" r="10" fill={rightActive ? '#2EC4B6' : '#475569'} stroke="#231B2E" strokeWidth="3" />
      </svg>

      {/* Left Lock Button */}
      <button
        type="button"
        aria-label="Left palace gate lock"
        onPointerDown={handleLeftDown}
        onPointerUp={handleLeftUp}
        onPointerCancel={handleLeftUp}
        style={stageStyle(leftBtnPos.x, leftBtnPos.y, 64, 64, 20)}
        className={`rounded-full border-[3.5px] border-[#231B2E] font-display font-bold text-xs touch-none cursor-pointer transition-transform ${
          leftActive ? 'bg-[#2EC4B6] scale-95 text-[#231B2E]' : 'bg-[#EF476F] text-white shadow-[0_4px_0_#231B2E]'
        }`}
      >
        LOCK 1
      </button>

      {/* Right Lock Button */}
      <button
        type="button"
        aria-label="Right palace gate lock"
        onPointerDown={handleRightDown}
        onPointerUp={handleRightUp}
        onPointerCancel={handleRightUp}
        style={stageStyle(rightBtnPos.x, rightBtnPos.y, 64, 64, 20)}
        className={`rounded-full border-[3.5px] border-[#231B2E] font-display font-bold text-xs touch-none cursor-pointer transition-transform ${
          rightActive ? 'bg-[#2EC4B6] scale-95 text-[#231B2E]' : 'bg-[#EF476F] text-white shadow-[0_4px_0_#231B2E]'
        }`}
      >
        LOCK 2
      </button>

      {/* Heavy Brass Pot (works as a weight for 1-finger/mouse play!) */}
      <DraggableObj
        stageRef={stageRef}
        pos={potPos}
        onChange={handlePotMove}
        width={68}
        height={66}
        zIndex={26}
        bounds={{ minX: 40, maxX: 320, minY: 110, maxY: 396 }}
        ariaLabel="Heavy brass pot"
      >
        <svg viewBox="0 0 72 70" className="w-full h-full drop-shadow-md">
          <ellipse cx="36" cy="42" rx="26" ry="22" fill="#D4A373" stroke="#231B2E" strokeWidth="4" />
          <rect x="22" y="12" width="28" height="12" rx="4" fill="#B5835A" stroke="#231B2E" strokeWidth="3.5" />
          <text x="36" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#231B2E">
            10 kg
          </text>
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 9: Score the Winning Six! (Enlarge the Tiny Cricket Bat with Magnifier)
 * ============================================================================ */
export const Level09CricketSix: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [glassPos, setGlassPos] = useState({ x: 76, y: 116 });
  const [batGiant, setBatGiant] = useState(false);
  const [ballState, setBallState] = useState<'ready' | 'miss' | 'six'>('ready');
  const [solved, setSolved] = useState(false);

  const batCenter = { x: 112, y: 278 };

  const handleGlassMove = (next: { x: number; y: number }) => {
    setGlassPos(next);
    if (!batGiant && distance(next, batCenter) < 58) {
      setBatGiant(true);
      soundEngine.playPop();
    }
  };

  const handleBowl = () => {
    if (solved) return;
    soundEngine.playWhoosh();
    if (!batGiant) {
      setBallState('miss');
      onWrong('Swing and a miss! That tiny bat cannot hit the ball — enlarge it first!');
      setTimeout(() => setBallState('ready'), 700);
    } else {
      setBallState('six');
      setSolved(true);
      soundEngine.playBoing();
      setTimeout(() => {
        onWin('CRACK! Out of the stadium for a massive SIX!');
      }, 650);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#72C8FF] via-[#BCE7FD] to-[#74C69D]">
      {/* Cricket stadium pitch */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Stadium crowd arch */}
        <path d="M0 190 Q180 140 360 190 L360 265 L0 265 Z" fill="#52B788" stroke="#231B2E" strokeWidth="3.5" />
        <rect x="0" y="245" width="360" height="195" fill="#74C69D" />
        {/* Pitch strip */}
        <polygon points="50,335 310,335 280,265 80,265" fill="#E9C46A" stroke="#231B2E" strokeWidth="3.5" />
        {/* Wickets */}
        <rect x="52" y="255" width="6" height="58" fill="#FFF" stroke="#231B2E" strokeWidth="2.5" />
        <rect x="64" y="255" width="6" height="58" fill="#FFF" stroke="#231B2E" strokeWidth="2.5" />
        <rect x="76" y="255" width="6" height="58" fill="#FFF" stroke="#231B2E" strokeWidth="2.5" />
        {/* Scoreboard */}
        <rect x="206" y="34" width="132" height="58" rx="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
        <text x="272" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#94A3B8">
          NEED 6 TO WIN
        </text>
        <text x="272" y="80" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFD166">
          {ballState === 'six' ? 'SIX!! +6' : '1 BALL LEFT'}
        </text>
      </svg>

      {/* Cartoon Batter */}
      <div style={stageStyle(108, 254, 100, 124, 14)} className="pointer-events-none">
        <svg viewBox="0 0 100 124" className="w-full h-full">
          {/* Helmet */}
          <circle cx="48" cy="28" r="18" fill="#3A86FF" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="52" cy="30" r="13" fill="#F4A261" />
          <circle cx="56" cy="27" r="2.5" fill="#231B2E" />
          {/* Jersey */}
          <rect x="30" y="46" width="36" height="40" rx="10" fill="#3A86FF" stroke="#231B2E" strokeWidth="3.5" />
          {/* Legs */}
          <rect x="33" y="84" width="12" height="30" rx="5" fill="#FFF" stroke="#231B2E" strokeWidth="3" />
          <rect x="52" y="84" width="12" height="30" rx="5" fill="#FFF" stroke="#231B2E" strokeWidth="3" />
        </svg>
      </div>

      {/* Cricket Bat (Tiny -> Mega when magnified!) */}
      <div
        style={stageStyle(
          batGiant ? 132 : 122,
          batGiant ? 268 : 278,
          batGiant ? 56 : 22,
          batGiant ? 116 : 44,
          17
        )}
        className="pointer-events-none transition-all duration-300"
      >
        <svg viewBox="0 0 54 114" className="w-full h-full">
          <rect x="22" y="6" width="10" height="28" rx="4" fill="#334155" stroke="#231B2E" strokeWidth="3.5" />
          <rect x="10" y="32" width="34" height="74" rx="8" fill="#DEB887" stroke="#231B2E" strokeWidth="4" />
          <line x1="27" y1="36" x2="27" y2="100" stroke="#B5835A" strokeWidth="3" />
        </svg>
      </div>

      {/* Cricket Ball */}
      <div
        style={stageStyle(
          ballState === 'ready' ? 286 : ballState === 'miss' ? 30 : 330,
          ballState === 'six' ? 32 : 284,
          34,
          34,
          19
        )}
        className="pointer-events-none transition-all duration-500"
      >
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <circle cx="20" cy="20" r="16" fill="#D90429" stroke="#231B2E" strokeWidth="3.5" />
          <path d="M10 12 Q20 20 10 28 M30 12 Q20 20 30 28" fill="none" stroke="#FFF" strokeWidth="2.5" strokeDasharray="3 3" />
        </svg>
      </div>

      {/* Draggable Magnifying Glass */}
      {!batGiant && (
        <DraggableObj
          stageRef={stageRef}
          pos={glassPos}
          onChange={handleGlassMove}
          onTap={() => onWrong('Drag this magnifying glass over something that needs to grow bigger!')}
          width={86}
          height={86}
          zIndex={26}
          bounds={{ minX: 40, maxX: 320, minY: 45, maxY: 360 }}
          ariaLabel="Magnifying glass"
        >
          <svg viewBox="0 0 90 90" className="w-full h-full drop-shadow-md">
            <line x1="58" y1="58" x2="80" y2="80" stroke="#6B4423" strokeWidth="10" strokeLinecap="round" />
            <circle cx="40" cy="40" r="26" fill="#BCE7FD" fillOpacity="0.65" stroke="#231B2E" strokeWidth="5" />
            <path d="M26 30 Q34 22 44 24" fill="none" stroke="#FFF" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </DraggableObj>
      )}

      {/* Bowl Button */}
      <div style={stageStyle(180, 386, 176, 54, 24)}>
        <button
          type="button"
          onClick={handleBowl}
          className="cartoon-btn w-full h-full rounded-2xl bg-[#FF8C24] text-[#231B2E] font-display font-bold text-lg cursor-pointer"
        >
          Bowl the Ball!
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * LEVEL 10: Cross the Monsoon Puddle (2-Step: Patch Umbrella + Bridge Puddle)
 * ============================================================================ */
export const Level10MonsoonPuddle: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [leafPos, setLeafPos] = useState({ x: 304, y: 160 });
  const [plankPos, setPlankPos] = useState({ x: 84, y: 378 });
  const [umbrellaFixed, setUmbrellaFixed] = useState(false);
  const [bridgePlaced, setBridgePlaced] = useState(false);
  const [crossed, setCrossed] = useState(false);

  const umbrellaCenter = { x: 74, y: 215 };
  const puddleCenter = { x: 184, y: 318 };

  const triggerWinIfReady = (uFixed: boolean, bPlaced: boolean) => {
    if (uFixed && bPlaced && !crossed) {
      setCrossed(true);
      soundEngine.playPop();
      setTimeout(() => {
        onWin('Smart thinking! Umbrella patched and bridge built — Maya stayed 100% dry!');
      }, 650);
    }
  };

  const handleLeafMove = (next: { x: number; y: number }) => {
    setLeafPos(next);
    if (!umbrellaFixed && distance(next, umbrellaCenter) < 55) {
      setUmbrellaFixed(true);
      soundEngine.playPop();
      triggerWinIfReady(true, bridgePlaced);
    }
  };

  const handlePlankMove = (next: { x: number; y: number }) => {
    setPlankPos(next);
    if (!bridgePlaced && distance(next, puddleCenter) < 62) {
      setBridgePlaced(true);
      soundEngine.playPop();
      triggerWinIfReady(umbrellaFixed, true);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#64748B] via-[#94A3B8] to-[#CBD5E1]">
      {/* Rainy monsoon street */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Rain clouds */}
        <ellipse cx="90" cy="48" rx="68" ry="30" fill="#475569" stroke="#231B2E" strokeWidth="3.5" />
        <ellipse cx="220" cy="44" rx="82" ry="34" fill="#334155" stroke="#231B2E" strokeWidth="3.5" />
        {/* Raindrops */}
        {[40, 88, 134, 180, 228, 276, 318].map((rx, idx) => (
          <line
            key={idx}
            x1={rx}
            y1={84 + (idx % 3) * 20}
            x2={rx - 8}
            y2={110 + (idx % 3) * 20}
            stroke="#BAE6FD"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ))}
        {/* Street */}
        <rect x="0" y="295" width="360" height="145" fill="#64748B" stroke="#231B2E" strokeWidth="3.5" />
        {/* Big Monsoon Puddle */}
        <ellipse cx="184" cy="322" rx="76" ry="24" fill="#38BDF8" stroke="#231B2E" strokeWidth="3.5" />
        {/* Cozy Dry House on Right */}
        <rect x="272" y="218" width="76" height="82" fill="#FFE5B4" stroke="#231B2E" strokeWidth="4" />
        <polygon points="262,222 310,174 358,222" fill="#E76F51" stroke="#231B2E" strokeWidth="4" />
        <rect x="296" y="256" width="28" height="44" rx="4" fill="#8D5524" stroke="#231B2E" strokeWidth="3" />
      </svg>

      {/* Maya + Umbrella */}
      <button
        type="button"
        aria-label="Maya with umbrella"
        onClick={() => {
          if (!umbrellaFixed) onWrong('Her umbrella has a big hole in it! Patch it first.');
          else if (!bridgePlaced) onWrong('The puddle is too deep! Place something across it.');
        }}
        style={stageStyle(crossed ? 280 : 72, 250, 96, 130, 18)}
        className="cursor-pointer transition-all duration-700"
      >
        <svg viewBox="0 0 100 132" className="w-full h-full">
          {/* Umbrella Canopy */}
          <path d="M12 46 Q50 4 88 46 Z" fill={umbrellaFixed ? '#2EC4B6' : '#EF476F'} stroke="#231B2E" strokeWidth="4" />
          {!umbrellaFixed && <circle cx="48" cy="30" r="9" fill="#94A3B8" stroke="#231B2E" strokeWidth="2.5" />}
          {umbrellaFixed && <ellipse cx="48" cy="28" rx="18" ry="10" fill="#52B788" stroke="#231B2E" strokeWidth="3" />}
          <line x1="50" y1="46" x2="50" y2="86" stroke="#231B2E" strokeWidth="4" />
          {/* Maya Character */}
          <circle cx="50" cy="68" r="14" fill="#F4A261" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="46" cy="67" r="2" fill="#231B2E" />
          <circle cx="54" cy="67" r="2" fill="#231B2E" />
          <path d="M34 114 L42 82 L58 82 L66 114 Z" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
        </svg>
      </button>

      {/* Placed Bridge Plank */}
      {bridgePlaced && (
        <div style={stageStyle(184, 318, 152, 28, 15)} className="pointer-events-none">
          <svg viewBox="0 0 156 30" className="w-full h-full">
            <rect x="4" y="4" width="148" height="22" rx="6" fill="#B5651D" stroke="#231B2E" strokeWidth="4" />
            <line x1="20" y1="15" x2="136" y2="15" stroke="#8D5524" strokeWidth="3" />
          </svg>
        </div>
      )}

      {/* Draggable Banana Leaf */}
      {!umbrellaFixed && (
        <DraggableObj
          stageRef={stageRef}
          pos={leafPos}
          onChange={handleLeafMove}
          width={82}
          height={54}
          zIndex={26}
          bounds={{ minX: 40, maxX: 320, minY: 60, maxY: 390 }}
          ariaLabel="Big green banana leaf"
        >
          <svg viewBox="0 0 88 56" className="w-full h-full drop-shadow-md">
            <path d="M8 28 Q44 4 82 28 Q44 52 8 28 Z" fill="#52B788" stroke="#231B2E" strokeWidth="4" />
            <line x1="12" y1="28" x2="76" y2="28" stroke="#2D6A4F" strokeWidth="3.5" />
          </svg>
        </DraggableObj>
      )}

      {/* Draggable Wooden Plank */}
      {!bridgePlaced && (
        <DraggableObj
          stageRef={stageRef}
          pos={plankPos}
          onChange={handlePlankMove}
          width={134}
          height={34}
          zIndex={26}
          bounds={{ minX: 60, maxX: 300, minY: 70, maxY: 404 }}
          ariaLabel="Wooden plank"
        >
          <svg viewBox="0 0 140 34" className="w-full h-full drop-shadow-md">
            <rect x="4" y="5" width="132" height="24" rx="6" fill="#B5651D" stroke="#231B2E" strokeWidth="4" />
            <line x1="18" y1="17" x2="122" y2="17" stroke="#8D5524" strokeWidth="3" />
          </svg>
        </DraggableObj>
      )}
    </div>
  );
};
