import React, { useState } from 'react';
import { Chip } from '../components/ChipsAndTags';
import { VideoCard } from '../components/MediaWidgets';
import { VIDEOS, type VideoItem } from '../data/content';
import { CATEGORY_THEMES, COLORS, type CategoryId } from '../tokens';

interface VideosScreenProps {
  onSelectVideo: (video: VideoItem) => void;
}

type VideoFilter = 'all' | CategoryId;

const FILTERS: Array<{ id: VideoFilter; label: string; emoji?: string; color: string }> = [
  { id: 'all', label: 'All', color: COLORS.blue },
  { id: 'abc', label: 'ABC', emoji: '🔤', color: CATEGORY_THEMES.abc.color },
  { id: 'numbers', label: 'Numbers', emoji: '🔢', color: CATEGORY_THEMES.numbers.color },
  { id: 'animals', label: 'Animals', emoji: '🦁', color: CATEGORY_THEMES.animals.color },
  { id: 'shapes', label: 'Shapes', emoji: '⭐', color: CATEGORY_THEMES.shapes.color },
];

export function VideosScreen({ onSelectVideo }: VideosScreenProps) {
  const [filter, setFilter] = useState<VideoFilter>('all');

  const visibleVideos =
    filter === 'all' ? VIDEOS : VIDEOS.filter((v) => v.category === filter);

  return (
    <div className="flex min-h-full flex-col gap-5 bg-gradient-to-b from-[#E6F4FF] via-[#F7FAFF] to-[#FFF7EC] px-5 pt-5 pb-6">
      <header>
        <h1 className="text-[28px] leading-tight font-bold text-[#1F2A44]">Videos</h1>
        <p className="mt-1 text-[15px] font-medium text-[#7A86A3]">
          Sing, count, and learn together!
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Filter videos by category"
        className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 py-1"
      >
        {FILTERS.map((f) => (
          <Chip
            key={f.id}
            label={f.label}
            emoji={f.emoji}
            selected={filter === f.id}
            selectedColor={f.color}
            onClick={() => setFilter(f.id)}
          />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {visibleVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            variant="row"
            onClick={() => onSelectVideo(video)}
          />
        ))}
      </div>
    </div>
  );
}
