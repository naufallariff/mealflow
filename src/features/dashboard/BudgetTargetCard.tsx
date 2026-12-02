// src/features/dashboard/BudgetTargetCard.tsx

import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Pencil,
  Target,
  Wallet,
} from 'lucide-react';
import { calculateDailyNutritionAverage } from '../../domain/nutrition-engine';
import type { BudgetSummary } from '../../shared/types/meal';
import { formatCompactRupiah, formatRupiah } from '../../shared/utils/format';

interface BudgetTargetCardProps {
  readonly summary: BudgetSummary;
  readonly targetBudget: number;
  readonly onChangeTarget: (nextTarget: number) => void;
}

const TARGET_CHIPS = [0, 650_000, 1_000_000, 1_300_000, 1_800_000] as const;

export const BudgetTargetCard: React.FC<BudgetTargetCardProps> = ({
  summary,
  targetBudget,
  onChangeTarget,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const [draftValue, setDraftValue] = useState(String(targetBudget));

  const nutrition = useMemo(
    () => calculateDailyNutritionAverage(summary, 31),
    [summary],
  );

  const openEditor = () => {
    setDraftValue(targetBudget > 0 ? String(targetBudget) : '');
    setIsEditing(true);
    setIsMobileExpanded(true);
  };

  const commitDraft = () => {
    const numeric = Number(draftValue.replace(/\D/g, ''));
    onChangeTarget(Number.isFinite(numeric) ? numeric : 0);
    setIsEditing(false);
  };

  const progressWidth =
    targetBudget > 0 ? Math.min(100, summary.budgetUsagePercent) : 0;

  const budgetState: 'danger' | 'warn' | undefined = summary.isOverBudget
    ? 'danger'
    : summary.budgetUsagePercent >= 85
      ? 'warn'
      : undefined;

  return (
    <section
      aria-label="Ringkasan Anggaran dan Nutrisi Harian"
      className="mf-glass-panel p-4 sm:p-5"
    >
      {/* Mobile Compact Summary Header (< 1024px) */}
      <div className="flex items-center justify-between gap-3 lg:hidden">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="mf-eyebrow">Estimasi Belanja & Gizi</span>
            {targetBudget > 0 && (
              <span
                className="tabular-nums rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                style={{
                  backgroundColor: summary.isOverBudget
                    ? 'rgba(214, 28, 78, 0.14)'
                    : 'rgba(28, 214, 206, 0.18)',
                  color: summary.isOverBudget
                    ? 'var(--brand-crimson)'
                    : 'var(--success)',
                }}
              >
                {summary.budgetUsagePercent}%
              </span>
            )}
          </div>
          <p className="tabular-nums mt-0.5 text-lg font-extrabold tracking-tight text-ink-primary">
            {formatRupiah(summary.totalRetailCheckoutCost)}
          </p>
          <p className="tabular-nums text-[11px] font-medium text-ink-muted">
            ±{nutrition.avgDailyCalories} kkal/hr · Protein{' '}
            {nutrition.avgDailyProtein}g · Sisa stok{' '}
            <strong style={{ color: 'var(--success)' }}>
              {formatCompactRupiah(summary.totalLeftoverValue)}
            </strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileExpanded((prev) => !prev)}
          aria-expanded={isMobileExpanded}
          className="mf-liquid-pill min-h-11 shrink-0 px-3.5 text-xs font-bold"
        >
          <span>{isMobileExpanded ? 'Tutup' : 'Target'}</span>
          {isMobileExpanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Flat 3-Column Summary (Anti Card-in-Card: dipisahkan hairline divider) */}
      <div
        className={`${
          isMobileExpanded ? 'mt-4 grid pt-4 border-t border-(--border-subtle)' : 'hidden lg:grid'
        } grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-(--border-subtle)`}
      >
        {/* Column 1: Estimasi Belanja Kasir */}
        <div className="hidden flex-col justify-between lg:flex lg:pr-6">
          <div className="flex items-center justify-between gap-2">
            <span className="mf-eyebrow">Estimasi Belanja Kasir</span>
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'rgba(254, 219, 57, 0.25)',
                color: 'var(--ink-primary)',
              }}
            >
              <Wallet className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>

          <p className="mf-kpi-number mt-2">
            {formatRupiah(summary.totalRetailCheckoutCost)}
          </p>

          <p className="tabular-nums mt-1.5 text-xs font-medium text-ink-muted">
            <strong className="font-bold text-ink-secondary">
              {summary.lineItems.length} kemasan utuh
            </strong>{' '}
            untuk {summary.totalUsedPortions} porsi · Sisa stok{' '}
            <strong style={{ color: 'var(--success)' }}>
              {formatCompactRupiah(summary.totalLeftoverValue)}
            </strong>
          </p>
        </div>

        {/* Column 2: Estimasi Kalori & Makro Harian */}
        <div className="flex flex-col justify-between lg:px-6">
          <div className="flex items-center justify-between gap-2">
            <span className="mf-eyebrow">Rata-Rata Gizi Harian</span>
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'rgba(28, 214, 206, 0.18)',
                color: 'var(--brand-teal)',
              }}
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>

          <p className="mf-kpi-number mt-2">
            {nutrition.avgDailyCalories.toLocaleString('id-ID')}{' '}
            <span className="text-sm font-bold text-ink-secondary">
              kkal / hari
            </span>
          </p>

          <p className="tabular-nums mt-1.5 text-xs font-medium text-ink-muted">
            Protein{' '}
            <strong className="font-bold text-ink-primary">
              {nutrition.avgDailyProtein}g
            </strong>{' '}
            · Karbo{' '}
            <strong className="font-bold text-ink-primary">
              {nutrition.avgDailyCarbs}g
            </strong>{' '}
            · Lemak{' '}
            <strong className="font-bold text-ink-primary">
              {nutrition.avgDailyFat}g
            </strong>
          </p>
        </div>

        {/* Column 3: Target Anggaran Bulanan */}
        <div className="flex flex-col justify-between lg:pl-6">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Target
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: 'var(--brand-teal)' }}
                />
                <span className="mf-eyebrow">Target Anggaran</span>
              </div>

              {!isEditing ? (
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="mf-kpi-number truncate">
                    {targetBudget > 0
                      ? formatRupiah(targetBudget)
                      : 'Tanpa Target'}
                  </span>
                  <button
                    type="button"
                    onClick={openEditor}
                    className="mf-liquid-pill min-h-8 shrink-0 px-2.5 text-[11px]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Ubah</span>
                  </button>
                </div>
              ) : (
                <div className="mt-1.5 flex items-center gap-1.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={draftValue}
                    onChange={(e) => setDraftValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') commitDraft();
                      if (e.key === 'Escape') setIsEditing(false);
                    }}
                    placeholder="1000000"
                    className="tabular-nums h-9 w-32 rounded-full border border-(--border-strong) bg-(--bg-tinted) px-3 text-xs font-bold text-ink-primary outline-hidden focus:ring-2 focus:ring-(--brand-teal)"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={commitDraft}
                    data-variant="primary"
                    className="mf-liquid-pill h-9 px-3 text-xs"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Simpan</span>
                  </button>
                </div>
              )}
            </div>

            {targetBudget > 0 && (
              <span
                className="tabular-nums shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                style={{
                  backgroundColor: summary.isOverBudget
                    ? 'rgba(214, 28, 78, 0.14)'
                    : 'rgba(28, 214, 206, 0.18)',
                  color: summary.isOverBudget
                    ? 'var(--brand-crimson)'
                    : 'var(--success)',
                }}
              >
                {summary.isOverBudget ? 'Lebih ' : 'Sisa '}
                {formatCompactRupiah(Math.abs(summary.remainingBudget))}
              </span>
            )}
          </div>

          {targetBudget > 0 && (
            <div className="mf-budget-track mt-2.5">
              <div
                data-state={budgetState}
                className="mf-budget-fill"
                style={{ width: `${progressWidth}%` }}
              />
            </div>
          )}

          {/* Symmetrical 5-Column Preset Chips */}
          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {TARGET_CHIPS.map((presetAmount) => {
              const isSelected = targetBudget === presetAmount;
              return (
                <button
                  key={presetAmount}
                  type="button"
                  onClick={() => {
                    onChangeTarget(presetAmount);
                    setIsEditing(false);
                  }}
                  data-variant={isSelected ? 'primary' : undefined}
                  className="mf-liquid-pill tabular-nums min-h-8 w-full px-1 text-[10px] sm:text-[11px]"
                >
                  {presetAmount === 0
                    ? 'Bebas'
                    : formatCompactRupiah(presetAmount).replace('Rp ', '')}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
