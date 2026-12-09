import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PrimaryButton } from '../components/Buttons';
import { ChildrenReadingIllustration } from '../components/Illustrations';
import { COLORS } from '../tokens';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${COLORS.sky} 0%, #DFF4FF 44%, #FFFFFF 76%)`,
      }}
      className="relative flex h-full flex-col justify-between overflow-hidden pt-[env(safe-area-inset-top)]"
    >
      {/* Top branding & illustration */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-5 pb-3 text-center">
        <h1 className="text-[38px] leading-[1.1] font-bold tracking-tight">
          <span style={{ color: COLORS.pink }}>Brain</span>
          <span style={{ color: COLORS.orange }}>Bloom</span>
        </h1>
        <p className="mt-1 text-[16px] font-semibold text-[#1F2A44]/80">
          Play · Learn · Watch
        </p>

        <div className="my-5 flex w-full items-center justify-center">
          {imgError ? (
            <ChildrenReadingIllustration />
          ) : (
            <div className="aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-[24px] border-4 border-white/80 bg-[#DFF4FF] shadow-md">
              <img
                src="/src/assets/images/welcome_kids_reading_1796624609067.jpg"
                alt="Two happy kids sitting on a sunny green meadow reading a glowing storybook"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="w-full max-w-[300px]">
          <PrimaryButton type="button" color={COLORS.pink} fullWidth onClick={onStart}>
            <span>Let&apos;s Play!</span>
            <ArrowRight className="h-5 w-5 stroke-[2.5]" />
          </PrimaryButton>
        </div>
      </div>

      {/* Rolling green hills at the bottom */}
      <div className="relative z-0 h-24 w-full shrink-0" aria-hidden="true">
        <svg
          viewBox="0 0 420 110"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 45 Q110 0 230 42 T420 32 L420 110 L0 110 Z"
            fill="#86EFAC"
          />
          <path
            d="M0 64 Q140 24 270 60 T420 48 L420 110 L0 110 Z"
            fill={COLORS.grass}
          />
          <circle cx="64" cy="76" r="5" fill="#FF5C8A" />
          <circle cx="352" cy="74" r="5" fill="#FF9F1C" />
          <circle cx="206" cy="86" r="4" fill="#FBBF24" />
        </svg>
      </div>
    </div>
  );
}
