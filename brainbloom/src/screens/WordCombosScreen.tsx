import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PrimaryButton, SmallGhostButton } from '../components/Buttons';
import { Chip } from '../components/ChipsAndTags';
import { SpeakerButton } from '../components/MediaWidgets';
import { WORD_COMBO_ITEMS, type WordComboKind } from '../data/content';
import { useSpeech } from '../hooks/useSpeech';
import { COLORS } from '../tokens';

interface WordCombosScreenProps {
  onBack: () => void;
}

export function WordCombosScreen({ onBack }: WordCombosScreenProps) {
  const [kind, setKind] = useState<WordComboKind>('blend');
  const [index, setIndex] = useState(0);
  const [combinedRevealed, setCombinedRevealed] = useState(true);
  const { speak, isSpeaking } = useSpeech();

  const filteredItems = WORD_COMBO_ITEMS.filter((item) => item.kind === kind);
  const current = filteredItems[index] ?? filteredItems[0];

  const handleKindChange = (nextKind: WordComboKind) => {
    setKind(nextKind);
    setIndex(0);
    setCombinedRevealed(true);
  };

  const handleTapPart1 = () => {
    speak(current.part1);
  };

  const handleTapPart2 = () => {
    speak(current.part2);
  };

  const handleCombine = () => {
    setCombinedRevealed(true);
    speak(current.speechCombo);
  };

  const handleSelectItem = (idx: number) => {
    setIndex(idx);
    setCombinedRevealed(true);
    const chosen = filteredItems[idx];
    if (chosen) {
      speak(chosen.speechCombo);
    }
  };

  const handleNext = () => {
    const nextIdx = (index + 1) % filteredItems.length;
    setIndex(nextIdx);
    setCombinedRevealed(true);
    const nextItem = filteredItems[nextIdx];
    if (nextItem) {
      speak(nextItem.speechCombo);
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-between bg-gradient-to-b from-[#FFE8F0]/60 via-[#FAF8FF] to-[#E6F0FF]/70 px-5 pt-4 pb-6">
      {/* Top Bar */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <SmallGhostButton onClick={onBack} aria-label="Back to Games">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </SmallGhostButton>

          <h1 className="text-[20px] font-bold text-[#1F2A44]">Combine &amp; Read</h1>

          <SpeakerButton
            onSpeak={handleCombine}
            isSpeaking={isSpeaking}
            color={COLORS.pink}
            label={`Read ${current.part1} plus ${current.part2} makes ${current.combined}`}
          />
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center justify-center gap-2.5">
          <Chip
            label="Letter Blends"
            emoji="🔤"
            selected={kind === 'blend'}
            selectedColor={COLORS.pink}
            onClick={() => handleKindChange('blend')}
          />
          <Chip
            label="Word Combos"
            emoji="🧩"
            selected={kind === 'compound'}
            selectedColor={COLORS.blue}
            onClick={() => handleKindChange('compound')}
          />
        </div>
      </header>

      {/* Main Combination Stage */}
      <main className="my-3 flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-[15px] font-semibold text-[#7A86A3]">
          Tap each piece, then combine to read!
        </p>

        {/* Two pieces with + */}
        <div className="flex w-full items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleTapPart1}
            style={{ backgroundColor: COLORS.pinkTint }}
            className="press-shadow-soft flex min-h-[84px] flex-1 flex-col items-center justify-center rounded-[20px] border-2 border-[#FF5C8A]/25 px-3 py-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            {current.part1Emoji && (
              <span className="text-[26px] leading-none" aria-hidden="true">
                {current.part1Emoji}
              </span>
            )}
            <span
              style={{ color: COLORS.pinkDeep }}
              className="mt-1 text-[28px] leading-tight font-bold"
            >
              {current.part1}
            </span>
          </button>

          <span className="text-[28px] font-bold text-[#7A86A3]" aria-hidden="true">
            +
          </span>

          <button
            type="button"
            onClick={handleTapPart2}
            style={{ backgroundColor: COLORS.blueTint }}
            className="press-shadow-soft flex min-h-[84px] flex-1 flex-col items-center justify-center rounded-[20px] border-2 border-[#3B82F6]/25 px-3 py-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
          >
            {current.part2Emoji && (
              <span className="text-[26px] leading-none" aria-hidden="true">
                {current.part2Emoji}
              </span>
            )}
            <span
              style={{ color: COLORS.blue }}
              className="mt-1 text-[28px] leading-tight font-bold"
            >
              {current.part2}
            </span>
          </button>
        </div>

        {/* Combined Word Card */}
        <button
          type="button"
          onClick={handleCombine}
          aria-label={`Read combined word ${current.combined}`}
          className="press-shadow flex w-full flex-col items-center justify-center rounded-[24px] border-2 border-[#2EC4A0]/30 bg-[#E0F9F2] px-5 py-5 text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
        >
          {combinedRevealed && (
            <>
              <span className="text-[64px] leading-none" aria-hidden="true">
                {current.combinedEmoji}
              </span>
              <div className="mt-2.5 text-[36px] leading-tight font-bold tracking-tight">
                <span style={{ color: COLORS.pinkDeep }}>{current.part1}</span>
                <span style={{ color: COLORS.blue }}>{current.part2.toLowerCase()}</span>
              </div>
              <div className="mt-1.5 inline-flex items-center rounded-full bg-white px-4 py-1 text-[13px] font-bold text-[#147A61]">
                <span>Tap to hear: &ldquo;{current.combined}&rdquo;</span>
              </div>
            </>
          )}
        </button>
      </main>

      {/* Word Picker Strip + Next Button */}
      <footer className="flex flex-col gap-3.5">
        <div
          aria-label="Choose a word combination"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1"
        >
          {filteredItems.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectItem(idx)}
                aria-pressed={active}
                style={
                  active
                    ? { backgroundColor: COLORS.pink, color: '#FFFFFF' }
                    : { backgroundColor: '#F5F7FD', color: '#1F2A44' }
                }
                className="press-shadow-soft inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[15px] font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
              >
                <span aria-hidden="true">{item.combinedEmoji}</span>
                <span>{item.combined}</span>
              </button>
            );
          })}
        </div>

        <PrimaryButton color={COLORS.pink} fullWidth onClick={handleNext}>
          <span>Next word</span>
          <ArrowRight className="h-5 w-5" />
        </PrimaryButton>
      </footer>
    </div>
  );
}
