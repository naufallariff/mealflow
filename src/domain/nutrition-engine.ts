// src/domain/nutrition-engine.ts

import type { BudgetSummary } from '../shared/types/meal';

export interface DailyNutritionSummary {
  readonly avgDailyCalories: number;
  readonly avgDailyProtein: number;
  readonly avgDailyCarbs: number;
  readonly avgDailyFat: number;
  readonly coveredItemsCount: number;
}

export function calculateDailyNutritionAverage(
  summary: BudgetSummary,
  days = 31,
): DailyNutritionSummary {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  let coveredItemsCount = 0;

  for (const line of summary.lineItems) {
    const macros = line.item.macros;
    if (!macros) continue;
    coveredItemsCount += 1;
    totalCalories += macros.calories * line.usedPortions;
    totalProtein += macros.protein * line.usedPortions;
    totalCarbs += macros.carbs * line.usedPortions;
    totalFat += macros.fat * line.usedPortions;
  }

  const safeDays = Math.max(1, days);
  return {
    avgDailyCalories: Math.round(totalCalories / safeDays),
    avgDailyProtein: Math.round(totalProtein / safeDays),
    avgDailyCarbs: Math.round(totalCarbs / safeDays),
    avgDailyFat: Math.round(totalFat / safeDays),
    coveredItemsCount,
  };
}
