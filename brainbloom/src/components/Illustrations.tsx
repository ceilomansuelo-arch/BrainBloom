import React from 'react';

export function ChildrenReadingIllustration() {
  return (
    <svg
      viewBox="0 0 280 210"
      className="h-auto w-full max-w-[250px] drop-shadow-sm"
      role="img"
      aria-label="Two smiling children reading an open book together"
    >
      {/* Sun & soft clouds */}
      <circle cx="232" cy="40" r="22" fill="#FBBF24" />
      <circle cx="232" cy="40" r="28" fill="#FBBF24" opacity="0.25" />
      <ellipse cx="52" cy="44" rx="22" ry="12" fill="#FFFFFF" opacity="0.9" />
      <ellipse cx="68" cy="40" rx="16" ry="11" fill="#FFFFFF" opacity="0.9" />
      <ellipse cx="195" cy="64" rx="18" ry="10" fill="#FFFFFF" opacity="0.85" />

      {/* Sparkle stars */}
      <path d="M138 24 L141 32 L149 35 L141 38 L138 46 L135 38 L127 35 L135 32 Z" fill="#FF9F1C" />
      <path d="M92 60 L94 65 L99 67 L94 69 L92 74 L90 69 L85 67 L90 65 Z" fill="#FF5C8A" />

      {/* Left child */}
      <circle cx="96" cy="96" r="28" fill="#7C4A2D" />
      <circle cx="96" cy="102" r="23" fill="#FCD5B5" />
      <circle cx="88" cy="100" r="3" fill="#1F2A44" />
      <circle cx="104" cy="100" r="3" fill="#1F2A44" />
      <circle cx="82" cy="107" r="4" fill="#FF5C8A" opacity="0.35" />
      <circle cx="110" cy="107" r="4" fill="#FF5C8A" opacity="0.35" />
      <path d="M89 111 Q96 118 103 111" stroke="#1F2A44" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M68 148 Q68 124 96 124 Q124 124 124 148 L124 166 L68 166 Z" fill="#FF5C8A" />

      {/* Right child */}
      <circle cx="184" cy="94" r="28" fill="#F59E0B" />
      <circle cx="184" cy="102" r="23" fill="#FDE2C8" />
      <circle cx="176" cy="100" r="3" fill="#1F2A44" />
      <circle cx="192" cy="100" r="3" fill="#1F2A44" />
      <circle cx="170" cy="107" r="4" fill="#FF5C8A" opacity="0.35" />
      <circle cx="198" cy="107" r="4" fill="#FF5C8A" opacity="0.35" />
      <path d="M177 111 Q184 118 191 111" stroke="#1F2A44" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M156 148 Q156 124 184 124 Q212 124 212 148 L212 166 L156 166 Z" fill="#3B82F6" />

      {/* Open colorful book */}
      <path d="M74 146 Q108 134 140 146 L140 188 Q108 176 74 188 Z" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="4" strokeLinejoin="round" />
      <path d="M206 146 Q172 134 140 146 L140 188 Q172 176 206 188 Z" fill="#FFFDF7" stroke="#8B5CF6" strokeWidth="4" strokeLinejoin="round" />
      <line x1="88" y1="158" x2="124" y2="154" stroke="#FF5C8A" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="88" y1="169" x2="120" y2="165" stroke="#FF9F1C" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="156" y1="154" x2="192" y2="158" stroke="#2EC4A0" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="156" y1="165" x2="188" y2="169" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function FlowerMascot({ size = 128 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      className="animate-float-gentle drop-shadow-sm"
      role="img"
      aria-label="Happy BrainBloom flower mascot"
    >
      <rect x="74" y="96" width="12" height="52" rx="6" fill="#2EC4A0" />
      <ellipse cx="56" cy="126" rx="18" ry="8" transform="rotate(-24 56 126)" fill="#2EC4A0" />
      <ellipse cx="104" cy="122" rx="18" ry="8" transform="rotate(24 104 122)" fill="#2EC4A0" />
      <circle cx="80" cy="36" r="22" fill="#FF5C8A" />
      <circle cx="110" cy="58" r="22" fill="#FF9F1C" />
      <circle cx="99" cy="94" r="22" fill="#8B5CF6" />
      <circle cx="61" cy="94" r="22" fill="#3B82F6" />
      <circle cx="50" cy="58" r="22" fill="#FF5C8A" />
      <circle cx="80" cy="68" r="26" fill="#FFD166" />
      <circle cx="71" cy="64" r="3.5" fill="#1F2A44" />
      <circle cx="89" cy="64" r="3.5" fill="#1F2A44" />
      <circle cx="64" cy="71" r="4" fill="#FF5C8A" opacity="0.45" />
      <circle cx="96" cy="71" r="4" fill="#FF5C8A" opacity="0.45" />
      <path d="M70 75 Q80 84 90 75" stroke="#1F2A44" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function ShapeGraphic({ shapeId }: { shapeId: string }) {
  switch (shapeId) {
    case 'circle':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="5" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="18" y="18" width="84" height="84" rx="14" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="5" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <path d="M60 14 L106 100 L14 100 Z" fill="#FF5C8A" stroke="#DB2777" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <path
            d="M60 12 L73 42 L106 45 L81 67 L88 100 L60 83 L32 100 L39 67 L14 45 L47 42 Z"
            fill="#FF9F1C"
            stroke="#D97706"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <path
            d="M60 102 C60 102 14 74 14 42 C14 25 27 14 42 14 C52 14 57 20 60 25 C63 20 68 14 78 14 C93 14 106 25 106 42 C106 74 60 102 60 102 Z"
            fill="#FF5C8A"
            stroke="#BE185D"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'diamond':
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <path d="M60 12 L104 60 L60 108 L16 60 Z" fill="#2EC4A0" stroke="#0F766E" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      );
  }
}
