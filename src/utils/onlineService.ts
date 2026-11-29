import type { AvatarId, ChallengeAttempt, FriendChallengeRecord } from '../types/game';
import { PUZZLE_LEVELS } from '../levels/registry';

export interface OnlineServiceStatus {
  configured: boolean;
  providerName: string;
  headline: string;
  detail: string;
}

const VALID_AVATARS: AvatarId[] = [
  'owl',
  'tiger',
  'crown',
  'rocket',
  'peacock',
  'cricket',
  'chai',
  'lotus',
];

const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

/**
 * Checks whether online multiplayer / leaderboard cloud services are configured.
 * Never exposes private keys or fabricates online connection state.
 */
export function getOnlineServiceStatus(): OnlineServiceStatus {
  return {
    configured: false,
    providerName: 'Firebase Authentication & Firestore',
    headline: 'Online Services Not Configured',
    detail:
      'Live Global, Weekly, and Monthly leaderboards and real-time cross-device cloud sync require Firebase Authentication and Firestore setup. Your offline game, 550 levels, profile, and local Friends Challenges work normally without any fake rankings.',
  };
}

export function sanitizePlayerName(raw: string, fallback = 'Brain Explorer'): string {
  const cleaned = raw
    .replace(/[^A-Za-z0-9 _.-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
  return cleaned.length >= 2 ? cleaned : fallback;
}

export function formatSolveTime(ms: number | null | undefined): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms) || ms <= 0) {
    return '--';
  }
  const totalSeconds = ms / 1000;
  if (totalSeconds < 60) {
    return `${totalSeconds.toFixed(1)}s`;
  }
  const mins = Math.floor(totalSeconds / 60);
  const secs = (totalSeconds % 60).toFixed(1).padStart(4, '0');
  return `${mins}m ${secs}s`;
}

export function formatHudClock(ms: number): string {
  const safeSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getCurrentWeekKey(date = new Date()): string {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${temp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function getCurrentMonthKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

/**
 * Generates a unique, readable invitation code tied to a specific puzzle level.
 * Format: BMI-042-7K9Q
 */
export function generateChallengeCode(levelId: number): string {
  const safeId = Math.max(1, Math.min(levelId, PUZZLE_LEVELS.length));
  const levelStr = String(safeId).padStart(3, '0');
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    const idx = Math.floor(Math.random() * CODE_ALPHABET.length);
    suffix += CODE_ALPHABET[idx];
  }
  return `BMI-${levelStr}-${suffix}`;
}

/**
 * Encodes a challenge with the creator's real attempt into a shareable Result Invite Code
 * so a friend on another device can paste it, solve the exact same puzzle, and compare real scores.
 * Format: BMI-042-7K9Q#3-8420-0-owl-Aarav
 */
export function buildShareableCode(challenge: FriendChallengeRecord): string {
  if (!challenge.creatorAttempt) {
    return challenge.code;
  }
  const a = challenge.creatorAttempt;
  const safeName = encodeURIComponent(sanitizePlayerName(a.playerName, 'Player'));
  return `${challenge.code}#${a.stars}-${Math.round(a.solveTimeMs)}-${a.mistakes}-${a.avatarId}-${safeName}`;
}

export interface ParsedChallengeCode {
  valid: boolean;
  error?: string;
  code?: string;
  levelId?: number;
  creatorAttempt?: ChallengeAttempt;
}

/**
 * Parses either a plain Invitation Code (BMI-042-7K9Q)
 * or a Result Invite Code (BMI-042-7K9Q#3-8420-0-owl-Aarav).
 */
export function parseChallengeCode(rawInput: string): ParsedChallengeCode {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an invitation code.' };
  }

  // Extract token even if the user pasted a whole chat invite message
  const match = trimmed.match(/BMI-(\d{3})-([A-Z0-9]{4})(?:#([1-3])-(\d{3,7})-(\d{1,3})-([a-z]+)-([^\s]+))?/i);
  if (!match) {
    return {
      valid: false,
      error: 'Invalid code format. Use a code like BMI-012-7K9Q.',
    };
  }

  const levelNum = Number(match[1]);
  const suffix = match[2].toUpperCase();
  if (!Number.isInteger(levelNum) || levelNum < 1 || levelNum > PUZZLE_LEVELS.length) {
    return {
      valid: false,
      error: `Puzzle level must be between 1 and ${PUZZLE_LEVELS.length}.`,
    };
  }

  const baseCode = `BMI-${String(levelNum).padStart(3, '0')}-${suffix}`;

  if (match[3] && match[4] && match[5] && match[6] && match[7]) {
    const stars = Math.max(1, Math.min(3, Number(match[3])));
    const solveTimeMs = Math.max(500, Math.min(3600000, Number(match[4])));
    const mistakes = Math.max(0, Math.min(999, Number(match[5])));
    const avatarRaw = match[6].toLowerCase() as AvatarId;
    const avatarId: AvatarId = VALID_AVATARS.includes(avatarRaw) ? avatarRaw : 'owl';
    let decodedName = 'Challenger';
    try {
      decodedName = sanitizePlayerName(decodeURIComponent(match[7]), 'Challenger');
    } catch {
      decodedName = sanitizePlayerName(match[7], 'Challenger');
    }

    return {
      valid: true,
      code: baseCode,
      levelId: levelNum,
      creatorAttempt: {
        playerName: decodedName,
        avatarId,
        stars,
        mistakes,
        solveTimeMs,
        completedAt: new Date().toISOString(),
      },
    };
  }

  return {
    valid: true,
    code: baseCode,
    levelId: levelNum,
  };
}

export function determineChallengeWinner(
  creator: ChallengeAttempt,
  opponent: ChallengeAttempt
): 'CREATOR' | 'OPPONENT' | 'TIE' {
  if (creator.stars !== opponent.stars) {
    return creator.stars > opponent.stars ? 'CREATOR' : 'OPPONENT';
  }
  if (creator.solveTimeMs !== opponent.solveTimeMs) {
    return creator.solveTimeMs < opponent.solveTimeMs ? 'CREATOR' : 'OPPONENT';
  }
  if (creator.mistakes !== opponent.mistakes) {
    return creator.mistakes < opponent.mistakes ? 'CREATOR' : 'OPPONENT';
  }
  return 'TIE';
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export async function shareChallengeInvite(
  title: string,
  message: string
): Promise<'shared' | 'copied' | 'failed'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text: message });
      return 'shared';
    } catch {
      // User cancelled or share unavailable in iframe — fall back to clipboard copy
    }
  }
  const copied = await copyTextSafely(message);
  return copied ? 'copied' : 'failed';
}
