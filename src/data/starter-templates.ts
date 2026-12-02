// src/data/starter-templates.ts

export type PersonaId = 'kos' | 'household' | 'athlete' | 'diet';

export interface PersonaStarterTemplate {
  readonly id: PersonaId;
  readonly title: string;
  readonly badge: string;
  readonly subtitle: string;
  readonly recommendedBudget: number;
  readonly recommendedCalories: number;
  readonly portions: Readonly<Record<string, number>>;
}

export const PERSONA_STARTER_TEMPLATES: readonly PersonaStarterTemplate[] = [
  {
    id: 'kos',
    title: 'Anak Kos Hemat',
    badge: '1 Orang · Anti Mubazir',
    subtitle:
      'Fokus beras, telur, tempe, tahu, sayur harian, ayam secukupnya, dan air galon agar stok pas di akhir bulan.',
    recommendedBudget: 650_000,
    recommendedCalories: 1900,
    portions: {
      'beras-putih': 45,
      'telur-ayam': 30,
      'tempe-papan': 16,
      'tahu-putih': 16,
      'sayur-harian': 20,
      'ayam-potong': 10,
      'air-galon': 60,
    },
  },
  {
    id: 'household',
    title: 'Dapur Rumah Tangga',
    badge: '2 Orang · Masak Harian',
    subtitle:
      'Kombinasi karbohidrat pokok, lauk protein hewani & nabati bergantian, serta sayuran segar sebulan penuh.',
    recommendedBudget: 1_300_000,
    recommendedCalories: 2100,
    portions: {
      'beras-putih': 90,
      'telur-ayam': 45,
      'ayam-potong': 24,
      'ikan-lele': 12,
      'tempe-papan': 24,
      'tahu-putih': 24,
      'sayur-harian': 40,
      'air-galon': 120,
    },
  },
  {
    id: 'athlete',
    title: 'Olahragawan / Tinggi Protein',
    badge: '1 Orang · Surplus & Massa Otot',
    subtitle:
      'Porsi dada ayam, telur, tempe, dan karbohidrat terjaga untuk mengejar target protein harian tanpa jebol dompet.',
    recommendedBudget: 1_100_000,
    recommendedCalories: 2600,
    portions: {
      'beras-putih': 60,
      'telur-ayam': 60,
      'ayam-potong': 45,
      'tempe-papan': 30,
      'sayur-harian': 30,
      'air-galon': 90,
    },
  },
  {
    id: 'diet',
    title: 'Program Diet Seimbang',
    badge: '1 Orang · Defisit Terukur',
    subtitle:
      'Karbohidrat terkendali, tinggi sayur dan protein bersih agar kenyang lebih lama dengan kalori harian terjaga.',
    recommendedBudget: 850_000,
    recommendedCalories: 1600,
    portions: {
      'beras-putih': 30,
      'telur-ayam': 30,
      'ayam-potong': 28,
      'tempe-papan': 20,
      'tahu-putih': 20,
      'sayur-harian': 45,
      'air-galon': 75,
    },
  },
];
