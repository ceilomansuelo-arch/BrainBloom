import React, { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { COLORS } from '../tokens';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        style={{ backgroundColor: COLORS.blueTint, color: COLORS.blue }}
        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
      >
        <Download className="h-4 w-4" />
        <span>Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          style={{ backgroundColor: COLORS.blueTint, color: COLORS.blue }}
          className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
        >
          <Download className="h-4 w-4" />
          <span>Install</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-[360px] rounded-[24px] bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-3">
                <h2 id="ios-install-title" className="text-[20px] font-bold text-[#1F2A44]">
                  Add BrainBloom to Home Screen
                </h2>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close guide"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FD] text-[#1F2A44]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-[15px] font-medium text-[#7A86A3]">
                1. Tap the <strong>Share</strong> button in Safari.<br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="press-shadow mt-5 min-h-[48px] w-full rounded-full bg-[#3B82F6] py-3 text-[16px] font-semibold text-white"
              >
                Got it!
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-4 mt-2 flex items-center justify-center gap-2 rounded-[14px] bg-[#FFF2DC] px-3 py-2 text-[13px] font-semibold text-[#B86200]"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>Offline mode — ready to play saved games!</span>
    </div>
  );
}
