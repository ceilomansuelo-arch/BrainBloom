export type CategoryId = 'abc' | 'numbers' | 'animals' | 'shapes';

export const COLORS = {
  pink: '#FF5C8A',
  pinkTint: '#FFE8F0',
  pinkDeep: '#D93B6B',
  orange: '#FF9F1C',
  orangeTint: '#FFF2DC',
  orangeDeep: '#D97B00',
  green: '#2EC4A0',
  greenTint: '#E0F9F2',
  greenDeep: '#1E9C7E',
  purple: '#8B5CF6',
  purpleTint: '#EFE9FE',
  purpleDeep: '#6D3CE0',
  blue: '#3B82F6',
  blueTint: '#E6F0FF',
  sky: '#7DD3FC',
  grass: '#4ADE80',
  surface: '#F5F7FD',
  white: '#FFFFFF',
  ink: '#1F2A44',
  muted: '#7A86A3',
  star: '#FBBF24',
} as const;

export interface CategoryTheme {
  id: CategoryId;
  label: string;
  subtitle: string;
  emoji: string;
  color: string;
  tint: string;
  textOnColor: string;
  cardBg: string;
}

export const CATEGORY_THEMES: Record<CategoryId, CategoryTheme> = {
  abc: {
    id: 'abc',
    label: 'ABC',
    subtitle: 'Letters & phonics',
    emoji: '🔤',
    color: COLORS.pink,
    tint: COLORS.pinkTint,
    textOnColor: '#FFFFFF',
    cardBg: '#FF5C8A',
  },
  numbers: {
    id: 'numbers',
    label: 'Numbers',
    subtitle: 'Count & add up',
    emoji: '🔢',
    color: COLORS.orange,
    tint: COLORS.orangeTint,
    textOnColor: '#FFFFFF',
    cardBg: '#FF9F1C',
  },
  animals: {
    id: 'animals',
    label: 'Animals',
    subtitle: 'Sounds & friends',
    emoji: '🦁',
    color: COLORS.green,
    tint: COLORS.greenTint,
    textOnColor: '#FFFFFF',
    cardBg: '#2EC4A0',
  },
  shapes: {
    id: 'shapes',
    label: 'Shapes',
    subtitle: 'Sort & match',
    emoji: '⭐',
    color: COLORS.purple,
    tint: COLORS.purpleTint,
    textOnColor: '#FFFFFF',
    cardBg: '#8B5CF6',
  },
};

export const RADII = {
  chip: 12,
  row: 18,
  card: 24,
  pill: 999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
} as const;

export const TYPE_SCALE = {
  display: 'text-[38px] leading-[1.1] font-bold tracking-tight',
  title: 'text-[24px] leading-[1.2] font-bold tracking-tight',
  heading: 'text-[18px] leading-[1.3] font-semibold',
  body: 'text-[15px] leading-[1.45] font-medium',
  caption: 'text-[12px] leading-[1.35] font-normal',
  hero: 'text-[84px] leading-none font-bold',
} as const;
