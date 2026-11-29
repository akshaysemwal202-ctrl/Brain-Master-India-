/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Home,
  Grid2x2,
  Gift,
  Settings,
  Play,
  Coins,
  Trophy,
  Users,
  UserCircle2,
  Download,
} from 'lucide-react';
import type {
  ActiveChallengeSession,
  AppScreen,
  ChallengeAttempt,
  FriendChallengeRecord,
  GameSettings,
  PlayerProfile,
  PlayerProgress,
} from './types/game';
import { PUZZLE_LEVELS } from './levels/registry';
import {
  canClaimDailyReward,
  getTodayDateString,
  loadProgress,
  resetProgressStorage,
  saveProgress,
  updatePeriodActivityOnSolve,
} from './utils/storage';
import { getCurrentMonthKey, getCurrentWeekKey } from './utils/onlineService';
import { soundEngine } from './utils/sound';
import { HomeScreen } from './screens/HomeScreen';
import { LevelSelectScreen } from './screens/LevelSelectScreen';
import { GamePlayScreen } from './screens/GamePlayScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { LeaderboardScreen } from './screens/LeaderboardScreen';
import { FriendsChallengeScreen } from './screens/FriendsChallengeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { GameLogo } from './components/GameLogo';
import { LoadingScreen } from './components/LoadingScreen';
import { usePWAInstall } from './hooks/usePWAInstall';

export default function App() {
  const [showLoading, setShowLoading] = useState(true);
  const { isInstallable, isInstalled, installGame } = usePWAInstall();
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [screen, setScreen] = useState<AppScreen>('HOME');
  const [playMode, setPlayMode] = useState<'LEVEL' | 'DAILY' | 'CHALLENGE'>('LEVEL');
  const [activeChallengeSession, setActiveChallengeSession] =
    useState<ActiveChallengeSession | null>(null);
  const [activeLevelId, setActiveLevelId] = useState<number>(() =>
    Math.min(loadProgress().unlockedLevel, PUZZLE_LEVELS.length)
  );

  // Sync settings to Web Audio engine & persist progress locally
  useEffect(() => {
    soundEngine.configure(
      progress.settings.soundEnabled,
      progress.settings.musicEnabled,
      progress.settings.vibrationEnabled
    );
    saveProgress(progress);
  }, [progress]);

  // Stop background music loop on unmount
  useEffect(() => {
    return () => soundEngine.stopMusic();
  }, []);

  const handlePlayLevel = (levelId: number) => {
    const safeId = Math.max(1, Math.min(levelId, PUZZLE_LEVELS.length));
    setActiveChallengeSession(null);
    setPlayMode('LEVEL');
    setActiveLevelId(safeId);
    setScreen('PLAY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayDailyChallenge = () => {
    setActiveChallengeSession(null);
    setPlayMode('DAILY');
    setScreen('PLAY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteLevel = (
    levelId: number,
    stars: number,
    coinReward: number,
    solveTimeMs: number
  ) => {
    const validTime = Math.max(500, Math.round(solveTimeMs));
    const weekKey = getCurrentWeekKey();
    const monthKey = getCurrentMonthKey();

    setProgress((prev) => {
      const existing = prev.levels[levelId];
      const wasCompleted = Boolean(existing?.completed);
      const prevStars = existing?.stars || 0;
      const bestStars = Math.max(prevStars, stars);
      const starsDelta = Math.max(0, bestStars - prevStars);
      const bestLevelTime =
        existing?.bestTimeMs && existing.bestTimeMs > 0
          ? Math.min(existing.bestTimeMs, validTime)
          : validTime;
      const nextBestOverall =
        prev.bestSolveTimeMs && prev.bestSolveTimeMs > 0
          ? Math.min(prev.bestSolveTimeMs, validTime)
          : validTime;
      const nextUnlocked = Math.min(
        PUZZLE_LEVELS.length,
        Math.max(prev.unlockedLevel, levelId + 1)
      );

      return {
        ...prev,
        coins: prev.coins + coinReward,
        unlockedLevel: nextUnlocked,
        bestSolveTimeMs: nextBestOverall,
        weeklyActivity: updatePeriodActivityOnSolve(
          prev.weeklyActivity,
          weekKey,
          starsDelta,
          !wasCompleted,
          validTime
        ),
        monthlyActivity: updatePeriodActivityOnSolve(
          prev.monthlyActivity,
          monthKey,
          starsDelta,
          !wasCompleted,
          validTime
        ),
        levels: {
          ...prev.levels,
          [levelId]: {
            completed: true,
            stars: bestStars,
            bestAttempts: (existing?.bestAttempts || 0) + 1,
            bestTimeMs: bestLevelTime,
            skipped: false,
          },
        },
      };
    });
  };

  const handleCompleteDailyChallenge = (coinReward: number, solveTimeMs: number) => {
    const today = getTodayDateString();
    const validTime = Math.max(500, Math.round(solveTimeMs));
    setProgress((prev) => {
      const alreadyDone = prev.dailyChallengeCompletedDate === today;
      const nextBestOverall =
        prev.bestSolveTimeMs && prev.bestSolveTimeMs > 0
          ? Math.min(prev.bestSolveTimeMs, validTime)
          : validTime;
      return {
        ...prev,
        coins: prev.coins + coinReward,
        bestSolveTimeMs: nextBestOverall,
        dailyChallengeCompletedDate: today,
        dailyChallengeStreak: alreadyDone
          ? prev.dailyChallengeStreak
          : prev.dailyChallengeStreak + 1,
        dailyChallengesSolved: alreadyDone
          ? prev.dailyChallengesSolved
          : prev.dailyChallengesSolved + 1,
      };
    });
  };

  const handleCreateChallenge = (record: FriendChallengeRecord) => {
    setProgress((prev) => ({
      ...prev,
      friendChallenges: [
        record,
        ...prev.friendChallenges.filter((c) => c.code !== record.code),
      ].slice(0, 40),
    }));
  };

  const handleDeleteChallenge = (code: string) => {
    setProgress((prev) => ({
      ...prev,
      friendChallenges: prev.friendChallenges.filter((c) => c.code !== code),
    }));
  };

  const handleStartChallengeAttempt = (
    session: ActiveChallengeSession,
    recordIfNew?: FriendChallengeRecord
  ) => {
    if (recordIfNew) {
      setProgress((prev) => {
        if (prev.friendChallenges.some((c) => c.code === recordIfNew.code)) {
          return prev;
        }
        return {
          ...prev,
          friendChallenges: [recordIfNew, ...prev.friendChallenges].slice(0, 40),
        };
      });
    }
    setActiveChallengeSession(session);
    setActiveLevelId(session.levelId);
    setPlayMode('CHALLENGE');
    setScreen('PLAY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteChallengeAttempt = (
    session: ActiveChallengeSession,
    stars: number,
    mistakes: number,
    solveTimeMs: number
  ) => {
    const validTime = Math.max(500, Math.round(solveTimeMs));
    const attempt: ChallengeAttempt = {
      playerName: session.playerName,
      avatarId: session.avatarId,
      stars,
      mistakes,
      solveTimeMs: validTime,
      completedAt: new Date().toISOString(),
    };

    setProgress((prev) => {
      const exists = prev.friendChallenges.some((c) => c.code === session.code);
      const updatedChallenges = exists
        ? prev.friendChallenges.map((c) =>
            c.code === session.code
              ? session.role === 'CREATOR'
                ? { ...c, creatorAttempt: attempt }
                : { ...c, opponentAttempt: attempt }
              : c
          )
        : [
            {
              code: session.code,
              levelId: session.levelId,
              createdAt: new Date().toISOString(),
              creatorAttempt: session.role === 'CREATOR' ? attempt : null,
              opponentAttempt: session.role === 'OPPONENT' ? attempt : null,
            },
            ...prev.friendChallenges,
          ];

      const isSelfPlayer =
        session.playerName.trim().toLowerCase() === prev.profile.name.trim().toLowerCase();
      const nextBestOverall = isSelfPlayer
        ? prev.bestSolveTimeMs && prev.bestSolveTimeMs > 0
          ? Math.min(prev.bestSolveTimeMs, validTime)
          : validTime
        : prev.bestSolveTimeMs;

      return {
        ...prev,
        bestSolveTimeMs: nextBestOverall,
        friendChallenges: updatedChallenges.slice(0, 40),
      };
    });
  };

  const handleUpdateProfile = (nextProfile: PlayerProfile) => {
    setProgress((prev) => ({
      ...prev,
      profile: nextProfile,
    }));
  };

  const handleSpendCoins = (amount: number, isHint = false): boolean => {
    if (progress.coins < amount) return false;
    setProgress((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins - amount),
      hintsUsedTotal: isHint ? prev.hintsUsedTotal + 1 : prev.hintsUsedTotal,
    }));
    return true;
  };

  const handleSkipLevel = (levelId: number) => {
    setProgress((prev) => {
      const nextUnlocked = Math.min(
        PUZZLE_LEVELS.length,
        Math.max(prev.unlockedLevel, levelId + 1)
      );
      const existing = prev.levels[levelId];
      return {
        ...prev,
        unlockedLevel: nextUnlocked,
        levels: {
          ...prev.levels,
          [levelId]: existing?.completed
            ? existing
            : { completed: false, stars: 0, bestAttempts: 0, skipped: true },
        },
      };
    });
  };

  const handleClaimDaily = (coins: number) => {
    const today = getTodayDateString();
    setProgress((prev) => {
      if (prev.lastDailyClaimDate === today) return prev;
      return {
        ...prev,
        coins: prev.coins + coins,
        dailyStreak: prev.dailyStreak + 1,
        lastDailyClaimDate: today,
      };
    });
  };

  const handleClaimChest = (chestId: string, coins: number) => {
    setProgress((prev) => {
      if (prev.claimedChests.includes(chestId)) return prev;
      return {
        ...prev,
        coins: prev.coins + coins,
        claimedChests: [...prev.claimedChests, chestId],
      };
    });
  };

  const handleClaimAchievement = (achievementId: string, coins: number) => {
    setProgress((prev) => {
      if (prev.claimedAchievements.includes(achievementId)) return prev;
      return {
        ...prev,
        coins: prev.coins + coins,
        claimedAchievements: [...prev.claimedAchievements, achievementId],
      };
    });
  };

  const handleUpdateSettings = (nextSettings: GameSettings) => {
    setProgress((prev) => ({ ...prev, settings: nextSettings }));
  };

  const handleResetProgress = () => {
    const fresh = resetProgressStorage();
    setProgress(fresh);
    setActiveLevelId(1);
    setActiveChallengeSession(null);
    setPlayMode('LEVEL');
  };

  const nextPlayable = Math.min(progress.unlockedLevel, PUZZLE_LEVELS.length);
  const dailyAvailable = canClaimDailyReward(progress);

  const desktopNavItems: Array<{ id: AppScreen; label: string }> = [
    { id: 'HOME', label: 'Home' },
    { id: 'LEVELS', label: 'Chapters' },
    { id: 'LEADERBOARD', label: 'Leaderboard' },
    { id: 'FRIENDS', label: 'Friends' },
    { id: 'REWARDS', label: 'Rewards' },
    { id: 'PROFILE', label: 'Profile' },
  ];

  const mobileTabItems: Array<{ id: AppScreen; label: string; icon: React.ReactNode }> = [
    { id: 'HOME', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'LEVELS', label: 'Chapters', icon: <Grid2x2 className="w-5 h-5" /> },
    { id: 'LEADERBOARD', label: 'Rankings', icon: <Trophy className="w-5 h-5" /> },
    { id: 'FRIENDS', label: 'Friends', icon: <Users className="w-5 h-5" /> },
    { id: 'PROFILE', label: 'Profile', icon: <UserCircle2 className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen min-h-dvh bg-sky-dots text-[#231B2E] flex flex-col">
      {showLoading && <LoadingScreen onComplete={() => setShowLoading(false)} />}

      {/* Top Bar (Hidden during active gameplay to maximize mobile stage space) */}
      {screen !== 'PLAY' && (
        <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 backdrop-blur-md border-b-[2.5px] border-[#231B2E]">
          <div className="max-w-5xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setScreen('HOME');
              }}
              className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 cursor-pointer text-left"
            >
              <GameLogo variant="header" />
              <span className="font-display font-bold text-[15px] sm:text-xl tracking-tight text-[#231B2E] whitespace-nowrap truncate">
                Brain Master India
              </span>
            </button>

            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-5">
              {desktopNavItems.map((item) => {
                const active = screen === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setScreen(item.id);
                    }}
                    className={`text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-0.5 ${
                      active
                        ? 'text-[#D97706] border-b-2 border-[#FF8C24]'
                        : 'text-[#574B66] hover:text-[#231B2E]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Mobile Quick Rewards & Settings Icons */}
              <button
                type="button"
                aria-label="Open Rewards"
                onClick={() => {
                  soundEngine.playTap();
                  setScreen('REWARDS');
                }}
                className={`md:hidden relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#231B2E] flex items-center justify-center cursor-pointer ${
                  screen === 'REWARDS' ? 'bg-[#FFD166]' : 'bg-white'
                }`}
              >
                <Gift className="w-4 h-4 text-[#231B2E]" />
                {dailyAvailable && (
                  <Coins
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#E07A00] absolute -top-1 -right-1 bg-white rounded-full"
                  />
                )}
              </button>

              <button
                type="button"
                aria-label="Open Settings"
                onClick={() => {
                  soundEngine.playTap();
                  setScreen('SETTINGS');
                }}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#231B2E] flex items-center justify-center cursor-pointer ${
                  screen === 'SETTINGS' ? 'bg-[#FFD166]' : 'bg-white'
                }`}
              >
                <Settings className="w-4 h-4 text-[#231B2E]" />
              </button>

              {isInstallable && !isInstalled && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    void installGame();
                  }}
                  aria-label="Install Brain Master India app"
                  className="cartoon-btn h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl bg-[#22C55E] text-[#231B2E] font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Install</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  handlePlayLevel(nextPlayable);
                }}
                className="cartoon-btn h-9 sm:h-10 px-3 sm:px-4 rounded-xl bg-[#FF8C24] text-[#231B2E] font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                Play
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {screen === 'HOME' && (
          <HomeScreen
            progress={progress}
            onNavigate={(next) => setScreen(next)}
            onPlayLevel={handlePlayLevel}
            onPlayDailyChallenge={handlePlayDailyChallenge}
          />
        )}

        {screen === 'LEVELS' && (
          <LevelSelectScreen progress={progress} onSelectLevel={handlePlayLevel} />
        )}

        {screen === 'LEADERBOARD' && (
          <LeaderboardScreen
            progress={progress}
            onNavigate={(next) => setScreen(next)}
            onPlayNext={() => handlePlayLevel(nextPlayable)}
          />
        )}

        {screen === 'FRIENDS' && (
          <FriendsChallengeScreen
            progress={progress}
            onCreateChallenge={handleCreateChallenge}
            onDeleteChallenge={handleDeleteChallenge}
            onStartChallengeAttempt={handleStartChallengeAttempt}
          />
        )}

        {screen === 'PROFILE' && (
          <ProfileScreen
            progress={progress}
            onUpdateProfile={handleUpdateProfile}
            onClaimAchievement={handleClaimAchievement}
          />
        )}

        {screen === 'PLAY' && (
          <GamePlayScreen
            playMode={playMode}
            levelId={activeLevelId}
            challengeSession={activeChallengeSession}
            progress={progress}
            onBackToLevels={() => setScreen('LEVELS')}
            onBackToHome={() => setScreen('HOME')}
            onBackToFriends={() => setScreen('FRIENDS')}
            onGoToRewards={() => setScreen('REWARDS')}
            onCompleteLevel={handleCompleteLevel}
            onCompleteDailyChallenge={handleCompleteDailyChallenge}
            onCompleteChallengeAttempt={handleCompleteChallengeAttempt}
            onSpendCoins={handleSpendCoins}
            onSkipLevel={handleSkipLevel}
            onSelectNextLevel={handlePlayLevel}
          />
        )}

        {screen === 'REWARDS' && (
          <RewardsScreen
            progress={progress}
            onClaimDaily={handleClaimDaily}
            onClaimChest={handleClaimChest}
            onClaimAchievement={handleClaimAchievement}
            onPlayDailyChallenge={handlePlayDailyChallenge}
          />
        )}

        {screen === 'SETTINGS' && (
          <SettingsScreen
            settings={progress.settings}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      {screen !== 'PLAY' && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-t-[2.5px] border-[#231B2E]"
        >
          <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
            {mobileTabItems.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setScreen(item.id);
                  }}
                  className={`relative flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    active ? 'text-[#D97706]' : 'text-[#6B5B7B]'
                  }`}
                >
                  <div className="relative">{item.icon}</div>
                  <span className="text-[11px] font-display font-bold tracking-tight whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
