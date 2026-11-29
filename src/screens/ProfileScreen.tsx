import React, { useState } from 'react';
import {
  Award,
  Check,
  Clock,
  CloudOff,
  Coins,
  Flame,
  Lock,
  Pencil,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type { AvatarId, PlayerProfile, PlayerProgress } from '../types/game';
import { PUZZLE_LEVELS } from '../levels/registry';
import {
  ACHIEVEMENTS,
  countCompletedBonusLevels,
  countCompletedLevels,
  countFriendChallengeWins,
  countTotalStars,
  getCurrentPeriodActivity,
  getOverallBestSolveTimeMs,
  getProfileBadges,
} from '../utils/storage';
import {
  formatSolveTime,
  getCurrentMonthKey,
  getCurrentWeekKey,
  getOnlineServiceStatus,
  sanitizePlayerName,
} from '../utils/onlineService';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';
import { AVATAR_OPTIONS, PlayerAvatar } from '../components/PlayerAvatar';

interface ProfileScreenProps {
  progress: PlayerProgress;
  onUpdateProfile: (profile: PlayerProfile) => void;
  onClaimAchievement: (achievementId: string, coins: number) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  progress,
  onUpdateProfile,
  onClaimAchievement,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.profile.name);
  const [savedNotice, setSavedNotice] = useState(false);

  const totalLevels = PUZZLE_LEVELS.length;
  const maxStars = totalLevels * 3;
  const completedCount = countCompletedLevels(progress);
  const totalStars = countTotalStars(progress);
  const bonusCount = countCompletedBonusLevels(progress);
  const bestTimeMs = getOverallBestSolveTimeMs(progress);
  const challengeWins = countFriendChallengeWins(progress);
  const weekly = getCurrentPeriodActivity(progress.weeklyActivity, getCurrentWeekKey());
  const monthly = getCurrentPeriodActivity(progress.monthlyActivity, getCurrentMonthKey());
  const badges = getProfileBadges(progress);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const onlineStatus = getOnlineServiceStatus();

  const handleSaveName = () => {
    const clean = sanitizePlayerName(nameDraft, 'Brain Explorer');
    onUpdateProfile({
      ...progress.profile,
      name: clean,
    });
    setNameDraft(clean);
    setEditingName(false);
    soundEngine.playSuccess();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleSelectAvatar = (avatarId: AvatarId) => {
    soundEngine.playTap();
    onUpdateProfile({
      ...progress.profile,
      avatarId,
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-5 pb-24 lg:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#231B2E] tracking-tight">
            Player Profile
          </h1>
          <p className="text-sm font-medium text-[#574B66] mt-0.5">
            Customize your name and cartoon avatar, view your puzzle records, and collect badges.
          </p>
        </div>
        {savedNotice && (
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166534] bg-[#DCFCE7] border-2 border-[#231B2E] rounded-xl px-3 py-1.5 self-start sm:self-auto animate-pop">
            <Check className="w-4 h-4" />
            Profile Saved
          </div>
        )}
      </div>

      {/* Identity & Avatar Picker Card */}
      <section className="cartoon-card rounded-3xl bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <PlayerAvatar avatarId={progress.profile.avatarId} size="lg" />

          <div className="flex-1 min-w-0">
            {editingName ? (
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  maxLength={24}
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveName();
                  }}
                  aria-label="Player name"
                  className="flex-1 h-11 rounded-xl border-2 border-[#231B2E] bg-[#FFFDF8] px-3.5 text-base font-display font-bold text-[#231B2E] focus:outline-none focus:ring-2 focus:ring-[#FF8C24]"
                />
                <div className="flex gap-2">
                  <CartoonButton variant="success" size="sm" onClick={handleSaveName}>
                    <Check className="w-4 h-4" />
                    Save
                  </CartoonButton>
                  <CartoonButton
                    variant="neutral"
                    size="sm"
                    onClick={() => {
                      setNameDraft(progress.profile.name);
                      setEditingName(false);
                    }}
                  >
                    Cancel
                  </CartoonButton>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#231B2E] truncate">
                  {progress.profile.name}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setNameDraft(progress.profile.name);
                    setEditingName(true);
                  }}
                  aria-label="Edit player name"
                  className="cartoon-btn h-9 px-3 rounded-xl bg-[#FFF4CC] text-xs font-bold text-[#231B2E] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Rename
                </button>
              </div>
            )}

            <p className="text-xs font-semibold text-[#6B5B7B] mt-1.5">
              Playing since {progress.profile.joinedAt} · {unlockedBadgesCount} of {badges.length}{' '}
              Badges Unlocked
            </p>
          </div>
        </div>

        {/* Cartoon Avatar Selector Grid */}
        <div className="pt-4 border-t-2 border-[#EFE6D5]">
          <div className="text-xs font-bold text-[#574B66] mb-3">Choose Your Cartoon Avatar</div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {AVATAR_OPTIONS.map((opt) => {
              const selected = progress.profile.avatarId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectAvatar(opt.id)}
                  className={`rounded-2xl p-2 flex flex-col items-center gap-1.5 border-2 cursor-pointer transition-all ${
                    selected
                      ? 'border-[#231B2E] bg-[#FFF4CC] shadow-[0_3px_0_#231B2E]'
                      : 'border-transparent hover:bg-[#FBF6EC]'
                  }`}
                >
                  <PlayerAvatar avatarId={opt.id} size="sm" />
                  <span className="text-[11px] font-bold text-[#231B2E] text-center leading-tight line-clamp-1">
                    {opt.label.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Stats Dashboard */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="cartoon-card-sm rounded-2xl bg-white p-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E07A00]">
            <Coins className="w-4 h-4" />
            Total Coins
          </div>
          <div className="font-display font-bold text-2xl text-[#231B2E] tabular-nums mt-1">
            {progress.coins}
          </div>
        </div>

        <div className="cartoon-card-sm rounded-2xl bg-white p-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706]">
            <Star className="w-4 h-4 fill-[#FFD166]" />
            Total Stars
          </div>
          <div className="font-display font-bold text-2xl text-[#231B2E] tabular-nums mt-1">
            {totalStars}
            <span className="text-xs font-semibold text-[#6B5B7B]">/{maxStars}</span>
          </div>
        </div>

        <div className="cartoon-card-sm rounded-2xl bg-white p-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F]">
            <Trophy className="w-4 h-4" />
            Completed
          </div>
          <div className="font-display font-bold text-2xl text-[#231B2E] tabular-nums mt-1">
            {completedCount}
            <span className="text-xs font-semibold text-[#6B5B7B]">/{totalLevels}</span>
          </div>
        </div>

        <div className="cartoon-card-sm rounded-2xl bg-white p-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
            <Clock className="w-4 h-4" />
            Best Solve Time
          </div>
          <div className="font-display font-bold text-2xl text-[#231B2E] tabular-nums mt-1">
            {formatSolveTime(bestTimeMs)}
          </div>
        </div>
      </section>

      {/* Secondary Activity Strip */}
      <section className="cartoon-card-sm rounded-2xl bg-[#FFFDF8] p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div>
          <div className="font-display font-bold text-lg text-[#231B2E] tabular-nums">
            {weekly.levelsSolved}
          </div>
          <div className="text-xs font-semibold text-[#6B5B7B]">Solved This Week</div>
        </div>
        <div>
          <div className="font-display font-bold text-lg text-[#231B2E] tabular-nums">
            {monthly.levelsSolved}
          </div>
          <div className="text-xs font-semibold text-[#6B5B7B]">Solved This Month</div>
        </div>
        <div>
          <div className="font-display font-bold text-lg text-[#231B2E] tabular-nums">
            {bonusCount}
          </div>
          <div className="text-xs font-semibold text-[#6B5B7B]">Bonus Levels Won</div>
        </div>
        <div>
          <div className="font-display font-bold text-lg text-[#231B2E] tabular-nums inline-flex items-center gap-1">
            <Flame className="w-4 h-4 text-[#FF8C24]" />
            {progress.dailyChallengeStreak}
            <span className="text-xs font-semibold text-[#6B5B7B]">· {challengeWins}W</span>
          </div>
          <div className="text-xs font-semibold text-[#6B5B7B]">Daily Streak · Duels</div>
        </div>
      </section>

      {/* Badges Showcase */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-xl text-[#231B2E] inline-flex items-center gap-2">
            <Award className="w-5 h-5 text-[#FF8C24]" />
            Badges ({unlockedBadgesCount}/{badges.length})
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border-2 border-[#231B2E] p-3.5 transition-all ${
                badge.unlocked
                  ? `${badge.accentBg} shadow-[0_3px_0_#231B2E]`
                  : 'bg-[#F3F4F6] opacity-75'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                {badge.unlocked ? (
                  <Sparkles className={`w-5 h-5 ${badge.accentText}`} />
                ) : (
                  <Lock className="w-4 h-4 text-[#6B7280]" />
                )}
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-[#574B66]">
                  {badge.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
              <div className="font-display font-bold text-sm text-[#231B2E]">{badge.title}</div>
              <div className="text-xs font-medium text-[#574B66] mt-0.5 leading-snug">
                {badge.subtitle}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Progress List */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-[#231B2E]">
          Achievements &amp; Coin Milestones
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const current = Math.min(ach.target, ach.getProgress(progress));
            const pct = Math.round((current / ach.target) * 100);
            const claimed = progress.claimedAchievements.includes(ach.id);
            const ready = current >= ach.target && !claimed;

            return (
              <div
                key={ach.id}
                className="cartoon-card-sm rounded-2xl bg-white p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-[#231B2E] truncate">
                      {ach.title}
                    </h3>
                    <span className="text-xs font-bold text-[#6B5B7B] tabular-nums shrink-0">
                      {current}/{ach.target}
                    </span>
                  </div>
                  <p className="text-xs text-[#574B66] mt-0.5">{ach.description}</p>
                  <div className="w-full h-2.5 rounded-full bg-[#F1E8D6] border border-[#231B2E] overflow-hidden mt-2">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full bg-[#2EC4B6] transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="shrink-0">
                  {claimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#166534] bg-[#DCFCE7] border-2 border-[#231B2E] rounded-xl px-2.5 py-1.5">
                      <Check className="w-3.5 h-3.5" />
                      Claimed
                    </span>
                  ) : ready ? (
                    <CartoonButton
                      variant="warning"
                      size="sm"
                      onClick={() => {
                        soundEngine.playFanfare();
                        onClaimAchievement(ach.id, ach.coinReward);
                      }}
                    >
                      +{ach.coinReward}
                    </CartoonButton>
                  ) : (
                    <span className="text-xs font-bold text-[#9A5B00] tabular-nums">
                      +{ach.coinReward}c
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Account & Cloud Sync Notice */}
      {!onlineStatus.configured && (
        <section className="cartoon-card-sm rounded-2xl bg-[#F8FAFC] p-4 flex items-start gap-3">
          <CloudOff className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
          <div className="text-xs text-[#3C314B] leading-relaxed">
            <strong className="text-[#231B2E]">Device Save Active:</strong> Your profile, coins, stars, badges, and all 550 levels are saved automatically on this device. Cloud sign-in via Firebase Authentication is currently not configured, so your data stays private and offline.
          </div>
        </section>
      )}
    </div>
  );
};
