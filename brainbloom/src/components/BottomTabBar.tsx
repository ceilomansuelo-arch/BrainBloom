import React from 'react';
import { Award, Gamepad2, Home, PlaySquare } from 'lucide-react';
import { COLORS } from '../tokens';

export type TabId = 'home' | 'games' | 'videos' | 'progress';

interface BottomTabBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const TABS: Array<{
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  tint: string;
}> = [
  { id: 'home', label: 'Home', icon: Home, color: COLORS.pink, tint: COLORS.pinkTint },
  { id: 'games', label: 'Games', icon: Gamepad2, color: COLORS.purple, tint: COLORS.purpleTint },
  { id: 'videos', label: 'Videos', icon: PlaySquare, color: COLORS.blue, tint: COLORS.blueTint },
  { id: 'progress', label: 'Progress', icon: Award, color: COLORS.greenDeep, tint: COLORS.greenTint },
];

export function BottomTabBar({ activeTab, onSelectTab }: BottomTabBarProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="shrink-0 border-t border-[#E6ECF8] bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 items-center px-2 py-1.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-[14px] px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40"
            >
              <span
                style={active ? { backgroundColor: tab.tint, color: tab.color } : undefined}
                className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${
                  active ? '' : 'text-[#7A86A3]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                style={active ? { color: tab.color } : undefined}
                className={`text-[12px] font-semibold whitespace-nowrap ${
                  active ? '' : 'text-[#7A86A3]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
