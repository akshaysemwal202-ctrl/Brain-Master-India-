import type React from 'react';

export type AppScreen =
  | 'HOME'
  | 'PLAY'
  | 'LEVELS'
  | 'LEADERBOARD'
  | 'FRIENDS'
  | 'PROFILE'
  | 'REWARDS'
  | 'SETTINGS';

export type PuzzleCategory = 'Logic' | 'Hidden Object' | 'Visual Riddle' | 'Touch Trick';

export type AvatarId =
  | 'owl'
  | 'tiger'
  | 'crown'
  | 'rocket'
  | 'peacock'
  | 'cricket'
  | 'chai'
  | 'lotus';

export interface PlayerProfile {
  name: string;
  avatarId: AvatarId;
  joinedAt: string; // YYYY-MM-DD
}

export interface PeriodActivity {
  periodKey: string; // e.g. '2026-W48' or '2026-11'
  levelsSolved: number;
  starsEarned: number;
  bestTimeMs: number | null;
}

export interface ChallengeAttempt {
  playerName: string;
  avatarId: AvatarId;
  stars: number;
  mistakes: number;
  solveTimeMs: number;
  completedAt: string;
}

export interface FriendChallengeRecord {
  code: string;
  levelId: number;
  createdAt: string;
  creatorAttempt: ChallengeAttempt | null;
  opponentAttempt: ChallengeAttempt | null;
}

export interface ActiveChallengeSession {
  code: string;
  levelId: number;
  role: 'CREATOR' | 'OPPONENT';
  playerName: string;
  avatarId: AvatarId;
}

export interface PuzzleLevelProps {
  onWin: (customMessage?: string) => void;
  onWrong: (feedbackMessage?: string) => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
}

export interface ChapterDefinition {
  id: number;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  startLevel: number;
  endLevel: number;
  accentColor: string;
  bgGradient: string;
}

export interface PuzzleLevelDefinition {
  id: number;
  chapterId: number;
  difficulty: number; // 1 to 11+
  isBonus?: boolean;
  title: string;
  category: PuzzleCategory;
  interactionLabel: string;
  question: string;
  hint: string;
  winMessage: string;
  coinReward: number;
  component: React.FC<PuzzleLevelProps>;
}

export interface DailyChallengeDefinition {
  id: string;
  title: string;
  category: PuzzleCategory;
  interactionLabel: string;
  question: string;
  hint: string;
  winMessage: string;
  coinReward: number;
  component: React.FC<PuzzleLevelProps>;
}

export interface LevelProgressRecord {
  completed: boolean;
  stars: number; // 1 to 3
  bestAttempts: number;
  bestTimeMs?: number;
  skipped?: boolean;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  vibrationEnabled: boolean;
}

export interface PlayerProgress {
  coins: number;
  unlockedLevel: number;
  levels: Record<number, LevelProgressRecord>;
  dailyStreak: number;
  lastDailyClaimDate: string | null; // YYYY-MM-DD
  dailyChallengeCompletedDate: string | null; // YYYY-MM-DD
  dailyChallengeStreak: number;
  dailyChallengesSolved: number;
  claimedChests: string[];
  claimedAchievements: string[];
  hintsUsedTotal: number;
  settings: GameSettings;
  profile: PlayerProfile;
  bestSolveTimeMs: number | null;
  weeklyActivity: PeriodActivity;
  monthlyActivity: PeriodActivity;
  friendChallenges: FriendChallengeRecord[];
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  coinReward: number;
  target: number;
  getProgress: (state: PlayerProgress) => number;
}

export interface StarChestDefinition {
  id: string;
  title: string;
  requiredStars: number;
  coinReward: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentText: string;
  unlocked: boolean;
}
