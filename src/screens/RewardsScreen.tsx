import React, { useState } from 'react';
import { Calendar, Check, Coins, Gift, Star, Trophy, Play } from 'lucide-react';
import type { PlayerProgress } from '../types/game';
import {
  ACHIEVEMENTS,
  DAILY_REWARDS,
  STAR_CHESTS,
  canClaimDailyReward,
  countTotalStars,
  getTodayDateString,
  isDailyChallengeCompletedToday,
} from '../utils/storage';
import { getDailyChallengeForDate } from '../levels/registry';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';
import { CHEST_IMAGE_URL } from '../components/MascotAvatar';
import { ConfettiBurst } from '../components/ConfettiBurst';

interface RewardsScreenProps {
  progress: PlayerProgress;
  onClaimDaily: (coins: number) => void;
  onClaimChest: (chestId: string, coins: number) => void;
  onClaimAchievement: (achievementId: string, coins: number) => void;
  onPlayDailyChallenge: () => void;
}

export const RewardsScreen: React.FC<RewardsScreenProps> = ({
  progress,
  onClaimDaily,
  onClaimChest,
  onClaimAchievement,
  onPlayDailyChallenge,
}) => {
  const [chestImgError, setChestImgError] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const dailyReady = canClaimDailyReward(progress);
  const currentDayIndex = progress.dailyStreak % DAILY_REWARDS.length;
  const todayReward = DAILY_REWARDS[currentDayIndex];
  const totalStars = countTotalStars(progress);
  const todayChallenge = getDailyChallengeForDate(getTodayDateString());
  const challengeDone = isDailyChallengeCompletedToday(progress);

  const celebrate = (msg: string) => {
    soundEngine.playCoin();
    setToastMsg(msg);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1600);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-4 pb-24 lg:py-8">
      {showConfetti && <ConfettiBurst />}

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#231B2E]">Rewards &amp; Treasure</h1>
          <div className="text-sm font-semibold text-[#574B66] mt-1 tabular-nums">
            {progress.coins} Coins · {totalStars} Stars Collected · Daily Streak {progress.dailyStreak}
          </div>
        </div>

        {toastMsg && (
          <div
            role="status"
            className="px-4 py-2 rounded-2xl bg-[#2EC4B6] border-2 border-[#231B2E] font-display font-bold text-sm text-[#231B2E] animate-pop"
          >
            {toastMsg}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Daily Brain Challenge Highlight Banner */}
        <section className="lg:col-span-12 cartoon-card rounded-3xl bg-[#EBF5FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#1D4ED8]">
              Daily Brain Challenge · Reward +{todayChallenge.coinReward} Coins · Streak: {progress.dailyChallengeStreak}
            </div>
            <h2 className="font-display font-bold text-xl text-[#231B2E] mt-0.5">
              Today’s Riddle: {todayChallenge.title}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#574B66] mt-0.5">
              {challengeDone
                ? 'Awesome work! You solved today’s Daily Brain Challenge. Come back tomorrow for a brand-new riddle!'
                : 'A fresh brain-teaser unlocks every single day — solve it to earn bonus coins!'}
            </p>
          </div>
          <CartoonButton
            variant={challengeDone ? 'neutral' : 'success'}
            size="md"
            onClick={onPlayDailyChallenge}
          >
            <Play className="w-4 h-4 fill-current" />
            {challengeDone ? 'Replay Challenge' : 'Play Daily Challenge'}
          </CartoonButton>
        </section>

        {/* Daily Login Bonus Card */}
        <section className="lg:col-span-7 cartoon-card rounded-3xl bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-[#FF8C24]" />
              <h2 className="font-display font-bold text-xl text-[#231B2E]">Daily Bonus Calendar</h2>
            </div>
            <span className="text-xs font-bold text-[#6B5B7B]">
              {dailyReady ? 'Ready to claim' : 'Come back tomorrow'}
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-5">
            {DAILY_REWARDS.map((item, idx) => {
              const completedInCycle = idx < (progress.dailyStreak % 7);
              const isToday = dailyReady && idx === currentDayIndex;
              return (
                <div
                  key={item.day}
                  className={`rounded-2xl p-2.5 text-center border-2 border-[#231B2E] flex flex-col items-center justify-between min-h-[84px] ${
                    completedInCycle
                      ? 'bg-[#D8F3DC]'
                      : isToday
                      ? 'bg-[#FFF3CC] shadow-[0_3px_0_#231B2E]'
                      : 'bg-[#F8F5EE]'
                  }`}
                >
                  <span className="text-[11px] font-bold text-[#574B66]">{item.label}</span>
                  {completedInCycle ? (
                    <Check className="w-5 h-5 text-[#2D6A4F]" />
                  ) : (
                    <Coins className="w-5 h-5 text-[#E07A00]" />
                  )}
                  <span className="font-display font-bold text-sm text-[#231B2E] tabular-nums">
                    +{item.coins}
                  </span>
                </div>
              );
            })}
          </div>

          <CartoonButton
            variant={dailyReady ? 'primary' : 'neutral'}
            size="lg"
            fullWidth
            disabled={!dailyReady}
            onClick={() => {
              if (!dailyReady) return;
              onClaimDaily(todayReward.coins);
              celebrate(`+${todayReward.coins} Daily Bonus Coins Claimed!`);
            }}
          >
            <Gift className="w-5 h-5" />
            {dailyReady
              ? `Claim ${todayReward.label} Reward (+${todayReward.coins} Coins)`
              : 'Today’s Daily Reward Claimed'}
          </CartoonButton>
        </section>

        {/* Star Treasure Chests */}
        <section className="lg:col-span-5 cartoon-card rounded-3xl bg-[#FFF9ED] p-5 sm:p-6">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#231B2E] bg-[#FFF4CC] shrink-0 flex items-center justify-center">
              {!chestImgError ? (
                <img
                  src={CHEST_IMAGE_URL}
                  alt="Golden treasure chest overflowing with coins and stars"
                  referrerPolicy="no-referrer"
                  onError={() => setChestImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Gift className="w-8 h-8 text-[#FF8C24]" />
              )}
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-[#231B2E]">Star Chests</h2>
              <p className="text-xs font-semibold text-[#574B66] mt-0.5 tabular-nums">
                {totalStars} stars earned · Open chests as you climb!
              </p>
            </div>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {STAR_CHESTS.map((chest) => {
              const claimed = progress.claimedChests.includes(chest.id);
              const unlocked = totalStars >= chest.requiredStars;
              return (
                <div
                  key={chest.id}
                  className="flex items-center justify-between gap-3 py-2.5 border-t border-[#E8DEC8] first:border-t-0"
                >
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#231B2E] truncate">
                      {chest.title}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B5B7B] tabular-nums">
                      <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#FFD166]" />
                      <span>
                        {Math.min(totalStars, chest.requiredStars)}/{chest.requiredStars} Stars
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>+{chest.coinReward} Coins</span>
                    </div>
                  </div>

                  {claimed ? (
                    <span className="text-xs font-bold text-[#2D6A4F] whitespace-nowrap">Opened</span>
                  ) : (
                    <CartoonButton
                      variant={unlocked ? 'success' : 'neutral'}
                      size="sm"
                      disabled={!unlocked}
                      onClick={() => {
                        onClaimChest(chest.id, chest.coinReward);
                        celebrate(`Opened ${chest.title}! +${chest.coinReward} Coins!`);
                      }}
                    >
                      {unlocked ? 'Open' : 'Locked'}
                    </CartoonButton>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Achievements List */}
        <section className="lg:col-span-12 cartoon-card rounded-3xl bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <Trophy className="w-5 h-5 text-[#F59E0B]" />
            <h2 className="font-display font-bold text-xl text-[#231B2E]">Milestone Achievements</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((ach) => {
              const current = Math.min(ach.target, ach.getProgress(progress));
              const pct = Math.round((current / ach.target) * 100);
              const claimed = progress.claimedAchievements.includes(ach.id);
              const ready = current >= ach.target && !claimed;

              return (
                <div
                  key={ach.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FBF8F1] border-2 border-[#231B2E]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-bold text-base text-[#231B2E]">{ach.title}</div>
                    <p className="text-xs font-medium text-[#574B66] mt-0.5">{ach.description}</p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="flex-1 h-2.5 rounded-full bg-[#E5DEC9] border border-[#231B2E] overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full bg-[#FF8C24] transition-all duration-300"
                        />
                      </div>
                      <span className="text-xs font-bold text-[#231B2E] tabular-nums">
                        {current}/{ach.target}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {claimed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2D6A4F]">
                        <Check className="w-4 h-4" />
                        Claimed
                      </span>
                    ) : (
                      <CartoonButton
                        variant={ready ? 'warning' : 'neutral'}
                        size="sm"
                        disabled={!ready}
                        onClick={() => {
                          onClaimAchievement(ach.id, ach.coinReward);
                          celebrate(`Achievement Unlocked: ${ach.title}! +${ach.coinReward} Coins!`);
                        }}
                      >
                        +{ach.coinReward}
                      </CartoonButton>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
