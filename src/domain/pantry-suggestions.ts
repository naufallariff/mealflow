// src/domain/pantry-suggestions.ts

import type { PantrySuggestion } from '../shared/types/meal';

/**
 * Menghitung saran kebutuhan minyak goreng dan bumbu dasar secara otomatis
 * berdasarkan jumlah sesi masak bahan mentah (protein & sayur) dalam sebulan.
 */
export function buildSmartPantrySuggestions(
  totalCookingSessions: number,
  hasExplicitPantryItems: boolean,
): readonly PantrySuggestion[] {
  if (totalCookingSessions <= 0 || hasExplicitPantryItems) {
    return [];
  }

  const suggestions: PantrySuggestion[] = [];

  // Estimasi rata-rata 15-20ml minyak per sesi masak rumahan
  if (totalCookingSessions >= 35) {
    suggestions.push({
      id: 'auto-minyak-2l',
      name: 'Minyak Goreng',
      recommendedPackLabel: '1 Pouch (2 Liter)',
      estimatedCost: 36000,
      reason: `Estimasi untuk ±${totalCookingSessions} sesi masak bahan segar`,
    });
  } else {
    suggestions.push({
      id: 'auto-minyak-1l',
      name: 'Minyak Goreng',
      recommendedPackLabel: '1 Pouch (1 Liter)',
      estimatedCost: 18500,
      reason: `Estimasi untuk ±${totalCookingSessions} sesi masak bahan segar`,
    });
  }

  suggestions.push({
    id: 'auto-bumbu-dasar',
    name: 'Bumbu Dasar (Garam, Gula, Bawang, Kecap)',
    recommendedPackLabel:
      totalCookingSessions >= 30 ? '1 Paket Lengkap Bulanan' : '1 Paket Hemat Kos',
    estimatedCost: totalCookingSessions >= 30 ? 35000 : 20000,
    reason: 'Kebutuhan penyedap & tumis proporsional intensitas masak',
  });

  return suggestions;
}
