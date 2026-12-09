import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { PrimaryButton, SmallGhostButton } from '../components/Buttons';
import { SpeakerButton } from '../components/MediaWidgets';
import { ProgressBar } from '../components/QuizUI';
import type { GameEntry } from '../data/content';
import {
  buildCheckpoints,
  getTracingRoundSet,
  type Point,
  type TracingItem,
} from '../data/tracingPaths';
import { useSpeech } from '../hooks/useSpeech';
import { CATEGORY_THEMES } from '../tokens';

interface TracingScreenProps {
  game: GameEntry;
  onBack: () => void;
  onComplete: (roundsPlayed: number) => void;
}

const LOGICAL_SIZE = 300;
const HIT_RADIUS = 38;
const PASS_THRESHOLD = 0.94;

export function TracingScreen({ game, onBack, onComplete }: TracingScreenProps) {
  const theme = CATEGORY_THEMES[game.category];
  const items = useMemo(
    () => getTracingRoundSet(game.category, game.rounds),
    [game.category, game.rounds]
  );

  const [roundIdx, setRoundIdx] = useState(0);
  const [visitedSet, setVisitedSet] = useState<Set<number>>(() => new Set());
  const [completed, setCompleted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<Point | null>(null);

  const { speak, isSpeaking } = useSpeech();

  const currentItem: TracingItem = items[roundIdx];
  const checkpoints = useMemo(
    () => (currentItem ? buildCheckpoints(currentItem.strokes) : []),
    [currentItem]
  );

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setVisitedSet(new Set());
    setCompleted(false);
    isDrawingRef.current = false;
    lastPointRef.current = null;
  }, []);

  useEffect(() => {
    clearCanvas();
    if (!currentItem) return;
    const timer = window.setTimeout(() => {
      speak(currentItem.speechStart);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [currentItem, clearCanvas, speak]);

  const toLogicalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * LOGICAL_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * LOGICAL_SIZE,
    };
  };

  const markNearCheckpoints = useCallback(
    (pt: Point) => {
      setVisitedSet((prev) => {
        let changed = false;
        const next = new Set(prev);
        for (let i = 0; i < checkpoints.length; i++) {
          if (!next.has(i)) {
            const cp = checkpoints[i];
            if (Math.hypot(pt.x - cp.x, pt.y - cp.y) <= HIT_RADIUS) {
              next.add(i);
              changed = true;
            }
          }
        }
        if (!changed) return prev;

        if (!completed && checkpoints.length > 0 && next.size / checkpoints.length >= PASS_THRESHOLD) {
          setCompleted(true);
          if (currentItem) {
            speak(currentItem.speechComplete);
          }
        }
        return next;
      });
    },
    [checkpoints, completed, currentItem, speak]
  );

  const drawSegment = (from: Point, to: Point) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const scale = canvas.width / LOGICAL_SIZE;
    ctx.strokeStyle = theme.color;
    ctx.lineWidth = 22 * scale;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x * scale, from.y * scale);
    ctx.lineTo(to.x * scale, to.y * scale);
    ctx.stroke();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toLogicalPoint(e);
    isDrawingRef.current = true;
    lastPointRef.current = pt;
    drawSegment(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
    markNearCheckpoints(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = toLogicalPoint(e);
    const prev = lastPointRef.current ?? pt;
    drawSegment(prev, pt);
    lastPointRef.current = pt;
    markNearCheckpoints(pt);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleNext = () => {
    if (roundIdx + 1 >= items.length) {
      onComplete(items.length);
    } else {
      setRoundIdx((r) => r + 1);
    }
  };

  if (!currentItem) return null;

  const pct =
    checkpoints.length > 0
      ? Math.min(100, Math.round((visitedSet.size / checkpoints.length) * 100))
      : 0;

  const firstStrokeStart = currentItem.strokes[0]?.[0];

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${theme.tint}99 0%, #FFFFFF 45%, #FFFDF7 100%)`,
      }}
      className="flex min-h-full flex-col justify-between px-5 pt-4 pb-6"
    >
      {/* Header + Round Progress */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <SmallGhostButton onClick={onBack} aria-label="Back to Games">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </SmallGhostButton>

          <h1 className="truncate text-[18px] font-bold text-[#1F2A44]">{game.title}</h1>

          <SpeakerButton
            onSpeak={() => speak(currentItem.speechStart)}
            isSpeaking={isSpeaking}
            color={theme.color}
            label="Read tracing guide aloud"
          />
        </div>

        <ProgressBar current={roundIdx + 1} total={items.length} color={theme.color} />
      </header>

      {/* Prompt + Tracing Pad */}
      <main className="my-3 flex flex-1 flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-2 text-center">
          <span className="text-[28px]" aria-hidden="true">
            {currentItem.emoji}
          </span>
          <h2 aria-live="polite" className="text-[20px] font-bold text-[#1F2A44]">
            {currentItem.prompt}
          </h2>
        </div>

        {/* 300x300 Interactive Tracing Canvas */}
        <div
          style={{
            borderColor: completed ? theme.color : `${theme.color}35`,
            backgroundColor: '#FAFCFF',
          }}
          className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-[28px] border-3 shadow-sm"
        >
          {/* Guide SVG Layer */}
          <svg
            viewBox="0 0 300 300"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Soft wide track */}
            {currentItem.strokes.map((stroke, idx) => {
              const d = stroke
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                .join(' ');
              return (
                <g key={idx}>
                  <path
                    d={d}
                    fill="none"
                    stroke={theme.tint}
                    strokeWidth={32}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={theme.color}
                    strokeWidth={4}
                    strokeDasharray="8 10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.65}
                  />
                </g>
              );
            })}

            {/* Lit checkpoint dots */}
            {checkpoints.map((cp, idx) =>
              visitedSet.has(idx) ? (
                <circle
                  key={idx}
                  cx={cp.x}
                  cy={cp.y}
                  r={4}
                  fill={theme.color}
                  opacity={0.75}
                />
              ) : null
            )}

            {/* Start marker */}
            {firstStrokeStart && !completed && (
              <g>
                <circle
                  cx={firstStrokeStart.x}
                  cy={firstStrokeStart.y}
                  r={14}
                  fill={theme.color}
                  opacity={0.22}
                />
                <circle cx={firstStrokeStart.x} cy={firstStrokeStart.y} r={8} fill={theme.color} />
              </g>
            )}
          </svg>

          {/* Animal start & end badges for Animal Path Tracing */}
          {currentItem.startEmoji && currentItem.endEmoji && (
            <div className="pointer-events-none absolute inset-0">
              <span
                style={{
                  left: `${(currentItem.strokes[0][0].x / LOGICAL_SIZE) * 100}%`,
                  top: `${(currentItem.strokes[0][0].y / LOGICAL_SIZE) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-[32px]"
                aria-hidden="true"
              >
                {currentItem.startEmoji}
              </span>
              <span
                style={{
                  left: `${(currentItem.strokes[0][currentItem.strokes[0].length - 1].x / LOGICAL_SIZE) * 100}%`,
                  top: `${(currentItem.strokes[0][currentItem.strokes[0].length - 1].y / LOGICAL_SIZE) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-[32px]"
                aria-hidden="true"
              >
                {currentItem.endEmoji}
              </span>
            </div>
          )}

          {/* Foreground Drawing Canvas (2x crisp backing store) */}
          <canvas
            ref={canvasRef}
            width={600}
            height={600}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={`Tracing pad for ${currentItem.title}`}
            className="relative z-10 h-full w-full cursor-crosshair touch-none"
          />
        </div>

        {/* Status / Feedback Pill */}
        <div className="flex min-h-[36px] items-center justify-center">
          {completed ? (
            <div
              style={{ backgroundColor: theme.tint, color: '#1F2A44' }}
              className="animate-pop-celebrate inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[15px] font-bold"
            >
              <CheckCircle2 style={{ color: theme.color }} className="h-4 w-4" />
              <span>Great tracing!</span>
            </div>
          ) : (
            <span className="text-[14px] font-semibold text-[#7A86A3] tabular-nums">
              Follow the dotted line · {pct}% traced
            </span>
          )}
        </div>
      </main>

      {/* Bottom Controls */}
      <footer className="flex items-center gap-3">
        <button
          type="button"
          onClick={clearCanvas}
          aria-label="Clear tracing"
          className="press-shadow-soft inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-[#F5F7FD] px-5 py-3 text-[15px] font-bold text-[#1F2A44] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Clear</span>
        </button>

        <PrimaryButton
          color={theme.color}
          fullWidth
          disabled={!completed}
          onClick={handleNext}
        >
          <span>{roundIdx + 1 >= items.length ? 'Finish!' : 'Next'}</span>
          <ArrowRight className="h-5 w-5" />
        </PrimaryButton>
      </footer>
    </div>
  );
}
