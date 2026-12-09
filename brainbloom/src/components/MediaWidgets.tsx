import React from 'react';
import { Play, Volume2 } from 'lucide-react';
import { CATEGORY_THEMES, COLORS } from '../tokens';
import type { VideoItem } from '../data/content';

interface SpeakerButtonProps {
  onSpeak: () => void;
  isSpeaking?: boolean;
  label?: string;
  color?: string;
  size?: 'md' | 'lg';
}

export function SpeakerButton({
  onSpeak,
  isSpeaking = false,
  label = 'Read aloud',
  color = COLORS.blue,
  size = 'md',
}: SpeakerButtonProps) {
  const dims = size === 'lg' ? 'h-14 w-14' : 'h-12 w-12';
  return (
    <button
      type="button"
      onClick={onSpeak}
      aria-label={label}
      style={{ backgroundColor: color }}
      className={`press-shadow inline-flex ${dims} shrink-0 items-center justify-center rounded-full text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40 ${
        isSpeaking ? 'scale-105' : ''
      }`}
    >
      <Volume2 className={size === 'lg' ? 'h-7 w-7' : 'h-5 w-5'} />
    </button>
  );
}

interface VideoCardProps {
  video: VideoItem;
  variant?: 'carousel' | 'row';
  onClick: () => void;
}

export function VideoCard({ video, variant = 'row', onClick }: VideoCardProps) {
  const theme = CATEGORY_THEMES[video.category];

  if (variant === 'carousel') {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{ borderColor: `${theme.color}28` }}
        className="press-shadow-soft flex w-[184px] shrink-0 flex-col overflow-hidden rounded-[24px] border-2 bg-white text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${video.gradientFrom}, ${video.gradientTo})`,
          }}
          className="relative flex h-[104px] w-full items-center justify-center overflow-hidden"
        >
          <span className="text-[44px]" aria-hidden="true">
            {video.emoji}
          </span>
          <span
            className="absolute right-2.5 bottom-2 rounded-[10px] bg-black/55 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums"
          >
            {video.duration}
          </span>
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1F2A44] shadow-sm ml-2"
            aria-hidden="true"
          >
            <Play className="h-4 w-4 fill-current ml-0.5" />
          </span>
        </div>
        <div className="p-3">
          <div className="truncate text-[15px] font-bold text-[#1F2A44]">{video.title}</div>
          <div className="mt-0.5 text-[12px] font-medium text-[#7A86A3]">
            {theme.label} · {video.duration}
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ borderColor: `${theme.color}24` }}
      className="press-shadow-soft flex min-h-[88px] w-full items-center gap-3.5 rounded-[18px] border-2 bg-white p-3 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
    >
      <div
        style={{
          background: `linear-gradient(135deg, ${video.gradientFrom}, ${video.gradientTo})`,
        }}
        className="relative flex h-[68px] w-[96px] shrink-0 items-center justify-center rounded-[14px]"
      >
        <span className="text-[32px]" aria-hidden="true">
          {video.emoji}
        </span>
        <span
          className="absolute bottom-1.5 right-1.5 rounded-[8px] bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums"
        >
          {video.duration}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-[17px] font-bold text-[#1F2A44]">{video.title}</div>
        <div className="mt-0.5 line-clamp-1 text-[13px] font-normal text-[#7A86A3]">
          {video.description}
        </div>
        <div className="mt-1 text-[12px] font-semibold" style={{ color: theme.color }}>
          {theme.label} · {video.duration}
        </div>
      </div>

      <span
        style={{ backgroundColor: theme.color }}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white"
        aria-hidden="true"
      >
        <Play className="h-5 w-5 fill-current ml-0.5" />
      </span>
    </button>
  );
}
