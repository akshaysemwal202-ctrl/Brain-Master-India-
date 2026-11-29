import type {
  AchievementDefinition,
  BadgeDefinition,
  PeriodActivity,
  PlayerProgress,
  StarChestDefinition,
} from '../types/game';
import {
  determineChallengeWinner,
  getCurrentMonthKey,
  getCurrentWeekKey,
  sanitizePlayerName,
} from './onlineService';

const STORAGE_KEY = 'brain_master_india_save_v1';

export const HINT_COST = 25;
export const SKIP_COST = 50;

export const DAILY_REWARDS = [
  { day: 1, coins: 30, label: 'Day 1' },
  { day: 2, coins: 45, label: 'Day 2' },
  { day: 3, coins: 60, label: 'Day 3' },
  { day: 4, coins: 75, label: 'Day 4' },
  { day: 5, coins: 90, label: 'Day 5' },
  { day: 6, coins: 110, label: 'Day 6' },
  { day: 7, coins: 175, label: 'Day 7' },
];

export const STAR_CHESTS: StarChestDefinition[] = [
  { id: 'chest_10', title: 'Bronze Brain Chest', requiredStars: 10, coinReward: 60 },
  { id: 'chest_25', title: 'Silver Riddle Chest', requiredStars: 25, coinReward: 120 },
  { id: 'chest_45', title: 'Gold Genius Chest', requiredStars: 45, coinReward: 200 },
  { id: 'chest_60', title: 'Royal Chapter Chest', requiredStars: 60, coinReward: 300 },
  { id: 'chest_150', title: 'Emerald Master Chest', requiredStars: 150, coinReward: 450 },
  { id: 'chest_350', title: 'Sapphire Legend Chest', requiredStars: 350, coinReward: 650 },
  { id: 'chest_750', title: 'Diamond Sage Chest', requiredStars: 750, coinReward: 1000 },
  { id: 'chest_1500', title: 'Grandmaster Citadel Chest', requiredStars: 1500, coinReward: 2000 },
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first_solve',
    title: 'First Spark',
    description: 'Solve your very first puzzle level.',
    coinReward: 30,
    target: 1,
    getProgress: (state) => countCompletedLevels(state),
  },
  {
    id: 'five_solves',
    title: 'Quick Thinker',
    description: 'Complete 5 different puzzle levels.',
    coinReward: 50,
    target: 5,
    getProgress: (state) => countCompletedLevels(state),
  },
  {
    id: 'ten_solves',
    title: 'Clever Explorer',
    description: 'Complete 10 different puzzle levels.',
    coinReward: 80,
    target: 10,
    getProgress: (state) => countCompletedLevels(state),
  },
  {
    id: 'daily_challenger',
    title: 'Daily Challenger',
    description: 'Complete your first Daily Brain Challenge.',
    coinReward: 75,
    target: 1,
    getProgress: (state) => state.dailyChallengesSolved || 0,
  },
  {
    id: 'perfect_five',
    title: 'Triple Star Ace',
    description: 'Earn 3 stars on 5 puzzle levels.',
    coinReward: 75,
    target: 5,
    getProgress: (state) =>
      Object.values(state.levels).filter((l) => l.completed && l.stars === 3).length,
  },
  {
    id: 'bonus_hunter',
    title: 'Bonus Treasure Hunter',
    description: 'Beat 5 Special Bonus levels (every 10th level).',
    coinReward: 120,
    target: 5,
    getProgress: (state) => countCompletedBonusLevels(state),
  },
  {
    id: 'chapter_one',
    title: 'Chapter 1 Conqueror',
    description: 'Complete 50 puzzle levels.',
    coinReward: 180,
    target: 50,
    getProgress: (state) => countCompletedLevels(state),
  },
  {
    id: 'century_genius',
    title: 'Century Genius',
    description: 'Complete 100 puzzle levels.',
    coinReward: 300,
    target: 100,
    getProgress: (state) => countCompletedLevels(state),
  },
  {
    id: 'quarter_thousand',
    title: 'Riddle Veteran',
    description: 'Complete 250 puzzle levels.',
    coinReward: 500,
    target: 250,
    getProgress: (state) => countCompletedLevels(state),
  },
  {
    id: 'all_five_hundred',
    title: 'Grand Brain Master',
    description: 'Complete 500+ puzzle levels across India.',
    coinReward: 1000,
    target: 500,
    getProgress: (state) => countCompletedLevels(state),
  },
];

function createFreshPeriodActivity(periodKey: string): PeriodActivity {
  return {
    periodKey,
    levelsSolved: 0,
    starsEarned: 0,
    bestTimeMs: null,
  };
}

export function createInitialProgress(): PlayerProgress {
  return {
    coins: 100,
    unlockedLevel: 1,
    levels: {},
    dailyStreak: 0,
    lastDailyClaimDate: null,
    dailyChallengeCompletedDate: null,
    dailyChallengeStreak: 0,
    dailyChallengesSolved: 0,
    claimedChests: [],
    claimedAchievements: [],
    hintsUsedTotal: 0,
    settings: {
      soundEnabled: true,
      musicEnabled: false,
      vibrationEnabled: true,
    },
    profile: {
      name: 'Brain Explorer',
      avatarId: 'owl',
      joinedAt: getTodayDateString(),
    },
    bestSolveTimeMs: null,
    weeklyActivity: createFreshPeriodActivity(getCurrentWeekKey()),
    monthlyActivity: createFreshPeriodActivity(getCurrentMonthKey()),
    friendChallenges: [],
  };
}

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const initial = createInitialProgress();
    const currentWeek = getCurrentWeekKey();
    const currentMonth = getCurrentMonthKey();

    const weeklyActivity =
      parsed.weeklyActivity && parsed.weeklyActivity.periodKey === currentWeek
        ? parsed.weeklyActivity
        : createFreshPeriodActivity(currentWeek);

    const monthlyActivity =
      parsed.monthlyActivity && parsed.monthlyActivity.periodKey === currentMonth
        ? parsed.monthlyActivity
        : createFreshPeriodActivity(currentMonth);

    return {
      ...initial,
      ...parsed,
      levels: parsed.levels || {},
      dailyChallengeCompletedDate: parsed.dailyChallengeCompletedDate ?? null,
      dailyChallengeStreak: parsed.dailyChallengeStreak ?? 0,
      dailyChallengesSolved: parsed.dailyChallengesSolved ?? 0,
      claimedChests: Array.isArray(parsed.claimedChests) ? parsed.claimedChests : [],
      claimedAchievements: Array.isArray(parsed.claimedAchievements) ? parsed.claimedAchievements : [],
      settings: {
        ...initial.settings,
        ...(parsed.settings || {}),
      },
      profile: {
        name: sanitizePlayerName(parsed.profile?.name || initial.profile.name),
        avatarId: parsed.profile?.avatarId || initial.profile.avatarId,
        joinedAt: parsed.profile?.joinedAt || initial.profile.joinedAt,
      },
      bestSolveTimeMs:
        typeof parsed.bestSolveTimeMs === 'number' && parsed.bestSolveTimeMs > 0
          ? parsed.bestSolveTimeMs
          : null,
      weeklyActivity,
      monthlyActivity,
      friendChallenges: Array.isArray(parsed.friendChallenges) ? parsed.friendChallenges : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgressStorage(): PlayerProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh);
  return fresh;
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function canClaimDailyReward(progress: PlayerProgress): boolean {
  return progress.lastDailyClaimDate !== getTodayDateString();
}

export function isDailyChallengeCompletedToday(progress: PlayerProgress): boolean {
  return progress.dailyChallengeCompletedDate === getTodayDateString();
}

export function countTotalStars(progress: PlayerProgress): number {
  return Object.values(progress.levels).reduce((sum, rec) => sum + (rec.stars || 0), 0);
}

export function countCompletedLevels(progress: PlayerProgress): number {
  return Object.values(progress.levels).filter((rec) => rec.completed).length;
}

export function countCompletedBonusLevels(progress: PlayerProgress): number {
  return Object.entries(progress.levels).filter(
    ([id, rec]) => rec.completed && Number(id) % 10 === 0
  ).length;
}

export function getOverallBestSolveTimeMs(progress: PlayerProgress): number | null {
  let best = progress.bestSolveTimeMs;
  for (const rec of Object.values(progress.levels)) {
    if (rec.completed && typeof rec.bestTimeMs === 'number' && rec.bestTimeMs > 0) {
      best = best === null ? rec.bestTimeMs : Math.min(best, rec.bestTimeMs);
    }
  }
  return best;
}

export function getCurrentPeriodActivity(
  activity: PeriodActivity,
  expectedPeriodKey: string
): PeriodActivity {
  if (activity.periodKey === expectedPeriodKey) {
    return activity;
  }
  return createFreshPeriodActivity(expectedPeriodKey);
}

export function updatePeriodActivityOnSolve(
  activity: PeriodActivity,
  expectedPeriodKey: string,
  starsGained: number,
  isNewLevelCompletion: boolean,
  solveTimeMs: number
): PeriodActivity {
  const base = getCurrentPeriodActivity(activity, expectedPeriodKey);
  const validTime = Math.max(500, Math.round(solveTimeMs));
  return {
    periodKey: expectedPeriodKey,
    levelsSolved: base.levelsSolved + (isNewLevelCompletion ? 1 : 0),
    starsEarned: base.starsEarned + Math.max(0, starsGained),
    bestTimeMs: base.bestTimeMs === null ? validTime : Math.min(base.bestTimeMs, validTime),
  };
}

export function countFriendChallengeWins(progress: PlayerProgress): number {
  let wins = 0;
  const myName = progress.profile.name.trim().toLowerCase();
  for (const ch of progress.friendChallenges) {
    if (ch.creatorAttempt && ch.opponentAttempt) {
      const result = determineChallengeWinner(ch.creatorAttempt, ch.opponentAttempt);
      if (
        (result === 'CREATOR' && ch.creatorAttempt.playerName.trim().toLowerCase() === myName) ||
        (result === 'OPPONENT' && ch.opponentAttempt.playerName.trim().toLowerCase() === myName)
      ) {
        wins++;
      }
    }
  }
  return wins;
}

export function getProfileBadges(progress: PlayerProgress): BadgeDefinition[] {
  const completed = countCompletedLevels(progress);
  const stars = countTotalStars(progress);
  const bonusSolved = countCompletedBonusLevels(progress);
  const bestTime = getOverallBestSolveTimeMs(progress);
  const challengeWins = countFriendChallengeWins(progress);

  return [
    {
      id: 'badge_spark',
      title: 'First Victory',
      subtitle: 'Solve your first puzzle',
      accentBg: 'bg-[#FFF3CC]',
      accentText: 'text-[#9A5B00]',
      unlocked: completed >= 1,
    },
    {
      id: 'badge_speed',
      title: 'Lightning Mind',
      subtitle: 'Solve a puzzle in under 8s',
      accentBg: 'bg-[#E0F2FE]',
      accentText: 'text-[#0369A1]',
      unlocked: bestTime !== null && bestTime <= 8000,
    },
    {
      id: 'badge_stars',
      title: 'Star Collector',
      subtitle: 'Earn 30 or more stars',
      accentBg: 'bg-[#FEF3C7]',
      accentText: 'text-[#B45309]',
      unlocked: stars >= 30,
    },
    {
      id: 'badge_bonus',
      title: 'Bonus Raider',
      subtitle: 'Clear 3 Special Bonus stages',
      accentBg: 'bg-[#FCE7F3]',
      accentText: 'text-[#9D174D]',
      unlocked: bonusSolved >= 3,
    },
    {
      id: 'badge_daily',
      title: 'Daily Thinker',
      subtitle: 'Solve a Daily Brain Challenge',
      accentBg: 'bg-[#DCFCE7]',
      accentText: 'text-[#166534]',
      unlocked: progress.dailyChallengesSolved >= 1,
    },
    {
      id: 'badge_friend',
      title: 'Duel Champion',
      subtitle: 'Win a Friends Challenge',
      accentBg: 'bg-[#F3E8FF]',
      accentText: 'text-[#6B21A8]',
      unlocked: challengeWins >= 1,
    },
    {
      id: 'badge_chapter',
      title: 'Chapter Hero',
      subtitle: 'Complete 50 puzzle levels',
      accentBg: 'bg-[#FFEDD5]',
      accentText: 'text-[#9A3412]',
      unlocked: completed >= 50,
    },
    {
      id: 'badge_master',
      title: 'Brain Legend',
      subtitle: 'Complete 250+ puzzle levels',
      accentBg: 'bg-[#E0E7FF]',
      accentText: 'text-[#3730A3]',
      unlocked: completed >= 250,
    },
  ];
}
