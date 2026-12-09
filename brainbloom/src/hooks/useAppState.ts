import { useCallback, useState } from 'react';
import { GAMES_REGISTRY } from '../data/content';
import type { CategoryId } from '../tokens';

export interface SessionRecord {
  id: string;
  gameId: string;
  gameTitle: string;
  category: CategoryId;
  stars: 1 | 2 | 3;
  misses: number;
  rounds: number;
  accuracyPct: number;
  timestamp: number;
}

export interface BrainBloomProgress {
  name: string;
  totalStars: number;
  roundsPlayed: number;
  bestScores: Record<string, number>;
  plays: Record<string, number>;
  history: SessionRecord[];
}

const STORAGE_KEY = 'brainbloom_progress_v1';

const DEFAULT_STATE: BrainBloomProgress = {
  name: '',
  totalStars: 0,
  roundsPlayed: 0,
  bestScores: {},
  plays: {},
  history: [],
};

function loadProgress(): BrainBloomProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<BrainBloomProgress>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      roundsPlayed: typeof parsed.roundsPlayed === 'number' ? parsed.roundsPlayed : 0,
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      plays: parsed.plays && typeof parsed.plays === 'object' ? parsed.plays : {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveProgress(state: BrainBloomProgress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore localStorage quota or private mode failures
  }
}

export function useAppState() {
  const [progress, setProgress] = useState<BrainBloomProgress>(() => loadProgress());

  const setName = useCallback((name: string) => {
    const cleaned = name.trim() || 'Little Learner';
    setProgress((prev) => {
      const next = { ...prev, name: cleaned };
      saveProgress(next);
      return next;
    });
  }, []);

  const recordGameComplete = useCallback(
    (gameId: string, starsEarned: 1 | 2 | 3, roundsInGame: number, misses = 0) => {
      const gameMeta = GAMES_REGISTRY.find((g) => g.id === gameId);
      const totalAttempts = Math.max(1, roundsInGame + misses);
      const accuracyPct = Math.max(0, Math.min(100, Math.round((roundsInGame / totalAttempts) * 100)));

      const entry: SessionRecord = {
        id: `${gameId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        gameId,
        gameTitle: gameMeta?.title ?? gameId,
        category: gameMeta?.category ?? 'abc',
        stars: starsEarned,
        misses,
        rounds: roundsInGame,
        accuracyPct,
        timestamp: Date.now(),
      };

      setProgress((prev) => {
        const prevBest = prev.bestScores[gameId] ?? 0;
        const prevPlays = prev.plays[gameId] ?? 0;
        const next: BrainBloomProgress = {
          ...prev,
          totalStars: prev.totalStars + starsEarned,
          roundsPlayed: prev.roundsPlayed + roundsInGame,
          bestScores: {
            ...prev.bestScores,
            [gameId]: Math.max(prevBest, starsEarned),
          },
          plays: {
            ...prev.plays,
            [gameId]: prevPlays + 1,
          },
          history: [entry, ...prev.history].slice(0, 50),
        };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    progress,
    setName,
    recordGameComplete,
    resetProgress,
  };
}
