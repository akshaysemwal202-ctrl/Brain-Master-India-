import React, { useState } from 'react';
import {
  Trophy,
  Star,
  Clock,
  ShieldCheck,
  CloudOff,
  ChevronDown,
  ChevronUp,
  Users,
  Play,
  Pencil,
  Calendar,
  Globe2,
} from 'lucide-react';
import type { AppScreen, PlayerProgress } from '../types/game';
import { PUZZLE_LEVELS } from '../levels/registry';
import {
  countCompletedLevels,
  countTotalStars,
  getCurrentPeriodActivity,
  getOverallBestSolveTimeMs,
} from '../utils/storage';
import {
  formatSolveTime,
  getCurrentMonthKey,
  getCurrentWeekKey,
  getOnlineServiceStatus,
} from '../utils/onlineService';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';
import { PlayerAvatar } from '../components/PlayerAvatar';

interface LeaderboardScreenProps {
  progress: PlayerProgress;
  onNavigate: (screen: AppScreen) => void;
  onPlayNext: () => void;
}

type RankingPeriod = 'GLOBAL' | 'WEEKLY' | 'MONTHLY';
type RankingMetric = 'LEVELS' | 'STARS' | 'TIME';

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({
  progress,
  onNavigate,
  onPlayNext,
}) => {
  const [period, setPeriod] = useState<RankingPeriod>('GLOBAL');
  const [metric, setMetric] = useState<RankingMetric>('LEVELS');
  const [showSetupDetails, setShowSetupDetails] = useState(false);

  const onlineStatus = getOnlineServiceStatus();
  const totalLevels = PUZZLE_LEVELS.length;
  const globalCompleted = countCompletedLevels(progress);
  const globalStars = countTotalStars(progress);
  const globalBestTime = getOverallBestSolveTimeMs(progress);

  const weekKey = getCurrentWeekKey();
  const monthKey = getCurrentMonthKey();
  const weekly = getCurrentPeriodActivity(progress.weeklyActivity, weekKey);
  const monthly = getCurrentPeriodActivity(progress.monthlyActivity, monthKey);

  const activeStats =
    period === 'GLOBAL'
      ? {
          label: 'All-Time Record',
          levels: globalCompleted,
          stars: globalStars,
          bestTimeMs: globalBestTime,
        }
      : period === 'WEEKLY'
      ? {
          label: `Week ${weekKey}`,
          levels: weekly.levelsSolved,
          stars: weekly.starsEarned,
          bestTimeMs: weekly.bestTimeMs,
        }
      : {
          label: `Month ${monthKey}`,
          levels: monthly.levelsSolved,
          stars: monthly.starsEarned,
          bestTimeMs: monthly.bestTimeMs,
        };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-5 pb-24 lg:py-8 space-y-5">
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#231B2E] tracking-tight">
            Online Leaderboard
          </h1>
          <p className="text-sm font-medium text-[#574B66] mt-0.5">
            Track Global, Weekly, and Monthly rankings across levels, stars, and fastest solve time.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9A5B00] bg-[#FFF4CC] border-2 border-[#231B2E] rounded-xl px-3 py-2 self-start sm:self-auto">
          <CloudOff className="w-4 h-4 shrink-0" />
          <span>Offline Mode · Cloud Not Configured</span>
        </div>
      </div>

      {/* Period & Metric Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          role="tablist"
          aria-label="Ranking time period"
          className="cartoon-card-sm rounded-2xl bg-white p-1.5 grid grid-cols-3 gap-1.5"
        >
          {(
            [
              { id: 'GLOBAL', label: 'Global', icon: <Globe2 className="w-4 h-4" /> },
              { id: 'WEEKLY', label: 'Weekly', icon: <Calendar className="w-4 h-4" /> },
              { id: 'MONTHLY', label: 'Monthly', icon: <Trophy className="w-4 h-4" /> },
            ] as const
          ).map((tab) => {
            const active = period === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  soundEngine.playTap();
                  setPeriod(tab.id);
                }}
                className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#FF8C24] text-[#231B2E] border-2 border-[#231B2E]'
                    : 'text-[#574B66] hover:bg-[#FBF6EC]'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Ranking sort category"
          className="cartoon-card-sm rounded-2xl bg-white p-1.5 grid grid-cols-3 gap-1.5"
        >
          {(
            [
              { id: 'LEVELS', label: 'Levels', icon: <Trophy className="w-4 h-4" /> },
              { id: 'STARS', label: 'Stars', icon: <Star className="w-4 h-4" /> },
              { id: 'TIME', label: 'Best Time', icon: <Clock className="w-4 h-4" /> },
            ] as const
          ).map((m) => {
            const active = metric === m.id;
            return (
              <button
                key={m.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  soundEngine.playTap();
                  setMetric(m.id);
                }}
                className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#3A86FF] text-white border-2 border-[#231B2E]'
                    : 'text-[#574B66] hover:bg-[#FBF6EC]'
                }`}
              >
                {m.icon}
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Player's Verified Local Stats Card */}
      <section className="cartoon-card rounded-3xl bg-white p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#EFE6D5]">
          <div className="flex items-center gap-3.5 min-w-0">
            <PlayerAvatar avatarId={progress.profile.avatarId} size="md" />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#D97706]">
                Your Verified Device Record · {activeStats.label}
              </div>
              <h2 className="font-display font-bold text-xl text-[#231B2E] truncate">
                {progress.profile.name}
              </h2>
              <p className="text-xs font-semibold text-[#6B5B7B] mt-0.5">
                Sorting by{' '}
                {metric === 'LEVELS'
                  ? 'Total Levels Completed'
                  : metric === 'STARS'
                  ? 'Total Stars Earned'
                  : 'Fastest Puzzle-Solving Time'}
              </p>
            </div>
          </div>

          <CartoonButton
            variant="neutral"
            size="sm"
            onClick={() => onNavigate('PROFILE')}
          >
            <Pencil className="w-4 h-4" />
            Edit Profile
          </CartoonButton>
        </div>

        <div className="grid grid-cols-3 divide-x-2 divide-[#EFE6D5] pt-4 text-center">
          <div className={`px-2 rounded-xl py-1 ${metric === 'LEVELS' ? 'bg-[#FFF4E5]' : ''}`}>
            <div className="inline-flex items-center justify-center text-[#FF8C24] mb-1">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="font-display font-bold text-xl sm:text-2xl text-[#231B2E] tabular-nums leading-none">
              {activeStats.levels}
              {period === 'GLOBAL' && (
                <span className="text-xs font-semibold text-[#6B5B7B]">/{totalLevels}</span>
              )}
            </div>
            <div className="text-xs font-semibold text-[#6B5B7B] mt-1">
              {period === 'GLOBAL' ? 'Levels Solved' : 'Solved'}
            </div>
          </div>

          <div className={`px-2 rounded-xl py-1 ${metric === 'STARS' ? 'bg-[#FFF9DB]' : ''}`}>
            <div className="inline-flex items-center justify-center text-[#F59E0B] mb-1">
              <Star className="w-5 h-5 fill-[#FFD166]" />
            </div>
            <div className="font-display font-bold text-xl sm:text-2xl text-[#231B2E] tabular-nums leading-none">
              {activeStats.stars}
            </div>
            <div className="text-xs font-semibold text-[#6B5B7B] mt-1">Total Stars</div>
          </div>

          <div className={`px-2 rounded-xl py-1 ${metric === 'TIME' ? 'bg-[#EBF5FF]' : ''}`}>
            <div className="inline-flex items-center justify-center text-[#3A86FF] mb-1">
              <Clock className="w-5 h-5" />
            </div>
            <div className="font-display font-bold text-xl sm:text-2xl text-[#231B2E] tabular-nums leading-none">
              {formatSolveTime(activeStats.bestTimeMs)}
            </div>
            <div className="text-xs font-semibold text-[#6B5B7B] mt-1">Best Time</div>
          </div>
        </div>
      </section>

      {/* Honest Online Setup Notice (Zero Fake Rankings) */}
      {!onlineStatus.configured && (
        <section className="cartoon-card rounded-3xl bg-[#F8FAFC] p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2 text-[#1D4ED8] font-display font-bold text-lg">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>{onlineStatus.headline}</span>
              </div>
              <p className="text-sm text-[#3C314B] leading-relaxed">
                {onlineStatus.detail}
              </p>
              <p className="text-xs font-semibold text-[#574B66]">
                We never display fake players or simulated scores. Once {onlineStatus.providerName} is connected, real player scores for{' '}
                <strong>{period === 'GLOBAL' ? 'Global' : period === 'WEEKLY' ? 'Weekly' : 'Monthly'}</strong>{' '}
                rankings will appear here automatically.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
              <CartoonButton variant="primary" size="md" onClick={onPlayNext}>
                <Play className="w-4 h-4 fill-current" />
                Improve Your Record
              </CartoonButton>
              <CartoonButton
                variant="secondary"
                size="md"
                onClick={() => onNavigate('FRIENDS')}
              >
                <Users className="w-4 h-4" />
                Friends Challenge
              </CartoonButton>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t-2 border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setShowSetupDetails((prev) => !prev);
              }}
              className="w-full flex items-center justify-between text-left font-display font-bold text-sm text-[#231B2E] cursor-pointer py-1"
            >
              <span>Secure Online Multiplayer &amp; Leaderboard Setup Guide</span>
              {showSetupDetails ? (
                <ChevronUp className="w-5 h-5 text-[#574B66]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#574B66]" />
              )}
            </button>

            {showSetupDetails && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3C314B]">
                <div className="rounded-2xl bg-white border-2 border-[#231B2E] p-3.5">
                  <div className="font-display font-bold text-sm text-[#231B2E] mb-1">
                    1. Firebase Authentication
                  </div>
                  <p className="leading-relaxed">
                    Enables secure player sign-in so every leaderboard rank and friend duel belongs to a verified player account.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border-2 border-[#231B2E] p-3.5">
                  <div className="font-display font-bold text-sm text-[#231B2E] mb-1">
                    2. Cloud Firestore Collections
                  </div>
                  <p className="leading-relaxed">
                    Stores real global, weekly ({weekKey}), and monthly ({monthKey}) leaderboards alongside live Friends Challenge rooms.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border-2 border-[#231B2E] p-3.5">
                  <div className="font-display font-bold text-sm text-[#231B2E] mb-1">
                    3. Strict Security Rules
                  </div>
                  <p className="leading-relaxed">
                    Players can only write their own verified profile and score records, preventing tampered rankings or unauthorized edits.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border-2 border-[#231B2E] p-3.5">
                  <div className="font-display font-bold text-sm text-[#231B2E] mb-1">
                    4. Zero Exposed Private Keys
                  </div>
                  <p className="leading-relaxed">
                    Private service keys are never bundled into the mobile app. Enable Firebase provisioning anytime to switch from offline to live sync.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
