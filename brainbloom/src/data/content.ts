import type { CategoryId } from '../tokens';

export interface AlphabetItem {
  letter: string;
  lower: string;
  word: string;
  emoji: string;
  bgTint: string;
}

export const ALPHABET_ITEMS: AlphabetItem[] = [
  { letter: 'A', lower: 'a', word: 'Apple', emoji: '🍎', bgTint: '#FFE8F0' },
  { letter: 'B', lower: 'b', word: 'Ball', emoji: '⚽', bgTint: '#E6F0FF' },
  { letter: 'C', lower: 'c', word: 'Cat', emoji: '🐱', bgTint: '#FFF2DC' },
  { letter: 'D', lower: 'd', word: 'Dog', emoji: '🐶', bgTint: '#FFF2DC' },
  { letter: 'E', lower: 'e', word: 'Egg', emoji: '🥚', bgTint: '#F5F7FD' },
  { letter: 'F', lower: 'f', word: 'Fish', emoji: '🐟', bgTint: '#E0F4FF' },
  { letter: 'G', lower: 'g', word: 'Grapes', emoji: '🍇', bgTint: '#EFE9FE' },
  { letter: 'H', lower: 'h', word: 'Hat', emoji: '👒', bgTint: '#FFF2DC' },
  { letter: 'I', lower: 'i', word: 'Ice cream', emoji: '🍦', bgTint: '#FFE8F0' },
  { letter: 'J', lower: 'j', word: 'Juice', emoji: '🧃', bgTint: '#FFF2DC' },
  { letter: 'K', lower: 'k', word: 'Kite', emoji: '🪁', bgTint: '#E6F0FF' },
  { letter: 'L', lower: 'l', word: 'Lion', emoji: '🦁', bgTint: '#FFF2DC' },
  { letter: 'M', lower: 'm', word: 'Moon', emoji: '🌙', bgTint: '#EFE9FE' },
  { letter: 'N', lower: 'n', word: 'Nest', emoji: '🪺', bgTint: '#E0F9F2' },
  { letter: 'O', lower: 'o', word: 'Orange', emoji: '🍊', bgTint: '#FFF2DC' },
  { letter: 'P', lower: 'p', word: 'Pizza', emoji: '🍕', bgTint: '#FFF2DC' },
  { letter: 'Q', lower: 'q', word: 'Queen', emoji: '👑', bgTint: '#EFE9FE' },
  { letter: 'R', lower: 'r', word: 'Rainbow', emoji: '🌈', bgTint: '#FFE8F0' },
  { letter: 'S', lower: 's', word: 'Sun', emoji: '☀️', bgTint: '#FFF2DC' },
  { letter: 'T', lower: 't', word: 'Tree', emoji: '🌳', bgTint: '#E0F9F2' },
  { letter: 'U', lower: 'u', word: 'Umbrella', emoji: '☂️', bgTint: '#EFE9FE' },
  { letter: 'V', lower: 'v', word: 'Violin', emoji: '🎻', bgTint: '#FFF2DC' },
  { letter: 'W', lower: 'w', word: 'Whale', emoji: '🐳', bgTint: '#E0F4FF' },
  { letter: 'X', lower: 'x', word: 'Xylophone', emoji: '🎶', bgTint: '#FFE8F0' },
  { letter: 'Y', lower: 'y', word: 'Yo-yo', emoji: '🪀', bgTint: '#E0F9F2' },
  { letter: 'Z', lower: 'z', word: 'Zebra', emoji: '🦓', bgTint: '#F5F7FD' },
];

export interface AnimalItem {
  id: string;
  name: string;
  sound: string;
  emoji: string;
}

export const ANIMAL_ITEMS: AnimalItem[] = [
  { id: 'cow', name: 'Cow', sound: 'Moo!', emoji: '🐄' },
  { id: 'dog', name: 'Dog', sound: 'Woof!', emoji: '🐶' },
  { id: 'cat', name: 'Cat', sound: 'Meow!', emoji: '🐱' },
  { id: 'sheep', name: 'Sheep', sound: 'Baa!', emoji: '🐑' },
  { id: 'duck', name: 'Duck', sound: 'Quack!', emoji: '🦆' },
  { id: 'pig', name: 'Pig', sound: 'Oink!', emoji: '🐷' },
  { id: 'frog', name: 'Frog', sound: 'Ribbit!', emoji: '🐸' },
  { id: 'lion', name: 'Lion', sound: 'Roar!', emoji: '🦁' },
];

export interface ShapeItem {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export const SHAPE_ITEMS: ShapeItem[] = [
  { id: 'circle', name: 'Circle', emoji: '🔵', color: '#3B82F6' },
  { id: 'square', name: 'Square', emoji: '🟦', color: '#8B5CF6' },
  { id: 'triangle', name: 'Triangle', emoji: '🔺', color: '#FF5C8A' },
  { id: 'star', name: 'Star', emoji: '⭐', color: '#FF9F1C' },
  { id: 'heart', name: 'Heart', emoji: '❤️', color: '#FF5C8A' },
  { id: 'diamond', name: 'Diamond', emoji: '💎', color: '#2EC4A0' },
];

export type WordComboKind = 'blend' | 'compound';

export interface WordComboItem {
  id: string;
  kind: WordComboKind;
  part1: string;
  part1Emoji?: string;
  part2: string;
  part2Emoji?: string;
  combined: string;
  combinedEmoji: string;
  speechCombo: string;
}

export const WORD_COMBO_ITEMS: WordComboItem[] = [
  // Letter + Rime Blends
  { id: 'c-at', kind: 'blend', part1: 'C', part2: 'at', combined: 'Cat', combinedEmoji: '🐱', speechCombo: 'C, at, Cat!' },
  { id: 'h-at', kind: 'blend', part1: 'H', part2: 'at', combined: 'Hat', combinedEmoji: '👒', speechCombo: 'H, at, Hat!' },
  { id: 'b-at', kind: 'blend', part1: 'B', part2: 'at', combined: 'Bat', combinedEmoji: '🦇', speechCombo: 'B, at, Bat!' },
  { id: 'd-og', kind: 'blend', part1: 'D', part2: 'og', combined: 'Dog', combinedEmoji: '🐶', speechCombo: 'D, og, Dog!' },
  { id: 's-un', kind: 'blend', part1: 'S', part2: 'un', combined: 'Sun', combinedEmoji: '☀️', speechCombo: 'S, un, Sun!' },
  { id: 'b-us', kind: 'blend', part1: 'B', part2: 'us', combined: 'Bus', combinedEmoji: '🚌', speechCombo: 'B, us, Bus!' },
  { id: 'p-ig', kind: 'blend', part1: 'P', part2: 'ig', combined: 'Pig', combinedEmoji: '🐷', speechCombo: 'P, ig, Pig!' },
  { id: 'b-all', kind: 'blend', part1: 'B', part2: 'all', combined: 'Ball', combinedEmoji: '⚽', speechCombo: 'B, all, Ball!' },

  // Compound Word Combinations
  { id: 'sun-flower', kind: 'compound', part1: 'Sun', part1Emoji: '☀️', part2: 'Flower', part2Emoji: '🌸', combined: 'Sunflower', combinedEmoji: '🌻', speechCombo: 'Sun, flower, Sunflower!' },
  { id: 'rain-bow', kind: 'compound', part1: 'Rain', part1Emoji: '🌧️', part2: 'Bow', part2Emoji: '🎀', combined: 'Rainbow', combinedEmoji: '🌈', speechCombo: 'Rain, bow, Rainbow!' },
  { id: 'cup-cake', kind: 'compound', part1: 'Cup', part1Emoji: '🥤', part2: 'Cake', part2Emoji: '🍰', combined: 'Cupcake', combinedEmoji: '🧁', speechCombo: 'Cup, cake, Cupcake!' },
  { id: 'snow-man', kind: 'compound', part1: 'Snow', part1Emoji: '❄️', part2: 'Man', part2Emoji: '🧑', combined: 'Snowman', combinedEmoji: '⛄', speechCombo: 'Snow, man, Snowman!' },
  { id: 'star-fish', kind: 'compound', part1: 'Star', part1Emoji: '⭐', part2: 'Fish', part2Emoji: '🐟', combined: 'Starfish', combinedEmoji: '🌟', speechCombo: 'Star, fish, Starfish!' },
  { id: 'butter-fly', kind: 'compound', part1: 'Butter', part1Emoji: '🧈', part2: 'Fly', part2Emoji: '🪰', combined: 'Butterfly', combinedEmoji: '🦋', speechCombo: 'Butter, fly, Butterfly!' },
  { id: 'lady-bug', kind: 'compound', part1: 'Lady', part1Emoji: '👒', part2: 'Bug', part2Emoji: '🐛', combined: 'Ladybug', combinedEmoji: '🐞', speechCombo: 'Lady, bug, Ladybug!' },
  { id: 'foot-ball', kind: 'compound', part1: 'Foot', part1Emoji: '🦶', part2: 'Ball', part2Emoji: '⚽', combined: 'Football', combinedEmoji: '🏈', speechCombo: 'Foot, ball, Football!' },
];

export const COUNT_EMOJIS = ['🍎', '⭐', '🍓', '🎈', '🦋', '🍌', '🐤', '🍪'];

export type DifficultyTag = 'Easy' | 'Fun' | 'Level 2';

export type GameScreenMode = 'learn-letters' | 'word-combos' | 'tracing' | 'quiz';

export interface GameEntry {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryId;
  tag: DifficultyTag;
  emoji: string;
  mode: GameScreenMode;
  rounds: number;
}

export const GAMES_REGISTRY: GameEntry[] = [
  // ABC
  {
    id: 'learn-letters',
    title: 'Learn Letters',
    subtitle: 'Tap A to Z and hear every sound',
    category: 'abc',
    tag: 'Easy',
    emoji: '🔤',
    mode: 'learn-letters',
    rounds: 1,
  },
  {
    id: 'letter-tracing',
    title: 'Letter Tracing',
    subtitle: 'Trace A to Z letters with your finger',
    category: 'abc',
    tag: 'Easy',
    emoji: '✍️',
    mode: 'tracing',
    rounds: 4,
  },
  {
    id: 'word-combinations',
    title: 'Combine & Read',
    subtitle: 'Put letters and words together to read',
    category: 'abc',
    tag: 'Easy',
    emoji: '🧩',
    mode: 'word-combos',
    rounds: 1,
  },
  {
    id: 'word-combo-quest',
    title: 'Word Combo Quest',
    subtitle: 'Combine two parts and pick the new word',
    category: 'abc',
    tag: 'Fun',
    emoji: '📖',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'letter-match-pop',
    title: 'Letter Match & Pop',
    subtitle: 'Find the starting letter for each picture',
    category: 'abc',
    tag: 'Fun',
    emoji: '🎈',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'phonics-sound-quest',
    title: 'Phonics Sound Quest',
    subtitle: 'Listen to the word and pick its letter',
    category: 'abc',
    tag: 'Level 2',
    emoji: '🎧',
    mode: 'quiz',
    rounds: 5,
  },

  // Numbers
  {
    id: 'count-objects',
    title: 'Count the Objects',
    subtitle: 'Count how many yummy items you see',
    category: 'numbers',
    tag: 'Easy',
    emoji: '🍎',
    mode: 'quiz',
    rounds: 3,
  },
  {
    id: 'add-it-up',
    title: 'Add It Up',
    subtitle: 'Put two groups together and count them all',
    category: 'numbers',
    tag: 'Fun',
    emoji: '➕',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'number-tracing',
    title: 'Number Tracing Quest',
    subtitle: 'Trace numbers 1 to 8 step by step',
    category: 'numbers',
    tag: 'Fun',
    emoji: '✏️',
    mode: 'tracing',
    rounds: 4,
  },
  {
    id: 'number-order-train',
    title: 'Number Order Train',
    subtitle: 'Which number comes next on the train?',
    category: 'numbers',
    tag: 'Level 2',
    emoji: '🚂',
    mode: 'quiz',
    rounds: 5,
  },

  // Animals
  {
    id: 'animal-sounds-safari',
    title: 'Animal Sounds Safari',
    subtitle: 'Listen closely! Who makes that sound?',
    category: 'animals',
    tag: 'Easy',
    emoji: '🦁',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'animal-memory-match',
    title: 'Animal Memory Match',
    subtitle: 'Match furry and feathery friends by sound',
    category: 'animals',
    tag: 'Fun',
    emoji: '🐸',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'animal-path-tracing',
    title: 'Animal Path Tracing',
    subtitle: 'Trace fun paths to help animal friends',
    category: 'animals',
    tag: 'Level 2',
    emoji: '🐾',
    mode: 'tracing',
    rounds: 4,
  },

  // Shapes
  {
    id: 'shape-sorter-quest',
    title: 'Shape Sorter Quest',
    subtitle: 'Name the bright shape on your screen',
    category: 'shapes',
    tag: 'Easy',
    emoji: '⭐',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'match-shapes',
    title: 'Match the Shapes',
    subtitle: 'Find the matching shape word fast',
    category: 'shapes',
    tag: 'Fun',
    emoji: '🔺',
    mode: 'quiz',
    rounds: 5,
  },
  {
    id: 'shape-tracing-adventure',
    title: 'Shape Tracing Adventure',
    subtitle: 'Trace circles, stars, hearts and more',
    category: 'shapes',
    tag: 'Level 2',
    emoji: '💎',
    mode: 'tracing',
    rounds: 4,
  },
];

export interface VideoItem {
  id: string;
  title: string;
  playerTitle: string;
  category: CategoryId;
  duration: string;
  durationSeconds: number;
  description: string;
  narration: string;
  emoji: string;
  secondaryEmoji: string;
  gradientFrom: string;
  gradientTo: string;
  videoSrc?: string;
}

export const VIDEOS: VideoItem[] = [
  {
    id: 'alphabet-song',
    title: 'The Alphabet Song',
    playerTitle: 'The Alphabet Song',
    category: 'abc',
    duration: '2:45',
    durationSeconds: 165,
    description: 'Sing along from A to Z with cheerful letter friends!',
    narration: 'A, B, C, D, E, F, G! Sing the alphabet song with me! H, I, J, K, L, M, N, O, P!',
    emoji: '🔤',
    secondaryEmoji: '🎵',
    gradientFrom: '#FF5C8A',
    gradientTo: '#FF9F1C',
    videoSrc: '/assets/aistudio/01bfc5e5-aae0-400d-8955-a5ce82662411_19e75c6f.mp4',
  },
  {
    id: 'counting-1-10',
    title: 'Counting 1 to 10',
    playerTitle: 'Counting 1 to 10',
    category: 'numbers',
    duration: '2:10',
    durationSeconds: 130,
    description: 'Sing and count from 1 to 10 with stars, chicks, and friends!',
    narration: 'Let us count together! One, two, three, four, five, six, seven, eight, nine, ten!',
    emoji: '🔢',
    secondaryEmoji: '🎈',
    gradientFrom: '#FF9F1C',
    gradientTo: '#FBBF24',
    videoSrc: '/assets/aistudio/368f0ca7-1b88-4f3a-9b25-95422807a947_ac3f4108.mp4',
  },
  {
    id: 'animal-sounds',
    title: 'Animal Sounds',
    playerTitle: 'Lion',
    category: 'animals',
    duration: '2:55',
    durationSeconds: 175,
    description: 'The lion says ROAR! Learn playful animal sounds with cow, duck, frog, and friends.',
    narration: 'The lion says ROAR! The cow says MOO! The duck says QUACK! The friendly dog says WOOF!',
    emoji: '🦁',
    secondaryEmoji: '🌿',
    gradientFrom: '#2EC4A0',
    gradientTo: '#4ADE80',
    videoSrc: '/assets/aistudio/f5c07ccb-1597-48ea-9750-f7801c73e634_c6d31cd1.mp4',
  },
  {
    id: 'shapes-song',
    title: 'Shapes Song',
    playerTitle: 'Shapes Song',
    category: 'shapes',
    duration: '1:47',
    durationSeconds: 107,
    description: 'Sing along with squares, circles, triangles, rectangles, stars, hearts, and diamonds!',
    narration: 'Circle goes round and round! Square has four sides! Triangle has three! Star shines bright!',
    emoji: '⭐',
    secondaryEmoji: '🔺',
    gradientFrom: '#8B5CF6',
    gradientTo: '#3B82F6',
    videoSrc: '/assets/aistudio/4417f4b4-146c-4a84-bc3f-2324ee029277_69ccc445.mp4',
  },
];
