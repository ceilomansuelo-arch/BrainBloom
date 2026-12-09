import {
  ALPHABET_ITEMS,
  ANIMAL_ITEMS,
  COUNT_EMOJIS,
  SHAPE_ITEMS,
  WORD_COMBO_ITEMS,
  type GameEntry,
} from './content';

export interface QuizOption {
  id: string;
  label: string;
  display: string;
  isEmoji?: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  speechText: string;
  visualType: 'count' | 'addition' | 'emoji-card' | 'sound-badge' | 'shape' | 'sequence' | 'word-combo';
  visualEmoji?: string;
  visualCount?: number;
  addGroupA?: { emoji: string; count: number };
  addGroupB?: { emoji: string; count: number };
  comboPart1?: string;
  comboPart1Emoji?: string;
  comboPart2?: string;
  comboPart2Emoji?: string;
  visualLabel?: string;
  shapeId?: string;
  sequenceItems?: string[];
  correctId: string;
  options: QuizOption[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickUniqueDistractors<T>(pool: T[], exclude: (item: T) => boolean, count: number): T[] {
  const candidates = shuffle(pool.filter((item) => !exclude(item)));
  return candidates.slice(0, count);
}

function buildNumberOptions(correct: number, min = 1, max = 10): QuizOption[] {
  const numbers: number[] = [];
  for (let n = min; n <= max; n++) {
    numbers.push(n);
  }
  const distractors = pickUniqueDistractors(numbers, (n) => n === correct, 3);
  return shuffle([correct, ...distractors]).map((n) => ({
    id: String(n),
    label: String(n),
    display: String(n),
  }));
}

function generateCountQuestion(roundIdx: number): QuizQuestion {
  const emoji = COUNT_EMOJIS[Math.floor(Math.random() * COUNT_EMOJIS.length)];
  const count = Math.floor(Math.random() * 7) + 2; // 2..8
  return {
    id: `count-${roundIdx}-${Date.now()}-${Math.random()}`,
    prompt: `How many ${emoji} can you see?`,
    speechText: `How many can you see? Count them slowly!`,
    visualType: 'count',
    visualEmoji: emoji,
    visualCount: count,
    correctId: String(count),
    options: buildNumberOptions(count, 1, 9),
  };
}

function generateAdditionQuestion(roundIdx: number): QuizQuestion {
  const emoji = COUNT_EMOJIS[Math.floor(Math.random() * COUNT_EMOJIS.length)];
  const a = Math.floor(Math.random() * 4) + 1; // 1..4
  const b = Math.floor(Math.random() * 4) + 1; // 1..4
  const total = a + b;
  return {
    id: `add-${roundIdx}-${Date.now()}-${Math.random()}`,
    prompt: 'How many in all?',
    speechText: `${a} plus ${b}. How many in all?`,
    visualType: 'addition',
    addGroupA: { emoji, count: a },
    addGroupB: { emoji, count: b },
    correctId: String(total),
    options: buildNumberOptions(total, 2, 9),
  };
}

function generateSequenceQuestion(roundIdx: number): QuizQuestion {
  const start = Math.floor(Math.random() * 6) + 1; // 1..6
  const next = start + 3;
  return {
    id: `seq-${roundIdx}-${Date.now()}-${Math.random()}`,
    prompt: 'Which number comes next?',
    speechText: `${start}, ${start + 1}, ${start + 2}. Which number comes next?`,
    visualType: 'sequence',
    sequenceItems: [String(start), String(start + 1), String(start + 2), '?'],
    correctId: String(next),
    options: buildNumberOptions(next, 2, 10),
  };
}

function generateLetterQuestion(roundIdx: number, pool = ALPHABET_ITEMS): QuizQuestion {
  const item = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pickUniqueDistractors(ALPHABET_ITEMS, (x) => x.letter === item.letter, 3);
  return {
    id: `letter-${roundIdx}-${item.letter}-${Math.random()}`,
    prompt: `What letter does ${item.word} start with?`,
    speechText: `What letter does ${item.word} start with?`,
    visualType: 'emoji-card',
    visualEmoji: item.emoji,
    visualLabel: item.word,
    correctId: item.letter,
    options: shuffle([item, ...distractors]).map((x) => ({
      id: x.letter,
      label: x.letter,
      display: x.letter,
    })),
  };
}

function generateAnimalSoundQuestion(roundIdx: number, pool = ANIMAL_ITEMS): QuizQuestion {
  const animal = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pickUniqueDistractors(ANIMAL_ITEMS, (x) => x.id === animal.id, 3);
  const soundWord = animal.sound.replace('!', '');
  return {
    id: `animal-${roundIdx}-${animal.id}-${Math.random()}`,
    prompt: `Who says ${animal.sound}`,
    speechText: `${soundWord}! Who says ${soundWord}?`,
    visualType: 'sound-badge',
    visualLabel: animal.sound,
    correctId: animal.id,
    options: shuffle([animal, ...distractors]).map((x) => ({
      id: x.id,
      label: x.name,
      display: x.emoji,
      isEmoji: true,
    })),
  };
}

function generateShapeQuestion(roundIdx: number, pool = SHAPE_ITEMS): QuizQuestion {
  const shape = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pickUniqueDistractors(SHAPE_ITEMS, (x) => x.id === shape.id, 3);
  return {
    id: `shape-${roundIdx}-${shape.id}-${Math.random()}`,
    prompt: 'Which shape is this?',
    speechText: 'Which shape is this?',
    visualType: 'shape',
    shapeId: shape.id,
    visualEmoji: shape.emoji,
    correctId: shape.id,
    options: shuffle([shape, ...distractors]).map((x) => ({
      id: x.id,
      label: x.name,
      display: x.name,
    })),
  };
}

export function generateQuizRoundSet(game: GameEntry): QuizQuestion[] {
  const count = game.rounds;
  const questions: QuizQuestion[] = [];

  if (game.id === 'count-objects' || game.id === 'number-tracing') {
    for (let i = 0; i < count; i++) {
      questions.push(generateCountQuestion(i));
    }
    return questions;
  }

  if (game.id === 'add-it-up') {
    for (let i = 0; i < count; i++) {
      questions.push(generateAdditionQuestion(i));
    }
    return questions;
  }

  if (game.id === 'number-order-train') {
    for (let i = 0; i < count; i++) {
      questions.push(generateSequenceQuestion(i));
    }
    return questions;
  }

  if (game.id === 'word-combo-quest') {
    const picked = shuffle(WORD_COMBO_ITEMS).slice(0, count);
    return picked.map((combo, i) => {
      const sameKindPool = WORD_COMBO_ITEMS.filter((x) => x.kind === combo.kind);
      const distractors = pickUniqueDistractors(sameKindPool, (x) => x.id === combo.id, 3);
      return {
        id: `combo-${i}-${combo.id}-${Math.random()}`,
        prompt: 'Put them together! What word do they make?',
        speechText: `${combo.part1} plus ${combo.part2} makes what word?`,
        visualType: 'word-combo',
        comboPart1: combo.part1,
        comboPart1Emoji: combo.part1Emoji,
        comboPart2: combo.part2,
        comboPart2Emoji: combo.part2Emoji,
        correctId: combo.id,
        options: shuffle([combo, ...distractors]).map((x) => ({
          id: x.id,
          label: x.combined,
          display: x.combinedEmoji,
          isEmoji: true,
        })),
      };
    });
  }

  if (game.category === 'abc') {
    const picked = shuffle(ALPHABET_ITEMS).slice(0, count);
    return picked.map((item, i) => {
      const distractors = pickUniqueDistractors(ALPHABET_ITEMS, (x) => x.letter === item.letter, 3);
      return {
        id: `abc-${i}-${item.letter}-${Math.random()}`,
        prompt: `What letter does ${item.word} start with?`,
        speechText: `What letter does ${item.word} start with?`,
        visualType: 'emoji-card',
        visualEmoji: item.emoji,
        visualLabel: item.word,
        correctId: item.letter,
        options: shuffle([item, ...distractors]).map((x) => ({
          id: x.letter,
          label: x.letter,
          display: x.letter,
        })),
      };
    });
  }

  if (game.category === 'animals') {
    const picked = shuffle(ANIMAL_ITEMS).slice(0, count);
    return picked.map((animal, i) => {
      const distractors = pickUniqueDistractors(ANIMAL_ITEMS, (x) => x.id === animal.id, 3);
      const soundWord = animal.sound.replace('!', '');
      return {
        id: `ani-${i}-${animal.id}-${Math.random()}`,
        prompt: `Who says ${animal.sound}`,
        speechText: `${soundWord}! Who says ${soundWord}?`,
        visualType: 'sound-badge',
        visualLabel: animal.sound,
        correctId: animal.id,
        options: shuffle([animal, ...distractors]).map((x) => ({
          id: x.id,
          label: x.name,
          display: x.emoji,
          isEmoji: true,
        })),
      };
    });
  }

  if (game.category === 'shapes') {
    const picked = shuffle(SHAPE_ITEMS).slice(0, count);
    return picked.map((shape, i) => {
      const distractors = pickUniqueDistractors(SHAPE_ITEMS, (x) => x.id === shape.id, 3);
      return {
        id: `shp-${i}-${shape.id}-${Math.random()}`,
        prompt: 'Which shape is this?',
        speechText: 'Which shape is this?',
        visualType: 'shape',
        shapeId: shape.id,
        visualEmoji: shape.emoji,
        correctId: shape.id,
        options: shuffle([shape, ...distractors]).map((x) => ({
          id: x.id,
          label: x.name,
          display: x.name,
        })),
      };
    });
  }

  // Fallback
  for (let i = 0; i < count; i++) {
    questions.push(generateLetterQuestion(i));
  }
  return questions;
}

export function calculateStars(misses: number): 1 | 2 | 3 {
  if (misses <= 1) return 3;
  if (misses <= 3) return 2;
  return 1;
}

export { generateAnimalSoundQuestion, generateShapeQuestion };
