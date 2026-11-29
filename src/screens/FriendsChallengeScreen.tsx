import React, { useMemo, useState } from 'react';
import {
  Users,
  PlusCircle,
  KeyRound,
  Copy,
  Share2,
  Play,
  Trophy,
  Star,
  Clock,
  Shuffle,
  Check,
  Trash2,
  CloudOff,
  Swords,
  X,
} from 'lucide-react';
import type {
  ActiveChallengeSession,
  AvatarId,
  FriendChallengeRecord,
  PlayerProgress,
} from '../types/game';
import { CHAPTERS, PUZZLE_LEVELS, getLevelById, getLevelsByChapter } from '../levels/registry';
import {
  buildShareableCode,
  copyTextSafely,
  determineChallengeWinner,
  formatSolveTime,
  generateChallengeCode,
  getOnlineServiceStatus,
  parseChallengeCode,
  sanitizePlayerName,
  shareChallengeInvite,
} from '../utils/onlineService';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';
import { AVATAR_OPTIONS, PlayerAvatar } from '../components/PlayerAvatar';

interface FriendsChallengeScreenProps {
  progress: PlayerProgress;
  onCreateChallenge: (record: FriendChallengeRecord) => void;
  onDeleteChallenge: (code: string) => void;
  onStartChallengeAttempt: (session: ActiveChallengeSession, recordIfNew?: FriendChallengeRecord) => void;
}

export const FriendsChallengeScreen: React.FC<FriendsChallengeScreenProps> = ({
  progress,
  onCreateChallenge,
  onDeleteChallenge,
  onStartChallengeAttempt,
}) => {
  const [activeTab, setActiveTab] = useState<'CREATE' | 'JOIN'>('CREATE');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [selectedLevelId, setSelectedLevelId] = useState<number>(
    Math.min(progress.unlockedLevel, PUZZLE_LEVELS.length)
  );
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [joinNameInput, setJoinNameInput] = useState(progress.profile.name);
  const [joinAvatarId, setJoinAvatarId] = useState<AvatarId>(progress.profile.avatarId);
  const [statusToast, setStatusToast] = useState<string | null>(null);

  // Pass-and-Play Friend Turn Modal state
  const [friendTurnTarget, setFriendTurnTarget] = useState<FriendChallengeRecord | null>(null);
  const [friendNameInput, setFriendNameInput] = useState('');
  const [friendAvatarId, setFriendAvatarId] = useState<AvatarId>('tiger');

  const onlineStatus = getOnlineServiceStatus();

  const chapterLevels = useMemo(
    () => getLevelsByChapter(selectedChapterId),
    [selectedChapterId]
  );

  const selectedLevel = getLevelById(selectedLevelId) || PUZZLE_LEVELS[0];
  const parsedJoin = useMemo(
    () => (joinCodeInput.trim() ? parseChallengeCode(joinCodeInput) : null),
    [joinCodeInput]
  );
  const parsedJoinLevel = parsedJoin?.valid && parsedJoin.levelId ? getLevelById(parsedJoin.levelId) : null;

  const showToast = (msg: string) => {
    setStatusToast(msg);
    window.setTimeout(() => {
      setStatusToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handlePickRandomPuzzle = () => {
    soundEngine.playTap();
    const randIndex = Math.floor(Math.random() * PUZZLE_LEVELS.length);
    const picked = PUZZLE_LEVELS[randIndex];
    setSelectedChapterId(picked.chapterId);
    setSelectedLevelId(picked.id);
  };

  const handleCreate = (playImmediately: boolean) => {
    const code = generateChallengeCode(selectedLevel.id);
    const newRecord: FriendChallengeRecord = {
      code,
      levelId: selectedLevel.id,
      createdAt: new Date().toISOString(),
      creatorAttempt: null,
      opponentAttempt: null,
    };
    onCreateChallenge(newRecord);
    if (playImmediately) {
      onStartChallengeAttempt(
        {
          code,
          levelId: selectedLevel.id,
          role: 'CREATOR',
          playerName: progress.profile.name,
          avatarId: progress.profile.avatarId,
        },
        newRecord
      );
    } else {
      soundEngine.playSuccess();
      showToast(`Challenge ${code} created! Share the code or play your turn.`);
    }
  };

  const handleCopyCode = async (challenge: FriendChallengeRecord) => {
    soundEngine.playTap();
    const token = buildShareableCode(challenge);
    const ok = await copyTextSafely(token);
    showToast(
      ok
        ? challenge.creatorAttempt
          ? `Copied code with your real score (${token})`
          : `Copied invitation code: ${token}`
        : 'Could not access clipboard on this device.'
    );
  };

  const handleShareChallenge = async (challenge: FriendChallengeRecord) => {
    soundEngine.playTap();
    const lvl = getLevelById(challenge.levelId);
    const token = buildShareableCode(challenge);
    const scorePart = challenge.creatorAttempt
      ? ` I solved it with ${challenge.creatorAttempt.stars} star${challenge.creatorAttempt.stars === 1 ? '' : 's'} in ${formatSolveTime(challenge.creatorAttempt.solveTimeMs)}. Can you beat my score?`
      : ' Can you solve it faster than me?';
    const message = `Brain Master India Challenge! Solve Level ${challenge.levelId} (${lvl?.title || 'Puzzle'}).${scorePart} Enter this code in Friends Challenge: ${token}`;
    const result = await shareChallengeInvite('Brain Master India Challenge', message);
    if (result === 'shared') {
      showToast('Challenge invite shared!');
    } else if (result === 'copied') {
      showToast('Challenge invite copied to clipboard — paste it to your friend!');
    } else {
      showToast('Copy the invitation code shown on the card to share it.');
    }
  };

  const handleJoinSubmit = () => {
    const parsed = parseChallengeCode(joinCodeInput);
    if (!parsed.valid || !parsed.code || !parsed.levelId) {
      soundEngine.playWrong();
      showToast(parsed.error || 'Please enter a valid invitation code.');
      return;
    }

    const existing = progress.friendChallenges.find((c) => c.code === parsed.code);
    const safeFriendName = sanitizePlayerName(joinNameInput, 'Friend');

    if (existing) {
      const role: 'CREATOR' | 'OPPONENT' = existing.creatorAttempt ? 'OPPONENT' : 'CREATOR';
      onStartChallengeAttempt({
        code: existing.code,
        levelId: existing.levelId,
        role,
        playerName: safeFriendName,
        avatarId: joinAvatarId,
      });
      return;
    }

    const record: FriendChallengeRecord = {
      code: parsed.code,
      levelId: parsed.levelId,
      createdAt: new Date().toISOString(),
      creatorAttempt: parsed.creatorAttempt || null,
      opponentAttempt: null,
    };

    onStartChallengeAttempt(
      {
        code: record.code,
        levelId: record.levelId,
        role: record.creatorAttempt ? 'OPPONENT' : 'CREATOR',
        playerName: safeFriendName,
        avatarId: joinAvatarId,
      },
      record
    );
  };

  const handleStartFriendTurn = () => {
    if (!friendTurnTarget) return;
    const safeName = sanitizePlayerName(friendNameInput, 'Friend');
    onStartChallengeAttempt({
      code: friendTurnTarget.code,
      levelId: friendTurnTarget.levelId,
      role: 'OPPONENT',
      playerName: safeName,
      avatarId: friendAvatarId,
    });
    setFriendTurnTarget(null);
    setFriendNameInput('');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-5 pb-24 lg:py-8 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#231B2E] tracking-tight">
            Friends Challenge
          </h1>
          <p className="text-sm font-medium text-[#574B66] mt-0.5">
            Create a unique puzzle invite code, solve the exact same brain teaser, and compare real scores and times.
          </p>
        </div>

        {!onlineStatus.configured && (
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1D4ED8] bg-[#EBF5FF] border-2 border-[#231B2E] rounded-xl px-3 py-2 self-start sm:self-auto">
            <CloudOff className="w-4 h-4 shrink-0" />
            <span>Code Share &amp; Pass-and-Play Ready</span>
          </div>
        )}
      </div>

      {/* Inline Toast Feedback */}
      {statusToast && (
        <div
          role="status"
          aria-live="polite"
          className="cartoon-card-sm rounded-2xl bg-[#231B2E] text-white px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3 animate-pop"
        >
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#6EE7B7] shrink-0" />
            {statusToast}
          </span>
          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setStatusToast(null)}
            className="text-white/75 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Friends Challenge actions"
        className="cartoon-card-sm rounded-2xl bg-white p-1.5 grid grid-cols-2 gap-2 max-w-md"
      >
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'CREATE'}
          onClick={() => {
            soundEngine.playTap();
            setActiveTab('CREATE');
          }}
          className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'CREATE'
              ? 'bg-[#FF8C24] text-[#231B2E] border-2 border-[#231B2E]'
              : 'text-[#574B66] hover:bg-[#FBF6EC]'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          Create Challenge
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'JOIN'}
          onClick={() => {
            soundEngine.playTap();
            setActiveTab('JOIN');
          }}
          className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'JOIN'
              ? 'bg-[#3A86FF] text-white border-2 border-[#231B2E]'
              : 'text-[#574B66] hover:bg-[#FBF6EC]'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          Join by Code
        </button>
      </div>

      {/* CREATE CHALLENGE PANEL */}
      {activeTab === 'CREATE' && (
        <section className="cartoon-card rounded-3xl bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-xl text-[#231B2E]">
                Pick a Puzzle for Your Challenge
              </h2>
              <p className="text-xs font-semibold text-[#574B66] mt-0.5">
                Both players solve the exact same puzzle with a live timer. Higher stars and faster speed win!
              </p>
            </div>
            <CartoonButton variant="neutral" size="sm" onClick={handlePickRandomPuzzle}>
              <Shuffle className="w-4 h-4" />
              Random Puzzle
            </CartoonButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-bold text-[#574B66] mb-1.5">
                1. Choose Chapter
              </span>
              <select
                value={selectedChapterId}
                onChange={(e) => {
                  const nextCh = Number(e.target.value);
                  setSelectedChapterId(nextCh);
                  const levelsInCh = getLevelsByChapter(nextCh);
                  if (levelsInCh.length > 0) setSelectedLevelId(levelsInCh[0].id);
                }}
                className="w-full h-12 rounded-xl border-2 border-[#231B2E] bg-[#FFFDF8] px-3 text-sm font-bold text-[#231B2E] focus:outline-none focus:ring-2 focus:ring-[#FF8C24]"
              >
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Chapter {ch.id}: {ch.title} (Levels {ch.startLevel}–{ch.endLevel})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-bold text-[#574B66] mb-1.5">
                2. Choose Puzzle Level
              </span>
              <select
                value={selectedLevelId}
                onChange={(e) => setSelectedLevelId(Number(e.target.value))}
                className="w-full h-12 rounded-xl border-2 border-[#231B2E] bg-[#FFFDF8] px-3 text-sm font-bold text-[#231B2E] focus:outline-none focus:ring-2 focus:ring-[#FF8C24]"
              >
                {chapterLevels.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    Level {lvl.id}: {lvl.title} {lvl.isBonus ? '★ Bonus' : ''}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Selected Puzzle Preview */}
          <div className="rounded-2xl bg-[#FFF9ED] border-2 border-[#231B2E] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#D97706]">
                Level {selectedLevel.id} · {selectedLevel.category} · {selectedLevel.interactionLabel}
              </div>
              <div className="font-display font-bold text-lg text-[#231B2E] mt-0.5">
                {selectedLevel.title}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <CartoonButton variant="primary" size="md" onClick={() => handleCreate(true)}>
                <Play className="w-4 h-4 fill-current" />
                Create &amp; Play Now
              </CartoonButton>
              <CartoonButton variant="neutral" size="md" onClick={() => handleCreate(false)}>
                Generate Code Only
              </CartoonButton>
            </div>
          </div>
        </section>
      )}

      {/* JOIN BY INVITATION CODE PANEL */}
      {activeTab === 'JOIN' && (
        <section className="cartoon-card rounded-3xl bg-white p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#231B2E]">
              Enter Friend’s Invitation Code
            </h2>
            <p className="text-xs font-semibold text-[#574B66] mt-0.5">
              Paste a short invite code (like <span className="font-mono text-[#231B2E]">BMI-012-7K9Q</span>) or a full share message containing your friend’s real score.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-bold text-[#574B66] mb-1.5">
                Invitation or Score Code
              </span>
              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value)}
                placeholder="e.g. BMI-005-7K9Q"
                className="w-full h-12 rounded-xl border-2 border-[#231B2E] bg-[#FFFDF8] px-3.5 text-sm font-bold text-[#231B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3A86FF]"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-bold text-[#574B66] mb-1.5">
                Your Player Name
              </span>
              <input
                type="text"
                maxLength={24}
                value={joinNameInput}
                onChange={(e) => setJoinNameInput(e.target.value)}
                placeholder="Enter your name"
                className="w-full h-12 rounded-xl border-2 border-[#231B2E] bg-[#FFFDF8] px-3.5 text-sm font-bold text-[#231B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3A86FF]"
              />
            </label>
          </div>

          {/* Quick Avatar Strip for Joiner */}
          <div>
            <span className="block text-xs font-bold text-[#574B66] mb-1.5">
              Choose Avatar
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = joinAvatarId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setJoinAvatarId(opt.id);
                    }}
                    className={`p-1 rounded-full cursor-pointer transition-transform ${
                      selected ? 'ring-3 ring-[#3A86FF] scale-105' : 'opacity-75 hover:opacity-100'
                    }`}
                    aria-label={`Select ${opt.label} avatar`}
                  >
                    <PlayerAvatar avatarId={opt.id} size="xs" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Parsed Code Preview */}
          {parsedJoin && (
            <div
              className={`rounded-2xl border-2 border-[#231B2E] p-3.5 text-sm ${
                parsedJoin.valid ? 'bg-[#ECFDF5]' : 'bg-[#FEF2F2]'
              }`}
            >
              {parsedJoin.valid && parsedJoinLevel ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#047857]">
                      Valid Challenge · Code {parsedJoin.code}
                    </div>
                    <div className="font-display font-bold text-base text-[#231B2E]">
                      Level {parsedJoinLevel.id}: {parsedJoinLevel.title} ({parsedJoinLevel.category})
                    </div>
                    {parsedJoin.creatorAttempt && (
                      <div className="text-xs font-semibold text-[#3C314B] mt-0.5">
                        Target to beat by <strong>{parsedJoin.creatorAttempt.playerName}</strong>:{' '}
                        {parsedJoin.creatorAttempt.stars}★ in{' '}
                        {formatSolveTime(parsedJoin.creatorAttempt.solveTimeMs)}
                      </div>
                    )}
                  </div>
                  <CartoonButton variant="success" size="md" onClick={handleJoinSubmit}>
                    <Swords className="w-4 h-4" />
                    Accept &amp; Play
                  </CartoonButton>
                </div>
              ) : (
                <div className="font-semibold text-[#B91C1C]">{parsedJoin.error}</div>
              )}
            </div>
          )}

          {!parsedJoin && (
            <div>
              <CartoonButton variant="secondary" size="md" onClick={handleJoinSubmit}>
                <Play className="w-4 h-4 fill-current" />
                Join Challenge
              </CartoonButton>
            </div>
          )}
        </section>
      )}

      {/* ACTIVE & COMPLETED CHALLENGES SCOREBOARD */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-xl text-[#231B2E]">
            Your Challenges ({progress.friendChallenges.length})
          </h2>
          {!onlineStatus.configured && (
            <span className="text-xs font-semibold text-[#6B5B7B]">
              Real scores only · Saved locally
            </span>
          )}
        </div>

        {progress.friendChallenges.length === 0 ? (
          <div className="cartoon-card rounded-3xl bg-white p-7 text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FFF4CC] border-2 border-[#231B2E] mx-auto mb-1">
              <Users className="w-7 h-7 text-[#D97706]" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#231B2E]">
              No Challenges Created Yet
            </h3>
            <p className="text-sm text-[#574B66] max-w-md mx-auto">
              Create your first challenge above to get a unique invite code, solve the puzzle with a live timer, and challenge a friend to beat your stars and time!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {progress.friendChallenges.map((ch) => {
              const lvl = getLevelById(ch.levelId);
              const bothDone = Boolean(ch.creatorAttempt && ch.opponentAttempt);
              const winner =
                ch.creatorAttempt && ch.opponentAttempt
                  ? determineChallengeWinner(ch.creatorAttempt, ch.opponentAttempt)
                  : null;
              const winnerName =
                winner === 'CREATOR'
                  ? ch.creatorAttempt?.playerName
                  : winner === 'OPPONENT'
                  ? ch.opponentAttempt?.playerName
                  : null;

              return (
                <article
                  key={ch.code}
                  className="cartoon-card rounded-3xl bg-white p-5 space-y-4"
                >
                  {/* Challenge Top Row */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-extrabold text-xs bg-[#FFF4CC] text-[#231B2E] border-2 border-[#231B2E] rounded-lg px-2.5 py-0.5">
                          {ch.code}
                        </span>
                        <span className="text-xs font-bold text-[#6B5B7B]">
                          Level {ch.levelId} · {lvl?.category || 'Puzzle'}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#231B2E] mt-1">
                        {lvl?.title || `Puzzle Level ${ch.levelId}`}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyCode(ch)}
                        aria-label={`Copy code ${ch.code}`}
                        className="cartoon-btn h-10 px-3 rounded-xl bg-[#FFFDF8] text-[#231B2E] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShareChallenge(ch)}
                        aria-label={`Share challenge ${ch.code}`}
                        className="cartoon-btn h-10 px-3 rounded-xl bg-[#EBF5FF] text-[#1D4ED8] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        Share
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playTap();
                          onDeleteChallenge(ch.code);
                        }}
                        aria-label={`Delete challenge ${ch.code}`}
                        className="w-10 h-10 rounded-xl bg-[#FEF2F2] border-2 border-[#231B2E] text-[#DC2626] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Winner Banner (Only when BOTH real attempts exist) */}
                  {bothDone && winner && (
                    <div
                      className={`rounded-2xl border-2 border-[#231B2E] px-4 py-3 flex items-center justify-between gap-3 ${
                        winner === 'TIE' ? 'bg-[#EBF5FF]' : 'bg-[#FFF3CC]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 font-display font-bold text-base text-[#231B2E]">
                        <Trophy className="w-5 h-5 text-[#D97706] shrink-0" />
                        <span>
                          {winner === 'TIE'
                            ? 'Exact Tie! Both players matched stars and speed.'
                            : `Winner: ${winnerName}!`}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#574B66] whitespace-nowrap">
                        Match Complete
                      </span>
                    </div>
                  )}

                  {/* Two-Player Real Score Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Challenger Slot */}
                    <div
                      className={`rounded-2xl border-2 border-[#231B2E] p-3.5 ${
                        winner === 'CREATOR' ? 'bg-[#FFF9E6]' : 'bg-[#FBF6EC]'
                      }`}
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#6B5B7B] mb-2">
                        Challenger
                      </div>
                      {ch.creatorAttempt ? (
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PlayerAvatar avatarId={ch.creatorAttempt.avatarId} size="sm" />
                            <div className="min-w-0">
                              <div className="font-display font-bold text-base text-[#231B2E] truncate">
                                {ch.creatorAttempt.playerName}
                              </div>
                              <div className="flex items-center gap-2 text-xs font-semibold text-[#574B66]">
                                <span className="inline-flex items-center gap-0.5 text-[#D97706]">
                                  <Star className="w-3.5 h-3.5 fill-[#FFD166]" />
                                  {ch.creatorAttempt.stars}/3
                                </span>
                                <span className="inline-flex items-center gap-0.5">
                                  <Clock className="w-3.5 h-3.5" />
                                  {formatSolveTime(ch.creatorAttempt.solveTimeMs)}
                                </span>
                              </div>
                            </div>
                          </div>
                          {winner === 'CREATOR' && (
                            <Trophy className="w-6 h-6 text-[#D97706] shrink-0" />
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-[#574B66]">
                            Not played yet
                          </span>
                          <CartoonButton
                            variant="primary"
                            size="sm"
                            onClick={() =>
                              onStartChallengeAttempt({
                                code: ch.code,
                                levelId: ch.levelId,
                                role: 'CREATOR',
                                playerName: progress.profile.name,
                                avatarId: progress.profile.avatarId,
                              })
                            }
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Play Your Turn
                          </CartoonButton>
                        </div>
                      )}
                    </div>

                    {/* Friend Slot */}
                    <div
                      className={`rounded-2xl border-2 border-[#231B2E] p-3.5 ${
                        winner === 'OPPONENT' ? 'bg-[#FFF9E6]' : 'bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#6B5B7B] mb-2">
                        Friend Opponent
                      </div>
                      {ch.opponentAttempt ? (
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PlayerAvatar avatarId={ch.opponentAttempt.avatarId} size="sm" />
                            <div className="min-w-0">
                              <div className="font-display font-bold text-base text-[#231B2E] truncate">
                                {ch.opponentAttempt.playerName}
                              </div>
                              <div className="flex items-center gap-2 text-xs font-semibold text-[#574B66]">
                                <span className="inline-flex items-center gap-0.5 text-[#D97706]">
                                  <Star className="w-3.5 h-3.5 fill-[#FFD166]" />
                                  {ch.opponentAttempt.stars}/3
                                </span>
                                <span className="inline-flex items-center gap-0.5">
                                  <Clock className="w-3.5 h-3.5" />
                                  {formatSolveTime(ch.opponentAttempt.solveTimeMs)}
                                </span>
                              </div>
                            </div>
                          </div>
                          {winner === 'OPPONENT' && (
                            <Trophy className="w-6 h-6 text-[#D97706] shrink-0" />
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-semibold text-[#574B66]">
                            Waiting for friend
                          </span>
                          <CartoonButton
                            variant="secondary"
                            size="sm"
                            onClick={() => {
                              soundEngine.playTap();
                              setFriendTurnTarget(ch);
                              setFriendNameInput('');
                            }}
                          >
                            <Swords className="w-3.5 h-3.5" />
                            Friend’s Turn
                          </CartoonButton>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Honest Cloud Sync Note */}
      {!onlineStatus.configured && (
        <div className="rounded-2xl bg-[#FFFDF8] border-2 border-[#231B2E] p-4 text-xs text-[#574B66] leading-relaxed">
          <strong className="text-[#231B2E]">Cloud Sync Note:</strong> Real-time cross-device match rooms require Firebase Authentication and Firestore setup. Until enabled, you can share your unique score code with friends or hand over your phone for Pass-and-Play duels — every score shown above is a real player attempt.
        </div>
      )}

      {/* PASS-AND-PLAY FRIEND TURN MODAL */}
      {friendTurnTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Start Friend Turn"
          className="fixed inset-0 z-50 bg-[#231B2E]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm cartoon-card rounded-3xl bg-white p-5 space-y-4 animate-pop">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-[#231B2E]">
                Friend’s Turn
              </h2>
              <button
                type="button"
                aria-label="Close friend turn dialog"
                onClick={() => setFriendTurnTarget(null)}
                className="w-9 h-9 rounded-xl bg-[#F4EFE4] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#231B2E]" />
              </button>
            </div>

            <p className="text-xs font-semibold text-[#574B66]">
              Challenge <strong>{friendTurnTarget.code}</strong> · Level {friendTurnTarget.levelId}. Enter your friend’s name and hand them the device!
            </p>

            <label className="block">
              <span className="block text-xs font-bold text-[#574B66] mb-1">Friend’s Name</span>
              <input
                type="text"
                maxLength={24}
                value={friendNameInput}
                onChange={(e) => setFriendNameInput(e.target.value)}
                placeholder="e.g. Priya or Rohan"
                className="w-full h-11 rounded-xl border-2 border-[#231B2E] bg-[#FFFDF8] px-3 text-sm font-bold text-[#231B2E] focus:outline-none focus:ring-2 focus:ring-[#3A86FF]"
              />
            </label>

            <div>
              <span className="block text-xs font-bold text-[#574B66] mb-1.5">
                Pick Friend’s Avatar
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {AVATAR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setFriendAvatarId(opt.id);
                    }}
                    className={`p-1 rounded-full cursor-pointer ${
                      friendAvatarId === opt.id
                        ? 'ring-3 ring-[#FF8C24] scale-105'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    aria-label={opt.label}
                  >
                    <PlayerAvatar avatarId={opt.id} size="xs" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <CartoonButton variant="neutral" onClick={() => setFriendTurnTarget(null)}>
                Cancel
              </CartoonButton>
              <CartoonButton variant="success" onClick={handleStartFriendTurn}>
                <Play className="w-4 h-4 fill-current" />
                Start Puzzle
              </CartoonButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
