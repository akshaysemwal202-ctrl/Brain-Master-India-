import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Coins,
  Lightbulb,
  RotateCcw,
  SkipForward,
  Star,
  ArrowRight,
  X,
  Gift,
  Sparkles,
  Calendar,
  Clock,
  Swords,
} from 'lucide-react';
import type { ActiveChallengeSession, PlayerProgress } from '../types/game';
import {
  PUZZLE_LEVELS,
  getChapterForLevel,
  getDailyChallengeForDate,
  getLevelById,
} from '../levels/registry';
import {
  HINT_COST,
  SKIP_COST,
  getTodayDateString,
  isDailyChallengeCompletedToday,
} from '../utils/storage';
import { formatHudClock, formatSolveTime } from '../utils/onlineService';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { MascotAvatar } from '../components/MascotAvatar';

interface GamePlayScreenProps {
  playMode: 'LEVEL' | 'DAILY' | 'CHALLENGE';
  levelId: number;
  challengeSession?: ActiveChallengeSession | null;
  progress: PlayerProgress;
  onBackToLevels: () => void;
  onBackToHome: () => void;
  onBackToFriends: () => void;
  onGoToRewards: () => void;
  onCompleteLevel: (
    levelId: number,
    stars: number,
    coinReward: number,
    solveTimeMs: number
  ) => void;
  onCompleteDailyChallenge: (coinReward: number, solveTimeMs: number) => void;
  onCompleteChallengeAttempt: (
    session: ActiveChallengeSession,
    stars: number,
    mistakes: number,
    solveTimeMs: number
  ) => void;
  onSpendCoins: (amount: number, isHint?: boolean) => boolean;
  onSkipLevel: (levelId: number) => void;
  onSelectNextLevel: (nextId: number) => void;
}

export const GamePlayScreen: React.FC<GamePlayScreenProps> = ({
  playMode,
  levelId,
  challengeSession = null,
  progress,
  onBackToLevels,
  onBackToHome,
  onBackToFriends,
  onGoToRewards,
  onCompleteLevel,
  onCompleteDailyChallenge,
  onCompleteChallengeAttempt,
  onSpendCoins,
  onSkipLevel,
  onSelectNextLevel,
}) => {
  const isDaily = playMode === 'DAILY';
  const isChallenge = playMode === 'CHALLENGE' && Boolean(challengeSession);
  const todayStr = getTodayDateString();
  const dailyChallenge = getDailyChallengeForDate(todayStr);
  const dailyAlreadyDone = isDailyChallengeCompletedToday(progress);

  const effectiveLevelId = isChallenge && challengeSession ? challengeSession.levelId : levelId;
  const regularLevel = getLevelById(effectiveLevelId);
  const chapter = regularLevel ? getChapterForLevel(regularLevel.id) : null;

  const activePuzzle = isDaily
    ? {
        keyId: `daily-${dailyChallenge.id}`,
        headerTitle: `Daily Challenge · ${dailyChallenge.title}`,
        subLabel: `${dailyChallenge.category} · ${dailyChallenge.interactionLabel}`,
        question: dailyChallenge.question,
        hint: dailyChallenge.hint,
        winMessage: dailyChallenge.winMessage,
        coinReward: dailyChallenge.coinReward,
        isBonus: false,
        component: dailyChallenge.component,
      }
    : regularLevel
    ? {
        keyId: isChallenge && challengeSession
          ? `chal-${challengeSession.code}-${challengeSession.role}`
          : `lvl-${regularLevel.id}`,
        headerTitle: isChallenge && challengeSession
          ? `Challenge · ${challengeSession.code}`
          : `Level ${regularLevel.id} · ${regularLevel.title}`,
        subLabel: isChallenge && challengeSession
          ? `${challengeSession.playerName}’s Turn · Level ${regularLevel.id} (${regularLevel.interactionLabel})`
          : `Ch. ${regularLevel.chapterId} ${chapter?.title || ''} · ${regularLevel.interactionLabel}`,
        question: regularLevel.question,
        hint: regularLevel.hint,
        winMessage: regularLevel.winMessage,
        coinReward: regularLevel.coinReward,
        isBonus: !isChallenge && Boolean(regularLevel.isBonus),
        component: regularLevel.component,
      }
    : null;

  const stageRef = useRef<HTMLDivElement | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const [attemptKey, setAttemptKey] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [hintUnlocked, setHintUnlocked] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shakeFeedback, setShakeFeedback] = useState(false);
  const [winData, setWinData] = useState<{
    message: string;
    stars: number;
    coinsEarned: number;
    solveTimeMs: number;
  } | null>(null);

  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setElapsedMs(0);
    setAttemptKey((k) => k + 1);
    setMistakes(0);
    setHintUnlocked(false);
    setShowHintModal(false);
    setShowSkipModal(false);
    setFeedback(null);
    setWinData(null);
  }, [playMode, levelId, challengeSession?.code, challengeSession?.role]);

  useEffect(() => {
    if (winData) return;
    const intervalId = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 250);
    return () => window.clearInterval(intervalId);
  }, [winData, attemptKey]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  if (!activePuzzle) {
    return (
      <div className="max-w-md mx-auto p-6 text-center">
        <p className="font-display font-bold text-xl mb-4">Level not found.</p>
        <CartoonButton onClick={onBackToLevels}>Back to Levels</CartoonButton>
      </div>
    );
  }

  const LevelComponent = activePuzzle.component;
  const alreadyCompleted =
    !isDaily && !isChallenge && Boolean(regularLevel && progress.levels[regularLevel.id]?.completed);
  const hasNextLevel =
    !isDaily && !isChallenge && Boolean(regularLevel && regularLevel.id < PUZZLE_LEVELS.length);

  const handleWrong = (msg?: string) => {
    if (winData) return;
    soundEngine.playWrong();
    setMistakes((m) => m + 1);
    setFeedback(msg || 'Not quite! Try thinking outside the box.');
    setShakeFeedback(true);
    setTimeout(() => setShakeFeedback(false), 380);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback(null);
    }, 3400);
  };

  const handleWin = (customMessage?: string) => {
    if (winData) return;
    const solveTimeMs = Math.max(500, Date.now() - startTimeRef.current);
    setElapsedMs(solveTimeMs);
    const stars = !hintUnlocked && mistakes <= 2 ? 3 : mistakes <= 5 ? 2 : 1;

    if (isChallenge && challengeSession) {
      soundEngine.playFanfare();
      onCompleteChallengeAttempt(challengeSession, stars, mistakes, solveTimeMs);
      setWinData({
        message: customMessage || activePuzzle.winMessage,
        stars,
        coinsEarned: 0,
        solveTimeMs,
      });
      return;
    }

    if (isDaily) {
      const coinsEarned = dailyAlreadyDone ? 10 : dailyChallenge.coinReward;
      soundEngine.playFanfare();
      onCompleteDailyChallenge(coinsEarned, solveTimeMs);
      setWinData({
        message: customMessage || activePuzzle.winMessage,
        stars,
        coinsEarned,
        solveTimeMs,
      });
      return;
    }

    if (!regularLevel) return;
    const coinsEarned = alreadyCompleted ? 5 : regularLevel.coinReward;
    if (regularLevel.isBonus || regularLevel.id === PUZZLE_LEVELS.length) {
      soundEngine.playFanfare();
    } else {
      soundEngine.playSuccess();
    }
    onCompleteLevel(regularLevel.id, stars, coinsEarned, solveTimeMs);
    setWinData({
      message: customMessage || activePuzzle.winMessage,
      stars,
      coinsEarned,
      solveTimeMs,
    });
  };

  const handleRestart = () => {
    soundEngine.playWhoosh();
    startTimeRef.current = Date.now();
    setElapsedMs(0);
    setMistakes(0);
    setAttemptKey((k) => k + 1);
    setFeedback(null);
    setWinData(null);
  };

  const handleOpenHint = () => {
    if (hintUnlocked) {
      soundEngine.playHint();
      setShowHintModal(true);
      return;
    }
    if (progress.coins >= HINT_COST) {
      const ok = onSpendCoins(HINT_COST, true);
      if (ok) {
        soundEngine.playHint();
        setHintUnlocked(true);
        setShowHintModal(true);
      }
    } else {
      soundEngine.playWrong();
      setShowHintModal(true);
    }
  };

  const handleConfirmSkip = () => {
    if (isDaily || !regularLevel) return;
    if (progress.coins < SKIP_COST) {
      soundEngine.playWrong();
      return;
    }
    const ok = onSpendCoins(SKIP_COST, false);
    if (ok) {
      soundEngine.playWhoosh();
      onSkipLevel(regularLevel.id);
      setShowSkipModal(false);
      if (hasNextLevel) {
        onSelectNextLevel(regularLevel.id + 1);
      } else {
        onBackToLevels();
      }
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-5 pt-3 pb-6">
      {winData && <ConfettiBurst />}

      {/* Compact Top Gameplay HUD */}
      <header className="flex items-center justify-between gap-3 mb-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            if (isChallenge) onBackToFriends();
            else if (isDaily) onBackToHome();
            else onBackToLevels();
          }}
          aria-label={
            isChallenge
              ? 'Back to Friends Challenge'
              : isDaily
              ? 'Back to home'
              : 'Back to chapters'
          }
          className="cartoon-btn w-11 h-11 rounded-xl bg-white flex items-center justify-center cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-5 h-5 text-[#231B2E]" />
        </button>

        <div className="min-w-0 flex-1 text-center">
          <div className="flex items-center justify-center gap-1.5 font-display font-bold text-base sm:text-lg text-[#231B2E] truncate">
            {isChallenge && <Swords className="w-4 h-4 text-[#FF8C24] shrink-0" />}
            {isDaily && <Calendar className="w-4 h-4 text-[#1D4ED8] shrink-0" />}
            {activePuzzle.isBonus && <Sparkles className="w-4 h-4 text-[#D97706] shrink-0" />}
            <span className="truncate">{activePuzzle.headerTitle}</span>
          </div>
          <div className="text-xs font-semibold text-[#6B5B7B] truncate">
            {activePuzzle.isBonus ? 'Special Bonus · 2x Coins · ' : ''}
            {activePuzzle.subLabel}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            aria-label="Elapsed puzzle time"
            className="h-11 px-2.5 rounded-xl bg-white border-2 border-[#231B2E] flex items-center gap-1 text-xs font-display font-bold tabular-nums text-[#231B2E]"
          >
            <Clock className="w-3.5 h-3.5 text-[#3A86FF]" />
            <span>{formatHudClock(elapsedMs)}</span>
          </div>

          {!isChallenge && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onGoToRewards();
              }}
              aria-label={`You have ${progress.coins} coins. Open rewards.`}
              className="cartoon-btn h-11 px-3 rounded-xl bg-[#FFD166] flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Coins className="w-4 h-4 text-[#231B2E]" />
              <span className="font-display font-bold text-sm tabular-nums text-[#231B2E]">
                {progress.coins}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Main Responsive Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 flex flex-col items-center">
          {/* Puzzle Question Prompt Banner */}
          <div
            className={`w-full max-w-[420px] cartoon-card-sm rounded-2xl px-4 py-3 mb-3 text-center ${
              isChallenge
                ? 'bg-[#FFF0E5]'
                : activePuzzle.isBonus
                ? 'bg-[#FFF3CC]'
                : isDaily
                ? 'bg-[#EBF5FF]'
                : 'bg-white'
            }`}
          >
            <h1 className="font-display font-bold text-lg sm:text-xl text-[#231B2E] leading-snug [text-wrap:balance]">
              {activePuzzle.question}
            </h1>
          </div>

          {/* Interactive 360x440 Standardized Cartoon Stage */}
          <div
            ref={stageRef}
            className={`relative w-full max-w-[420px] aspect-[360/440] rounded-3xl overflow-hidden border-[3px] border-[#231B2E] shadow-[0_6px_0_#231B2E] bg-white select-none ${
              shakeFeedback ? 'animate-shake' : ''
            }`}
          >
            <LevelComponent
              key={`${activePuzzle.keyId}-${attemptKey}`}
              onWin={handleWin}
              onWrong={handleWrong}
              stageRef={stageRef}
            />

            {feedback && !winData && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute top-3 left-3 right-3 z-40 rounded-2xl bg-[#231B2E]/95 text-white px-3.5 py-2.5 text-center text-xs sm:text-sm font-semibold shadow-lg animate-pop"
              >
                {feedback}
              </div>
            )}
          </div>

          {/* Mobile Thumb-Zone Action Controls */}
          <div
            className={`w-full max-w-[420px] grid ${
              isDaily || isChallenge ? 'grid-cols-2' : 'grid-cols-3'
            } gap-2.5 mt-3.5 lg:hidden`}
          >
            <CartoonButton variant="neutral" size="sm" onClick={handleRestart}>
              <RotateCcw className="w-4 h-4" />
              Restart
            </CartoonButton>
            <CartoonButton variant="warning" size="sm" onClick={handleOpenHint}>
              <Lightbulb className="w-4 h-4" />
              {hintUnlocked ? 'Hint' : `Hint · ${HINT_COST}`}
            </CartoonButton>
            {!isDaily && !isChallenge && (
              <CartoonButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  soundEngine.playTap();
                  setShowSkipModal(true);
                }}
              >
                <SkipForward className="w-4 h-4" />
                Skip
              </CartoonButton>
            )}
          </div>
        </div>

        {/* Desktop Companion Panel */}
        <aside className="hidden lg:flex lg:col-span-5 flex-col gap-4">
          <div className="cartoon-card rounded-3xl bg-white p-5">
            <div className="flex items-center gap-3.5 mb-4">
              <MascotAvatar size="sm" />
              <div>
                <h2 className="font-display font-bold text-lg text-[#231B2E]">
                  {isChallenge && challengeSession
                    ? `${challengeSession.playerName}’s Duel`
                    : isDaily
                    ? 'Daily Brain Challenge'
                    : activePuzzle.isBonus
                    ? 'Special Bonus Stage'
                    : 'Professor Owl’s Desk'}
                </h2>
                <p className="text-xs font-semibold text-[#6B5B7B]">
                  {isChallenge && challengeSession
                    ? `Invite Code ${challengeSession.code} · Solve fast for 3 stars!`
                    : isDaily
                    ? `Today’s Riddle · Reward +${dailyChallenge.coinReward} Coins`
                    : `Level ${regularLevel?.id} of ${PUZZLE_LEVELS.length} · Reward +${activePuzzle.coinReward} Coins`}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#574B66] leading-relaxed mb-5">
              Every prop on the stage may hide a clue, move out of the way, combine with another item, or react when tapped or rubbed!
            </p>

            <div className="space-y-2.5">
              <CartoonButton variant="warning" size="md" fullWidth onClick={handleOpenHint}>
                <Lightbulb className="w-4 h-4" />
                {hintUnlocked ? 'View Unlocked Hint' : `Get Hint (${HINT_COST} Coins)`}
              </CartoonButton>
              <div className={`grid ${isDaily || isChallenge ? 'grid-cols-1' : 'grid-cols-2'} gap-2.5`}>
                <CartoonButton variant="neutral" size="md" fullWidth onClick={handleRestart}>
                  <RotateCcw className="w-4 h-4" />
                  Restart
                </CartoonButton>
                {!isDaily && !isChallenge && (
                  <CartoonButton
                    variant="secondary"
                    size="md"
                    fullWidth
                    onClick={() => {
                      soundEngine.playTap();
                      setShowSkipModal(true);
                    }}
                  >
                    <SkipForward className="w-4 h-4" />
                    Skip ({SKIP_COST})
                  </CartoonButton>
                )}
              </div>
            </div>
          </div>

          <div className="cartoon-card rounded-3xl bg-[#FFF9ED] p-5">
            <h3 className="font-display font-bold text-base text-[#231B2E] mb-3">Star Rating Target</h3>
            <div className="space-y-2 text-xs font-semibold text-[#574B66]">
              <div className="flex items-center justify-between">
                <span>3 Stars · Genius Clear</span>
                <span className="text-[#231B2E]">No hints &amp; 0–2 mistakes</span>
              </div>
              <div className="flex items-center justify-between">
                <span>2 Stars · Clever Clear</span>
                <span className="text-[#231B2E]">Up to 5 mistakes</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Current Mistakes</span>
                <span className="font-display font-bold text-sm text-[#231B2E] tabular-nums">{mistakes}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* HINT MODAL */}
      {showHintModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Puzzle Hint"
          className="fixed inset-0 z-50 bg-[#231B2E]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm cartoon-card rounded-3xl bg-white p-5 animate-pop">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#F59E0B] fill-[#FFD166]" />
                <h2 className="font-display font-bold text-xl text-[#231B2E]">
                  {hintUnlocked ? 'Professor Owl’s Hint' : 'Not Enough Coins'}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close hint dialog"
                onClick={() => setShowHintModal(false)}
                className="w-9 h-9 rounded-xl bg-[#F4EFE4] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#231B2E]" />
              </button>
            </div>

            {hintUnlocked ? (
              <>
                <p className="text-sm sm:text-base font-semibold text-[#3C314B] leading-relaxed bg-[#FFF9E6] rounded-2xl p-4 border-2 border-[#231B2E] mb-4">
                  {activePuzzle.hint}
                </p>
                <CartoonButton variant="primary" fullWidth onClick={() => setShowHintModal(false)}>
                  Got It!
                </CartoonButton>
              </>
            ) : (
              <>
                <p className="text-sm text-[#574B66] leading-relaxed mb-4">
                  You need <strong>{HINT_COST} coins</strong> to unlock a hint, and you currently have{' '}
                  <strong>{progress.coins} coins</strong>. Claim free coins from Daily Rewards or Achievements!
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <CartoonButton variant="neutral" onClick={() => setShowHintModal(false)}>
                    Close
                  </CartoonButton>
                  <CartoonButton
                    variant="warning"
                    onClick={() => {
                      setShowHintModal(false);
                      onGoToRewards();
                    }}
                  >
                    <Gift className="w-4 h-4" />
                    Get Coins
                  </CartoonButton>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SKIP CONFIRM MODAL */}
      {showSkipModal && !isDaily && regularLevel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Skip Puzzle Confirmation"
          className="fixed inset-0 z-50 bg-[#231B2E]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm cartoon-card rounded-3xl bg-white p-5 animate-pop">
            <h2 className="font-display font-bold text-xl text-[#231B2E] mb-2">
              Skip Level {regularLevel.id}?
            </h2>
            <p className="text-sm text-[#574B66] leading-relaxed mb-4">
              {progress.coins >= SKIP_COST
                ? `Spend ${SKIP_COST} coins to unlock the next level right away. You can always return later to earn stars!`
                : `Skipping costs ${SKIP_COST} coins, and you currently have ${progress.coins} coins. Visit Rewards to claim free coins!`}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <CartoonButton variant="neutral" onClick={() => setShowSkipModal(false)}>
                Keep Trying
              </CartoonButton>
              {progress.coins >= SKIP_COST ? (
                <CartoonButton variant="secondary" onClick={handleConfirmSkip}>
                  Skip ({SKIP_COST})
                </CartoonButton>
              ) : (
                <CartoonButton
                  variant="warning"
                  onClick={() => {
                    setShowSkipModal(false);
                    onGoToRewards();
                  }}
                >
                  Get Coins
                </CartoonButton>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VICTORY MODAL */}
      {winData && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Level Complete"
          className="fixed inset-0 z-50 bg-[#231B2E]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm cartoon-card rounded-3xl bg-white p-6 text-center animate-pop">
            <div className="flex justify-center mb-3">
              <MascotAvatar size="md" />
            </div>

            <h2 className="font-display font-bold text-3xl text-[#231B2E]">
              {isChallenge && challengeSession
                ? `${challengeSession.playerName} Solved It!`
                : isDaily
                ? 'Daily Solved!'
                : activePuzzle.isBonus
                ? 'Bonus Cleared!'
                : 'Brilliant!'}
            </h2>

            <div className="flex items-center justify-center gap-2 my-3">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-10 h-10 transition-transform ${
                    s <= winData.stars
                      ? 'text-[#F59E0B] fill-[#FFD166] scale-110'
                      : 'text-[#CBD5E1] fill-[#E2E8F0]'
                  }`}
                />
              ))}
            </div>

            <p className="text-sm sm:text-base font-semibold text-[#3C314B] leading-relaxed mb-3">
              {winData.message}
            </p>

            <div className="flex items-center justify-center gap-2 flex-wrap mb-5">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#EBF5FF] border-2 border-[#231B2E] font-display font-bold text-sm text-[#1D4ED8] tabular-nums">
                <Clock className="w-4 h-4" />
                <span>Time: {formatSolveTime(winData.solveTimeMs)}</span>
              </div>
              {winData.coinsEarned > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFF4CC] border-2 border-[#231B2E] font-display font-bold text-sm text-[#231B2E] tabular-nums">
                  <Coins className="w-4 h-4 text-[#E07A00]" />
                  <span>+{winData.coinsEarned} Coins</span>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {isChallenge ? (
                <CartoonButton variant="success" size="lg" fullWidth onClick={onBackToFriends}>
                  <Swords className="w-5 h-5" />
                  View Challenge Results
                </CartoonButton>
              ) : isDaily ? (
                <CartoonButton variant="primary" size="lg" fullWidth onClick={onBackToHome}>
                  Back to Home
                </CartoonButton>
              ) : hasNextLevel && regularLevel ? (
                <CartoonButton
                  variant="success"
                  size="lg"
                  fullWidth
                  onClick={() => onSelectNextLevel(regularLevel.id + 1)}
                >
                  Next Level ({regularLevel.id + 1})
                  <ArrowRight className="w-5 h-5" />
                </CartoonButton>
              ) : (
                <CartoonButton variant="primary" size="lg" fullWidth onClick={onGoToRewards}>
                  <Gift className="w-5 h-5" />
                  Claim Champion Rewards
                </CartoonButton>
              )}

              {!isChallenge && (
                <div className="grid grid-cols-2 gap-2.5">
                  <CartoonButton variant="neutral" size="sm" fullWidth onClick={handleRestart}>
                    <RotateCcw className="w-4 h-4" />
                    Replay
                  </CartoonButton>
                  <CartoonButton variant="neutral" size="sm" fullWidth onClick={onBackToLevels}>
                    Chapters
                  </CartoonButton>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
