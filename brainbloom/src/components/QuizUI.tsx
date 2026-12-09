import React from 'react';
import { Check, Star } from 'lucide-react';
import { COLORS } from '../tokens';

interface AnswerTileProps {
  display: string;
  label: string;
  isEmoji?: boolean;
  tintColor: string;
  accentColor: string;
  status: 'idle' | 'correct' | 'wrong';
  disabled?: boolean;
  onClick: () => void;
}

export function AnswerTile({
  display,
  label,
  isEmoji = false,
  tintColor,
  accentColor,
  status,
  disabled = false,
  onClick,
}: AnswerTileProps) {
  const isCorrect = status === 'correct';
  const isWrong = status === 'wrong';

  const bgColor = isCorrect ? COLORS.green : tintColor;
  const textColor = isCorrect ? '#FFFFFF' : COLORS.ink;

  const isLongWord = !isEmoji && display.length > 4;

  return (
    <button
      type="button"
      disabled={disabled || isWrong}
      onClick={onClick}
      aria-label={label}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        borderColor: isCorrect ? COLORS.greenDeep : `${accentColor}30`,
      }}
      className={`press-shadow relative flex min-h-[104px] w-full flex-col items-center justify-center rounded-[24px] border-2 px-3 py-4 text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40 ${
        isCorrect ? 'animate-pop-celebrate' : ''
      } ${isWrong ? 'animate-gentle-shake opacity-40 shadow-none pointer-events-none' : ''}`}
    >
      <span
        className={
          isEmoji
            ? 'text-[44px] leading-none'
            : isLongWord
              ? 'text-[22px] leading-tight font-bold'
              : 'text-[38px] leading-none font-bold'
        }
      >
        {display}
      </span>

      {isEmoji && (
        <span className="mt-1.5 text-[14px] font-semibold leading-tight opacity-90">
          {label}
        </span>
      )}

      {isCorrect && (
        <span
          className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-[12px] font-bold text-white"
          aria-hidden="true"
        >
          <Check className="h-3.5 w-3.5 stroke-[3]" />
          Nice!
        </span>
      )}
    </button>
  );
}

interface ProgressBarProps {
  current: number;
  total: number;
  color?: string;
}

export function ProgressBar({ current, total, color = COLORS.blue }: ProgressBarProps) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div className="flex w-full items-center gap-3">
      <div
        className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#E6ECF8]"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <div
          style={{ width: `${pct}%`, backgroundColor: color }}
          className="h-full rounded-full transition-[width] duration-300 ease-out"
        />
      </div>
      <span className="text-[14px] font-bold tabular-nums text-[#1F2A44]">
        {current}/{total}
      </span>
    </div>
  );
}

interface StarRatingProps {
  stars: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function StarRating({ stars, max = 3, size = 'md' }: StarRatingProps) {
  const sizeClass =
    size === 'lg' ? 'h-12 w-12' : size === 'md' ? 'h-7 w-7' : 'h-4 w-4';

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`${stars} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, idx) => {
        const filled = idx < stars;
        return (
          <Star
            key={idx}
            className={`${sizeClass} ${
              filled
                ? 'fill-[#FBBF24] text-[#F59E0B] drop-shadow-sm'
                : 'fill-[#E2E8F0] text-[#CBD5E1]'
            }`}
          />
        );
      })}
    </div>
  );
}
