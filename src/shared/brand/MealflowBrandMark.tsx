// src/shared/brand/MealflowBrandMark.tsx

import React from 'react';

export interface MealflowBrandMarkProps {
  readonly showWordmark?: boolean;
  readonly subtitle?: string;
  readonly size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: {
    box: 'h-8 w-8 rounded-xl',
    svg: 'h-5 w-5',
    title: 'text-[15px]',
  },
  md: {
    box: 'h-9 w-9 rounded-xl',
    svg: 'h-5.5 w-5.5',
    title: 'text-base',
  },
  lg: {
    box: 'h-11 w-11 rounded-2xl',
    svg: 'h-6.5 w-6.5',
    title: 'text-lg',
  },
} as const;

export const MealflowBrandMark: React.FC<MealflowBrandMarkProps> = React.memo(
  ({ showWordmark = true, subtitle, size = 'md' }) => {
    const dims = SIZE_MAP[size];

    return (
      <div className="inline-flex items-center gap-2.5 select-none">
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden ${dims.box}`}
          style={{
            backgroundColor: '#293462',
            boxShadow:
              '0 8px 18px -5px rgba(41, 52, 98, 0.38), 2px 2px 0 0 rgba(28, 214, 206, 0.45)',
          }}
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`relative z-10 ${dims.svg}`}
            aria-hidden="true"
          >
            {/* Mangkuk / Monogram M Geometris Soft-Rounded */}
            <path
              d="M7 13.5C7 20.5 11 24.5 16 24.5C21 24.5 25 20.5 25 13.5"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Gelombang Aliran Nutrisi & Budget */}
            <path
              d="M8.5 15.5C11 12.5 13.5 12.5 16 15.5C18.5 18.5 21 18.5 23.5 15.5"
              stroke="#1CD6CE"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Poin Energi / Koin Sunburst Yellow */}
            <circle cx="16" cy="8.5" r="2.6" fill="#FEDB39" />
            {/* Aksen Berry Kecil */}
            <circle cx="22.8" cy="9.2" r="1.5" fill="#D61C4E" />
          </svg>
        </div>

        {showWordmark && (
          <div className="flex flex-col leading-none">
            <span
              className={`font-display font-extrabold tracking-tight text-ink-primary ${dims.title}`}
            >
              Meal<span style={{ color: 'var(--brand-teal)' }}>flow</span>
            </span>
            {subtitle && (
              <span className="mt-1 text-[11px] font-semibold text-ink-muted">
                {subtitle}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

MealflowBrandMark.displayName = 'MealflowBrandMark';
