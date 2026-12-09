import React, { useMemo, useState } from 'react';
import { Minus, RotateCcw, Sparkles, TrendingUp } from 'lucide-react';
import { PWAInstallButton } from '../components/PWAStatus';
import { StarRating } from '../components/QuizUI';
import { GAMES_REGISTRY } from '../data/content';
import type { BrainBloomProgress, SessionRecord } from '../hooks/useAppState';
import { CATEGORY_THEMES, COLORS, type CategoryId } from '../tokens';

interface ProgressScreenProps {
  progress: BrainBloomProgress;
  onResetProgress: () => void;
}

type ProgressTab = 'history' | 'skills';

type ImprovementStatus = 'improved' | 'steady' | 'practice' | 'first';

interface ImprovementAssessment {
  status: ImprovementStatus;
  label: string;
  detail: string;
}

function assessSessionImprovement(
  record: SessionRecord,
  olderSameGame: SessionRecord | undefined
): ImprovementAssessment {
  if (!olderSameGame) {
    return {
      status: 'first',
      label: 'First Try',
      detail: `${record.accuracyPct}% accuracy · Starting baseline`,
    };
  }

  const accDiff = record.accuracyPct - olderSameGame.accuracyPct;
  const starDiff = record.stars - olderSameGame.stars;

  if (starDiff > 0 || accDiff >= 10) {
    return {
      status: 'improved',
      label: 'Improved!',
      detail: `${olderSameGame.accuracyPct}% → ${record.accuracyPct}% accuracy`,
    };
  }

  if (starDiff < 0 || accDiff <= -15) {
    return {
      status: 'practice',
      label: 'Needs Practice',
      detail: `${olderSameGame.accuracyPct}% → ${record.accuracyPct}% · Keep trying!`,
    };
  }

  return {
    status: 'steady',
    label: record.stars === 3 ? 'Strong & Steady' : 'Steady',
    detail: `Held ${record.accuracyPct}% accuracy`,
  };
}

function assessCategoryGrowth(
  category: CategoryId,
  history: SessionRecord[]
): {
  status: ImprovementStatus | 'unstarted';
  label: string;
  sessionsCount: number;
  latestAccuracy: number | null;
} {
  const catSessions = history.filter((h) => h.category === category);
  if (catSessions.length === 0) {
    return {
      status: 'unstarted',
      label: 'Not tried yet',
      sessionsCount: 0,
      latestAccuracy: null,
    };
  }

  const latest = catSessions[0];
  if (catSessions.length === 1) {
    return {
      status: 'first',
      label: latest.stars === 3 ? 'Great start!' : 'Just started',
      sessionsCount: 1,
      latestAccuracy: latest.accuracyPct,
    };
  }

  const previous = catSessions[1];
  const accDiff = latest.accuracyPct - previous.accuracyPct;
  const starDiff = latest.stars - previous.stars;

  if (starDiff > 0 || accDiff >= 10) {
    return {
      status: 'improved',
      label: 'Improved',
      sessionsCount: catSessions.length,
      latestAccuracy: latest.accuracyPct,
    };
  }

  if (starDiff < 0 || accDiff <= -15) {
    return {
      status: 'practice',
      label: 'Keep practicing',
      sessionsCount: catSessions.length,
      latestAccuracy: latest.accuracyPct,
    };
  }

  return {
    status: 'steady',
    label: latest.stars === 3 ? 'Mastered!' : 'Steady',
    sessionsCount: catSessions.length,
    latestAccuracy: latest.accuracyPct,
  };
}

function formatSessionTime(ts: number): string {
  try {
    const date = new Date(ts);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const timeStr = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    if (isToday) return `Today · ${timeStr}`;
    const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    return `${dateStr} · ${timeStr}`;
  } catch {
    return 'Recently';
  }
}

const STATUS_BADGE_STYLES: Record<
  ImprovementStatus | 'unstarted',
  { bg: string; text: string; icon: 'up' | 'steady' | 'sparkle' }
> = {
  improved: { bg: '#E0F9F2', text: '#147A61', icon: 'up' },
  steady: { bg: '#E6F0FF', text: '#1D4ED8', icon: 'steady' },
  practice: { bg: '#FFF2DC', text: '#B86200', icon: 'sparkle' },
  first: { bg: '#EFE9FE', text: '#5B21B6', icon: 'sparkle' },
  unstarted: { bg: '#F5F7FD', text: '#7A86A3', icon: 'steady' },
};

function StatusChip({
  status,
  label,
}: {
  status: ImprovementStatus | 'unstarted';
  label: string;
}) {
  const style = STATUS_BADGE_STYLES[status];
  return (
    <span
      style={{ backgroundColor: style.bg, color: style.text }}
      className="inline-flex items-center gap-1 rounded-[12px] px-2.5 py-1 text-[12px] font-bold whitespace-nowrap shrink-0"
    >
      {style.icon === 'up' && <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />}
      {style.icon === 'steady' && <Minus className="h-3.5 w-3.5" aria-hidden="true" />}
      {style.icon === 'sparkle' && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

const ORDERED_CATEGORIES: CategoryId[] = ['abc', 'numbers', 'animals', 'shapes'];

export function ProgressScreen({ progress, onResetProgress }: ProgressScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [activeTab, setActiveTab] = useState<ProgressTab>('history');

  const quizGames = GAMES_REGISTRY.filter((g) => g.mode === 'quiz' || g.mode === 'tracing');
  const gamesTried = Object.keys(progress.plays).filter((id) => progress.plays[id] > 0).length;

  const historyWithAssessments = useMemo(() => {
    return progress.history.map((record, index) => {
      const olderSameGame = progress.history
        .slice(index + 1)
        .find((item) => item.gameId === record.gameId);
      const assessment = assessSessionImprovement(record, olderSameGame);
      const gameMeta = GAMES_REGISTRY.find((g) => g.id === record.gameId);
      return {
        record,
        assessment,
        emoji: gameMeta?.emoji ?? CATEGORY_THEMES[record.category].emoji,
      };
    });
  }, [progress.history]);

  const categoryGrowthList = useMemo(() => {
    return ORDERED_CATEGORIES.map((catId) => ({
      theme: CATEGORY_THEMES[catId],
      ...assessCategoryGrowth(catId, progress.history),
    }));
  }, [progress.history]);

  const improvedCount = categoryGrowthList.filter((c) => c.status === 'improved').length;

  const handleResetTap = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    onResetProgress();
  };

  return (
    <div className="flex min-h-full flex-col gap-5 bg-gradient-to-b from-[#EFEAFF] via-[#F8FAFF] to-[#FFF8EE] px-5 pt-5 pb-6">
      <header className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-[28px] leading-tight font-bold text-[#1F2A44]">
            {progress.name}&apos;s Progress
          </h1>
          <p className="mt-0.5 text-[15px] font-medium text-[#7A86A3]">
            Track learning history &amp; skill growth
          </p>
        </div>
        <PWAInstallButton />
      </header>

      {/* Summary Metrics */}
      <section aria-label="Learning summary" className="grid grid-cols-3 gap-2.5">
        <div className="rounded-[18px] bg-[#FFF2DC] p-3 text-center">
          <div className="text-[24px] font-bold tabular-nums text-[#B86200]">
            {progress.totalStars}
          </div>
          <div className="mt-0.5 text-[12px] font-semibold text-[#1F2A44]">
            Total Stars
          </div>
        </div>

        <div className="rounded-[18px] bg-[#E6F0FF] p-3 text-center">
          <div className="text-[24px] font-bold tabular-nums text-[#1D4ED8]">
            {progress.roundsPlayed}
          </div>
          <div className="mt-0.5 text-[12px] font-semibold text-[#1F2A44]">
            Rounds Played
          </div>
        </div>

        <div className="rounded-[18px] bg-[#E0F9F2] p-3 text-center">
          <div className="text-[24px] font-bold tabular-nums text-[#147A61]">
            {gamesTried}
          </div>
          <div className="mt-0.5 text-[12px] font-semibold text-[#1F2A44]">
            Games Tried
          </div>
        </div>
      </section>

      {/* Skill Growth Overview */}
      <section aria-labelledby="skill-growth-heading">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 id="skill-growth-heading" className="text-[18px] font-bold text-[#1F2A44]">
            Skill Improvement
          </h2>
          {improvedCount > 0 && (
            <span className="text-[13px] font-semibold text-[#147A61]">
              {improvedCount} {improvedCount === 1 ? 'skill' : 'skills'} improved
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {categoryGrowthList.map((item) => (
            <div
              key={item.theme.id}
              className="flex flex-col justify-between gap-2 rounded-[18px] border border-[#E6ECF8] bg-white p-3 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: item.theme.tint }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[18px]"
                  aria-hidden="true"
                >
                  {item.theme.emoji}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-bold text-[#1F2A44]">
                    {item.theme.label}
                  </div>
                  <div className="text-[11px] font-medium text-[#7A86A3] tabular-nums">
                    {item.latestAccuracy !== null
                      ? `Latest: ${item.latestAccuracy}%`
                      : '0 plays'}
                  </div>
                </div>
              </div>

              <div>
                <StatusChip status={item.status} label={item.label} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* History / Best Stars Switcher */}
      <div
        role="tablist"
        aria-label="Progress details"
        className="grid grid-cols-2 gap-1.5 rounded-[16px] border border-[#E6ECF8] bg-white/80 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'history'}
          onClick={() => setActiveTab('history')}
          className={`min-h-[44px] rounded-[12px] text-[14px] font-bold transition-colors ${
            activeTab === 'history'
              ? 'bg-white text-[#1F2A44] shadow-xs'
              : 'text-[#7A86A3] hover:text-[#1F2A44]'
          }`}
        >
          Learning History
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'skills'}
          onClick={() => setActiveTab('skills')}
          className={`min-h-[44px] rounded-[12px] text-[14px] font-bold transition-colors ${
            activeTab === 'skills'
              ? 'bg-white text-[#1F2A44] shadow-xs'
              : 'text-[#7A86A3] hover:text-[#1F2A44]'
          }`}
        >
          Best Stars
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'history' ? (
        <section aria-labelledby="history-heading">
          <h2 id="history-heading" className="sr-only">
            Learning History
          </h2>

          {historyWithAssessments.length === 0 ? (
            <div className="rounded-[24px] border border-[#E6ECF8] bg-white px-5 py-8 text-center">
              <div className="text-[36px]" aria-hidden="true">
                🌱
              </div>
              <div className="mt-2 text-[17px] font-bold text-[#1F2A44]">
                No games played yet
              </div>
              <p className="mt-1 text-[14px] font-medium text-[#7A86A3]">
                Play any game to see your learning history and whether your skills improved!
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {historyWithAssessments.map(({ record, assessment, emoji }) => {
                const theme = CATEGORY_THEMES[record.category];
                return (
                  <div
                    key={record.id}
                    className="flex flex-col gap-2.5 rounded-[18px] border border-[#E6ECF8] bg-white p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          style={{ backgroundColor: theme.tint }}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-[22px]"
                          aria-hidden="true"
                        >
                          {emoji}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[15px] font-bold text-[#1F2A44]">
                            {record.gameTitle}
                          </div>
                          <div className="text-[12px] font-medium text-[#7A86A3]">
                            {formatSessionTime(record.timestamp)}
                          </div>
                        </div>
                      </div>

                      <StarRating stars={record.stars} size="sm" />
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#E6ECF8] pt-2">
                      <span className="text-[12px] font-medium text-[#7A86A3] tabular-nums">
                        {assessment.detail}
                      </span>
                      <StatusChip status={assessment.status} label={assessment.label} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <section aria-labelledby="best-scores-heading">
          <h2 id="best-scores-heading" className="sr-only">
            Best Stars by Game
          </h2>

          <div className="flex flex-col gap-2.5">
            {quizGames.map((game) => {
              const theme = CATEGORY_THEMES[game.category];
              const best = progress.bestScores[game.id] ?? 0;
              const playCount = progress.plays[game.id] ?? 0;
              return (
                <div
                  key={game.id}
                  className="flex items-center justify-between gap-3 rounded-[18px] border border-[#E6ECF8] bg-white px-3.5 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{ backgroundColor: theme.tint }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-[22px]"
                      aria-hidden="true"
                    >
                      {game.emoji}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[15px] font-bold text-[#1F2A44]">
                        {game.title}
                      </div>
                      <div className="text-[12px] font-medium text-[#7A86A3] tabular-nums">
                        {playCount === 0
                          ? 'Not played yet'
                          : `Played ${playCount} ${playCount === 1 ? 'time' : 'times'}`}
                      </div>
                    </div>
                  </div>

                  <StarRating stars={best} size="sm" />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Start over (two-tap confirmation) */}
      <section className="pt-2">
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleResetTap}
            style={
              confirmReset
                ? { backgroundColor: COLORS.orange, color: '#FFFFFF' }
                : { backgroundColor: '#FFFFFF', color: COLORS.ink, borderColor: '#E6ECF8', borderWidth: 1 }
            }
            className="press-shadow-soft inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            <RotateCcw className="h-4 w-4" />
            <span>
              {confirmReset ? 'Tap again to start over' : 'Start over'}
            </span>
          </button>

          {confirmReset && (
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[44px] w-full rounded-full text-[14px] font-semibold text-[#7A86A3] hover:text-[#1F2A44]"
            >
              Keep my stars
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
