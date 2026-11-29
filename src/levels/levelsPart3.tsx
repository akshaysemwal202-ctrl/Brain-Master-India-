import React, { useRef, useState } from 'react';
import type { PuzzleLevelProps } from '../types/game';
import { soundEngine } from '../utils/sound';
import { DraggableObj, distance, stageStyle, clientToStage } from './stageUtils';

/* ============================================================================
 * LEVEL 11: Make the Sad Elephant Smile (Tickle Jumbo with the Peacock Feather!)
 * ============================================================================ */
export const Level11TickleElephant: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [featherPos, setFeatherPos] = useState({ x: 292, y: 354 });
  const [giggles, setGiggles] = useState(0);
  const [solved, setSolved] = useState(false);
  const lastXRef = useRef<number | null>(null);
  const rubAccumRef = useRef(0);

  const bellyCenter = { x: 180, y: 245 };

  const addGiggle = () => {
    if (solved) return;
    setGiggles((prev) => {
      const next = Math.min(5, prev + 1);
      soundEngine.playPop();
      if (next >= 5 && !solved) {
        setSolved(true);
        setTimeout(() => {
          onWin('Hahaha! Nothing beats a peacock feather tickle for Baby Jumbo!');
        }, 420);
      }
      return next;
    });
  };

  const handleFeatherMove = (next: { x: number; y: number }) => {
    setFeatherPos(next);
    if (distance(next, bellyCenter) < 78) {
      if (lastXRef.current !== null) {
        rubAccumRef.current += Math.abs(next.x - lastXRef.current);
        if (rubAccumRef.current > 32) {
          rubAccumRef.current = 0;
          addGiggle();
        }
      }
      lastXRef.current = next.x;
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#FFF3D6] to-[#FAD2E1]">
      {/* Giggle Meter */}
      <div
        style={stageStyle(180, 42, 230, 42, 20)}
        className="flex items-center justify-between px-4 bg-white rounded-2xl border-2 border-[#231B2E] shadow-[0_3px_0_#231B2E]"
      >
        <span className="font-display font-bold text-sm text-[#231B2E]">Happiness</span>
        <div className="flex-1 mx-3 h-3 rounded-full bg-[#E2E8F0] border border-[#231B2E] overflow-hidden">
          <div
            style={{ width: `${(giggles / 5) * 100}%` }}
            className="h-full bg-[#2EC4B6] transition-all duration-150"
          />
        </div>
        <span className="font-display font-bold text-sm tabular-nums text-[#231B2E]">{giggles}/5</span>
      </div>

      {/* Circus Rug */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <ellipse cx="180" cy="316" rx="142" ry="42" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
        <ellipse cx="180" cy="316" rx="112" ry="30" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
      </svg>

      {/* Cute Baby Elephant Jumbo */}
      <div
        style={stageStyle(180, 224, 210, 200, 14)}
        className={`pointer-events-none transition-transform duration-150 ${giggles > 0 && giggles < 5 ? 'scale-105' : ''}`}
      >
        <svg viewBox="0 0 210 200" className="w-full h-full">
          {/* Big floppy ears */}
          <ellipse cx="44" cy="96" rx="34" ry="46" fill="#94A3B8" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="44" cy="96" rx="22" ry="32" fill="#F9BEC7" />
          <ellipse cx="166" cy="96" rx="34" ry="46" fill="#94A3B8" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="166" cy="96" rx="22" ry="32" fill="#F9BEC7" />
          {/* Body */}
          <ellipse cx="105" cy="128" rx="58" ry="52" fill="#CBD5E1" stroke="#231B2E" strokeWidth="4.5" />
          <ellipse cx="105" cy="136" rx="36" ry="32" fill="#E2E8F0" />
          {/* Head */}
          <circle cx="105" cy="76" r="46" fill="#CBD5E1" stroke="#231B2E" strokeWidth="4.5" />
          {/* Eyes */}
          {giggles >= 5 ? (
            <>
              <path d="M80 72 Q88 62 96 72" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
              <path d="M114 72 Q122 62 130 72" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="88" cy="72" r="5" fill="#231B2E" />
              <circle cx="122" cy="72" r="5" fill="#231B2E" />
              {giggles === 0 && (
                <>
                  <line x1="78" y1="60" x2="96" y2="66" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="132" y1="60" x2="114" y2="66" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
                </>
              )}
            </>
          )}
          {/* Trunk & Smile */}
          <path
            d={giggles >= 5 ? 'M105 84 Q126 96 122 66' : 'M105 84 Q105 112 94 114'}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d={giggles >= 5 ? 'M105 84 Q126 96 122 66' : 'M105 84 Q105 112 94 114'}
            fill="none"
            stroke="#231B2E"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Feet */}
          <ellipse cx="72" cy="172" rx="18" ry="14" fill="#94A3B8" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="138" cy="172" rx="18" ry="14" fill="#94A3B8" stroke="#231B2E" strokeWidth="4" />
        </svg>
      </div>

      {/* Peanut Decoy */}
      <button
        type="button"
        aria-label="Peanut snack"
        onClick={() => onWrong('Yum, tasty peanut! Still feeling grumpy though...')}
        style={stageStyle(74, 366, 68, 52, 18)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <svg viewBox="0 0 74 54" className="w-full h-full">
          <path
            d="M16 28 C10 14 26 8 36 16 C46 8 64 14 58 28 C64 42 46 48 36 40 C26 48 10 42 16 28 Z"
            fill="#DEB887"
            stroke="#231B2E"
            strokeWidth="4"
          />
          <text x="37" y="32" textAnchor="middle" fontSize="9" fontWeight="800" fill="#6B4423">
            SNACK
          </text>
        </svg>
      </button>

      {/* Draggable Peacock Feather */}
      <DraggableObj
        stageRef={stageRef}
        pos={featherPos}
        onChange={handleFeatherMove}
        onTap={() => onWrong('Drag this peacock feather across Jumbo’s belly to tickle him!')}
        width={88}
        height={102}
        zIndex={26}
        bounds={{ minX: 40, maxX: 320, minY: 60, maxY: 396 }}
        ariaLabel="Peacock feather"
      >
        <svg viewBox="0 0 90 106" className="w-full h-full drop-shadow-md">
          <line x1="20" y1="96" x2="62" y2="30" stroke="#6B4423" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="58" cy="36" rx="22" ry="30" transform="rotate(28 58 36)" fill="#2EC4B6" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="60" cy="34" rx="12" ry="16" transform="rotate(28 60 34)" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          <circle cx="62" cy="32" r="7" fill="#3A86FF" stroke="#231B2E" strokeWidth="2.5" />
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 12: Save the Kite from the Tree (Drag Cloud Next to Kite & Tap 3x!)
 * ============================================================================ */
export const Level12KiteTree: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [cloudPos, setCloudPos] = useState({ x: 76, y: 82 });
  const [puffs, setPuffs] = useState(0);
  const [kiteFreed, setKiteFreed] = useState(false);

  const kiteTreePos = { x: 238, y: 146 };
  const cloudInPosition = distance(cloudPos, { x: 142, y: 142 }) < 78;

  const handleCloudTap = () => {
    if (kiteFreed) return;
    if (!cloudInPosition) {
      soundEngine.playWhoosh();
      onWrong('Puff! Too far from the kite — drag the cloud closer to the kite first!');
      return;
    }
    const nextPuffs = puffs + 1;
    setPuffs(nextPuffs);
    soundEngine.playWhoosh();
    if (nextPuffs >= 3) {
      setKiteFreed(true);
      soundEngine.playPop();
      setTimeout(() => {
        onWin('Whoosh! A gentle breeze freed the kite right into Aryan’s hands!');
      }, 650);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#72C8FF] via-[#BCE7FD] to-[#B7E4C7]">
      {/* Banyan Tree & Ground */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <rect x="0" y="346" width="360" height="94" fill="#74C69D" stroke="#231B2E" strokeWidth="3.5" />
        {/* Tree trunk */}
        <path d="M222 356 L232 200 L268 200 L282 356 Z" fill="#8D5524" stroke="#231B2E" strokeWidth="4" />
        {/* Canopy */}
        <circle cx="206" cy="166" r="54" fill="#40916C" stroke="#231B2E" strokeWidth="4" />
        <circle cx="268" cy="144" r="64" fill="#52B788" stroke="#231B2E" strokeWidth="4" />
        <circle cx="308" cy="184" r="46" fill="#40916C" stroke="#231B2E" strokeWidth="4" />
        {/* Aryan waiting below */}
        <circle cx="88" cy="306" r="16" fill="#F4A261" stroke="#231B2E" strokeWidth="3.5" />
        <circle cx="84" cy="304" r="2.2" fill="#231B2E" />
        <circle cx="94" cy="304" r="2.2" fill="#231B2E" />
        <path d="M84 313 Q89 318 94 313" fill="none" stroke="#231B2E" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="74" y="322" width="28" height="34" rx="8" fill="#3A86FF" stroke="#231B2E" strokeWidth="3.5" />
        <rect x="77" y="356" width="9" height="22" rx="3" fill="#1E293B" />
        <rect x="90" y="356" width="9" height="22" rx="3" fill="#1E293B" />
      </svg>

      {/* Stuck Red Kite -> glides to Aryan when freed! */}
      <button
        type="button"
        aria-label="Red kite"
        onClick={() => {
          if (!kiteFreed) onWrong('The kite is stuck tight! Maybe a gust of wind can blow it free.');
        }}
        style={stageStyle(kiteFreed ? 124 : kiteTreePos.x, kiteFreed ? 276 : kiteTreePos.y, 70, 90, 18)}
        className={`cursor-pointer transition-all duration-700 ${puffs > 0 && !kiteFreed ? 'animate-shake' : ''}`}
      >
        <svg viewBox="0 0 74 96" className="w-full h-full">
          <polygon points="37,6 66,38 37,70 8,38" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
          <line x1="37" y1="6" x2="37" y2="70" stroke="#FFD166" strokeWidth="3.5" />
          <line x1="8" y1="38" x2="66" y2="38" stroke="#FFD166" strokeWidth="3.5" />
          <path d="M37 70 Q28 82 44 92" fill="none" stroke="#231B2E" strokeWidth="3" />
        </svg>
      </button>

      {/* Scissors Decoy */}
      <button
        type="button"
        aria-label="Scissors"
        onClick={() => onWrong('Careful! Cutting the kite string will ruin the kite!')}
        style={stageStyle(178, 386, 68, 56, 18)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <svg viewBox="0 0 72 58" className="w-full h-full">
          <line x1="26" y1="22" x2="64" y2="12" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
          <line x1="26" y1="36" x2="64" y2="46" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
          <circle cx="18" cy="18" r="11" fill="none" stroke="#EF476F" strokeWidth="5" />
          <circle cx="18" cy="40" r="11" fill="none" stroke="#EF476F" strokeWidth="5" />
          <circle cx="34" cy="29" r="4" fill="#231B2E" />
        </svg>
      </button>

      {/* Draggable Puffy Wind Cloud */}
      <DraggableObj
        stageRef={stageRef}
        pos={cloudPos}
        onChange={setCloudPos}
        onTap={handleCloudTap}
        width={118}
        height={78}
        zIndex={26}
        bounds={{ minX: 48, maxX: 312, minY: 46, maxY: 310 }}
        ariaLabel="Puffy wind cloud"
      >
        <svg viewBox="0 0 124 82" className="w-full h-full drop-shadow-md">
          <path
            d="M28 66 C14 66 8 54 14 42 C18 32 28 30 36 32 C42 16 62 12 76 20 C88 18 102 24 106 36 C116 38 120 48 116 58 C112 65 104 66 94 66 Z"
            fill="#FFFFFF"
            stroke="#231B2E"
            strokeWidth="4"
          />
          <circle cx="52" cy="42" r="3" fill="#231B2E" />
          <circle cx="72" cy="42" r="3" fill="#231B2E" />
          <circle cx="84" cy="52" r="5" fill="#BCE7FD" stroke="#231B2E" strokeWidth="2.5" />
          {cloudInPosition && !kiteFreed && (
            <text x="62" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#3A86FF">
              Tap! ({puffs}/3)
            </text>
          )}
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 13: Tap the Green Triangle! (Color Mixing: Drag Blue + Yellow Triangles)
 * ============================================================================ */
export const Level13GreenTriangle: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [bluePos, setBluePos] = useState({ x: 96, y: 158 });
  const [yellowPos, setYellowPos] = useState({ x: 264, y: 158 });
  const [merged, setMerged] = useState(false);
  const [solved, setSolved] = useState(false);

  const checkMerge = (bPos: { x: number; y: number }, yPos: { x: number; y: number }) => {
    if (!merged && distance(bPos, yPos) < 46) {
      setMerged(true);
      soundEngine.playPop();
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-cartoon-grid">
      <div
        style={stageStyle(180, 44, 280, 38, 12)}
        className="flex items-center justify-center font-display font-bold text-sm text-[#6B5B7B]"
      >
        {merged ? 'Magic! Now tap the GREEN triangle!' : 'Look carefully at all the shapes below...'}
      </div>

      {/* Decoy: Green Circle */}
      <button
        type="button"
        aria-label="Green circle"
        onClick={() => onWrong('That is green, yes — but it is a CIRCLE, not a triangle!')}
        style={stageStyle(96, 316, 94, 94, 15)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="42" fill="#2EC4B6" stroke="#231B2E" strokeWidth="4.5" />
          <circle cx="38" cy="44" r="4" fill="#231B2E" />
          <circle cx="62" cy="44" r="4" fill="#231B2E" />
          <path d="M40 58 Q50 66 60 58" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </button>

      {/* Decoy: Red Triangle */}
      <button
        type="button"
        aria-label="Red triangle"
        onClick={() => onWrong('That is a triangle, but it is RED! We need a GREEN triangle.')}
        style={stageStyle(264, 316, 100, 94, 15)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <svg viewBox="0 0 104 96" className="w-full h-full">
          <polygon points="52,8 96,86 8,86" fill="#EF476F" stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="42" cy="58" r="4" fill="#231B2E" />
          <circle cx="62" cy="58" r="4" fill="#231B2E" />
          <line x1="44" y1="70" x2="60" y2="70" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </button>

      {/* Merged GREEN Triangle! */}
      {merged ? (
        <button
          type="button"
          aria-label="Green triangle"
          onClick={() => {
            if (solved) return;
            setSolved(true);
            soundEngine.playPop();
            onWin('Blue + Yellow = GREEN! Art class paid off!');
          }}
          style={stageStyle((bluePos.x + yellowPos.x) / 2, (bluePos.y + yellowPos.y) / 2, 114, 108, 30)}
          className="cursor-pointer animate-pop hover:scale-105 active:scale-95 transition-transform"
        >
          <svg viewBox="0 0 112 104" className="w-full h-full drop-shadow-lg">
            <polygon points="56,8 104,94 8,94" fill="#22C55E" stroke="#231B2E" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="44" cy="60" r="4.5" fill="#231B2E" />
            <circle cx="68" cy="60" r="4.5" fill="#231B2E" />
            <path d="M44 74 Q56 84 68 74" fill="none" stroke="#231B2E" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </button>
      ) : (
        <>
          {/* Draggable Blue Triangle */}
          <DraggableObj
            stageRef={stageRef}
            pos={bluePos}
            onChange={(next) => {
              setBluePos(next);
              checkMerge(next, yellowPos);
            }}
            onTap={() => onWrong('That is BLUE! Can you mix two shapes to create green?')}
            width={100}
            height={94}
            zIndex={22}
            bounds={{ minX: 48, maxX: 312, minY: 75, maxY: 380 }}
            ariaLabel="Blue triangle"
          >
            <svg viewBox="0 0 104 96" className="w-full h-full drop-shadow-sm">
              <polygon points="52,8 96,86 8,86" fill="#3A86FF" stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
              <circle cx="42" cy="58" r="4" fill="#FFF" />
              <circle cx="62" cy="58" r="4" fill="#FFF" />
              <path d="M44 70 Q52 76 60 70" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </DraggableObj>

          {/* Draggable Yellow Triangle */}
          <DraggableObj
            stageRef={stageRef}
            pos={yellowPos}
            onChange={(next) => {
              setYellowPos(next);
              checkMerge(bluePos, next);
            }}
            onTap={() => onWrong('That is YELLOW! Try dragging it onto another triangle.')}
            width={100}
            height={94}
            zIndex={23}
            bounds={{ minX: 48, maxX: 312, minY: 75, maxY: 380 }}
            ariaLabel="Yellow triangle"
          >
            <svg viewBox="0 0 104 96" className="w-full h-full drop-shadow-sm">
              <polygon points="52,8 96,86 8,86" fill="#FFD166" stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
              <circle cx="42" cy="58" r="4" fill="#231B2E" />
              <circle cx="62" cy="58" r="4" fill="#231B2E" />
              <path d="M44 70 Q52 76 60 70" fill="none" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </DraggableObj>
        </>
      )}
    </div>
  );
};

/* ============================================================================
 * LEVEL 14: Feed the Hungry Monkey (Lift the Monkey Right Up to the Bananas!)
 * ============================================================================ */
export const Level14HungryMonkey: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [monkeyPos, setMonkeyPos] = useState({ x: 94, y: 344 });
  const [ladderPos, setLadderPos] = useState({ x: 288, y: 342 });
  const [fed, setFed] = useState(false);

  const bananaCenter = { x: 215, y: 120 };

  const handleMonkeyMove = (next: { x: number; y: number }) => {
    setMonkeyPos(next);
    if (!fed && distance(next, bananaCenter) < 62) {
      setFed(true);
      soundEngine.playPop();
      setTimeout(() => {
        onWin('Nom nom nom! Why use a short ladder when you can give him a lift?');
      }, 400);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#A8E6CF] via-[#DCEDC1] to-[#95D5B2]">
      {/* Tall Banana Palm Tree */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <rect x="0" y="366" width="360" height="74" fill="#52B788" stroke="#231B2E" strokeWidth="3.5" />
        {/* Trunk */}
        <path d="M180 375 Q196 240 202 108 L224 108 Q220 245 210 375 Z" fill="#8D5524" stroke="#231B2E" strokeWidth="4" />
        {/* Giant palm fronds */}
        <path d="M212 104 Q145 50 76 92 Q140 94 212 104 Z" fill="#2D6A4F" stroke="#231B2E" strokeWidth="3.5" />
        <path d="M212 104 Q282 48 344 96 Q274 96 212 104 Z" fill="#40916C" stroke="#231B2E" strokeWidth="3.5" />
        <path d="M212 104 Q168 24 114 38 Q170 64 212 104 Z" fill="#52B788" stroke="#231B2E" strokeWidth="3.5" />
        <path d="M212 104 Q260 22 316 40 Q258 64 212 104 Z" fill="#52B788" stroke="#231B2E" strokeWidth="3.5" />
      </svg>

      {/* High Banana Bunch */}
      <button
        type="button"
        aria-label="High ripe bananas"
        onClick={() => onWrong('Those bananas are stuck high up! Bring the monkey closer.')}
        style={stageStyle(bananaCenter.x, bananaCenter.y, 76, 72, 16)}
        className="cursor-pointer"
      >
        <svg viewBox="0 0 80 76" className="w-full h-full">
          <path d="M24 14 Q14 48 34 66 Q44 58 34 22 Z" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
          <path d="M40 12 Q32 48 52 68 Q62 58 50 20 Z" fill="#FFC300" stroke="#231B2E" strokeWidth="3.5" />
          <path d="M54 14 Q52 44 68 62 Q76 52 62 20 Z" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
          <rect x="34" y="6" width="16" height="10" rx="4" fill="#6B4423" stroke="#231B2E" strokeWidth="3" />
        </svg>
      </button>

      {/* Too-Short Ladder Decoy */}
      <DraggableObj
        stageRef={stageRef}
        pos={ladderPos}
        onChange={setLadderPos}
        onDragEnd={() => onWrong('Uh oh, this tiny wooden ladder is way too short!')}
        onTap={() => onWrong('This ladder is way too short to reach the top!')}
        width={62}
        height={102}
        zIndex={18}
        bounds={{ minX: 40, maxX: 320, minY: 160, maxY: 376 }}
        ariaLabel="Short wooden ladder"
      >
        <svg viewBox="0 0 64 106" className="w-full h-full">
          <line x1="16" y1="8" x2="16" y2="98" stroke="#B5651D" strokeWidth="8" strokeLinecap="round" />
          <line x1="48" y1="8" x2="48" y2="98" stroke="#B5651D" strokeWidth="8" strokeLinecap="round" />
          <line x1="16" y1="28" x2="48" y2="28" stroke="#8D5524" strokeWidth="6" />
          <line x1="16" y1="54" x2="48" y2="54" stroke="#8D5524" strokeWidth="6" />
          <line x1="16" y1="80" x2="48" y2="80" stroke="#8D5524" strokeWidth="6" />
        </svg>
      </DraggableObj>

      {/* Draggable Hungry Monkey! */}
      <DraggableObj
        stageRef={stageRef}
        pos={monkeyPos}
        onChange={handleMonkeyMove}
        onTap={() => onWrong('Ooh ooh! He cannot jump that high — try lifting him up!')}
        width={96}
        height={102}
        zIndex={26}
        bounds={{ minX: 45, maxX: 315, minY: 60, maxY: 390 }}
        ariaLabel="Hungry cartoon monkey"
      >
        <svg viewBox="0 0 100 106" className="w-full h-full drop-shadow-md">
          {/* Ears */}
          <circle cx="24" cy="36" r="12" fill="#8D5524" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="76" cy="36" r="12" fill="#8D5524" stroke="#231B2E" strokeWidth="3.5" />
          {/* Body */}
          <ellipse cx="50" cy="76" rx="24" ry="22" fill="#8D5524" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="50" cy="78" rx="14" ry="14" fill="#F4A261" />
          {/* Head */}
          <circle cx="50" cy="38" r="24" fill="#8D5524" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="50" cy="44" rx="18" ry="14" fill="#F4A261" />
          {/* Eyes & Smile */}
          <circle cx="42" cy="34" r="3.5" fill="#231B2E" />
          <circle cx="58" cy="34" r="3.5" fill="#231B2E" />
          {fed ? (
            <path d="M40 46 Q50 56 60 46" fill="none" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
          ) : (
            <ellipse cx="50" cy="48" rx="6" ry="4" fill="#231B2E" />
          )}
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 15: Fix the Math Equation (Flip the '9' Upside Down to Make 6 + 6 = 12!)
 * Supports BOTH tapping the 9 twice/clicking Rotate AND dragging downward on the 9!
 * ============================================================================ */
export const Level15MathFlip: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [nineFlipped, setNineFlipped] = useState(false);
  const [sixFlipped, setSixFlipped] = useState(false);
  const [solved, setSolved] = useState(false);
  const dragStartY = useRef<number | null>(null);
  const handledByDragRef = useRef(false);

  const flipNine = () => {
    if (solved) return;
    const next = !nineFlipped;
    setNineFlipped(next);
    soundEngine.playBoing();
    if (next && !sixFlipped) {
      setSolved(true);
      setTimeout(() => {
        onWin('6 + 6 = 12! Turning the 9 upside down made it a 6!');
      }, 450);
    }
  };

  const flipSix = () => {
    if (solved) return;
    const next = !sixFlipped;
    setSixFlipped(next);
    soundEngine.playBoing();
    if (next) {
      onWrong('9 + 9 is 18, not 12! Try flipping the other number instead.');
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1F4E3D]">
      {/* Wooden classroom chalkboard frame */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <rect x="14" y="14" width="332" height="412" rx="22" fill="#245B47" stroke="#8D5524" strokeWidth="12" />
        <rect x="14" y="14" width="332" height="412" rx="22" fill="none" stroke="#231B2E" strokeWidth="4" />
        <text x="180" y="72" textAnchor="middle" fontSize="16" fontWeight="700" fill="#B7E4C7">
          CHALKBOARD CHALLENGE
        </text>
      </svg>

      {/* Equation Tiles Row */}
      <div
        style={stageStyle(180, 210, 316, 110, 20)}
        className="flex items-center justify-center gap-2"
      >
        {/* Flippable 9 -> 6 */}
        <button
          type="button"
          aria-label="Number 9 tile"
          onPointerDown={(e) => {
            const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
            dragStartY.current = pt.y;
            handledByDragRef.current = false;
          }}
          onPointerUp={(e) => {
            const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
            if (dragStartY.current !== null && Math.abs(pt.y - dragStartY.current) > 14) {
              handledByDragRef.current = true;
              flipNine();
            }
            dragStartY.current = null;
          }}
          onClick={() => {
            if (handledByDragRef.current) {
              handledByDragRef.current = false;
              return;
            }
            flipNine();
          }}
          className="w-16 h-24 rounded-2xl bg-[#FFD166] border-[3px] border-[#231B2E] shadow-[0_4px_0_#231B2E] flex items-center justify-center cursor-pointer select-none"
        >
          <span
            style={{ transform: nineFlipped ? 'rotate(180deg)' : 'rotate(0deg)' }}
            className="font-display font-bold text-5xl text-[#231B2E] transition-transform duration-300 inline-block"
          >
            9
          </span>
        </button>

        <span className="font-display font-bold text-4xl text-white">+</span>

        {/* Flippable 6 -> 9 */}
        <button
          type="button"
          aria-label="Number 6 tile"
          onClick={flipSix}
          className="w-16 h-24 rounded-2xl bg-[#FFD166] border-[3px] border-[#231B2E] shadow-[0_4px_0_#231B2E] flex items-center justify-center cursor-pointer select-none"
        >
          <span
            style={{ transform: sixFlipped ? 'rotate(180deg)' : 'rotate(0deg)' }}
            className="font-display font-bold text-5xl text-[#231B2E] transition-transform duration-300 inline-block"
          >
            6
          </span>
        </button>

        <span className="font-display font-bold text-4xl text-white">=</span>

        {/* Fixed 12 */}
        <button
          type="button"
          aria-label="Number 12 tile"
          onClick={() => onWrong('The answer 12 is glued to the board! Check the numbers on the left.')}
          className="w-20 h-24 rounded-2xl bg-[#E2E8F0] border-[3px] border-[#231B2E] shadow-[0_4px_0_#231B2E] flex items-center justify-center cursor-pointer"
        >
          <span className="font-display font-bold text-5xl text-[#231B2E]">12</span>
        </button>
      </div>

      {/* Chalk Tray Caption */}
      <div
        style={stageStyle(180, 342, 280, 56, 16)}
        className="flex items-center justify-center text-center px-3 rounded-xl bg-[#183D30] border-2 border-[#52B788] text-[#E9F5DB] text-sm font-semibold"
      >
        {solved ? '6 + 6 = 12 — Equation solved!' : 'Tip: One wooden tile spins when you tap or flip it!'}
      </div>
    </div>
  );
};
