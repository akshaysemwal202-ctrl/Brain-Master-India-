import React, { useState } from 'react';
import {
  Play,
  Grid2x2,
  Gift,
  Settings,
  Star,
  Coins,
  Trophy,
  Sparkles,
  Calendar,
  CheckCircle2,
  Users,
  Medal,
  Clock,
} from 'lucide-react';
import type { AppScreen, PlayerProgress } from '../types/game';
import {
  CHAPTERS,
  PUZZLE_LEVELS,
  getChapterForLevel,
  getDailyChallengeForDate,
} from '../levels/registry';
import {
  canClaimDailyReward,
  countCompletedLevels,
  countTotalStars,
  getOverallBestSolveTimeMs,
  getTodayDateString,
  isDailyChallengeCompletedToday,
} from '../utils/storage';
import { formatSolveTime } from '../utils/onlineService';
import { CartoonButton } from '../components/CartoonButton';
import { HERO_BANNER_URL } from '../components/MascotAvatar';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { GameLogo } from '../components/GameLogo';
import { AndroidDownloadCard } from '../components/AndroidDownloadCard';

interface HomeScreenProps {
  progress: PlayerProgress;
  onNavigate: (screen: AppScreen) => void;
  onPlayLevel: (levelId: number) => void;
  onPlayDailyChallenge: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  onNavigate,
  onPlayLevel,
  onPlayDailyChallenge,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const totalLevels = PUZZLE_LEVELS.length;
  const completedCount = countCompletedLevels(progress);
  const totalStars = countTotalStars(progress);
  const maxStars = totalLevels * 3;
  const nextPlayableLevel = Math.min(progress.unlockedLevel, totalLevels);
  const currentChapter = getChapterForLevel(nextPlayableLevel);
  const dailyAvailable = canClaimDailyReward(progress);
  const todayStr = getTodayDateString();
  const dailyChallenge = getDailyChallengeForDate(todayStr);
  const dailyChallengeDone = isDailyChallengeCompletedToday(progress);
  const bestTimeMs = getOverallBestSolveTimeMs(progress);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-4 pb-24 lg:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Primary Hero & Play Anchor */}
        <section className="lg:col-span-7 cartoon-card rounded-3xl bg-white overflow-hidden flex flex-col">
          {/* Illustrated Palace Courtyard Banner with Official Game Logo */}
          <div className="relative min-h-[210px] sm:min-h-[235px] w-full bg-gradient-to-br from-[#3A86FF] via-[#60A5FA] to-[#FFD166] border-b-[2.5px] border-[#231B2E] overflow-hidden flex items-end">
            {!heroImgError ? (
              <img
                src={HERO_BANNER_URL}
                alt="Colorful Indian courtyard with floating stars and kites"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#BCE7FD]">
                <Sparkles className="w-16 h-16 text-[#FF8C24]" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#231B2E]/85 via-[#231B2E]/35 to-[#231B2E]/10" />
            <div className="relative z-10 w-full p-4 sm:p-5 flex items-center gap-3.5 sm:gap-5">
              <GameLogo variant="home" />
              <div className="min-w-0">
                <h1 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight leading-tight drop-shadow-[0_2px_0_#231B2E] [text-wrap:balance]">
                  Brain Master India
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#FFF8E6] mt-1">
                  {totalLevels} Original Puzzles · {CHAPTERS.length} Chapters · Play Offline
                </p>
              </div>
            </div>
          </div>

          {/* Mascot Greeting & Primary CTA */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('PROFILE')}
                aria-label="Open Player Profile"
                className="shrink-0 cursor-pointer transition-transform hover:scale-105"
              >
                <PlayerAvatar avatarId={progress.profile.avatarId} size="md" className="animate-float" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap text-xs font-bold text-[#D97706]">
                  <span>Chapter {currentChapter.id} · {currentChapter.title}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('PROFILE')}
                    className="text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    {progress.profile.name}
                  </button>
                </div>
                <h2 className="font-display font-bold text-xl text-[#231B2E] leading-snug mt-0.5">
                  {completedCount === totalLevels
                    ? 'Grand Brain Master!'
                    : completedCount === 0
                    ? 'Ready to test your wit?'
                    : `Level ${nextPlayableLevel} is waiting!`}
                </h2>
                <p className="text-sm text-[#574B66] mt-1 leading-relaxed">
                  {completedCount === totalLevels
                    ? `You conquered all ${totalLevels} levels! Replay any chapter to collect all ${maxStars} stars.`
                    : 'Tap, drag, swipe, rub, and unlock a Special Bonus Puzzle every 10 levels!'}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <CartoonButton
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => onPlayLevel(nextPlayableLevel)}
              >
                <Play className="w-5 h-5 fill-current" />
                {completedCount === 0
                  ? 'Play Level 1'
                  : completedCount >= totalLevels
                  ? `Replay Level ${totalLevels}`
                  : `Continue · Level ${nextPlayableLevel}`}
              </CartoonButton>

              <AndroidDownloadCard />

              <div className="grid grid-cols-2 gap-3">
                <CartoonButton
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => onNavigate('LEVELS')}
                >
                  <Grid2x2 className="w-4 h-4" />
                  {CHAPTERS.length} Chapters
                </CartoonButton>
                <CartoonButton
                  variant="warning"
                  size="md"
                  fullWidth
                  onClick={() => onNavigate('REWARDS')}
                >
                  <Gift className="w-4 h-4" />
                  {dailyAvailable ? 'Claim Bonus' : 'Rewards'}
                </CartoonButton>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <CartoonButton
                  variant="neutral"
                  size="sm"
                  fullWidth
                  onClick={() => onNavigate('LEADERBOARD')}
                >
                  <Medal className="w-4 h-4 text-[#D97706]" />
                  Leaderboard
                </CartoonButton>
                <CartoonButton
                  variant="neutral"
                  size="sm"
                  fullWidth
                  onClick={() => onNavigate('FRIENDS')}
                >
                  <Users className="w-4 h-4 text-[#3A86FF]" />
                  Friends Duel
                </CartoonButton>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Daily Brain Challenge + Progress Summary */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          {/* Daily Brain Challenge Card */}
          <div className="cartoon-card rounded-3xl bg-[#EBF5FF] p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                <Calendar className="w-3.5 h-3.5" />
                <span>Daily Brain Challenge · +{dailyChallenge.coinReward} Coins</span>
              </div>
              <h3 className="font-display font-bold text-lg text-[#231B2E] mt-1 truncate">
                {dailyChallenge.title}
              </h3>
              <p className="text-xs font-semibold text-[#574B66] mt-0.5">
                {dailyChallengeDone
                  ? `Completed today · Streak: ${progress.dailyChallengeStreak} day${progress.dailyChallengeStreak === 1 ? '' : 's'}`
                  : 'Solve today’s special riddle for bonus coins!'}
              </p>
            </div>
            <CartoonButton
              variant={dailyChallengeDone ? 'neutral' : 'success'}
              size="sm"
              onClick={onPlayDailyChallenge}
            >
              {dailyChallengeDone ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                  Replay
                </>
              ) : (
                'Solve'
              )}
            </CartoonButton>
          </div>

          {/* Adventure Stats Card */}
          <div className="cartoon-card rounded-3xl bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-[#231B2E]">Your Progress</h2>
              <span className="text-xs font-bold text-[#6B5B7B] tabular-nums">
                {Math.round((completedCount / totalLevels) * 100)}% Complete
              </span>
            </div>

            <div className="w-full h-4 rounded-full bg-[#F1E8D6] border-2 border-[#231B2E] overflow-hidden mb-5">
              <div
                style={{ width: `${Math.max(3, (completedCount / totalLevels) * 100)}%` }}
                className="h-full bg-[#2EC4B6] transition-all duration-300"
              />
            </div>

            <div className="grid grid-cols-3 divide-x-2 divide-[#EFE6D5] text-center">
              <div className="px-2">
                <div className="inline-flex items-center justify-center text-[#FF8C24] mb-1">
                  <Trophy className="w-5 h-5" />
                </div>
                <div className="font-display font-bold text-xl sm:text-2xl text-[#231B2E] tabular-nums leading-none">
                  {completedCount}/{totalLevels}
                </div>
                <div className="text-xs font-semibold text-[#6B5B7B] mt-1">Solved</div>
              </div>

              <div className="px-2">
                <div className="inline-flex items-center justify-center text-[#F59E0B] mb-1">
                  <Star className="w-5 h-5 fill-[#FFD166]" />
                </div>
                <div className="font-display font-bold text-xl sm:text-2xl text-[#231B2E] tabular-nums leading-none">
                  {totalStars}
                </div>
                <div className="text-xs font-semibold text-[#6B5B7B] mt-1">Stars</div>
              </div>

              <div className="px-2">
                <div className="inline-flex items-center justify-center text-[#E07A00] mb-1">
                  <Coins className="w-5 h-5" />
                </div>
                <div className="font-display font-bold text-xl sm:text-2xl text-[#231B2E] tabular-nums leading-none">
                  {progress.coins}
                </div>
                <div className="text-xs font-semibold text-[#6B5B7B] mt-1">Coins</div>
              </div>
            </div>

            {bestTimeMs !== null && (
              <div className="mt-4 pt-3 border-t-2 border-[#EFE6D5] flex items-center justify-between text-xs font-semibold text-[#574B66]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#3A86FF]" />
                  Fastest Solve Time
                </span>
                <span className="font-display font-bold text-sm text-[#231B2E] tabular-nums">
                  {formatSolveTime(bestTimeMs)}
                </span>
              </div>
            )}
          </div>

          {/* Daily Gift Callout */}
          <div className="cartoon-card rounded-3xl bg-[#FFF4CC] p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#9A5B00]">Daily Login Gift</div>
              <h3 className="font-display font-bold text-lg text-[#231B2E] mt-0.5">
                {dailyAvailable
                  ? 'Free Coins Ready to Claim!'
                  : `Day ${Math.max(1, progress.dailyStreak)} Claimed`}
              </h3>
              <p className="text-xs font-medium text-[#574B66] mt-0.5">
                Collect coins for hints, skips, and star treasure chests.
              </p>
            </div>
            <CartoonButton
              variant={dailyAvailable ? 'primary' : 'neutral'}
              size="sm"
              onClick={() => onNavigate('REWARDS')}
            >
              {dailyAvailable ? 'Open' : 'View'}
            </CartoonButton>
          </div>

          {/* Quick Settings & Offline Info */}
          <div className="cartoon-card rounded-3xl bg-white p-4 sm:p-5 flex items-center justify-between gap-4 mt-auto">
            <div>
              <h3 className="font-display font-bold text-base text-[#231B2E]">Audio &amp; Save</h3>
              <p className="text-xs font-medium text-[#574B66] mt-0.5">
                Sound {progress.settings.soundEnabled ? 'On' : 'Off'} · Music{' '}
                {progress.settings.musicEnabled ? 'On' : 'Off'} · Auto-Saved
              </p>
            </div>
            <CartoonButton
              variant="neutral"
              size="sm"
              onClick={() => onNavigate('SETTINGS')}
              aria-label="Open Settings"
            >
              <Settings className="w-4 h-4" />
              Settings
            </CartoonButton>
          </div>
        </aside>
      </div>
    </div>
  );
};
