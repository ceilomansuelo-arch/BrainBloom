import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Pause, Play } from 'lucide-react';
import { SmallGhostButton } from '../components/Buttons';
import { SpeakerButton, VideoCard } from '../components/MediaWidgets';
import { VIDEOS, type VideoItem } from '../data/content';
import { useSpeech } from '../hooks/useSpeech';
import { CATEGORY_THEMES } from '../tokens';

interface VideoPlayerScreenProps {
  video: VideoItem;
  onBack: () => void;
  onSelectVideo: (video: VideoItem) => void;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VideoPlayerScreen({
  video,
  onBack,
  onSelectVideo,
}: VideoPlayerScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [realDuration, setRealDuration] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { speak, stop, isSpeaking } = useSpeech();
  const theme = CATEGORY_THEMES[video.category];

  const totalDuration = realDuration ?? video.durationSeconds;

  useEffect(() => {
    setIsPlaying(false);
    setElapsed(0);
    setRealDuration(null);
    stop();
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [video.id, stop]);

  // Simulated timer for placeholder videos without a videoSrc file
  useEffect(() => {
    if (video.videoSrc || !isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= totalDuration) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [video.videoSrc, isPlaying, totalDuration]);

  const togglePlay = () => {
    if (video.videoSrc && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        stop();
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      stop();
    } else {
      setIsPlaying(true);
      speak(video.narration);
    }
  };

  const handleScrub = (nextTime: number) => {
    setElapsed(nextTime);
    if (video.videoSrc && videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const related = VIDEOS.filter((v) => v.id !== video.id).slice(0, 3);

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${theme.tint}99 0%, #F9FBFF 42%, #FFF9F2 100%)`,
      }}
      className="flex min-h-full flex-col gap-5 px-5 pt-4 pb-6"
    >
      <header className="flex items-center justify-between gap-2">
        <SmallGhostButton
          onClick={() => {
            stop();
            if (videoRef.current) {
              videoRef.current.pause();
            }
            onBack();
          }}
          aria-label="Back to Videos"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </SmallGhostButton>

        <span className="truncate text-[16px] font-bold text-[#1F2A44]">
          {video.title}
        </span>

        <SpeakerButton
          onSpeak={() => speak(`${video.playerTitle}. ${video.description}`)}
          isSpeaking={isSpeaking}
          color={theme.color}
          label="Read video story aloud"
        />
      </header>

      {/* Hero Video Player Thumbnail + Scrubber */}
      <section aria-label="Video player">
        <div
          style={
            video.videoSrc
              ? { backgroundColor: '#1F2A44' }
              : {
                  background: `linear-gradient(135deg, ${video.gradientFrom}, ${video.gradientTo})`,
                }
          }
          className="relative flex h-[230px] w-full flex-col items-center justify-end overflow-hidden rounded-[24px] shadow-sm"
        >
          {video.videoSrc ? (
            <>
              <video
                ref={videoRef}
                src={video.videoSrc}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration;
                  if (Number.isFinite(dur) && dur > 0) {
                    setRealDuration(Math.round(dur));
                  }
                }}
                onTimeUpdate={(e) => {
                  setElapsed(Math.floor(e.currentTarget.currentTime));
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => {
                  setIsPlaying(false);
                  setElapsed(0);
                }}
                className="absolute inset-0 h-full w-full cursor-pointer bg-black object-contain"
              />
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play video"
                  className="press-shadow relative z-10 mb-auto mt-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#1F2A44] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
                >
                  <Play className="h-7 w-7 fill-current ml-0.5" />
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-4">
              <div className="flex items-center gap-3">
                <span
                  className={`text-[76px] leading-none transition-transform duration-500 ${
                    isPlaying ? 'scale-110' : ''
                  }`}
                  aria-hidden="true"
                >
                  {video.emoji}
                </span>
                <span className="text-[40px] leading-none opacity-90" aria-hidden="true">
                  {video.secondaryEmoji}
                </span>
              </div>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="press-shadow mt-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#1F2A44] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6 fill-current" />
                ) : (
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                )}
              </button>
            </div>
          )}

          {/* Scrubber Bar */}
          <div className="relative z-10 w-full bg-gradient-to-t from-black/75 via-black/40 to-transparent px-3.5 pt-4 pb-3">
            <div className="flex w-full items-center gap-2.5 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-xs">
              {video.videoSrc && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#1F2A44]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  )}
                </button>
              )}
              <span className="text-[12px] font-bold text-white tabular-nums">
                {formatTime(elapsed)}
              </span>
              <input
                type="range"
                aria-label="Video progress"
                min={0}
                max={totalDuration}
                value={Math.min(elapsed, totalDuration)}
                onChange={(e) => handleScrub(Number(e.target.value))}
                className="h-2 flex-1 cursor-pointer accent-white"
              />
              <span className="text-[12px] font-bold text-white tabular-nums">
                {formatTime(totalDuration)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-[24px] font-bold text-[#1F2A44]">{video.playerTitle}</h1>
          <p className="mt-1 text-[15px] font-medium text-[#7A86A3]">
            {video.description}
          </p>
        </div>
      </section>

      {/* Related Videos */}
      <section aria-labelledby="related-videos-heading" className="mt-1">
        <h2 id="related-videos-heading" className="mb-3 text-[18px] font-bold text-[#1F2A44]">
          Related Videos
        </h2>
        <div className="flex flex-col gap-3">
          {related.map((item) => (
            <VideoCard
              key={item.id}
              video={item}
              variant="row"
              onClick={() => onSelectVideo(item)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
