import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SmallGhostButton } from '../components/Buttons';
import { ShapeGraphic } from '../components/Illustrations';
import { SpeakerButton } from '../components/MediaWidgets';
import { AnswerTile, ProgressBar } from '../components/QuizUI';
import type { GameEntry } from '../data/content';
import { generateQuizRoundSet, type QuizQuestion } from '../data/quizGenerators';
import { useSpeech } from '../hooks/useSpeech';
import { CATEGORY_THEMES } from '../tokens';

interface QuizScreenProps {
  game: GameEntry;
  onBack: () => void;
  onComplete: (misses: number, roundsPlayed: number) => void;
}

const PRAISE_WORDS = ['Yay!', 'Nice!', 'Awesome!', 'You got it!', 'Super!'];

export function QuizScreen({ game, onBack, onComplete }: QuizScreenProps) {
  const theme = CATEGORY_THEMES[game.category];
  const questions = useMemo(() => generateQuizRoundSet(game), [game]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [misses, setMisses] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [solvedId, setSolvedId] = useState<string | null>(null);
  const { speak, isSpeaking } = useSpeech();

  const question: QuizQuestion = questions[roundIdx];

  useEffect(() => {
    if (!question) return;
    const timer = window.setTimeout(() => {
      speak(question.speechText);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [question, speak]);

  const handleSelectOption = (optionId: string) => {
    if (solvedId || wrongIds.includes(optionId)) return;

    if (optionId === question.correctId) {
      setSolvedId(optionId);
      const praise = PRAISE_WORDS[roundIdx % PRAISE_WORDS.length];
      speak(praise);

      window.setTimeout(() => {
        if (roundIdx + 1 >= questions.length) {
          onComplete(misses, questions.length);
        } else {
          setRoundIdx((r) => r + 1);
          setWrongIds([]);
          setSolvedId(null);
        }
      }, 780);
    } else {
      setWrongIds((prev) => [...prev, optionId]);
      setMisses((m) => m + 1);
    }
  };

  if (!question) return null;

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${theme.tint}99 0%, #FFFFFF 45%, #FFFDF7 100%)`,
      }}
      className="flex min-h-full flex-col justify-between px-5 pt-4 pb-6"
    >
      {/* Top Header + Progress */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <SmallGhostButton onClick={onBack} aria-label="Back to Games">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </SmallGhostButton>

          <h1 className="truncate text-[18px] font-bold text-[#1F2A44]">{game.title}</h1>

          <SpeakerButton
            onSpeak={() => speak(question.speechText)}
            isSpeaking={isSpeaking}
            color={theme.color}
            label="Read question aloud"
          />
        </div>

        <ProgressBar
          current={roundIdx + 1}
          total={questions.length}
          color={theme.color}
        />
      </header>

      {/* Question Stage */}
      <main className="my-4 flex flex-1 flex-col items-center justify-center gap-5">
        <h2
          aria-live="polite"
          className="max-w-[320px] text-center text-[24px] leading-snug font-bold text-[#1F2A44] text-balance"
        >
          {question.prompt}
        </h2>

        {/* Visual Prompt Panel */}
        <div
          style={{ backgroundColor: '#F5F7FD' }}
          className="flex min-h-[156px] w-full items-center justify-center rounded-[24px] px-5 py-6"
        >
          {question.visualType === 'count' && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {Array.from({ length: question.visualCount ?? 1 }).map((_, idx) => (
                <span key={idx} className="text-[44px] leading-none" aria-hidden="true">
                  {question.visualEmoji}
                </span>
              ))}
            </div>
          )}

          {question.visualType === 'addition' && question.addGroupA && question.addGroupB && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-[18px] bg-white px-3 py-2.5 shadow-xs">
                {Array.from({ length: question.addGroupA.count }).map((_, i) => (
                  <span key={i} className="text-[32px] leading-none" aria-hidden="true">
                    {question.addGroupA?.emoji}
                  </span>
                ))}
              </div>
              <span
                style={{ color: theme.color }}
                className="text-[34px] font-bold"
                aria-hidden="true"
              >
                +
              </span>
              <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-[18px] bg-white px-3 py-2.5 shadow-xs">
                {Array.from({ length: question.addGroupB.count }).map((_, i) => (
                  <span key={i} className="text-[32px] leading-none" aria-hidden="true">
                    {question.addGroupB?.emoji}
                  </span>
                ))}
              </div>
            </div>
          )}

          {question.visualType === 'emoji-card' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-[76px] leading-none" aria-hidden="true">
                {question.visualEmoji}
              </span>
              {question.visualLabel && (
                <span className="text-[20px] font-bold text-[#1F2A44]">
                  {question.visualLabel}
                </span>
              )}
            </div>
          )}

          {question.visualType === 'sound-badge' && (
            <button
              type="button"
              onClick={() => speak(question.speechText)}
              style={{ backgroundColor: theme.tint, color: theme.color }}
              className="press-shadow-soft flex flex-col items-center gap-2 rounded-[24px] px-8 py-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
            >
              <span className="text-[38px]" aria-hidden="true">
                🔊
              </span>
              <span className="text-[28px] font-bold text-[#1F2A44]">
                &ldquo;{question.visualLabel}&rdquo;
              </span>
              <span className="text-[13px] font-semibold text-[#7A86A3]">
                Tap to hear again
              </span>
            </button>
          )}

          {question.visualType === 'shape' && question.shapeId && (
            <div className="flex items-center justify-center">
              <ShapeGraphic shapeId={question.shapeId} />
            </div>
          )}

          {question.visualType === 'sequence' && question.sequenceItems && (
            <div className="flex items-center justify-center gap-2.5">
              {question.sequenceItems.map((num, idx) => (
                <div
                  key={idx}
                  style={
                    num === '?'
                      ? { backgroundColor: theme.tint, color: theme.color }
                      : { backgroundColor: '#FFFFFF', color: '#1F2A44' }
                  }
                  className="flex h-14 w-14 items-center justify-center rounded-[16px] text-[26px] font-bold shadow-xs"
                >
                  {num}
                </div>
              ))}
            </div>
          )}

          {question.visualType === 'word-combo' && (
            <div className="flex items-center justify-center gap-2.5">
              <div className="flex flex-col items-center justify-center rounded-[18px] bg-white px-4 py-3 shadow-xs">
                {question.comboPart1Emoji && (
                  <span className="text-[28px] leading-none" aria-hidden="true">
                    {question.comboPart1Emoji}
                  </span>
                )}
                <span className="mt-1 text-[24px] font-bold text-[#1F2A44]">
                  {question.comboPart1}
                </span>
              </div>

              <span style={{ color: theme.color }} className="text-[28px] font-bold" aria-hidden="true">
                +
              </span>

              <div className="flex flex-col items-center justify-center rounded-[18px] bg-white px-4 py-3 shadow-xs">
                {question.comboPart2Emoji && (
                  <span className="text-[28px] leading-none" aria-hidden="true">
                    {question.comboPart2Emoji}
                  </span>
                )}
                <span className="mt-1 text-[24px] font-bold text-[#1F2A44]">
                  {question.comboPart2}
                </span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 2x2 Answer Grid */}
      <footer className="grid grid-cols-2 gap-3.5">
        {question.options.map((opt) => {
          const status =
            solvedId === opt.id
              ? 'correct'
              : wrongIds.includes(opt.id)
                ? 'wrong'
                : 'idle';
          return (
            <AnswerTile
              key={opt.id}
              display={opt.display}
              label={opt.label}
              isEmoji={opt.isEmoji}
              tintColor={theme.tint}
              accentColor={theme.color}
              status={status}
              disabled={Boolean(solvedId)}
              onClick={() => handleSelectOption(opt.id)}
            />
          );
        })}
      </footer>
    </div>
  );
}
