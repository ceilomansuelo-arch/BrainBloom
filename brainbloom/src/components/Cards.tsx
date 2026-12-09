import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import type { CategoryTheme } from '../tokens';
import type { GameEntry } from '../data/content';

interface CategoryCardProps {
  theme: CategoryTheme;
  onClick: () => void;
}

const CATEGORY_GRADIENTS: Record<CategoryTheme['id'], string> = {
  abc: 'linear-gradient(145deg, #FF5C8A 0%, #FF789E 100%)',
  numbers: 'linear-gradient(145deg, #F5930A 0%, #FFB547 100%)',
  animals: 'linear-gradient(145deg, #22B592 0%, #44D6B2 100%)',
  shapes: 'linear-gradient(145deg, #7C4DFF 0%, #A37BFF 100%)',
};

export function CategoryCard({ theme, onClick }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ background: CATEGORY_GRADIENTS[theme.id] }}
      className="press-shadow relative flex min-h-[144px] w-full flex-col items-start justify-between overflow-hidden rounded-[24px] p-4 text-left text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
    >
      <span
        className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/15"
        aria-hidden="true"
      />
      <span
        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-[12px] bg-white/25 text-[28px]"
        aria-hidden="true"
      >
        {theme.emoji}
      </span>
      <div className="relative z-10 mt-3">
        <div className="text-[20px] leading-tight font-bold">{theme.label}</div>
        <div className="mt-0.5 text-[13px] font-medium text-white/95">{theme.subtitle}</div>
      </div>
    </button>
  );
}

interface GameRowProps {
  game: GameEntry;
  theme: CategoryTheme;
  completed?: boolean;
  onPlay: () => void;
}

export function GameRow({ game, theme, completed = false, onPlay }: GameRowProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      style={{ borderColor: completed ? '#A7EBD8' : `${theme.color}24` }}
      className="press-shadow-soft flex min-h-[76px] w-full items-center gap-3 rounded-[20px] border-2 bg-white p-3.5 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
    >
      <div
        style={{ backgroundColor: completed ? '#E0F9F2' : theme.tint }}
        className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] text-[24px]"
        aria-hidden="true"
      >
        {game.emoji}
        {completed && (
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#2EC4A0] text-white shadow-xs">
            <Check className="h-3 w-3 stroke-[3]" />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-[16px] font-bold text-[#1F2A44]">{game.title}</div>
        <div className="mt-0.5 truncate text-[12px] font-medium text-[#7A86A3]">{game.subtitle}</div>
      </div>

      <span
        style={{ backgroundColor: completed ? '#2EC4A0' : theme.color }}
        className="inline-flex min-h-[38px] shrink-0 items-center gap-0.5 rounded-full px-3.5 py-1.5 text-[13px] font-bold text-white whitespace-nowrap"
        aria-hidden="true"
      >
        <span>{completed ? 'Replay' : 'Play'}</span>
        <ChevronRight className="h-4 w-4 stroke-[2.5]" />
      </span>
    </button>
  );
}
