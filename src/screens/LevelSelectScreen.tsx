import React, { useMemo, useState } from 'react';
import {
  Lock,
  Star,
  Play,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Compass,
} from 'lucide-react';
import type { PlayerProgress, PuzzleCategory } from '../types/game';
import {
  CHAPTERS,
  PUZZLE_LEVELS,
  getChapterForLevel,
  getLevelsByChapter,
} from '../levels/registry';
import { countCompletedLevels, countTotalStars } from '../utils/storage';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';

interface LevelSelectScreenProps {
  progress: PlayerProgress;
  onSelectLevel: (levelId: number) => void;
}

type LevelFilter = 'All' | 'Bonus' | PuzzleCategory;

const FILTERS: LevelFilter[] = [
  'All',
  'Bonus',
  'Logic',
  'Hidden Object',
  'Visual Riddle',
  'Touch Trick',
];

export const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  progress,
  onSelectLevel,
}) => {
  const currentLevel = Math.min(progress.unlockedLevel, PUZZLE_LEVELS.length);
  const currentChapter = getChapterForLevel(currentLevel);

  const [activeChapterId, setActiveChapterId] = useState<number>(currentChapter.id);
  const [selectedFilter, setSelectedFilter] = useState<LevelFilter>('All');

  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];
  const chapterLevels = useMemo(() => getLevelsByChapter(activeChapter.id), [activeChapter.id]);

  const filteredLevels = useMemo(() => {
    if (selectedFilter === 'All') return chapterLevels;
    if (selectedFilter === 'Bonus') return chapterLevels.filter((lvl) => lvl.isBonus);
    return chapterLevels.filter((lvl) => lvl.category === selectedFilter);
  }, [chapterLevels, selectedFilter]);

  const totalCompleted = countCompletedLevels(progress);
  const totalStars = countTotalStars(progress);

  const chapterCompletedCount = chapterLevels.filter((l) => progress.levels[l.id]?.completed).length;
  const chapterStars = chapterLevels.reduce(
    (sum, l) => sum + (progress.levels[l.id]?.stars || 0),
    0
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-4 pb-24 lg:py-8">
      {/* Global Progress Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#231B2E]">Chapters &amp; Levels</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#574B66] mt-1 tabular-nums">
            <span>
              {totalCompleted} of {PUZZLE_LEVELS.length} Solved
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {totalStars} of {PUZZLE_LEVELS.length * 3} Stars
            </span>
            <span aria-hidden="true">·</span>
            <span>{CHAPTERS.length} Chapters (50 Levels Each)</span>
          </div>
        </div>

        <CartoonButton
          variant="primary"
          size="sm"
          onClick={() => {
            setActiveChapterId(currentChapter.id);
            onSelectLevel(currentLevel);
          }}
        >
          <Compass className="w-4 h-4" />
          Jump to Level {currentLevel}
        </CartoonButton>
      </div>

      {/* Horizontal Chapter Selector Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
        {CHAPTERS.map((ch) => {
          const isSelected = ch.id === activeChapter.id;
          const isUnlocked = progress.unlockedLevel >= ch.startLevel;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setActiveChapterId(ch.id);
              }}
              className={`min-h-[48px] px-4 py-2 rounded-2xl border-2 border-[#231B2E] text-left shrink-0 cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[#FF8C24] text-[#231B2E] shadow-[0_3px_0_#231B2E]'
                  : isUnlocked
                  ? 'bg-white text-[#231B2E] hover:bg-[#FFF9ED]'
                  : 'bg-[#EAE4D7] text-[#6B5B7B]'
              }`}
            >
              <div className="flex items-center gap-1.5 font-display font-bold text-sm whitespace-nowrap">
                {!isUnlocked && <Lock className="w-3.5 h-3.5" />}
                <span>Ch. {ch.id}: {ch.title}</span>
              </div>
              <div className="text-[11px] font-semibold opacity-80 whitespace-nowrap tabular-nums">
                Levels {ch.startLevel}–{ch.endLevel} · {ch.difficultyLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Banner Card */}
      <div
        className={`cartoon-card rounded-3xl bg-gradient-to-r ${activeChapter.bgGradient} p-4 sm:p-5 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
      >
        <div className="min-w-0">
          <div className="text-xs font-bold text-[#231B2E]/80">
            Chapter {activeChapter.id} of {CHAPTERS.length} · Difficulty: {activeChapter.difficultyLabel}
          </div>
          <h2 className="font-display font-bold text-2xl text-[#231B2E] mt-0.5">
            {activeChapter.title}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#3C314B] mt-0.5">
            {activeChapter.subtitle} · {chapterCompletedCount}/50 Solved · {chapterStars}/150 Stars
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={activeChapter.id <= 1}
            aria-label="Previous chapter"
            onClick={() => {
              soundEngine.playTap();
              setActiveChapterId((id) => Math.max(1, id - 1));
            }}
            className="cartoon-btn w-11 h-11 rounded-xl bg-white flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5 text-[#231B2E]" />
          </button>
          <button
            type="button"
            disabled={activeChapter.id >= CHAPTERS.length}
            aria-label="Next chapter"
            onClick={() => {
              soundEngine.playTap();
              setActiveChapterId((id) => Math.min(CHAPTERS.length, id + 1));
            }}
            className="cartoon-btn w-11 h-11 rounded-xl bg-white flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <ChevronRight className="w-5 h-5 text-[#231B2E]" />
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter chapter levels"
        className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4"
      >
        {FILTERS.map((f) => {
          const active = selectedFilter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                soundEngine.playTap();
                setSelectedFilter(f);
              }}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border-2 border-[#231B2E] font-display font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? f === 'Bonus'
                    ? 'bg-[#FFD166] text-[#231B2E] shadow-[0_2px_0_#231B2E]'
                    : 'bg-[#3A86FF] text-white shadow-[0_2px_0_#231B2E]'
                  : 'bg-white text-[#574B66] hover:bg-[#FFF9ED]'
              }`}
            >
              {f === 'Bonus' ? 'Special Bonus' : f}
            </button>
          );
        })}
      </div>

      {/* 50-Level Chapter Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {filteredLevels.map((lvl) => {
          const rec = progress.levels[lvl.id];
          const isUnlocked = lvl.id <= progress.unlockedLevel || Boolean(rec?.completed);
          const isCurrent = lvl.id === progress.unlockedLevel && !rec?.completed;
          const earnedStars = rec?.stars || 0;

          return (
            <button
              key={lvl.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => {
                if (!isUnlocked) return;
                soundEngine.playTap();
                onSelectLevel(lvl.id);
              }}
              className={`text-left rounded-2xl p-3.5 border-[2.5px] border-[#231B2E] flex flex-col justify-between min-h-[146px] transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD166] ${
                !isUnlocked
                  ? lvl.isBonus
                    ? 'bg-[#EFE3BE] opacity-80 cursor-not-allowed'
                    : 'bg-[#EAE4D7] opacity-75 cursor-not-allowed'
                  : lvl.isBonus
                  ? 'bg-[#FFF3CC] shadow-[0_4px_0_#231B2E] cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5'
                  : isCurrent
                  ? 'bg-[#EBF5FF] shadow-[0_4px_0_#231B2E] cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5'
                  : 'bg-white shadow-[0_4px_0_#231B2E] cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5'
              }`}
            >
              {/* Top Row */}
              <div className="flex items-center justify-between w-full gap-1">
                <span
                  className={`font-display font-bold text-2xl tabular-nums leading-none ${
                    isUnlocked ? 'text-[#231B2E]' : 'text-[#7A7185]'
                  }`}
                >
                  {String(lvl.id).padStart(2, '0')}
                </span>

                {!isUnlocked ? (
                  <Lock className="w-4 h-4 text-[#7A7185]" aria-label="Locked" />
                ) : rec?.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#2EC4B6]" aria-label="Completed" />
                ) : lvl.isBonus ? (
                  <Sparkles className="w-4 h-4 text-[#D97706]" aria-label="Special Bonus Level" />
                ) : (
                  <Play className="w-4 h-4 text-[#FF8C24] fill-current" aria-label="Unlocked level" />
                )}
              </div>

              {/* Middle */}
              <div className="my-2">
                {lvl.isBonus && (
                  <div className="text-[10px] font-extrabold text-[#B45309] tracking-wide mb-0.5">
                    BONUS · 2X COINS
                  </div>
                )}
                <div className="font-display font-bold text-sm text-[#231B2E] leading-snug line-clamp-2">
                  {lvl.title}
                </div>
                <div className="text-[11px] font-semibold text-[#6B5B7B] mt-0.5 truncate">
                  {lvl.category} · {lvl.interactionLabel}
                </div>
              </div>

              {/* Bottom */}
              <div className="flex items-center justify-between pt-2 border-t border-[#E6DCC8]">
                {!isUnlocked ? (
                  <span className="text-xs font-bold text-[#7A7185]">Locked</span>
                ) : rec?.completed ? (
                  <div className="flex items-center gap-1" aria-label={`${earnedStars} of 3 stars`}>
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= earnedStars
                            ? 'text-[#F59E0B] fill-[#FFD166]'
                            : 'text-[#CBD5E1] fill-[#E2E8F0]'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <span className="text-xs font-bold text-[#D97706]">Play Now</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
