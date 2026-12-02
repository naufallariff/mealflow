// src/services/export-service.ts

import type { BudgetSummary } from '../shared/types/meal';
import { formatRupiah } from '../shared/utils/format';

export function formatShoppingListPlainText(
  summary: BudgetSummary,
  checkedItemIds: readonly string[] = [],
): string {
  const checkedSet = new Set(checkedItemIds);
  const grandTotal =
    summary.totalRetailCheckoutCost + summary.suggestedPantryTotalCost;

  const lines: string[] = [
    'DAFTAR BELANJA POKOK BULANAN (MEALFLOW)',
    `Estimasi Total Kasir: ${formatRupiah(grandTotal)}`,
    '----------------------------------------',
  ];

  for (const line of summary.lineItems) {
    const mark = checkedSet.has(line.item.id) ? '[x]' : '[ ]';
    lines.push(
      `${mark} ${line.item.name}: ${line.packsToBuy} x ${line.item.packUnit} = ${formatRupiah(line.retailCheckoutCost)}`,
    );
  }

  if (summary.pantrySuggestions.length > 0) {
    lines.push('');
    lines.push('SARAN MINYAK & BUMBU:');
    for (const pantry of summary.pantrySuggestions) {
      lines.push(
        `[ ] ${pantry.name} (${pantry.recommendedPackLabel}) = ${formatRupiah(pantry.estimatedCost)}`,
      );
    }
  }

  lines.push('----------------------------------------');
  lines.push(`Nilai Porsi Terpakai: ${formatRupiah(summary.totalConsumedCost)}`);
  if (summary.totalLeftoverValue > 0) {
    lines.push(
      `Estimasi Nilai Sisa Stok: ${formatRupiah(summary.totalLeftoverValue)}`,
    );
  }

  return lines.join('\n');
}
