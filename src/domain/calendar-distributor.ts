// src/domain/calendar-distributor.ts

import type {
  CatalogItem,
  DaySchedule,
  MealBundle,
  MealPeriod,
  MonthlySchedule,
  ScheduledEntry,
  UnscheduledPortionMap,
} from '../shared/types/meal';

export const MEAL_PERIODS: readonly MealPeriod[] = ['breakfast', 'lunch', 'dinner'];

export const WEEK_DEFINITIONS: readonly {
  readonly week: number;
  readonly label: string;
  readonly startDay: number;
  readonly endDay: number;
}[] = [
  { week: 1, label: 'Minggu 1 (1–7)', startDay: 1, endDay: 7 },
  { week: 2, label: 'Minggu 2 (8–14)', startDay: 8, endDay: 14 },
  { week: 3, label: 'Minggu 3 (15–21)', startDay: 15, endDay: 21 },
  { week: 4, label: 'Minggu 4 (22–28)', startDay: 22, endDay: 28 },
  { week: 5, label: 'Minggu 5 (29–31)', startDay: 29, endDay: 31 },
];

export function createEmptyMonthlySchedule(days = 31): MonthlySchedule {
  const schedule: Record<number, DaySchedule> = {};
  for (let day = 1; day <= days; day += 1) {
    schedule[day] = {
      breakfast: [],
      lunch: [],
      dinner: [],
    };
  }
  return schedule;
}

export function getWeekIndexForDay(day: number): number {
  if (day <= 7) return 0;
  if (day <= 14) return 1;
  if (day <= 21) return 2;
  if (day <= 28) return 3;
  return 4;
}

/**
 * Menyebar porsi bulanan yang belum terjadwal secara merata ke kalender 31 hari.
 */
export function distributePortionsToSchedule(
  currentSchedule: MonthlySchedule,
  unscheduledMap: UnscheduledPortionMap,
  catalogMap: ReadonlyMap<string, CatalogItem>,
  bundleMap: ReadonlyMap<string, MealBundle>,
): MonthlySchedule {
  const next: Record<number, DaySchedule> = {};
  for (let day = 1; day <= 31; day += 1) {
    const existing = currentSchedule[day] ?? {
      breakfast: [],
      lunch: [],
      dinner: [],
    };
    next[day] = {
      breakfast: existing.breakfast.map((e) => ({ ...e })),
      lunch: existing.lunch.map((e) => ({ ...e })),
      dinner: existing.dinner.map((e) => ({ ...e })),
    };
  }

  for (const [entryId, totalToPlace] of Object.entries(unscheduledMap)) {
    if (!Number.isFinite(totalToPlace) || totalToPlace <= 0) continue;

    const item = catalogMap.get(entryId);
    const bundle = bundleMap.get(entryId);
    if (!item && !bundle) continue;

    const periods: readonly MealPeriod[] =
      item?.preferredPeriods && item.preferredPeriods.length > 0
        ? item.preferredPeriods
        : bundle?.preferredPeriods && bundle.preferredPeriods.length > 0
          ? bundle.preferredPeriods
          : ['lunch', 'dinner'];

    const count = Math.round(totalToPlace);
    const step = 31 / count;

    for (let i = 0; i < count; i += 1) {
      const day = Math.min(31, Math.max(1, Math.floor(i * step) + 1));
      const period = periods[i % periods.length];
      const slot = next[day][period] as ScheduledEntry[];
      const existingIdx = slot.findIndex((e) => e.itemId === entryId);

      if (existingIdx >= 0) {
        slot[existingIdx] = {
          ...slot[existingIdx],
          portions: slot[existingIdx].portions + 1,
        };
      } else {
        slot.push({ itemId: entryId, portions: 1 });
      }
    }
  }

  return next;
}
