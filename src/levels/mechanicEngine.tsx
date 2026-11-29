import React, { useRef, useState } from 'react';
import type { PuzzleLevelProps } from '../types/game';
import { soundEngine } from '../utils/sound';
import { DraggableObj, clientToStage, distance, stageStyle } from './stageUtils';
import { CartoonPropSvg, type CartoonPropId } from './cartoonArt';

export interface SceneTheme {
  bgClass: string;
  groundColor: string;
  accentColor: string;
  isDark?: boolean;
}

export const CHAPTER_THEMES: Record<number, SceneTheme> = {
  1: { bgClass: 'from-[#BCE7FD] via-[#E0F7FA] to-[#B7E4C7]', groundColor: '#74C69D', accentColor: '#FF8C24' },
  2: { bgClass: 'from-[#FFE5B4] via-[#FFF6E5] to-[#FAD2B2]', groundColor: '#E0A96D', accentColor: '#E76F51' },
  3: { bgClass: 'from-[#94A3B8] via-[#BAE6FD] to-[#95D5B2]', groundColor: '#52B788', accentColor: '#0EA5E9' },
  4: { bgClass: 'from-[#FDE68A] via-[#FEF3C7] to-[#FDBA74]', groundColor: '#F4A261', accentColor: '#D97706' },
  5: { bgClass: 'from-[#1E1B4B] via-[#312E81] to-[#4C1D95]', groundColor: '#5B21B6', accentColor: '#FFD166', isDark: true },
  6: { bgClass: 'from-[#A7F3D0] via-[#D1FAE5] to-[#6EE7B7]', groundColor: '#2D6A4F', accentColor: '#10B981' },
  7: { bgClass: 'from-[#BAE6FD] via-[#E0F2FE] to-[#CBD5E1]', groundColor: '#94A3B8', accentColor: '#3A86FF' },
  8: { bgClass: 'from-[#99F6E4] via-[#CFFAFE] to-[#FDE68A]', groundColor: '#E9C46A', accentColor: '#0D9488' },
  9: { bgClass: 'from-[#FED7AA] via-[#FDE68A] to-[#D6B48C]', groundColor: '#B5835A', accentColor: '#B45309' },
  10: { bgClass: 'from-[#450A0A] via-[#7F1D1D] to-[#9A3412]', groundColor: '#B91C1C', accentColor: '#FFD166', isDark: true },
  11: { bgClass: 'from-[#0F172A] via-[#1E293B] to-[#3B0764]', groundColor: '#4C1D95', accentColor: '#38BDF8', isDark: true },
};

export type MechanicPuzzleSpec =
  | {
      kind: 'hidden_under_cover';
      themeId: number;
      targetProp: CartoonPropId;
      coverProp: CartoonPropId;
      decoys: Array<{ prop: CartoonPropId; msg: string }>;
      bannerText: string;
      winMsg: string;
    }
  | {
      kind: 'drag_to_target';
      themeId: number;
      subjectProp: CartoonPropId;
      subjectLabel: string;
      correctTool: CartoonPropId;
      decoys: Array<{ prop: CartoonPropId; msg: string }>;
      winMsg: string;
    }
  | {
      kind: 'count_hidden';
      themeId: number;
      itemProp: CartoonPropId;
      coverPropA: CartoonPropId;
      coverPropB?: CartoonPropId;
      visibleCount: number;
      hiddenCountA: number;
      hiddenCountB: number;
      bannerText: string;
      winMsg: string;
    }
  | {
      kind: 'odd_visual';
      themeId: number;
      prop: CartoonPropId;
      gridSize: 6 | 9;
      oddIndex: number;
      oddStyle: 'tint' | 'flip' | 'rotate' | 'scale';
      oddTint?: string;
      bannerText: string;
      winMsg: string;
    }
  | {
      kind: 'sequence_tap';
      themeId: number;
      prop: CartoonPropId;
      items: Array<{ label: string; rank: number; sizeScale?: number }>;
      bannerText: string;
      wrongMsg: string;
      winMsg: string;
    }
  | {
      kind: 'rub_reveal';
      themeId: number;
      hiddenProp: CartoonPropId;
      overlayLabel: string;
      overlayColor: string;
      rubsRequired: number;
      decoyProp: CartoonPropId;
      decoyMsg: string;
      winMsg: string;
    }
  | {
      kind: 'multi_tap_action';
      themeId: number;
      targetProp: CartoonPropId;
      targetTaps: number;
      actionWord: string;
      decoyProp: CartoonPropId;
      decoyMsg: string;
      winMsg: string;
    }
  | {
      kind: 'combine_craft';
      themeId: number;
      propA: CartoonPropId;
      tintA?: string;
      labelA: string;
      propB: CartoonPropId;
      tintB?: string;
      labelB: string;
      resultProp: CartoonPropId;
      resultTint?: string;
      resultLabel: string;
      decoyProp: CartoonPropId;
      decoyMsg: string;
      winMsg: string;
    }
  | {
      kind: 'dual_hold_gate';
      themeId: number;
      weightProp: CartoonPropId;
      weightLabel: string;
      gateTitle: string;
      rewardProp: CartoonPropId;
      winMsg: string;
    }
  | {
      kind: 'tricky_code';
      themeId: number;
      visualProps: CartoonPropId[];
      boardHeading: string;
      riddleBody: string;
      mode: 'choices' | 'keypad';
      choices?: string[];
      correctAnswer: string;
      wrongMsg: string;
      winMsg: string;
    };

const StageBackdrop: React.FC<{ theme: SceneTheme; banner?: string }> = ({ theme, banner }) => (
  <>
    <svg viewBox="0 0 360 440" className="absolute inset-0 w-full h-full pointer-events-none">
      {theme.isDark ? (
        <>
          <circle cx="48" cy="48" r="2.8" fill="#FFD166" />
          <circle cx="118" cy="34" r="2.2" fill="#FFF" />
          <circle cx="298" cy="52" r="3" fill="#FFD166" />
          <circle cx="326" cy="96" r="2.2" fill="#FFF" />
        </>
      ) : (
        <>
          <ellipse cx="64" cy="52" rx="34" ry="16" fill="#FFFFFF" opacity="0.65" />
          <ellipse cx="300" cy="64" rx="38" ry="18" fill="#FFFFFF" opacity="0.55" />
        </>
      )}
      <path
        d="M0 338 Q180 314 360 338 L360 440 L0 440 Z"
        fill={theme.groundColor}
        stroke="#231B2E"
        strokeWidth="3.5"
      />
    </svg>
    {banner && (
      <div
        style={stageStyle(180, 38, 300, 38, 12)}
        className={`flex items-center justify-center rounded-xl px-3 border-2 border-[#231B2E] font-display font-bold text-xs sm:text-sm truncate ${
          theme.isDark ? 'bg-[#1E1B4B]/90 text-[#FFD166]' : 'bg-white/95 text-[#231B2E]'
        }`}
      >
        {banner}
      </div>
    )}
  </>
);

/* 1. HIDDEN UNDER COVER */
const HiddenUnderCoverView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'hidden_under_cover' }> }
> = ({ spec, onWin, onWrong, stageRef }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[1];
  const [coverPos, setCoverPos] = useState({ x: 248, y: 215 });
  const [solved, setSolved] = useState(false);

  const uncovered = distance(coverPos, { x: 248, y: 215 }) > 54;
  const decoyCoords = [
    { x: 88, y: 170 },
    { x: 96, y: 318 },
    { x: 256, y: 342 },
  ];

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={spec.bannerText} />

      {spec.decoys.slice(0, 3).map((d, idx) => (
        <button
          key={idx}
          type="button"
          aria-label={`Decoy ${d.prop}`}
          onClick={() => onWrong(d.msg)}
          style={stageStyle(decoyCoords[idx].x, decoyCoords[idx].y, 78, 78, 15)}
          className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
        >
          <CartoonPropSvg id={d.prop} />
        </button>
      ))}

      {/* Hidden Target */}
      <button
        type="button"
        aria-label={`Hidden ${spec.targetProp}`}
        disabled={!uncovered || solved}
        onClick={() => {
          if (!uncovered || solved) return;
          setSolved(true);
          soundEngine.playPop();
          onWin(spec.winMsg);
        }}
        style={stageStyle(248, 218, 86, 86, 14)}
        className={`cursor-pointer transition-transform ${
          uncovered ? 'hover:scale-110 active:scale-95 animate-pop' : 'pointer-events-none'
        }`}
      >
        <CartoonPropSvg id={spec.targetProp} />
      </button>

      {/* Draggable Cover Prop */}
      <DraggableObj
        stageRef={stageRef}
        pos={coverPos}
        onChange={setCoverPos}
        onTap={() => onWrong('Hmm, something seems hidden here! Try dragging this cover aside.')}
        width={118}
        height={110}
        zIndex={25}
        bounds={{ minX: 46, maxX: 314, minY: 76, maxY: 382 }}
        ariaLabel={`Movable ${spec.coverProp}`}
      >
        <CartoonPropSvg id={spec.coverProp} className="w-full h-full drop-shadow-md" />
      </DraggableObj>
    </div>
  );
};

/* 2. DRAG TO TARGET */
const DragToTargetView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'drag_to_target' }> }
> = ({ spec, onWin, onWrong, stageRef }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[1];
  const targetPos = { x: 180, y: 156 };
  const [toolPositions, setToolPositions] = useState([
    { x: 74, y: 344 },
    { x: 180, y: 344 },
    { x: 286, y: 344 },
  ]);
  const [solved, setSolved] = useState(false);

  // Deterministic slot shuffle based on theme + subject length
  const correctSlot = (spec.themeId + spec.subjectLabel.length) % 3;
  const tools: Array<{ prop: CartoonPropId; isCorrect: boolean; wrongMsg: string }> = [0, 1, 2].map((slot) => {
    if (slot === correctSlot) {
      return { prop: spec.correctTool, isCorrect: true, wrongMsg: '' };
    }
    const decoyIdx = slot > correctSlot ? slot - 1 : slot;
    const d = spec.decoys[decoyIdx % spec.decoys.length];
    return { prop: d.prop, isCorrect: false, wrongMsg: d.msg };
  });

  const handleDrop = (slotIdx: number, pos: { x: number; y: number }) => {
    if (solved) return;
    if (distance(pos, targetPos) < 76) {
      const tool = tools[slotIdx];
      if (tool.isCorrect) {
        setSolved(true);
        soundEngine.playPop();
        setTimeout(() => onWin(spec.winMsg), 320);
      } else {
        onWrong(tool.wrongMsg);
        // Snap decoy gently back to tray
        setToolPositions((prev) =>
          prev.map((p, i) => (i === slotIdx ? { x: slotIdx === 0 ? 74 : slotIdx === 1 ? 180 : 286, y: 344 } : p))
        );
      }
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={spec.subjectLabel} />

      {/* Main Subject */}
      <button
        type="button"
        aria-label={spec.subjectLabel}
        onClick={() => onWrong('Try dragging the right item from below onto this spot!')}
        style={stageStyle(targetPos.x, targetPos.y, 134, 134, 15)}
        className={`cursor-pointer transition-transform ${solved ? 'scale-110' : 'hover:scale-105'}`}
      >
        <div className="w-full h-full rounded-3xl bg-white/85 border-[3px] border-[#231B2E] p-3 shadow-[0_4px_0_#231B2E] flex items-center justify-center">
          <CartoonPropSvg id={spec.subjectProp} />
        </div>
      </button>

      {/* Bottom Tray Guide */}
      <div
        style={stageStyle(180, 344, 326, 98, 12)}
        className="rounded-3xl bg-white/80 border-2 border-[#231B2E] pointer-events-none"
      />

      {tools.map((tool, idx) => (
        <DraggableObj
          key={idx}
          stageRef={stageRef}
          pos={toolPositions[idx]}
          onChange={(next) =>
            setToolPositions((prev) => prev.map((p, i) => (i === idx ? next : p)))
          }
          onDragEnd={(pos) => handleDrop(idx, pos)}
          onTap={() => onWrong('Drag this item up onto the scene above to try it!')}
          width={80}
          height={80}
          zIndex={24 + idx}
          bounds={{ minX: 40, maxX: 320, minY: 64, maxY: 392 }}
          ariaLabel={`Draggable ${tool.prop}`}
        >
          <CartoonPropSvg id={tool.prop} className="w-full h-full drop-shadow-md" />
        </DraggableObj>
      ))}
    </div>
  );
};

/* 3. COUNT HIDDEN */
const CountHiddenView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'count_hidden' }> }
> = ({ spec, onWin, onWrong, stageRef }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[2];
  const [coverAPos, setCoverAPos] = useState({ x: 104, y: 174 });
  const [coverBPos, setCoverBPos] = useState({ x: 256, y: 224 });
  const totalAnswer = spec.visibleCount + spec.hiddenCountA + spec.hiddenCountB;
  const [count, setCount] = useState(spec.visibleCount);

  const visibleSlots = [
    { x: 64, y: 274 },
    { x: 122, y: 280 },
    { x: 180, y: 270 },
    { x: 242, y: 138 },
    { x: 184, y: 146 },
    { x: 300, y: 148 },
    { x: 298, y: 282 },
  ].slice(0, spec.visibleCount);

  const hiddenSlotsA = [
    { x: 86, y: 176 },
    { x: 122, y: 178 },
    { x: 104, y: 152 },
  ].slice(0, spec.hiddenCountA);

  const hiddenSlotsB = [
    { x: 244, y: 226 },
    { x: 274, y: 228 },
  ].slice(0, spec.hiddenCountB);

  const handleCheck = () => {
    if (count === totalAnswer) {
      soundEngine.playPop();
      onWin(spec.winMsg);
    } else if (count === spec.visibleCount) {
      onWrong(`Not just ${spec.visibleCount}! Drag the covers aside to find hidden ones.`);
    } else {
      onWrong(`Not ${count}! Move every cover and count them all carefully.`);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={spec.bannerText} />

      {[...visibleSlots, ...hiddenSlotsA, ...hiddenSlotsB].map((pt, idx) => (
        <div key={idx} style={stageStyle(pt.x, pt.y, 44, 44, 14)} className="pointer-events-none">
          <CartoonPropSvg id={spec.itemProp} />
        </div>
      ))}

      <DraggableObj
        stageRef={stageRef}
        pos={coverAPos}
        onChange={setCoverAPos}
        width={112}
        height={96}
        zIndex={24}
        bounds={{ minX: 52, maxX: 308, minY: 72, maxY: 312 }}
        ariaLabel={`Movable ${spec.coverPropA}`}
      >
        <CartoonPropSvg id={spec.coverPropA} className="w-full h-full drop-shadow-md" />
      </DraggableObj>

      {spec.coverPropB && spec.hiddenCountB > 0 && (
        <DraggableObj
          stageRef={stageRef}
          pos={coverBPos}
          onChange={setCoverBPos}
          width={106}
          height={92}
          zIndex={23}
          bounds={{ minX: 52, maxX: 308, minY: 72, maxY: 312 }}
          ariaLabel={`Movable ${spec.coverPropB}`}
        >
          <CartoonPropSvg id={spec.coverPropB} className="w-full h-full drop-shadow-md" />
        </DraggableObj>
      )}

      {/* Counter Control Bar */}
      <div
        style={stageStyle(180, 386, 326, 74, 30)}
        className="flex items-center justify-between gap-2 px-3 bg-white rounded-2xl border-[2.5px] border-[#231B2E] shadow-[0_4px_0_#231B2E]"
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setCount((n) => Math.max(1, n - 1));
          }}
          className="w-11 h-11 rounded-xl bg-[#FFE5B4] border-2 border-[#231B2E] font-display font-bold text-xl cursor-pointer active:translate-y-0.5"
          aria-label="Decrease count"
        >
          -
        </button>
        <div className="text-center">
          <div className="text-[11px] font-bold text-[#6B5B7B]">Total Found</div>
          <div className="font-display font-bold text-2xl tabular-nums text-[#231B2E] leading-none">
            {count}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setCount((n) => Math.min(20, n + 1));
          }}
          className="w-11 h-11 rounded-xl bg-[#FFE5B4] border-2 border-[#231B2E] font-display font-bold text-xl cursor-pointer active:translate-y-0.5"
          aria-label="Increase count"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleCheck}
          className="h-11 px-4 rounded-xl bg-[#2EC4B6] border-2 border-[#231B2E] font-display font-bold text-sm text-[#231B2E] cursor-pointer active:translate-y-0.5"
        >
          Check
        </button>
      </div>
    </div>
  );
};

/* 4. ODD VISUAL */
const OddVisualView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'odd_visual' }> }
> = ({ spec, onWin, onWrong }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[4];
  const [solved, setSolved] = useState(false);

  const cols = 3;
  const rows = spec.gridSize === 9 ? 3 : 2;

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={spec.bannerText} />

      <div
        style={stageStyle(180, 232, 316, rows === 3 ? 316 : 230, 18)}
        className={`grid grid-cols-3 gap-3 place-items-center`}
      >
        {Array.from({ length: spec.gridSize }).map((_, idx) => {
          const isOdd = idx === spec.oddIndex;
          const tint = isOdd && spec.oddStyle === 'tint' ? spec.oddTint || '#38BDF8' : undefined;
          const flipX = isOdd && spec.oddStyle === 'flip';
          const rotateDeg = isOdd && spec.oddStyle === 'rotate' ? 18 : 0;
          const scaleClass = isOdd && spec.oddStyle === 'scale' ? 'scale-115' : '';
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Item ${idx + 1} of ${cols * rows}`}
              onClick={() => {
                if (solved) return;
                if (isOdd) {
                  setSolved(true);
                  soundEngine.playPop();
                  onWin(spec.winMsg);
                } else {
                  onWrong('Nope, that one matches the rest! Look even more closely.');
                }
              }}
              className="w-full h-full min-h-[78px] rounded-2xl bg-white/90 border-[2.5px] border-[#231B2E] shadow-[0_3px_0_#231B2E] p-2 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            >
              <div className={`w-full h-full max-w-[68px] max-h-[68px] ${scaleClass}`}>
                <CartoonPropSvg id={spec.prop} tint={tint} flipX={flipX} rotateDeg={rotateDeg} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* 5. SEQUENCE TAP */
const SequenceTapView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'sequence_tap' }> }
> = ({ spec, onWin, onWrong }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[6];
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);

  const sortedRanks = [...spec.items].map((i) => i.rank).sort((a, b) => a - b);

  const handleTapItem = (rank: number) => {
    if (solved) return;
    if (rank === sortedRanks[step]) {
      soundEngine.playPop();
      const nextStep = step + 1;
      setStep(nextStep);
      if (nextStep >= sortedRanks.length) {
        setSolved(true);
        setTimeout(() => onWin(spec.winMsg), 320);
      }
    } else {
      setStep(0);
      onWrong(spec.wrongMsg);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={`${spec.bannerText} (${step}/${spec.items.length})`} />

      <div
        style={stageStyle(180, 238, 320, 290, 18)}
        className="grid grid-cols-2 gap-3 place-items-center"
      >
        {spec.items.map((item, idx) => {
          const rankPos = sortedRanks.indexOf(item.rank);
          const done = rankPos < step;
          return (
            <button
              key={idx}
              type="button"
              disabled={done}
              onClick={() => handleTapItem(item.rank)}
              className={`w-full h-full min-h-[82px] rounded-2xl border-[2.5px] border-[#231B2E] px-3 py-2 flex items-center gap-2.5 cursor-pointer transition-all ${
                done
                  ? 'bg-[#D8F3DC] opacity-75 scale-95'
                  : 'bg-white shadow-[0_4px_0_#231B2E] hover:-translate-y-0.5 active:translate-y-0.5'
              }`}
            >
              <div
                className="w-11 h-11 shrink-0"
                style={{ transform: item.sizeScale ? `scale(${item.sizeScale})` : undefined }}
              >
                <CartoonPropSvg id={spec.prop} />
              </div>
              <span className="font-display font-bold text-sm sm:text-base text-[#231B2E] text-left leading-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* 6. RUB TO REVEAL */
const RubRevealView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'rub_reveal' }> }
> = ({ spec, onWin, onWrong, stageRef }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[7];
  const [rubs, setRubs] = useState(0);
  const [solved, setSolved] = useState(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const accumRef = useRef(0);
  const didRubRef = useRef(false);

  const clean = rubs >= spec.rubsRequired;
  const dirtOpacity = Math.max(0, 1 - rubs / spec.rubsRequired);

  const onRubDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (clean || solved) return;
    didRubRef.current = false;
    lastPtRef.current = clientToStage(e.clientX, e.clientY, stageRef.current);
  };

  const onRubMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    if (clean || solved) return;
    const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
    if (lastPtRef.current) {
      accumRef.current += distance(pt, lastPtRef.current);
      if (accumRef.current > 24) {
        accumRef.current = 0;
        didRubRef.current = true;
        soundEngine.playWhoosh();
        setRubs((r) => Math.min(spec.rubsRequired, r + 1));
      }
    }
    lastPtRef.current = pt;
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop
        theme={theme}
        banner={clean ? 'Sparkling clean! Tap to collect!' : `${spec.overlayLabel} (${rubs}/${spec.rubsRequired})`}
      />

      {/* Main Rubbing Target */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Rub to clean target"
        onPointerDown={onRubDown}
        onPointerMove={onRubMove}
        onPointerUp={() => {
          lastPtRef.current = null;
        }}
        onClick={() => {
          if (clean && !solved) {
            setSolved(true);
            soundEngine.playPop();
            onWin(spec.winMsg);
          } else if (!didRubRef.current) {
            onWrong('Swipe and rub back and forth across the cover to wipe it clean!');
          }
          didRubRef.current = false;
        }}
        style={stageStyle(180, 210, 194, 194, 20)}
        className="rounded-3xl bg-white border-[3px] border-[#231B2E] shadow-[0_5px_0_#231B2E] p-6 cursor-pointer touch-none flex items-center justify-center relative overflow-hidden"
      >
        <CartoonPropSvg id={spec.hiddenProp} className="w-full h-full" />
        {dirtOpacity > 0 && (
          <div
            style={{ backgroundColor: spec.overlayColor, opacity: dirtOpacity }}
            className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center pointer-events-none transition-opacity duration-150"
          >
            <span className="font-display font-bold text-lg text-white drop-shadow-[0_2px_0_#231B2E]">
              {spec.overlayLabel}
            </span>
          </div>
        )}
      </div>

      {/* Decoy Prop */}
      <button
        type="button"
        aria-label={`Decoy ${spec.decoyProp}`}
        onClick={() => onWrong(spec.decoyMsg)}
        style={stageStyle(82, 370, 74, 74, 18)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <CartoonPropSvg id={spec.decoyProp} />
      </button>
    </div>
  );
};

/* 7. MULTI-TAP ACTION */
const MultiTapActionView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'multi_tap_action' }> }
> = ({ spec, onWin, onWrong }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[8];
  const [taps, setTaps] = useState(0);
  const [bouncing, setBouncing] = useState(false);
  const [solved, setSolved] = useState(false);

  const handleMainTap = () => {
    if (solved) return;
    soundEngine.playBoing();
    setBouncing(true);
    setTimeout(() => setBouncing(false), 160);
    const next = taps + 1;
    setTaps(next);
    if (next >= spec.targetTaps) {
      setSolved(true);
      setTimeout(() => onWin(spec.winMsg), 320);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={`${spec.actionWord}: ${taps} / ${spec.targetTaps}`} />

      {/* Progress Meter */}
      <div
        style={stageStyle(180, 88, 224, 22, 16)}
        className="rounded-full bg-white border-2 border-[#231B2E] overflow-hidden"
      >
        <div
          style={{ width: `${Math.min(100, (taps / spec.targetTaps) * 100)}%` }}
          className="h-full bg-[#2EC4B6] transition-all duration-150"
        />
      </div>

      {/* Main Tap Target */}
      <button
        type="button"
        aria-label={spec.actionWord}
        onClick={handleMainTap}
        style={stageStyle(180, 228, 168, 168, 20)}
        className={`rounded-3xl bg-white/95 border-[3px] border-[#231B2E] shadow-[0_5px_0_#231B2E] p-5 cursor-pointer transition-transform ${
          bouncing ? 'scale-110 -rotate-3' : 'hover:scale-105'
        }`}
      >
        <CartoonPropSvg id={spec.targetProp} />
      </button>

      {/* Decoy Prop */}
      <button
        type="button"
        aria-label={`Decoy ${spec.decoyProp}`}
        onClick={() => onWrong(spec.decoyMsg)}
        style={stageStyle(286, 368, 76, 76, 18)}
        className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <CartoonPropSvg id={spec.decoyProp} />
      </button>
    </div>
  );
};

/* 8. COMBINE / CRAFT */
const CombineCraftView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'combine_craft' }> }
> = ({ spec, onWin, onWrong, stageRef }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[5];
  const [posA, setPosA] = useState({ x: 94, y: 172 });
  const [posB, setPosB] = useState({ x: 266, y: 172 });
  const [combined, setCombined] = useState(false);
  const [solved, setSolved] = useState(false);

  const checkCombine = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    if (!combined && distance(a, b) < 56) {
      setCombined(true);
      soundEngine.playPop();
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop
        theme={theme}
        banner={combined ? `${spec.resultLabel} ready! Tap it!` : 'Drag two items together to combine!'}
      />

      {combined ? (
        <button
          type="button"
          aria-label={spec.resultLabel}
          onClick={() => {
            if (solved) return;
            setSolved(true);
            soundEngine.playPop();
            onWin(spec.winMsg);
          }}
          style={stageStyle(180, 210, 148, 148, 28)}
          className="rounded-3xl bg-[#FFF4CC] border-[3px] border-[#231B2E] shadow-[0_5px_0_#231B2E] p-4 flex flex-col items-center justify-center gap-1 cursor-pointer animate-pop hover:scale-105"
        >
          <div className="w-24 h-24">
            <CartoonPropSvg id={spec.resultProp} tint={spec.resultTint} />
          </div>
          <span className="font-display font-bold text-xs text-[#231B2E]">{spec.resultLabel}</span>
        </button>
      ) : (
        <>
          <DraggableObj
            stageRef={stageRef}
            pos={posA}
            onChange={(next) => {
              setPosA(next);
              checkCombine(next, posB);
            }}
            onTap={() => onWrong(`Drag the ${spec.labelA} onto another item to combine!`)}
            width={104}
            height={108}
            zIndex={22}
            bounds={{ minX: 48, maxX: 312, minY: 78, maxY: 360 }}
            ariaLabel={spec.labelA}
          >
            <div className="w-full h-full rounded-2xl bg-white/95 border-[2.5px] border-[#231B2E] shadow-[0_4px_0_#231B2E] p-2 flex flex-col items-center justify-center">
              <div className="w-16 h-16">
                <CartoonPropSvg id={spec.propA} tint={spec.tintA} />
              </div>
              <span className="font-display font-bold text-[11px] text-[#231B2E] truncate max-w-full">
                {spec.labelA}
              </span>
            </div>
          </DraggableObj>

          <DraggableObj
            stageRef={stageRef}
            pos={posB}
            onChange={(next) => {
              setPosB(next);
              checkCombine(posA, next);
            }}
            onTap={() => onWrong(`Try combining the ${spec.labelB} with the right match!`)}
            width={104}
            height={108}
            zIndex={23}
            bounds={{ minX: 48, maxX: 312, minY: 78, maxY: 360 }}
            ariaLabel={spec.labelB}
          >
            <div className="w-full h-full rounded-2xl bg-white/95 border-[2.5px] border-[#231B2E] shadow-[0_4px_0_#231B2E] p-2 flex flex-col items-center justify-center">
              <div className="w-16 h-16">
                <CartoonPropSvg id={spec.propB} tint={spec.tintB} />
              </div>
              <span className="font-display font-bold text-[11px] text-[#231B2E] truncate max-w-full">
                {spec.labelB}
              </span>
            </div>
          </DraggableObj>
        </>
      )}

      {/* Decoy Item at bottom */}
      <button
        type="button"
        aria-label={`Decoy ${spec.decoyProp}`}
        onClick={() => onWrong(spec.decoyMsg)}
        style={stageStyle(180, 356, 86, 86, 16)}
        className="rounded-2xl bg-white/85 border-2 border-[#231B2E] p-2.5 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <CartoonPropSvg id={spec.decoyProp} />
      </button>
    </div>
  );
};

/* 9. DUAL HOLD GATE (MULTI-TOUCH OR WEIGHT) */
const DualHoldGateView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'dual_hold_gate' }> }
> = ({ spec, onWin, onWrong, stageRef }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[9];
  const [leftIds, setLeftIds] = useState<number[]>([]);
  const [rightIds, setRightIds] = useState<number[]>([]);
  const [weightPos, setWeightPos] = useState({ x: 180, y: 366 });
  const [opened, setOpened] = useState(false);

  const leftPos = { x: 74, y: 242 };
  const rightPos = { x: 286, y: 242 };

  const weightLeft = distance(weightPos, leftPos) < 44;
  const weightRight = distance(weightPos, rightPos) < 44;
  const lActive = leftIds.length > 0 || weightLeft;
  const rActive = rightIds.length > 0 || weightRight;

  const checkBoth = (l: boolean, r: boolean) => {
    if (l && r && !opened) {
      setOpened(true);
      soundEngine.playPop();
      setTimeout(() => onWin(spec.winMsg), 420);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={spec.gateTitle} />

      {/* Center Vault / Prize */}
      <div
        style={stageStyle(180, 166, 128, 128, 14)}
        className={`rounded-3xl border-[3px] border-[#231B2E] p-4 flex items-center justify-center transition-colors duration-300 ${
          opened ? 'bg-[#D8F3DC]' : 'bg-[#334155]'
        }`}
      >
        {opened ? (
          <CartoonPropSvg id={spec.rewardProp} className="w-full h-full animate-pop" />
        ) : (
          <CartoonPropSvg id="lock" className="w-20 h-20" />
        )}
      </div>

      {/* Left Switch */}
      <button
        type="button"
        aria-label="Left switch"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          soundEngine.playTap();
          const next = [...leftIds, e.pointerId];
          setLeftIds(next);
          checkBoth(next.length > 0 || weightLeft, rActive);
        }}
        onPointerUp={(e) => {
          const next = leftIds.filter((id) => id !== e.pointerId);
          setLeftIds(next);
          if (!opened && !rActive) {
            onWrong('Hold BOTH switches at once with two fingers, or drop the heavy item on one!');
          }
        }}
        style={stageStyle(leftPos.x, leftPos.y, 70, 70, 20)}
        className={`rounded-full border-[3.5px] border-[#231B2E] font-display font-bold text-xs touch-none cursor-pointer ${
          lActive ? 'bg-[#2EC4B6] text-[#231B2E] scale-95' : 'bg-[#EF476F] text-white shadow-[0_4px_0_#231B2E]'
        }`}
      >
        HOLD 1
      </button>

      {/* Right Switch */}
      <button
        type="button"
        aria-label="Right switch"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          soundEngine.playTap();
          const next = [...rightIds, e.pointerId];
          setRightIds(next);
          checkBoth(lActive, next.length > 0 || weightRight);
        }}
        onPointerUp={(e) => {
          const next = rightIds.filter((id) => id !== e.pointerId);
          setRightIds(next);
          if (!opened && !lActive) {
            onWrong('Press BOTH switches simultaneously — or use the heavy object as a weight!');
          }
        }}
        style={stageStyle(rightPos.x, rightPos.y, 70, 70, 20)}
        className={`rounded-full border-[3.5px] border-[#231B2E] font-display font-bold text-xs touch-none cursor-pointer ${
          rActive ? 'bg-[#2EC4B6] text-[#231B2E] scale-95' : 'bg-[#EF476F] text-white shadow-[0_4px_0_#231B2E]'
        }`}
      >
        HOLD 2
      </button>

      {/* Heavy Draggable Weight */}
      <DraggableObj
        stageRef={stageRef}
        pos={weightPos}
        onChange={(next) => {
          setWeightPos(next);
          const lNow = leftIds.length > 0 || distance(next, leftPos) < 44;
          const rNow = rightIds.length > 0 || distance(next, rightPos) < 44;
          checkBoth(lNow, rNow);
        }}
        width={82}
        height={84}
        zIndex={26}
        bounds={{ minX: 42, maxX: 318, minY: 100, maxY: 394 }}
        ariaLabel={spec.weightLabel}
      >
        <div className="w-full h-full flex flex-col items-center justify-center">
          <div className="w-16 h-16">
            <CartoonPropSvg id={spec.weightProp} />
          </div>
          <span className="text-[10px] font-display font-bold px-1.5 rounded bg-white border border-[#231B2E] text-[#231B2E]">
            {spec.weightLabel}
          </span>
        </div>
      </DraggableObj>
    </div>
  );
};

/* 10. TRICKY VISUAL LOGIC / CODE / RIDDLE */
const TrickyCodeView: React.FC<
  PuzzleLevelProps & { spec: Extract<MechanicPuzzleSpec, { kind: 'tricky_code' }> }
> = ({ spec, onWin, onWrong }) => {
  const theme = CHAPTER_THEMES[spec.themeId] || CHAPTER_THEMES[10];
  const [typed, setTyped] = useState('');
  const [solved, setSolved] = useState(false);

  const submitValue = (val: string) => {
    if (solved) return;
    if (val.trim().toLowerCase() === spec.correctAnswer.trim().toLowerCase()) {
      setSolved(true);
      soundEngine.playPop();
      onWin(spec.winMsg);
    } else {
      onWrong(spec.wrongMsg);
      if (spec.mode === 'keypad') setTyped('');
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${theme.bgClass}`}>
      <StageBackdrop theme={theme} banner={spec.boardHeading} />

      {/* Illustrated Puzzle Chalkboard / Riddle Card */}
      <div
        style={stageStyle(180, 152, 324, 156, 16)}
        className="rounded-3xl bg-white border-[3px] border-[#231B2E] shadow-[0_4px_0_#231B2E] p-3.5 flex flex-col items-center justify-center gap-2 text-center"
      >
        <div className="flex items-center justify-center gap-3">
          {spec.visualProps.slice(0, 3).map((p, i) => (
            <div key={i} className="w-12 h-12">
              <CartoonPropSvg id={p} />
            </div>
          ))}
        </div>
        <p className="font-display font-bold text-sm sm:text-base text-[#231B2E] leading-snug whitespace-pre-line">
          {spec.riddleBody}
        </p>
      </div>

      {spec.mode === 'choices' && spec.choices ? (
        <div
          style={stageStyle(180, 326, 324, 152, 20)}
          className="grid grid-cols-2 gap-3"
        >
          {spec.choices.map((choice, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => submitValue(choice)}
              className="cartoon-btn rounded-2xl bg-[#FFF9ED] hover:bg-[#FFD166] text-[#231B2E] font-display font-bold text-sm sm:text-base px-3 py-2 cursor-pointer flex items-center justify-center text-center leading-tight"
            >
              {choice}
            </button>
          ))}
        </div>
      ) : (
        <div style={stageStyle(180, 330, 324, 174, 20)} className="flex flex-col gap-2">
          {/* Code Display */}
          <div className="h-11 rounded-xl bg-[#1E293B] border-2 border-[#231B2E] px-4 flex items-center justify-between">
            <span className="text-xs font-bold text-[#94A3B8]">ANSWER</span>
            <span className="font-display font-bold text-2xl tracking-widest text-[#FFD166] tabular-nums">
              {typed || '—'}
            </span>
          </div>
          {/* Compact 0-9 + Clear + OK Keypad */}
          <div className="grid grid-cols-6 gap-1.5 flex-1">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setTyped((prev) => (prev.length < 5 ? prev + d : prev));
                }}
                className="rounded-xl bg-white border-2 border-[#231B2E] shadow-[0_2px_0_#231B2E] font-display font-bold text-base text-[#231B2E] cursor-pointer active:translate-y-0.5"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setTyped('');
              }}
              className="rounded-xl bg-[#FFE5B4] border-2 border-[#231B2E] font-display font-bold text-xs text-[#231B2E] cursor-pointer"
            >
              CLR
            </button>
            <button
              type="button"
              onClick={() => submitValue(typed)}
              className="rounded-xl bg-[#2EC4B6] border-2 border-[#231B2E] font-display font-bold text-xs text-[#231B2E] cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Factory turning any verified MechanicPuzzleSpec into a playable React puzzle component.
 */
export function createMechanicComponent(spec: MechanicPuzzleSpec): React.FC<PuzzleLevelProps> {
  const Component: React.FC<PuzzleLevelProps> = (props) => {
    switch (spec.kind) {
      case 'hidden_under_cover':
        return <HiddenUnderCoverView {...props} spec={spec} />;
      case 'drag_to_target':
        return <DragToTargetView {...props} spec={spec} />;
      case 'count_hidden':
        return <CountHiddenView {...props} spec={spec} />;
      case 'odd_visual':
        return <OddVisualView {...props} spec={spec} />;
      case 'sequence_tap':
        return <SequenceTapView {...props} spec={spec} />;
      case 'rub_reveal':
        return <RubRevealView {...props} spec={spec} />;
      case 'multi_tap_action':
        return <MultiTapActionView {...props} spec={spec} />;
      case 'combine_craft':
        return <CombineCraftView {...props} spec={spec} />;
      case 'dual_hold_gate':
        return <DualHoldGateView {...props} spec={spec} />;
      case 'tricky_code':
        return <TrickyCodeView {...props} spec={spec} />;
    }
  };
  return Component;
}
