import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PrimaryButton, SmallGhostButton } from '../components/Buttons';
import { SpeakerButton } from '../components/MediaWidgets';
import { ALPHABET_ITEMS } from '../data/content';
import { useSpeech } from '../hooks/useSpeech';
import { COLORS } from '../tokens';

interface LearnLettersScreenProps {
  onBack: () => void;
}

export function LearnLettersScreen({ onBack }: LearnLettersScreenProps) {
  const [index, setIndex] = useState(0);
  const { speak, isSpeaking } = useSpeech();
  const pickerRef = useRef<HTMLDivElement | null>(null);

  const current = ALPHABET_ITEMS[index];

  useEffect(() => {
    const container = pickerRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>(
      `[data-letter-idx="${index}"]`
    );
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [index]);

  const handleSpeak = () => {
    speak(`${current.letter}! ${current.letter} is for ${current.word}!`);
  };

  const handleSelectLetter = (idx: number) => {
    setIndex(idx);
    const chosen = ALPHABET_ITEMS[idx];
    speak(`${chosen.letter}! ${chosen.word}`);
  };

  const handleNext = () => {
    const nextIdx = (index + 1) % ALPHABET_ITEMS.length;
    setIndex(nextIdx);
    const nextItem = ALPHABET_ITEMS[nextIdx];
    speak(`${nextItem.letter}! ${nextItem.word}`);
  };

  return (
    <div className="flex min-h-full flex-col justify-between bg-gradient-to-b from-[#FFE8F0]/70 via-[#FFFDF9] to-[#EAF5FF] px-5 pt-4 pb-6">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2">
        <SmallGhostButton onClick={onBack} aria-label="Back to Games">
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </SmallGhostButton>

        <h1 className="text-[20px] font-bold text-[#1F2A44]">Learn Letters</h1>

        <SpeakerButton
          onSpeak={handleSpeak}
          isSpeaking={isSpeaking}
          color={COLORS.pink}
          label={`Say ${current.letter} for ${current.word}`}
        />
      </header>

      {/* Main Letter Card */}
      <main className="my-4 flex flex-1 flex-col items-center justify-center">
        <div
          style={{ backgroundColor: current.bgTint }}
          className="press-shadow-soft flex w-full flex-col items-center rounded-[24px] border-2 border-[#FF5C8A]/20 px-6 py-8 text-center"
        >
          <div className="flex items-center gap-6">
            <div>
              <div
                style={{ color: COLORS.pink }}
                className="text-[84px] leading-none font-bold tracking-tight"
              >
                {current.letter}
                {current.lower}
              </div>
              <div className="mt-2 text-[24px] font-bold text-[#1F2A44]">
                {current.word}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSpeak}
              aria-label={`Tap ${current.word} picture to listen`}
              className="flex h-28 w-28 items-center justify-center rounded-[24px] bg-white text-[64px] shadow-sm transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
            >
              <span aria-hidden="true">{current.emoji}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleSpeak}
            className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-5 py-2 text-[15px] font-semibold text-[#1F2A44] shadow-xs focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            <span>🔊</span>
            <span>
              {current.letter} is for {current.word}
            </span>
          </button>
        </div>
      </main>

      {/* A-Z Picker Strip + Next Letter */}
      <footer className="flex flex-col gap-4">
        <div
          ref={pickerRef}
          aria-label="Choose a letter from A to Z"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1.5"
        >
          {ALPHABET_ITEMS.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.letter}
                type="button"
                data-letter-idx={idx}
                onClick={() => handleSelectLetter(idx)}
                aria-pressed={active}
                style={
                  active
                    ? { backgroundColor: COLORS.pink, color: '#FFFFFF' }
                    : { backgroundColor: '#F5F7FD', color: '#1F2A44' }
                }
                className="press-shadow-soft flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] text-[18px] font-bold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
              >
                {item.letter}
              </button>
            );
          })}
        </div>

        <PrimaryButton color={COLORS.pink} fullWidth onClick={handleNext}>
          <span>Next letter</span>
          <ArrowRight className="h-5 w-5" />
        </PrimaryButton>
      </footer>
    </div>
  );
}
