import React from 'react';
import { COLORS } from '../tokens';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}

export function PrimaryButton({
  color = COLORS.pink,
  children,
  fullWidth = false,
  className = '',
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      type="button"
      style={{ backgroundColor: color }}
      className={`press-shadow inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[18px] font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40 disabled:opacity-50 ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface SmallGhostButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function SmallGhostButton({ children, className = '', ...props }: SmallGhostButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1.5 rounded-full bg-[#F5F7FD] px-3.5 py-2 text-[15px] font-semibold text-[#1F2A44] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8EEFA] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
