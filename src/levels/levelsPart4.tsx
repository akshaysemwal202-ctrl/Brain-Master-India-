import React, { useEffect, useState } from 'react';
import type { PuzzleLevelProps } from '../types/game';
import { soundEngine } from '../utils/sound';
import { DraggableObj, distance, stageStyle } from './stageUtils';

/* ============================================================================
 * LEVEL 16: Catch the Sneaky Mouse (Block the Mouse Hole with the Spice Jar!)
 * ============================================================================ */
export const Level16SneakyMouse: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [jarPos, setJarPos] = useState({ x: 88, y: 118 });
  const [mouseState, setMouseState] = useState<'center' | 'escaped' | 'bonked'>('center');
  const [solved, setSolved] = useState(false);

  const holePos = { x: 312, y: 300 };
  const holeBlocked = distance(jarPos, holePos) < 52;

  const handleMouseTap = () => {
    if (solved) return;
    if (!holeBlocked) {
      soundEngine.playWhoosh();
      setMouseState('escaped');
      onWrong('Zip! Too fast — the mouse escaped into its hole! Block the hole first.');
      setTimeout(() => setMouseState('center'), 750);
    } else {
      soundEngine.playBoing();
      setMouseState('bonked');
      setSolved(true);
      setTimeout(() => {
        onWin('BONK! With the hole blocked by the spice jar, the sneaky mouse is caught!');
      }, 550);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#FFF8EB]">
      {/* Kitchen Wall, Shelf & Floor */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <rect x="0" y="0" width="360" height="270" fill="#FFE8CC" />
        {/* Wooden Kitchen Shelf */}
        <rect x="24" y="150" width="166" height="16" rx="6" fill="#8D5524" stroke="#231B2E" strokeWidth="3.5" />
        {/* Floor */}
        <rect x="0" y="270" width="360" height="170" fill="#DEB887" stroke="#231B2E" strokeWidth="3.5" />
        {/* Mouse Hole on Right Wall */}
        <path d="M286 332 L286 286 Q312 252 338 286 L338 332 Z" fill="#1E293B" stroke="#231B2E" strokeWidth="4" />
        {/* Cheese Wedge */}
        <polygon points="84,334 142,334 134,302 92,314" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
        <circle cx="106" cy="322" r="4" fill="#F4A261" />
        <circle cx="124" cy="324" r="5" fill="#F4A261" />
      </svg>

      {/* Sneaky Gray Mouse */}
      <button
        type="button"
        aria-label="Sneaky mouse"
        onClick={handleMouseTap}
        style={stageStyle(
          mouseState === 'center' ? 168 : mouseState === 'escaped' ? 308 : 254,
          314,
          90,
          72,
          18
        )}
        className={`cursor-pointer transition-all duration-300 ${
          mouseState === 'escaped' ? 'scale-50 opacity-30' : ''
        }`}
      >
        <svg viewBox="0 0 96 74" className="w-full h-full">
          {/* Tail */}
          <path d="M16 46 Q4 30 14 18" fill="none" stroke="#F9BEC7" strokeWidth="5" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="50" cy="46" rx="28" ry="18" fill="#94A3B8" stroke="#231B2E" strokeWidth="4" />
          {/* Ear */}
          <circle cx="64" cy="24" r="11" fill="#CBD5E1" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="64" cy="24" r="6" fill="#F9BEC7" />
          {/* Eye & Nose */}
          <circle cx="68" cy="42" r="3.5" fill="#231B2E" />
          <circle cx="80" cy="46" r="4.5" fill="#EF476F" stroke="#231B2E" strokeWidth="2" />
          {mouseState === 'bonked' && (
            <text x="58" y="16" fontSize="14" fontWeight="800" fill="#FF8C24">
              DIZZY!
            </text>
          )}
        </svg>
      </button>

      {/* Draggable Heavy Spice Jar */}
      <DraggableObj
        stageRef={stageRef}
        pos={jarPos}
        onChange={setJarPos}
        onTap={() => onWrong('Try dragging this heavy spice jar to block the mouse hole!')}
        width={74}
        height={84}
        zIndex={26}
        bounds={{ minX: 40, maxX: 320, minY: 60, maxY: 380 }}
        ariaLabel="Brass spice jar"
      >
        <svg viewBox="0 0 76 88" className="w-full h-full drop-shadow-md">
          <rect x="20" y="8" width="36" height="14" rx="5" fill="#EF476F" stroke="#231B2E" strokeWidth="3.5" />
          <rect x="12" y="22" width="52" height="58" rx="14" fill="#FFB703" stroke="#231B2E" strokeWidth="4" />
          <rect x="20" y="38" width="36" height="24" rx="4" fill="#FFF" stroke="#231B2E" strokeWidth="2.5" />
          <text x="38" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#231B2E">
            SPICE
          </text>
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 17: Find the Royal Diamond (Move the Middle Treasure Box Aside!)
 * ============================================================================ */
export const Level17RoyalDiamond: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [openedBoxes, setOpenedBoxes] = useState<Record<string, boolean>>({});
  const [midBoxPos, setMidBoxPos] = useState({ x: 180, y: 248 });
  const [solved, setSolved] = useState(false);

  const diamondUncovered = distance(midBoxPos, { x: 180, y: 248 }) > 58;

  const toggleBox = (id: string, decoyMsg: string) => {
    setOpenedBoxes((prev) => ({ ...prev, [id]: true }));
    onWrong(decoyMsg);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#3B1F5E] via-[#532B88] to-[#2B1545]">
      {/* Royal Velvet Table */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <rect x="18" y="176" width="324" height="190" rx="22" fill="#9E2A2B" stroke="#FFD166" strokeWidth="5" />
        <rect x="30" y="188" width="300" height="166" rx="14" fill="#7F1D1D" />
        <text x="180" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFD166">
          ROYAL VAULT
        </text>
        <text x="180" y="98" textAnchor="middle" fontSize="13" fontWeight="600" fill="#E9D5FF">
          Where is the sparkling diamond?
        </text>
      </svg>

      {/* Hidden Diamond taped UNDER the Middle Box! */}
      <button
        type="button"
        aria-label="Royal diamond"
        disabled={!diamondUncovered || solved}
        onClick={() => {
          if (!diamondUncovered || solved) return;
          setSolved(true);
          soundEngine.playCoin();
          onWin('Sneaky! The Royal Diamond was hidden UNDERNEATH the middle box!');
        }}
        style={stageStyle(180, 256, 68, 64, 14)}
        className={`cursor-pointer transition-transform ${
          diamondUncovered ? 'hover:scale-110 active:scale-95 animate-pop' : 'pointer-events-none'
        }`}
      >
        <svg viewBox="0 0 72 68" className="w-full h-full drop-shadow-lg">
          <polygon points="18,12 54,12 68,28 36,62 4,28" fill="#38BDF8" stroke="#231B2E" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="18,12 54,12 36,28" fill="#BAE6FD" />
          <polygon points="36,28 68,28 36,62" fill="#0284C7" />
        </svg>
      </button>

      {/* Left Box (Rubber Duck) */}
      <button
        type="button"
        aria-label="Left blue treasure box"
        onClick={() => toggleBox('left', 'Empty! Just an old rubber duck inside the blue box.')}
        style={stageStyle(76, 248, 86, 86, 18)}
        className="cursor-pointer hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <rect x="10" y="34" width="70" height="46" rx="8" fill="#3A86FF" stroke="#231B2E" strokeWidth="4" />
          <rect x="6" y={openedBoxes.left ? 10 : 22} width="78" height="18" rx="6" fill="#60A5FA" stroke="#231B2E" strokeWidth="4" />
          {openedBoxes.left ? (
            <text x="45" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFF">
              DUCK
            </text>
          ) : (
            <circle cx="45" cy="54" r="7" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          )}
        </svg>
      </button>

      {/* Right Box (Old Sock) */}
      <button
        type="button"
        aria-label="Right green treasure box"
        onClick={() => toggleBox('right', 'Nope! Only a smelly old sock inside the green box.')}
        style={stageStyle(284, 248, 86, 86, 18)}
        className="cursor-pointer hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <rect x="10" y="34" width="70" height="46" rx="8" fill="#2EC4B6" stroke="#231B2E" strokeWidth="4" />
          <rect x="6" y={openedBoxes.right ? 10 : 22} width="78" height="18" rx="6" fill="#5EEAD4" stroke="#231B2E" strokeWidth="4" />
          {openedBoxes.right ? (
            <text x="45" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill="#231B2E">
              SOCK
            </text>
          ) : (
            <circle cx="45" cy="54" r="7" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          )}
        </svg>
      </button>

      {/* Draggable Middle Box covering the diamond! */}
      <DraggableObj
        stageRef={stageRef}
        pos={midBoxPos}
        onChange={setMidBoxPos}
        onTap={() => toggleBox('mid', 'Nothing INSIDE this box! What if something is underneath it?')}
        width={90}
        height={90}
        zIndex={26}
        bounds={{ minX: 48, maxX: 312, minY: 88, maxY: 380 }}
        ariaLabel="Middle gold treasure box"
      >
        <svg viewBox="0 0 90 90" className="w-full h-full drop-shadow-md">
          <rect x="10" y="34" width="70" height="46" rx="8" fill="#FFB703" stroke="#231B2E" strokeWidth="4" />
          <rect x="6" y={openedBoxes.mid ? 10 : 22} width="78" height="18" rx="6" fill="#FFD166" stroke="#231B2E" strokeWidth="4" />
          {openedBoxes.mid ? (
            <text x="45" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill="#231B2E">
              EMPTY
            </text>
          ) : (
            <circle cx="45" cy="54" r="7" fill="#EF476F" stroke="#231B2E" strokeWidth="3" />
          )}
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 18: Stop the Express Train (Lure the Cow Off the Tracks with Grass!)
 * ============================================================================ */
export const Level18ExpressTrain: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [grassPos, setGrassPos] = useState({ x: 84, y: 120 });
  const [cowLured, setCowLured] = useState(false);
  const [trainX, setTrainX] = useState(52);
  const [brakeBroken, setBrakeBroken] = useState(false);
  const [solved, setSolved] = useState(false);

  // Gentle chugging train animation
  useEffect(() => {
    const id = window.setInterval(() => {
      setTrainX((prev) => {
        if (cowLured) {
          return prev < 395 ? prev + 12 : 395;
        }
        // Chug slowly toward cow and reset smoothly if not yet lured
        return prev >= 164 ? 42 : prev + 3.2;
      });
    }, 85);
    return () => clearInterval(id);
  }, [cowLured]);

  const meadowTarget = { x: 268, y: 130 };

  const handleGrassMove = (next: { x: number; y: number }) => {
    setGrassPos(next);
    // Drop fresh grass in the upper meadow (off the tracks)
    if (!cowLured && next.y < 185 && next.x > 165) {
      setCowLured(true);
      soundEngine.playPop();
      if (!solved) {
        setSolved(true);
        setTimeout(() => {
          onWin('Moo-velous! Fresh grass lured the happy cow safely off the tracks!');
        }, 1050);
      }
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#BCE7FD] via-[#B7E4C7] to-[#74C69D]">
      {/* Meadow & Railroad Tracks */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Upper sunny meadow zone */}
        <ellipse cx="268" cy="136" rx="76" ry="38" fill="#95D5B2" stroke="#40916C" strokeWidth="3" strokeDasharray="7 5" />
        <text x="268" y="140" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1B4332">
          SUNNY MEADOW
        </text>
        {/* Train Tracks */}
        <rect x="0" y="256" width="360" height="58" fill="#8D6E63" stroke="#231B2E" strokeWidth="3" />
        {[20, 54, 88, 122, 156, 190, 224, 258, 292, 326].map((tx) => (
          <rect key={tx} x={tx} y="254" width="12" height="62" rx="2" fill="#5D4037" />
        ))}
        <line x1="0" y1="268" x2="360" y2="268" stroke="#CBD5E1" strokeWidth="6" />
        <line x1="0" y1="302" x2="360" y2="302" stroke="#CBD5E1" strokeWidth="6" />
      </svg>

      {/* Express Train */}
      <div style={stageStyle(trainX, 260, 124, 84, 20)} className="pointer-events-none transition-all duration-75">
        <svg viewBox="0 0 132 88" className="w-full h-full">
          <rect x="10" y="24" width="104" height="44" rx="10" fill="#3A86FF" stroke="#231B2E" strokeWidth="4" />
          <rect x="78" y="32" width="26" height="18" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          <rect x="16" y="34" width="54" height="12" rx="3" fill="#FFF" />
          <polygon points="114,50 128,68 114,68" fill="#EF476F" stroke="#231B2E" strokeWidth="3" />
          <circle cx="34" cy="72" r="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3" />
          <circle cx="92" cy="72" r="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3" />
        </svg>
      </div>

      {/* Calm Cow on Tracks -> walks to Meadow when grass is placed! */}
      <button
        type="button"
        aria-label="Cartoon cow"
        onClick={() => {
          if (!cowLured) onWrong('Moo! I am way too heavy to lift — but I sure am hungry!');
        }}
        style={stageStyle(cowLured ? meadowTarget.x - 16 : 262, cowLured ? meadowTarget.y : 272, 102, 84, 18)}
        className="cursor-pointer transition-all duration-700"
      >
        <svg viewBox="0 0 108 88" className="w-full h-full">
          {/* Body */}
          <ellipse cx="56" cy="52" rx="34" ry="22" fill="#FFF" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="64" cy="48" rx="12" ry="9" fill="#231B2E" />
          <ellipse cx="44" cy="58" rx="8" ry="6" fill="#231B2E" />
          {/* Head */}
          <circle cx="26" cy="40" r="18" fill="#FFF" stroke="#231B2E" strokeWidth="4" />
          <ellipse cx="22" cy="47" rx="12" ry="8" fill="#F9BEC7" stroke="#231B2E" strokeWidth="3" />
          <circle cx="22" cy="34" r="3" fill="#231B2E" />
          {/* Horns */}
          <path d="M16 24 L12 14 M34 24 L38 14" stroke="#FFD166" strokeWidth="5" strokeLinecap="round" />
          {/* Legs */}
          <rect x="34" y="68" width="9" height="16" rx="3" fill="#231B2E" />
          <rect x="70" y="68" width="9" height="16" rx="3" fill="#231B2E" />
        </svg>
      </button>

      {/* Broken Brake Button Decoy */}
      <button
        type="button"
        aria-label="Emergency brake button"
        onClick={() => {
          setBrakeBroken(true);
          onWrong('SNAP! The emergency brake is broken! Move the cow safely off the tracks instead.');
        }}
        style={stageStyle(180, 386, 154, 52, 22)}
        className={`cartoon-btn rounded-2xl font-display font-bold text-base cursor-pointer ${
          brakeBroken ? 'bg-[#94A3B8] text-[#1E293B] rotate-6' : 'bg-[#EF476F] text-white'
        }`}
      >
        {brakeBroken ? 'Brake Broken!' : 'STOP TRAIN'}
      </button>

      {/* Draggable Fresh Green Grass Bundle */}
      <DraggableObj
        stageRef={stageRef}
        pos={grassPos}
        onChange={handleGrassMove}
        onTap={() => onWrong('Fresh juicy grass! Drag it to the sunny meadow to lure the cow.')}
        width={88}
        height={66}
        zIndex={26}
        bounds={{ minX: 42, maxX: 318, minY: 56, maxY: 350 }}
        ariaLabel="Bundle of fresh green grass"
      >
        <svg viewBox="0 0 92 70" className="w-full h-full drop-shadow-md">
          <path d="M16 54 Q20 12 36 42 Q46 6 54 42 Q68 12 76 54 Z" fill="#22C55E" stroke="#231B2E" strokeWidth="4" strokeLinejoin="round" />
          <rect x="24" y="46" width="44" height="10" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 19: Find All 6 Hidden Stars (Includes a 4th-Wall Star on the Signpost!)
 * 1: Bush, 2: Inside Lantern, 3: Under Frog, 4: Inside Lotus (3 taps), 5: Behind Cloud, 6: Signpost Star!
 * ============================================================================ */
export const Level19SixStars: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [found, setFound] = useState<Record<string, boolean>>({});
  const [lanternOpen, setLanternOpen] = useState(false);
  const [lotusTaps, setLotusTaps] = useState(0);
  const [frogPos, setFrogPos] = useState({ x: 96, y: 344 });
  const [cloudPos, setCloudPos] = useState({ x: 266, y: 92 });
  const [solved, setSolved] = useState(false);

  const foundCount = Object.values(found).filter(Boolean).length;
  const frogMoved = distance(frogPos, { x: 96, y: 344 }) > 44;
  const cloudMoved = distance(cloudPos, { x: 266, y: 92 }) > 48;
  const lotusBloomed = lotusTaps >= 3;

  const collectStar = (id: string) => {
    if (found[id] || solved) return;
    soundEngine.playCoin();
    const next = { ...found, [id]: true };
    setFound(next);
    const total = Object.values(next).filter(Boolean).length;
    if (total >= 6) {
      setSolved(true);
      setTimeout(() => {
        onWin('All 6 stars found — even the sneaky golden star on the wooden signpost!');
      }, 420);
    }
  };

  const renderStar = (id: string, x: number, y: number, z = 20, enabled = true) => {
    if (found[id]) return null;
    return (
      <button
        key={id}
        type="button"
        aria-label={`Hidden star ${id}`}
        disabled={!enabled}
        onClick={() => collectStar(id)}
        style={stageStyle(x, y, 42, 42, z)}
        className={`cursor-pointer transition-transform ${
          enabled ? 'hover:scale-125 active:scale-95' : 'pointer-events-none opacity-0'
        }`}
      >
        <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-sm">
          <polygon
            points="24,4 30,17 44,19 34,29 36,43 24,36 12,43 14,29 4,19 18,17"
            fill="#FFD166"
            stroke="#231B2E"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    );
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#1E3A5F] via-[#2B5876] to-[#3B8EA5]">
      {/* Pond Scenery */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Pond water */}
        <ellipse cx="180" cy="360" rx="195" ry="96" fill="#0EA5E9" stroke="#231B2E" strokeWidth="3.5" />
        {/* Lily Pad */}
        <ellipse cx="96" cy="356" rx="48" ry="22" fill="#22C55E" stroke="#231B2E" strokeWidth="3.5" />
        {/* Bushes on left */}
        <circle cx="48" cy="238" r="42" fill="#2D6A4F" stroke="#231B2E" strokeWidth="3.5" />
        <circle cx="88" cy="252" r="34" fill="#40916C" stroke="#231B2E" strokeWidth="3.5" />
      </svg>

      {/* Wooden Signpost with the 6th Fourth-Wall Star! */}
      <div
        style={stageStyle(122, 54, 184, 52, 22)}
        className="flex items-center justify-center gap-2 px-3 rounded-2xl bg-[#8D5524] border-[3px] border-[#231B2E] shadow-[0_4px_0_#231B2E]"
      >
        <span className="font-display font-bold text-base text-[#FFF8EB] tabular-nums">
          Stars: {foundCount} / 6
        </span>
        {!found.signStar && (
          <button
            type="button"
            aria-label="Signpost golden star"
            onClick={() => collectStar('signStar')}
            className="w-8 h-8 cursor-pointer hover:scale-125 active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 48 48" className="w-full h-full">
              <polygon
                points="24,4 30,17 44,19 34,29 36,43 24,36 12,43 14,29 4,19 18,17"
                fill="#FFD166"
                stroke="#231B2E"
                strokeWidth="3.5"
              />
            </svg>
          </button>
        )}
      </div>

      {/* STAR 1: Peeking from Bush */}
      {renderStar('bush', 62, 228, 22, true)}

      {/* STAR 2: Inside Garden Lantern */}
      <button
        type="button"
        aria-label="Garden lantern"
        onClick={() => {
          if (!lanternOpen) {
            setLanternOpen(true);
            soundEngine.playTap();
          }
        }}
        style={stageStyle(288, 232, 74, 96, 16)}
        className="cursor-pointer"
      >
        <svg viewBox="0 0 78 100" className="w-full h-full">
          <path d="M18 28 L60 28 L52 14 L26 14 Z" fill="#475569" stroke="#231B2E" strokeWidth="3.5" />
          <rect x="20" y="28" width="38" height="54" rx="6" fill={lanternOpen ? '#FEF08A' : '#64748B'} stroke="#231B2E" strokeWidth="4" />
          <rect x="14" y="82" width="50" height="10" rx="4" fill="#475569" stroke="#231B2E" strokeWidth="3.5" />
        </svg>
      </button>
      {renderStar('lantern', 288, 238, 24, lanternOpen)}

      {/* STAR 3: Under Frog */}
      {renderStar('frog', 96, 354, 16, frogMoved)}
      <DraggableObj
        stageRef={stageRef}
        pos={frogPos}
        onChange={setFrogPos}
        onTap={() => onWrong('Ribbit! Try moving the frog off its lily pad.')}
        width={68}
        height={58}
        zIndex={25}
        bounds={{ minX: 40, maxX: 320, minY: 160, maxY: 396 }}
        ariaLabel="Green pond frog"
      >
        <svg viewBox="0 0 74 62" className="w-full h-full drop-shadow-sm">
          <ellipse cx="37" cy="40" rx="26" ry="18" fill="#4ADE80" stroke="#231B2E" strokeWidth="4" />
          <circle cx="24" cy="22" r="9" fill="#4ADE80" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="50" cy="22" r="9" fill="#4ADE80" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="24" cy="22" r="4" fill="#231B2E" />
          <circle cx="50" cy="22" r="4" fill="#231B2E" />
          <path d="M26 42 Q37 50 48 42" fill="none" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </DraggableObj>

      {/* STAR 4: Inside Lotus Flower (Tap 3 times to bloom!) */}
      <button
        type="button"
        aria-label="Pink lotus flower"
        onClick={() => {
          if (!lotusBloomed) {
            soundEngine.playTap();
            setLotusTaps((t) => t + 1);
          }
        }}
        style={stageStyle(232, 354, 96, 78, 17)}
        className="cursor-pointer hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 100 82" className="w-full h-full">
          {lotusBloomed ? (
            <>
              <ellipse cx="22" cy="50" rx="18" ry="12" transform="rotate(-24 22 50)" fill="#F472B6" stroke="#231B2E" strokeWidth="3.5" />
              <ellipse cx="78" cy="50" rx="18" ry="12" transform="rotate(24 78 50)" fill="#F472B6" stroke="#231B2E" strokeWidth="3.5" />
              <ellipse cx="50" cy="56" rx="26" ry="16" fill="#F9A8D4" stroke="#231B2E" strokeWidth="3.5" />
            </>
          ) : (
            <>
              <path d="M50 14 Q74 44 64 68 L36 68 Q26 44 50 14 Z" fill="#F472B6" stroke="#231B2E" strokeWidth="4" />
              <path d="M36 68 Q24 44 38 26" fill="none" stroke="#231B2E" strokeWidth="3" />
              <path d="M64 68 Q76 44 62 26" fill="none" stroke="#231B2E" strokeWidth="3" />
            </>
          )}
        </svg>
      </button>
      {renderStar('lotus', 232, 344, 24, lotusBloomed)}

      {/* STAR 5: Behind Floating Cloud */}
      {renderStar('cloud', 266, 92, 16, cloudMoved)}
      <DraggableObj
        stageRef={stageRef}
        pos={cloudPos}
        onChange={setCloudPos}
        width={114}
        height={66}
        zIndex={26}
        bounds={{ minX: 52, maxX: 312, minY: 44, maxY: 260 }}
        ariaLabel="Night cloud"
      >
        <svg viewBox="0 0 116 68" className="w-full h-full drop-shadow-md">
          <path
            d="M26 56 C14 56 8 46 14 36 C18 28 28 26 36 28 C42 14 60 10 74 18 C86 16 98 24 102 36 C110 38 112 46 106 54 C102 56 92 56 86 56 Z"
            fill="#CBD5E1"
            stroke="#231B2E"
            strokeWidth="4"
          />
        </svg>
      </DraggableObj>
    </div>
  );
};

/* ============================================================================
 * LEVEL 20: Crown the Brain Master! (Grand Finale: Pull Open Curtain -> Crown YOU!)
 * ============================================================================ */
export const Level20CrownMaster: React.FC<PuzzleLevelProps> = ({ onWin, onWrong, stageRef }) => {
  const [curtainPos, setCurtainPos] = useState({ x: 294, y: 212 });
  const [crownPos, setCrownPos] = useState({ x: 180, y: 368 });
  const [crowned, setCrowned] = useState(false);

  const mirrorCenter = { x: 294, y: 196 };
  const curtainOpened = distance(curtainPos, { x: 294, y: 212 }) > 64;

  const handleCrownDrop = (pos: { x: number; y: number }) => {
    if (crowned) return;
    if (curtainOpened && distance(pos, mirrorCenter) < 62) {
      setCrowned(true);
      soundEngine.playFanfare();
      setTimeout(() => {
        onWin('ALL HAIL THE BRAIN MASTER! YOU solved all 20 tricky puzzles!');
      }, 450);
      return;
    }
    // Check decoy guests
    if (pos.y < 270) {
      if (pos.x < 120) {
        onWrong('Super strong, yes — but muscles alone do not make a Brain Master!');
      } else if (pos.x < 230) {
        onWrong('Lots of gold coins, sure — but not the true Brain Master!');
      } else if (!curtainOpened) {
        onWrong('Hey! What is hiding behind that red royal curtain on the right?');
      }
      setCrownPos({ x: 180, y: 368 });
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#2B1545] via-[#4C1D95] to-[#7C2D12]">
      {/* Grand Royal Hall Arch & Podiums */}
      <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
        <text x="180" y="44" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFD166">
          GRAND ROYAL HALL
        </text>
        {/* Floor */}
        <rect x="0" y="290" width="360" height="150" fill="#B91C1C" stroke="#FFD166" strokeWidth="4" />
        {/* 3 Pedestals */}
        <rect x="22" y="256" width="84" height="46" rx="6" fill="#E2E8F0" stroke="#231B2E" strokeWidth="3.5" />
        <text x="64" y="284" textAnchor="middle" fontSize="11" fontWeight="800" fill="#231B2E">
          STRONGMAN
        </text>
        <rect x="128" y="256" width="84" height="46" rx="6" fill="#E2E8F0" stroke="#231B2E" strokeWidth="3.5" />
        <text x="170" y="284" textAnchor="middle" fontSize="11" fontWeight="800" fill="#231B2E">
          MERCHANT
        </text>
        <rect x="248" y="256" width="92" height="46" rx="6" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
        <text x="294" y="284" textAnchor="middle" fontSize="13" fontWeight="800" fill="#231B2E">
          YOU!
        </text>
      </svg>

      {/* Guest 1: Strongman */}
      <div style={stageStyle(64, 198, 76, 114, 14)} className="pointer-events-none">
        <svg viewBox="0 0 80 118" className="w-full h-full">
          <circle cx="40" cy="32" r="18" fill="#F4A261" stroke="#231B2E" strokeWidth="3.5" />
          <path d="M28 38 Q40 44 52 38" fill="none" stroke="#231B2E" strokeWidth="4" />
          <circle cx="34" cy="28" r="2.5" fill="#231B2E" />
          <circle cx="46" cy="28" r="2.5" fill="#231B2E" />
          <path d="M16 54 L64 54 L56 106 L24 106 Z" fill="#EF476F" stroke="#231B2E" strokeWidth="4" />
        </svg>
      </div>

      {/* Guest 2: Merchant */}
      <div style={stageStyle(170, 198, 76, 114, 14)} className="pointer-events-none">
        <svg viewBox="0 0 80 118" className="w-full h-full">
          <circle cx="40" cy="34" r="18" fill="#E9C46A" stroke="#231B2E" strokeWidth="3.5" />
          <circle cx="34" cy="30" r="2.5" fill="#231B2E" />
          <circle cx="46" cy="30" r="2.5" fill="#231B2E" />
          <path d="M33 41 Q40 45 47 41" fill="none" stroke="#231B2E" strokeWidth="3" />
          <rect x="18" y="54" width="44" height="52" rx="12" fill="#2EC4B6" stroke="#231B2E" strokeWidth="4" />
          <circle cx="40" cy="80" r="10" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
        </svg>
      </div>

      {/* Secret Magic Mirror ("YOU!") behind the right curtain */}
      <div style={stageStyle(mirrorCenter.x, mirrorCenter.y, 88, 122, 15)} className="pointer-events-none">
        <svg viewBox="0 0 92 128" className="w-full h-full">
          <rect x="8" y="8" width="76" height="110" rx="38" fill="#FFD166" stroke="#231B2E" strokeWidth="4.5" />
          <rect x="16" y="16" width="60" height="94" rx="30" fill="#BCE7FD" stroke="#231B2E" strokeWidth="3" />
          {/* Sparkling smiling reflection */}
          <circle cx="37" cy="56" r="4" fill="#231B2E" />
          <circle cx="55" cy="56" r="4" fill="#231B2E" />
          <path d="M34 72 Q46 84 58 72" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
          {crowned && (
            <polygon points="28,36 34,20 46,30 58,20 64,36" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          )}
        </svg>
      </div>

      {/* Draggable Red Velvet Curtain hiding the Mirror */}
      <DraggableObj
        stageRef={stageRef}
        pos={curtainPos}
        onChange={setCurtainPos}
        onTap={() => onWrong('This velvet curtain slides! Pull it open to see who is behind it.')}
        width={106}
        height={176}
        zIndex={24}
        bounds={{ minX: 40, maxX: 345, minY: 130, maxY: 260 }}
        ariaLabel="Red royal curtain"
      >
        <svg viewBox="0 0 108 180" className="w-full h-full drop-shadow-lg">
          <rect x="6" y="6" width="96" height="168" rx="10" fill="#DC2626" stroke="#231B2E" strokeWidth="4" />
          <line x1="30" y1="10" x2="30" y2="170" stroke="#991B1B" strokeWidth="5" />
          <line x1="54" y1="10" x2="54" y2="170" stroke="#991B1B" strokeWidth="5" />
          <line x1="78" y1="10" x2="78" y2="170" stroke="#991B1B" strokeWidth="5" />
          <rect x="6" y="156" width="96" height="18" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
        </svg>
      </DraggableObj>

      {/* Velvet Cushion under Crown */}
      <div style={stageStyle(180, 392, 128, 42, 16)} className="pointer-events-none">
        <svg viewBox="0 0 132 44" className="w-full h-full">
          <ellipse cx="66" cy="24" rx="58" ry="16" fill="#7F1D1D" stroke="#FFD166" strokeWidth="4" />
        </svg>
      </div>

      {/* Draggable Golden Royal Crown */}
      {!crowned && (
        <DraggableObj
          stageRef={stageRef}
          pos={crownPos}
          onChange={setCrownPos}
          onDragEnd={handleCrownDrop}
          onTap={() => onWrong('Drag this Golden Crown onto the true Brain Master!')}
          width={92}
          height={68}
          zIndex={30}
          bounds={{ minX: 44, maxX: 316, minY: 60, maxY: 400 }}
          ariaLabel="Golden royal crown"
        >
          <svg viewBox="0 0 96 72" className="w-full h-full drop-shadow-lg">
            <polygon
              points="12,56 8,18 32,36 48,10 64,36 88,18 84,56"
              fill="#FFD166"
              stroke="#231B2E"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <rect x="12" y="52" width="72" height="12" rx="4" fill="#F59E0B" stroke="#231B2E" strokeWidth="4" />
            <circle cx="48" cy="40" r="6" fill="#EF476F" stroke="#231B2E" strokeWidth="2.5" />
            <circle cx="28" cy="44" r="4.5" fill="#2EC4B6" stroke="#231B2E" strokeWidth="2" />
            <circle cx="68" cy="44" r="4.5" fill="#3A86FF" stroke="#231B2E" strokeWidth="2" />
          </svg>
        </DraggableObj>
      )}
    </div>
  );
};
