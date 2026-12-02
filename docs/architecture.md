# Arsitektur Sistem Mealflow

Dokumen ini menjelaskan arsitektur target untuk refactoring **Mealflow** agar pemisahan tanggung jawab (*separation of concerns*) antar modul bersih, mudah dirawat, efisien token saat dibaca AI, dan mendukung pengembangan UI **Soft Neo-Brutalism** + **Onboarding** + **Budget & Kalori**.

---

## 1. Filosofi Desain & Pendekatan Teknis

- **Local-First & Zero-Backend**: Seluruh kalkulasi porsi, pembulatan kemasan ritel, estimasi kalori/makro, dan status kasir berjalan deterministik di peramban.
- **Strict Separation of Concerns**:
  - **Domain (`src/domain/`)**: Fungsi murni TypeScript tanpa ketergantungan React/DOM. Mudah diuji dan tidak bercampur dengan komponen UI.
  - **Services (`src/services/`)**: I/O, `localStorage`, ekspor/impor JSON, dan clipboard.
  - **Features (`src/features/`)**: Modul per fitur bisnis (*onboarding*, *dashboard*, *planner*, *calendar*, *catalog*, *nutrition*). Komponen UI, state lokal fitur, dan sub-komponennya hidup di satu folder fitur.
  - **Shared (`src/shared/`)**: Primitif UI yang dapat dipakai ulang (*anti card-in-card*), komponen brand, hooks umum, formatter, dan design tokens.
- **Single Source of Truth**: Perubahan di *Rencana* maupun *Kalender 31 Hari* bermuara pada state terpusat dan dihitung ulang secara reaktif menggunakan `useMemo`.

---

## 2. Struktur Folder Target (`src/`)

```text
src/
├── app/                         # Shell aplikasi, providers, dan routing tab
│   ├── App.tsx                  # Root layout & lazy-loaded feature views
│   ├── AppProviders.tsx         # ThemeProvider + MealflowStoreProvider
│   └── main.tsx                 # Entry point & PWA Service Worker registration
│
├── domain/                      # Logika bisnis murni (pure TS, 0 React imports)
│   ├── budget-engine.ts         # Pembulatan kemasan (Math.ceil), sisa stok, checkout cost
│   ├── nutrition-engine.ts      # Kalkulasi kalori & makro harian + perbandingan target diet
│   ├── pantry-suggestions.ts    # Smart Pantry Auto-Suggest (minyak & bumbu dasar)
│   └── calendar-distributor.ts  # Distribusi porsi merata ke jadwal 31 hari
│
├── services/                    # Persistensi & integrasi browser I/O
│   ├── storage-engine.ts        # Debounced localStorage + validasi schema JSON import/export
│   └── export-service.ts        # Format daftar belanja WhatsApp/plaintext & copy clipboard
│
├── data/                        # Data statis bawaan
│   ├── catalog-items.json       # Katalog bahan pokok Indonesia (harga, kemasan, makro)
│   ├── starter-templates.ts     # Templat persona (Anak Kos, Rumah Tangga, Fitness, Diet)
│   └── onboarding-steps.ts      # Konten narasi & langkah tur interaktif
│
├── features/                    # Modul UI berbasis fitur (co-located)
│   ├── onboarding/              # Welcome modal, pemilih persona, & interactive menu tour
│   ├── dashboard/               # Ringkasan budget + kalori harian, checklist kasir, backup
│   ├── planner/                 # Frekuensi konsumsi bulanan & editor MealBundle
│   ├── calendar/                # Jadwal opsional 31 hari (M1–M5) & SlotMenuPickerModal
│   └── catalog/                 # Manajemen katalog bahan, harga, & data nutrisi
│
└── shared/                      # Lapisan bersama lintas fitur
    ├── brand/                   # MealflowBrandMark (ikon Soft Neo-Brutalism + wordmark)
    ├── components/              # Primitif UI datar (SurfaceCard, TactileButton, ConfirmDialog, dll.)
    ├── hooks/                   # useMealflowStore, useTheme, useDebouncedValue, useOnboarding
    ├── types/                   # Kontrak tipe TypeScript (meal.ts, nutrition.ts, ui.ts)
    ├── utils/                   # Formatter Rupiah, angka tabular, helper aksesibilitas
    └── styles/                  # tokens.css (Light/Dark), components.css, index.css
```

> **Catatan Migrasi**: Saat ini sebagian file masih berada di struktur lama (`src/components/`, `src/utils/`, `src/hooks/`, `src/types/`, `src/styles/`). Pada fase refactoring berikutnya, file-file tersebut dipindahkan bertahap ke struktur `domain/`, `features/`, dan `shared/` di atas agar tidak ada logika kalkulasi yang terselip di komponen UI.

---

## 3. Alur Data (*Data Flow*)

```text
catalog-items.json + customItems + catalogOverrides
                        │
                        ▼
               catalogMap & bundleMap
                        │
        ┌───────────────┴───────────────┐
        ▼                               ▼
unscheduledPortions             schedule (Days 1..31)
        │                               │
        └───────────────┬───────────────┘
                        ▼
     domain/budget-engine + domain/nutrition-engine
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
    Dashboard        Planner         Calendar
 (Budget+Kalori)  (Frekuensi/Paket) (Opsional 31H)
```

---

## 4. Persistensi Lokal & Mode Offline

- **Storage**: `localStorage` (`mealflow.workspace.v3`) dengan *debounce* `250ms` dan *flush* otomatis saat `beforeunload`.
- **Onboarding State**: Flag `mealflow.onboarding.completed` disimpan terpisah agar pengguna baru langsung mendapat tur interaktif, namun tetap bisa memanggil ulang tur dari tombol *Panduan* di navbar.
- **PWA**: Build produksi mendaftarkan `public/sw.js` dan `public/manifest.webmanifest` untuk dukungan *offline* penuh.
