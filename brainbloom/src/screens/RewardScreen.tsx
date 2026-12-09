import React, { useEffect } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { PrimaryButton } from '../components/Buttons';
import { FlowerMascot } from '../components/Illustrations';
import { ProgressBar, StarRating } from '../components/QuizUI';
import type { GameEntry } from '../data/content';
import { useSpeech } from '../hooks/useSpeech';
import { CATEGORY_THEMES, COLORS } from '../tokens';

interface RewardScreenProps {
  name: string;
  game: GameEntry;
  starsEarned: 1 | 2 | 3;
  finishedCount: number;
  totalCount: number;
  nextGame?: GameEntry;
  onNextGame: (game: GameEntry) => void;
  onContinue: () => void;
  onPlayAgain: () => void;
}

export function RewardScreen({
  name,
  game,
  starsEarned,
  finishedCount,
  totalCount,
  nextGame,
  onNextGame,
  onContinue,
  onPlayAgain,
}: RewardScreenProps) {
  const { speak } = useSpeech();
  const theme = CATEGORY_THEMES[game.category];
  const allGamesFinished = !nextGame;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (allGamesFinished) {
        speak(
          `Great job, ${name}! You finished all ${theme.label} games and earned ${starsEarned} ${
            starsEarned === 1 ? 'star' : 'stars'
          }!`
        );
      } else {
        speak(
          `Nice! You earned ${starsEarned} ${
            starsEarned === 1 ? 'star' : 'stars'
          }! Ready for ${nextGame?.title}?`
        );
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [allGamesFinished, name, starsEarned, theme.label, nextGame?.title, speak]);

  // Intermediate checkpoint when more games remain in the category
  if (!allGamesFinished && nextGame) {
    return (
      <div
        style={{
          background: `linear-gradient(180deg, ${theme.tint} 0%, #FFFFFF 48%, #FFFDF8 100%)`,
        }}
        className="flex min-h-full flex-col items-center justify-between px-6 pt-8 pb-8 text-center"
      >
        <div className="w-full">
          <ProgressBar current={finishedCount} total={totalCount} color={theme.color} />
          <p className="mt-2 text-[13px] font-semibold text-[#7A86A3]">
            {finishedCount} of {totalCount} {theme.label} games finished
          </p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <div
            style={{ backgroundColor: theme.tint }}
            className="flex h-24 w-24 items-center justify-center rounded-[28px] text-[52px]"
            aria-hidden="true"
          >
            {game.emoji}
          </div>

          <h1 className="text-[30px] leading-tight font-bold text-[#1F2A44] text-balance">
            {game.title} Done!
          </h1>

          <StarRating stars={starsEarned} size="md" />

          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF2DC] px-4 py-1.5 text-[16px] font-bold text-[#B86200]">
            <span aria-hidden="true">⭐</span>
            <span>+{starsEarned} {starsEarned === 1 ? 'star' : 'stars'}</span>
          </div>

          <p className="max-w-[280px] text-[15px] font-medium text-[#7A86A3]">
            Finish {totalCount - finishedCount} more {theme.label} {totalCount - finishedCount === 1 ? 'game' : 'games'} for your Great Job celebration!
          </p>
        </div>

        <div className="flex w-full max-w-[320px] flex-col items-center gap-3">
          <PrimaryButton
            color={theme.color}
            fullWidth
            onClick={() => onNextGame(nextGame)}
          >
            <span className="truncate">Next: {nextGame.title}</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </PrimaryButton>

          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full px-5 py-2 text-[15px] font-bold text-[#7A86A3] hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            Back to Games
          </button>
        </div>
      </div>
    );
  }

  // Grand "Great Job!" screen when ALL games in the category are finished
  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${COLORS.sky} 0%, #D9F5E8 58%, ${COLORS.grass} 100%)`,
      }}
      className="flex h-full flex-col items-center justify-between px-6 pt-10 pb-8 text-center"
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <FlowerMascot size={142} />

        <h1 className="text-[38px] leading-[1.1] font-bold tracking-tight text-[#1F2A44] text-balance">
          Great Job, {name}!
        </h1>

        <p className="text-[16px] font-semibold text-[#1F2A44]/80">
          You finished all {totalCount} {theme.label} games!
        </p>

        <div className="my-1">
          <StarRating stars={starsEarned} size="lg" />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2 text-[18px] font-bold text-[#1F2A44] shadow-sm">
          <span aria-hidden="true">⭐</span>
          <span>+{starsEarned} {starsEarned === 1 ? 'star' : 'stars'}</span>
        </div>
      </div>

      <div className="flex w-full max-w-[320px] flex-col items-center gap-3">
        <PrimaryButton color={COLORS.green} fullWidth onClick={onContinue}>
          Continue
        </PrimaryButton>

        <button
          type="button"
          onClick={onPlayAgain}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-2 text-[16px] font-bold text-[#1F2A44] hover:bg-white/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play again</span>
        </button>
      </div>
    </div>
  );
}
