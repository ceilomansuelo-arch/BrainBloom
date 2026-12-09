import React from 'react';
import { ChevronRight } from 'lucide-react';
import { CategoryCard } from '../components/Cards';
import { VideoCard } from '../components/MediaWidgets';
import { PWAInstallButton } from '../components/PWAStatus';
import { VIDEOS, type VideoItem } from '../data/content';
import { CATEGORY_THEMES, COLORS, type CategoryId } from '../tokens';

interface HomeScreenProps {
  name: string;
  onSelectCategory: (category: CategoryId) => void;
  onSelectVideo: (video: VideoItem) => void;
  onSeeAllVideos: () => void;
}

const ORDERED_CATEGORIES: CategoryId[] = ['abc', 'numbers', 'animals', 'shapes'];

export function HomeScreen({
  name,
  onSelectCategory,
  onSelectVideo,
  onSeeAllVideos,
}: HomeScreenProps) {
  return (
    <div className="relative flex min-h-full flex-col gap-6 overflow-hidden bg-gradient-to-b from-[#E5F4FF] via-[#F6FAFF] to-[#FFF6EA] px-5 pt-4 pb-6">
      {/* Soft pastel sky & sunshine background washes */}
      <div
        className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-[#FFE4B8]/55 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-44 -left-12 h-40 w-40 rounded-full bg-[#FFD9E8]/50 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-10 h-44 w-44 rounded-full bg-[#D8F7EC]/55 blur-2xl"
        aria-hidden="true"
      />

      {/* Header row */}
      <header className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[24px] font-bold tracking-tight whitespace-nowrap">
            <span style={{ color: COLORS.pink }}>Brain</span>
            <span style={{ color: COLORS.orange }}>Bloom</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <PWAInstallButton />
        </div>
      </header>

      {/* Greeting */}
      <section className="relative z-10">
        <h1 className="text-[28px] leading-tight font-bold text-[#1F2A44] text-balance">
          Hi, {name}!
        </h1>
      </section>

      {/* 2x2 Category Grid */}
      <section className="relative z-10" aria-label="Learning categories">
        <div className="grid grid-cols-2 gap-3.5">
          {ORDERED_CATEGORIES.map((catId) => (
            <CategoryCard
              key={catId}
              theme={CATEGORY_THEMES[catId]}
              onClick={() => onSelectCategory(catId)}
            />
          ))}
        </div>
      </section>

      {/* Watch & Learn carousel */}
      <section className="relative z-10" aria-labelledby="watch-learn-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="watch-learn-heading" className="text-[20px] font-bold text-[#1F2A44]">
            Watch &amp; Learn
          </h2>
          <button
            type="button"
            onClick={onSeeAllVideos}
            className="inline-flex min-h-[40px] items-center gap-0.5 rounded-full bg-[#E6F0FF] px-3.5 text-[14px] font-semibold text-[#2563EB] hover:bg-[#D5E6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            <span>See all</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="no-scrollbar -mx-5 flex gap-3.5 overflow-x-auto px-5 pb-2">
          {VIDEOS.slice(0, 4).map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              variant="carousel"
              onClick={() => onSelectVideo(video)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
