// src/features/layout/FloatingGuideWidget.tsx

import React from 'react';
import { Compass } from 'lucide-react';

interface FloatingGuideWidgetProps {
  readonly onOpenOnboarding: () => void;
}

export const FloatingGuideWidget: React.FC<FloatingGuideWidgetProps> = ({
  onOpenOnboarding,
}) => {
  return (
    <footer className="mf-fluid-container pt-2 pb-24 text-center xl:pb-8">
      <button
        type="button"
        onClick={onOpenOnboarding}
        className="mf-liquid-pill inline-flex min-h-11 items-center gap-2 px-4 text-xs font-bold text-ink-secondary hover:text-ink-primary"
      >
        <Compass
          className="h-3.5 w-3.5"
          style={{ color: 'var(--brand-teal)' }}
          aria-hidden="true"
        />
        <span>Buka Ulang Panduan & Tur Menu Mealflow</span>
      </button>
    </footer>
  );
};
