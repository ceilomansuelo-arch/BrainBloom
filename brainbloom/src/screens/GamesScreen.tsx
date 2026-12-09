import React from 'react';
import { Check, ChevronLeft, Gamepad2 } from 'lucide-react';
import { GameRow } from '../components/Cards';
import { GAMES_REGISTRY, type GameEntry } from '../data/content';
import { CATEGORY_THEMES, type CategoryId } from '../tokens';

interface GamesScreenProps {
  selectedCategory: CategoryId;
  completedGameIds?: string[];
  onSelectCategory: (cat: CategoryId) => void;
  onPlayGame: (game: GameEntry) => void;
  onBack?: () => void;
}

const CATEGORIES: CategoryId[] = ['abc', 'numbers', 'animals', 'shapes'];

const CATEGORY_BADGES: Record<CategoryId, { label: string; isText: boolean }> = {
  abc: { label: 'ABC', isText: true },
  numbers: { label: '123', isText: true },
  animals: { label: '🦁', isText: false },
  shapes: { label: '▲', isText: true },
};

export function GamesScreen({
  selectedCategory,
  completedGameIds = [],
  onSelectCategory,
  onPlayGame,
  onBack,
}: GamesScreenProps) {
  const activeTheme = CATEGORY_THEMES[selectedCategory];
  const games = GAMES_REGISTRY.filter((g) => g.category === selectedCategory);
  const playableGames = games.filter((g) => g.mode === 'quiz' || g.mode === 'tracing');
  const finishedPlayableCount = playableGames.filter((g) => completedGameIds.includes(g.id)).length;

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${activeTheme.tint} 0%, #F7FAFF 38%, #FFF9F1 100%)`,
      }}
      className="flex min-h-full flex-col gap-5 px-5 pt-4 pb-6"
    >
      {/* Centered Figma Header */}
      <header className="relative flex flex-col items-center text-center">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="absolute top-0 left-0 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F2A44] shadow-xs hover:bg-[#F5F7FD] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
          </button>
        )}

        <div className="flex items-center justify-center gap-2 pt-1">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#EFE9FE] text-[#8B5CF6]"
            aria-hidden="true"
          >
            <Gamepad2 className="h-5 w-5" />
          </span>
          <h1 className="text-[24px] leading-tight font-bold text-[#1F2A44]">Games</h1>
        </div>
        <p className="mt-1 text-[14px] font-medium text-[#7A86A3]">
          Choose a category to play!
        </p>
      </header>

      {/* Figma 2x2 Category Selector Grid */}
      <div
        role="tablist"
        aria-label="Game categories"
        className="grid grid-cols-2 gap-3"
      >
        {CATEGORIES.map((catId) => {
          const theme = CATEGORY_THEMES[catId];
          const isSelected = selectedCategory === catId;
          const catCount = GAMES_REGISTRY.filter((g) => g.category === catId).length;
          const badge = CATEGORY_BADGES[catId];

          return (
            <button
              key={catId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(catId)}
              style={
                isSelected
                  ? {
                      borderColor: theme.color,
                      backgroundColor: theme.tint,
                    }
                  : {
                      borderColor: '#E6ECF8',
                      backgroundColor: '#FFFFFF',
                    }
              }
              className="press-shadow-soft relative flex min-h-[76px] items-center gap-3 rounded-[18px] border-2 px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
            >
              {/* Selected Checkmark */}
              {isSelected && (
                <span
                  style={{ backgroundColor: theme.color }}
                  className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full text-white shadow-xs"
                  aria-hidden="true"
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
              )}

              {/* Category Square Tile */}
              <span
                style={{ backgroundColor: theme.color }}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-white ${
                  badge.isText ? 'text-[14px] font-bold tracking-tight' : 'text-[22px]'
                }`}
                aria-hidden="true"
              >
                {badge.label}
              </span>

              <div className="min-w-0">
                <div className="truncate text-[16px] leading-tight font-bold text-[#1F2A44]">
                  {theme.label}
                </div>
                <div className="mt-0.5 text-[12px] font-medium text-[#7A86A3] tabular-nums">
                  {catCount} {catCount === 1 ? 'Game' : 'Games'}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Category Header */}
      <div className="flex items-center justify-between pt-1">
        <h2 className="text-[18px] font-bold text-[#1F2A44]">
          {activeTheme.label} Games
        </h2>
        <span className="text-[13px] font-semibold text-[#7A86A3] tabular-nums">
          {finishedPlayableCount}/{playableGames.length} Finished
        </span>
      </div>

      {/* Game list */}
      <div className="flex flex-col gap-3">
        {games.map((game) => (
          <GameRow
            key={game.id}
            game={game}
            theme={activeTheme}
            completed={completedGameIds.includes(game.id)}
            onPlay={() => onPlayGame(game)}
          />
        ))}
      </div>
    </div>
  );
}
