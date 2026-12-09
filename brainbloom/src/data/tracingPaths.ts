import type { CategoryId } from '../tokens';

export interface Point {
  x: number;
  y: number;
}

export interface TracingItem {
  id: string;
  title: string;
  prompt: string;
  speechStart: string;
  speechComplete: string;
  category: CategoryId;
  emoji: string;
  startEmoji?: string;
  endEmoji?: string;
  /** Array of stroke polylines in a 300x300 coordinate space */
  strokes: Point[][];
}

function sampleCircle(cx: number, cy: number, rx: number, ry: number, steps = 28): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const angle = -Math.PI / 2 + (i / steps) * Math.PI * 2;
    pts.push({
      x: Math.round(cx + Math.cos(angle) * rx),
      y: Math.round(cy + Math.sin(angle) * ry),
    });
  }
  return pts;
}

function sampleHeart(): Point[] {
  const pts: Point[] = [];
  const steps = 36;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push({
      x: Math.round(150 + x * 5.6),
      y: Math.round(145 + y * 5.6),
    });
  }
  return pts;
}

function sampleWave(yCenter: number, amp: number, cycles: number): Point[] {
  const pts: Point[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push({
      x: Math.round(52 + t * 196),
      y: Math.round(yCenter - Math.sin(t * Math.PI * cycles) * amp),
    });
  }
  return pts;
}

function sampleHops(): Point[] {
  const pts: Point[] = [];
  const hops = 3;
  const stepsPerHop = 10;
  for (let h = 0; h < hops; h++) {
    const startX = 48 + h * 68;
    for (let i = 0; i <= stepsPerHop; i++) {
      if (h > 0 && i === 0) continue;
      const t = i / stepsPerHop;
      pts.push({
        x: Math.round(startX + t * 68),
        y: Math.round(205 - Math.sin(t * Math.PI) * 85),
      });
    }
  }
  return pts;
}

export const LETTER_TRACING_ITEMS: TracingItem[] = [
  {
    id: 'trace-A',
    title: 'Letter A',
    prompt: 'Trace the letter A for Apple!',
    speechStart: 'Trace the letter A!',
    speechComplete: 'Awesome! A is for Apple!',
    category: 'abc',
    emoji: '🍎',
    strokes: [
      [{ x: 150, y: 55 }, { x: 82, y: 245 }],
      [{ x: 150, y: 55 }, { x: 218, y: 245 }],
      [{ x: 105, y: 176 }, { x: 195, y: 176 }],
    ],
  },
  {
    id: 'trace-B',
    title: 'Letter B',
    prompt: 'Trace the letter B for Ball!',
    speechStart: 'Trace the letter B!',
    speechComplete: 'Awesome! B is for Ball!',
    category: 'abc',
    emoji: '⚽',
    strokes: [
      [{ x: 96, y: 55 }, { x: 96, y: 245 }],
      [
        { x: 96, y: 55 },
        { x: 170, y: 55 },
        { x: 204, y: 78 },
        { x: 204, y: 120 },
        { x: 170, y: 148 },
        { x: 96, y: 148 },
      ],
      [
        { x: 96, y: 148 },
        { x: 178, y: 148 },
        { x: 212, y: 174 },
        { x: 212, y: 218 },
        { x: 178, y: 245 },
        { x: 96, y: 245 },
      ],
    ],
  },
  {
    id: 'trace-C',
    title: 'Letter C',
    prompt: 'Trace the letter C for Cat!',
    speechStart: 'Trace the letter C!',
    speechComplete: 'Super! C is for Cat!',
    category: 'abc',
    emoji: '🐱',
    strokes: [
      [
        { x: 208, y: 86 },
        { x: 178, y: 58 },
        { x: 136, y: 55 },
        { x: 96, y: 86 },
        { x: 82, y: 150 },
        { x: 96, y: 214 },
        { x: 136, y: 245 },
        { x: 178, y: 242 },
        { x: 208, y: 214 },
      ],
    ],
  },
  {
    id: 'trace-D',
    title: 'Letter D',
    prompt: 'Trace the letter D for Dog!',
    speechStart: 'Trace the letter D!',
    speechComplete: 'Yay! D is for Dog!',
    category: 'abc',
    emoji: '🐶',
    strokes: [
      [{ x: 95, y: 55 }, { x: 95, y: 245 }],
      [
        { x: 95, y: 55 },
        { x: 162, y: 55 },
        { x: 206, y: 92 },
        { x: 214, y: 150 },
        { x: 206, y: 208 },
        { x: 162, y: 245 },
        { x: 95, y: 245 },
      ],
    ],
  },
  {
    id: 'trace-E',
    title: 'Letter E',
    prompt: 'Trace the letter E for Egg!',
    speechStart: 'Trace the letter E!',
    speechComplete: 'Nice! E is for Egg!',
    category: 'abc',
    emoji: '🥚',
    strokes: [
      [{ x: 204, y: 55 }, { x: 95, y: 55 }, { x: 95, y: 245 }, { x: 204, y: 245 }],
      [{ x: 95, y: 150 }, { x: 185, y: 150 }],
    ],
  },
  {
    id: 'trace-H',
    title: 'Letter H',
    prompt: 'Trace the letter H for Hat!',
    speechStart: 'Trace the letter H!',
    speechComplete: 'Great! H is for Hat!',
    category: 'abc',
    emoji: '👒',
    strokes: [
      [{ x: 90, y: 55 }, { x: 90, y: 245 }],
      [{ x: 210, y: 55 }, { x: 210, y: 245 }],
      [{ x: 90, y: 150 }, { x: 210, y: 150 }],
    ],
  },
  {
    id: 'trace-L',
    title: 'Letter L',
    prompt: 'Trace the letter L for Lion!',
    speechStart: 'Trace the letter L!',
    speechComplete: 'Roar! L is for Lion!',
    category: 'abc',
    emoji: '🦁',
    strokes: [[{ x: 96, y: 55 }, { x: 96, y: 245 }, { x: 206, y: 245 }]],
  },
  {
    id: 'trace-M',
    title: 'Letter M',
    prompt: 'Trace the letter M for Moon!',
    speechStart: 'Trace the letter M!',
    speechComplete: 'Awesome! M is for Moon!',
    category: 'abc',
    emoji: '🌙',
    strokes: [
      [
        { x: 76, y: 245 },
        { x: 76, y: 55 },
        { x: 150, y: 162 },
        { x: 224, y: 55 },
        { x: 224, y: 245 },
      ],
    ],
  },
  {
    id: 'trace-O',
    title: 'Letter O',
    prompt: 'Trace the letter O for Orange!',
    speechStart: 'Trace the letter O!',
    speechComplete: 'Yay! O is for Orange!',
    category: 'abc',
    emoji: '🍊',
    strokes: [sampleCircle(150, 150, 68, 92, 26)],
  },
  {
    id: 'trace-S',
    title: 'Letter S',
    prompt: 'Trace the letter S for Sun!',
    speechStart: 'Trace the letter S!',
    speechComplete: 'Sunny! S is for Sun!',
    category: 'abc',
    emoji: '☀️',
    strokes: [
      [
        { x: 204, y: 84 },
        { x: 176, y: 56 },
        { x: 132, y: 56 },
        { x: 98, y: 82 },
        { x: 98, y: 118 },
        { x: 136, y: 142 },
        { x: 176, y: 158 },
        { x: 208, y: 186 },
        { x: 204, y: 222 },
        { x: 170, y: 245 },
        { x: 124, y: 245 },
        { x: 92, y: 218 },
      ],
    ],
  },
  {
    id: 'trace-T',
    title: 'Letter T',
    prompt: 'Trace the letter T for Tree!',
    speechStart: 'Trace the letter T!',
    speechComplete: 'Great! T is for Tree!',
    category: 'abc',
    emoji: '🌳',
    strokes: [
      [{ x: 75, y: 55 }, { x: 225, y: 55 }],
      [{ x: 150, y: 55 }, { x: 150, y: 245 }],
    ],
  },
  {
    id: 'trace-Z',
    title: 'Letter Z',
    prompt: 'Trace the letter Z for Zebra!',
    speechStart: 'Trace the letter Z!',
    speechComplete: 'Super! Z is for Zebra!',
    category: 'abc',
    emoji: '🦓',
    strokes: [[{ x: 85, y: 55 }, { x: 215, y: 55 }, { x: 85, y: 245 }, { x: 215, y: 245 }]],
  },
];

export const NUMBER_TRACING_ITEMS: TracingItem[] = [
  {
    id: 'trace-1',
    title: 'Number 1',
    prompt: 'Trace the number 1!',
    speechStart: 'Trace number one!',
    speechComplete: 'Awesome! That is one!',
    category: 'numbers',
    emoji: '1️⃣',
    strokes: [
      [{ x: 118, y: 88 }, { x: 154, y: 55 }, { x: 154, y: 245 }],
      [{ x: 108, y: 245 }, { x: 202, y: 245 }],
    ],
  },
  {
    id: 'trace-2',
    title: 'Number 2',
    prompt: 'Trace the number 2!',
    speechStart: 'Trace number two!',
    speechComplete: 'Awesome! That is two!',
    category: 'numbers',
    emoji: '2️⃣',
    strokes: [
      [
        { x: 95, y: 95 },
        { x: 122, y: 60 },
        { x: 172, y: 56 },
        { x: 205, y: 86 },
        { x: 200, y: 126 },
        { x: 155, y: 172 },
        { x: 92, y: 245 },
        { x: 210, y: 245 },
      ],
    ],
  },
  {
    id: 'trace-3',
    title: 'Number 3',
    prompt: 'Trace the number 3!',
    speechStart: 'Trace number three!',
    speechComplete: 'Yay! That is three!',
    category: 'numbers',
    emoji: '3️⃣',
    strokes: [
      [
        { x: 96, y: 80 },
        { x: 136, y: 55 },
        { x: 184, y: 64 },
        { x: 204, y: 98 },
        { x: 182, y: 135 },
        { x: 138, y: 146 },
        { x: 186, y: 158 },
        { x: 210, y: 196 },
        { x: 185, y: 238 },
        { x: 135, y: 245 },
        { x: 96, y: 220 },
      ],
    ],
  },
  {
    id: 'trace-4',
    title: 'Number 4',
    prompt: 'Trace the number 4!',
    speechStart: 'Trace number four!',
    speechComplete: 'Super! That is four!',
    category: 'numbers',
    emoji: '4️⃣',
    strokes: [
      [{ x: 178, y: 245 }, { x: 178, y: 55 }, { x: 86, y: 182 }, { x: 216, y: 182 }],
    ],
  },
  {
    id: 'trace-5',
    title: 'Number 5',
    prompt: 'Trace the number 5!',
    speechStart: 'Trace number five!',
    speechComplete: 'Nice! That is five!',
    category: 'numbers',
    emoji: '5️⃣',
    strokes: [
      [
        { x: 200, y: 55 },
        { x: 106, y: 55 },
        { x: 100, y: 136 },
        { x: 146, y: 126 },
        { x: 192, y: 142 },
        { x: 208, y: 185 },
        { x: 188, y: 230 },
        { x: 142, y: 245 },
        { x: 98, y: 224 },
      ],
    ],
  },
  {
    id: 'trace-6',
    title: 'Number 6',
    prompt: 'Trace the number 6!',
    speechStart: 'Trace number six!',
    speechComplete: 'Great! That is six!',
    category: 'numbers',
    emoji: '6️⃣',
    strokes: [
      [
        { x: 188, y: 70 },
        { x: 150, y: 55 },
        { x: 110, y: 80 },
        { x: 94, y: 146 },
        { x: 102, y: 214 },
        { x: 146, y: 245 },
        { x: 195, y: 226 },
        { x: 206, y: 180 },
        { x: 180, y: 146 },
        { x: 134, y: 144 },
        { x: 98, y: 174 },
      ],
    ],
  },
  {
    id: 'trace-7',
    title: 'Number 7',
    prompt: 'Trace the number 7!',
    speechStart: 'Trace number seven!',
    speechComplete: 'Awesome! That is seven!',
    category: 'numbers',
    emoji: '7️⃣',
    strokes: [[{ x: 86, y: 55 }, { x: 214, y: 55 }, { x: 126, y: 245 }]],
  },
  {
    id: 'trace-8',
    title: 'Number 8',
    prompt: 'Trace the number 8!',
    speechStart: 'Trace number eight!',
    speechComplete: 'Yay! That is eight!',
    category: 'numbers',
    emoji: '8️⃣',
    strokes: [
      [
        { x: 150, y: 145 },
        { x: 112, y: 124 },
        { x: 106, y: 86 },
        { x: 130, y: 58 },
        { x: 170, y: 58 },
        { x: 194, y: 86 },
        { x: 188, y: 124 },
        { x: 150, y: 145 },
        { x: 106, y: 172 },
        { x: 98, y: 212 },
        { x: 126, y: 245 },
        { x: 174, y: 245 },
        { x: 202, y: 212 },
        { x: 194, y: 172 },
        { x: 150, y: 145 },
      ],
    ],
  },
];

export const ANIMAL_TRACING_ITEMS: TracingItem[] = [
  {
    id: 'trace-puppy',
    title: 'Puppy Path',
    prompt: 'Help the puppy reach the bone!',
    speechStart: 'Help the puppy walk to the bone!',
    speechComplete: 'Woof woof! Puppy found the bone!',
    category: 'animals',
    emoji: '🐶',
    startEmoji: '🐶',
    endEmoji: '🦴',
    strokes: [sampleWave(155, 58, 2)],
  },
  {
    id: 'trace-frog',
    title: 'Frog Hops',
    prompt: 'Help the frog hop to the lilypad!',
    speechStart: 'Help the frog hop to the lilypad!',
    speechComplete: 'Ribbit! Frog reached the lilypad!',
    category: 'animals',
    emoji: '🐸',
    startEmoji: '🐸',
    endEmoji: '🪷',
    strokes: [sampleHops()],
  },
  {
    id: 'trace-bee',
    title: 'Bee Flight',
    prompt: 'Guide the busy bee to the flower!',
    speechStart: 'Guide the bee to the flower!',
    speechComplete: 'Buzz! The bee loves the flower!',
    category: 'animals',
    emoji: '🐝',
    startEmoji: '🐝',
    endEmoji: '🌸',
    strokes: [
      [
        { x: 52, y: 165 },
        { x: 95, y: 95 },
        { x: 150, y: 85 },
        { x: 165, y: 145 },
        { x: 135, y: 190 },
        { x: 118, y: 145 },
        { x: 165, y: 105 },
        { x: 215, y: 140 },
        { x: 248, y: 155 },
      ],
    ],
  },
  {
    id: 'trace-lion',
    title: 'Lion Trail',
    prompt: 'Follow the trail to the lion crown!',
    speechStart: 'Trace the trail for the lion!',
    speechComplete: 'Roar! The lion got the crown!',
    category: 'animals',
    emoji: '🦁',
    startEmoji: '🦁',
    endEmoji: '👑',
    strokes: [
      [
        { x: 52, y: 205 },
        { x: 100, y: 110 },
        { x: 150, y: 195 },
        { x: 200, y: 100 },
        { x: 248, y: 130 },
      ],
    ],
  },
  {
    id: 'trace-fish',
    title: 'Fish Swim',
    prompt: 'Swim with the fish to the bubbles!',
    speechStart: 'Trace the ocean wave with the fish!',
    speechComplete: 'Splash! Great swimming!',
    category: 'animals',
    emoji: '🐟',
    startEmoji: '🐟',
    endEmoji: '🫧',
    strokes: [sampleWave(150, 48, 3)],
  },
];

export const SHAPE_TRACING_ITEMS: TracingItem[] = [
  {
    id: 'trace-circle',
    title: 'Circle',
    prompt: 'Trace around the Circle!',
    speechStart: 'Trace the circle!',
    speechComplete: 'Round and round! You traced a circle!',
    category: 'shapes',
    emoji: '🔵',
    strokes: [sampleCircle(150, 150, 90, 90, 28)],
  },
  {
    id: 'trace-square',
    title: 'Square',
    prompt: 'Trace all 4 sides of the Square!',
    speechStart: 'Trace the square!',
    speechComplete: 'Four equal sides! You traced a square!',
    category: 'shapes',
    emoji: '🟦',
    strokes: [
      [
        { x: 66, y: 66 },
        { x: 234, y: 66 },
        { x: 234, y: 234 },
        { x: 66, y: 234 },
        { x: 66, y: 66 },
      ],
    ],
  },
  {
    id: 'trace-triangle',
    title: 'Triangle',
    prompt: 'Trace the 3 sides of the Triangle!',
    speechStart: 'Trace the triangle!',
    speechComplete: 'Three sides! You traced a triangle!',
    category: 'shapes',
    emoji: '🔺',
    strokes: [
      [
        { x: 150, y: 54 },
        { x: 242, y: 232 },
        { x: 58, y: 232 },
        { x: 150, y: 54 },
      ],
    ],
  },
  {
    id: 'trace-star',
    title: 'Star',
    prompt: 'Trace the shining Star!',
    speechStart: 'Trace the star!',
    speechComplete: 'Shining bright! You traced a star!',
    category: 'shapes',
    emoji: '⭐',
    strokes: [
      [
        { x: 150, y: 42 },
        { x: 178, y: 112 },
        { x: 252, y: 118 },
        { x: 196, y: 168 },
        { x: 214, y: 242 },
        { x: 150, y: 202 },
        { x: 86, y: 242 },
        { x: 104, y: 168 },
        { x: 48, y: 118 },
        { x: 122, y: 112 },
        { x: 150, y: 42 },
      ],
    ],
  },
  {
    id: 'trace-heart',
    title: 'Heart',
    prompt: 'Trace the lovely Heart!',
    speechStart: 'Trace the heart!',
    speechComplete: 'So sweet! You traced a heart!',
    category: 'shapes',
    emoji: '❤️',
    strokes: [sampleHeart()],
  },
  {
    id: 'trace-diamond',
    title: 'Diamond',
    prompt: 'Trace the sparkling Diamond!',
    speechStart: 'Trace the diamond!',
    speechComplete: 'Sparkly! You traced a diamond!',
    category: 'shapes',
    emoji: '💎',
    strokes: [
      [
        { x: 150, y: 46 },
        { x: 240, y: 150 },
        { x: 150, y: 254 },
        { x: 60, y: 150 },
        { x: 150, y: 46 },
      ],
    ],
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getTracingRoundSet(category: CategoryId, count = 4): TracingItem[] {
  switch (category) {
    case 'abc':
      return shuffle(LETTER_TRACING_ITEMS).slice(0, count);
    case 'numbers':
      return shuffle(NUMBER_TRACING_ITEMS).slice(0, count);
    case 'animals':
      return shuffle(ANIMAL_TRACING_ITEMS).slice(0, count);
    case 'shapes':
      return shuffle(SHAPE_TRACING_ITEMS).slice(0, count);
  }
}

/** Subsample strokes into evenly spaced checkpoints for generous hit detection */
export function buildCheckpoints(strokes: Point[][], spacing = 18): Point[] {
  const checkpoints: Point[] = [];
  for (const stroke of strokes) {
    for (let i = 0; i < stroke.length - 1; i++) {
      const a = stroke[i];
      const b = stroke[i + 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.round(dist / spacing));
      for (let s = 0; s <= steps; s++) {
        if (i > 0 && s === 0) continue;
        const t = s / steps;
        checkpoints.push({
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
        });
      }
    }
  }
  return checkpoints;
}
