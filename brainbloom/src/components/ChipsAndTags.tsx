import React from 'react';
import type { DifficultyTag as DifficultyTagType } from '../data/content';

interface ChipProps {
  label: string;
  emoji?: string;
  selected: boolean;
  selectedColor: string;
  onClick: () => void;
}

export function Chip({ label, emoji, selected, selectedColor, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      style={
        selected
          ? { backgroundColor: selectedColor, color: '#FFFFFF' }
          : { backgroundColor: '#F5F7FD', color: '#1F2A44' }
      }
      className={`press-shadow-soft inline-flex min-h-[48px] items-center gap-1.5 rounded-[12px] px-4 py-2 text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40`}
    >
      {emoji && <span aria-hidden="true">{emoji}</span>}
      <span>{label}</span>
    </button>
  );
}

interface DifficultyTagProps {
  tag: DifficultyTagType;
}

const TAG_STYLES: Record<DifficultyTagType, { bg: string; text: string; icon: string }> = {
  Easy: { bg: '#E0F9F2', text: '#147A61', icon: '🌱' },
  Fun: { bg: '#FFF2DC', text: '#B86200', icon: '✨' },
  'Level 2': { bg: '#EFE9FE', text: '#5B21B6', icon: '🚀' },
};

export function DifficultyTag({ tag }: DifficultyTagProps) {
  const style = TAG_STYLES[tag];
  return (
    <span
      style={{ backgroundColor: style.bg, color: style.text }}
      className="inline-flex items-center gap-1 rounded-[12px] px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0"
    >
      <span aria-hidden="true">{style.icon}</span>
      <span>{tag}</span>
    </span>
  );
}
