// src/features/layout/FloatingNavbar.tsx

import React from 'react';
import { Compass, Moon, RotateCcw, Sun } from 'lucide-react';
import { useScrollDirection } from '../../shared/hooks/use-scroll-direction';
import type { ThemeMode } from '../../shared/hooks/use-theme';
import { MealflowBrandMark } from '../../shared/brand/MealflowBrandMark';

interface FloatingNavbarProps {
  readonly theme: ThemeMode;
  readonly onToggleTheme: (origin?: {
    readonly x: number;
    readonly y: number;
  }) => void;
  readonly onOpenOnboarding: () => void;
  readonly onRequestResetAll: () => void;
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenOnboarding,
  onRequestResetAll,
}) => {
  const scrollDirection = useScrollDirection(14, 72);
  const isHidden = scrollDirection === 'down';

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <header
      className={`mf-navbar transition-transform duration-250 ${
        isHidden ? 'translate-y-[-125%]' : 'translate-y-0'
      }`}
    >
      <div className="mf-navbar-inner">
        <MealflowBrandMark size="sm" subtitle="Budget & Kalori Harian" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenOnboarding}
            title="Buka panduan awal & fungsi menu"
            aria-label="Panduan awal Mealflow"
            className="mf-liquid-pill min-h-10 px-3 text-xs"
          >
            <Compass
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: 'var(--brand-teal)' }}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Panduan</span>
          </button>

          <button
            type="button"
            onClick={onRequestResetAll}
            title="Kosongkan jadwal dan target anggaran"
            aria-label="Reset jadwal dan target anggaran"
            className="mf-liquid-pill min-h-10 px-3 text-xs"
            style={{ color: 'var(--brand-crimson)' }}
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={
              theme === 'light'
                ? 'Aktifkan mode gelap'
                : 'Aktifkan mode terang'
            }
            title={theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
            className="mf-liquid-pill h-10 w-10 shrink-0 p-0 text-ink-secondary hover:text-ink-primary"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
