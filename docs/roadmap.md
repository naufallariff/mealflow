# Roadmap & Log Progres Mealflow

Dokumen ini menggabungkan **peta jalan pengembangan (*Roadmap*)** dan **catatan progres aktif (*Progress Log*)** Mealflow.

---

## Ringkasan Fase Pengembangan

| Fase | Fokus Utama | Status | Catatan Implementasi |
| :--- | :--- | :--- | :--- |
| **Fase 1: Core Engine & Skema** | *Unit inversion*, pembulatan kemasan ritel, *Smart Pantry Auto-Suggest*, dan skema `CatalogItem` + `macros` | Selesai | Diimplementasikan pada `src/types/meal.ts` dan `src/utils/budget-engine.ts` |
| **Fase 2: Hybrid Dual-Mode UI** | *Interactive Empty State*, Perencana Bulanan, Dashboard & Kasir, Kalender 31 Hari, Paket Masakan, backup JSON | Selesai | Diimplementasikan pada `planner/`, `dashboard/`, `calendar/`, `storage-engine.ts` |
| **Fase 3: Kurasi Data, Mobile & PWA** | Kurasi 15 bahan pokok Indonesia, responsivitas `375px`, serta *Manifest* & *Service Worker* | Selesai | `src/data/catalog-items.json`, `public/manifest.webmanifest`, `public/sw.js` |
| **Fase 4: Ekspor & Nutrisi Harian** | Salin daftar belanja WhatsApp/catatan dan lapisan estimasi gizi harian opsional | Selesai | `src/utils/export-and-nutrition.ts`, `GrocerySummaryPanel.tsx` |
| **Fase 5: UI Soft Neo-Brutalism, Onboarding & Refactor Arsitektur** | Redesign UI anti-slop (Color Hunt `#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`), Light/Dark mode, logo baru, onboarding interaktif, target kalori diet/fitness, serta pembersihan struktur folder | **Berjalan** | Dokumen PRD, DESIGN, ARCHITECTURE, AGENTS, CHANGELOG, CONTRIBUTING diselaraskan; eksekusi refactor bertahap |

---

## Detail Fase 5 (Aktif)

### 5A. Fondasi Dokumentasi & Skill (Selesai)
- [x] Menyusun `docs/PRD.md` mencakup persona Anak Kos, Ibu Rumah Tangga, Olahragawan, dan Program Diet.
- [x] Memperbarui `docs/DESIGN.md` ke **Soft Neo-Brutalism** (rounded, soft blur/floating shadow, anti card-in-card, palet `#293462` / `#1CD6CE` / `#FEDB39` / `#D61C4E`, Light & Dark mode, narasi hidup).
- [x] Memperbarui `docs/ARCHITECTURE.md` untuk pemisahan peran bersih (`domain/`, `services/`, `features/`, `shared/`).
- [x] Menggabungkan roadmap & progres ke `docs/ROADMAP.md`, serta membuat `CHANGELOG.md` dan `CONTRIBUTING.md`.

### 5B. Refactoring Arsitektur & Pemisahan Peran (Selesai)
- [x] Memisahkan mesin kalkulasi murni ke `src/domain/` (`budget-engine`, `nutrition-engine`, `pantry-suggestions`, `calendar-distributor`).
- [x] Merapikan modul fitur ke `src/features/` (`dashboard/`, `planner/`, `calendar/`, `catalog/`, `layout/`) dan primitif bersama ke `src/shared/` (`types/`, `utils/`, `hooks/`, `styles/`, `brand/`, `components/`), serta menghapus duplikasi `utils/currency.ts`.
- [x] Memperketat validasi skema impor JSON pada `src/services/storage-engine.ts` (*prototype-pollution* & *type guard*).
- [x] Memastikan tidak ada komponen yang menumpuk kartu di dalam kartu (*anti card-in-card*) — diselaraskan pada permukaan `.mf-glass-panel` / `.mf-glass-card` dan `BudgetTargetCard`.

### 5C. Redesign UI, Brand Logo & Interactive Onboarding (Selesai)
- [x] Mengimplementasikan token warna Soft Neo-Brutalism Light & Dark Mode di `tokens.css`, `index.css`, & `components.css` (palet `#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`, font `Space Grotesk` + `Plus Jakarta Sans`, tekstur *dot-grid* halus).
- [x] Mendesain ulang `MealflowBrandMark` + `favicon.svg` agar selaras dengan tema & palet baru.
- [x] Membangun fitur **Interactive Onboarding** (`OnboardingModal.tsx` + `starter-templates.ts`) dengan 4 pilihan persona (*Anak Kos Hemat*, *Dapur Rumah Tangga*, *Olahragawan / Tinggi Protein*, *Program Diet Seimbang*), pengenalan 4 menu utama, dan alur 3 langkah.
- [x] Mengintegrasikan ringkasan rata-rata kalori & makro harian langsung di `BudgetTargetCard` berdampingan dengan target anggaran belanja.

---

## Log Progres (*Progress Log*)

### 2026-12-02 — Evaluasi Performa, Code Splitting & UX Human Taste
- **Selesai**:
  - **Code Splitting (`React.lazy` + `Suspense`)**: Memecah `MonthlyFrequencyPlanner`, `WeeklyCalendarGrid`, `SlotMenuPickerModal`, dan `OnboardingModal` ke chunk terpisah di `src/app/App.tsx`. Ukuran bundle JS awal turun dari `358.03 kB` (`102.10 kB` gzip) menjadi `315.44 kB` (`93.59 kB` gzip).
  - **Optimasi Re-Render**: Menambahkan `useMemo` untuk `checkedSet` di `OngoingDashboardView.tsx` dan `GrocerySummaryPanel.tsx`.
  - **UX & Human Taste Polish**: Memperbaiki nada bahasa *empty state* dan header di `OngoingDashboardView.tsx` menjadi lebih hangat, bernarasi, serta menambahkan tombol langsung **Pilih Pola Cepat** berdampingan dengan **Isi Perencana Bulanan** tanpa border putus-putus kaku.
  - Verifikasi terkumpul (`npx tsc --noEmit`, `npm run lint`, `npm run build`) lulus 0 error dalam `2.13s`.

### 2026-12-02 — Fase 5C: UI Soft Neo-Brutalism, Logo Baru, Onboarding & Dual-Focus
- **Selesai**:
  - Mengimplementasikan token warna **Soft Neo-Brutalism** (`#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`) untuk Light & Dark Mode di `src/shared/styles/tokens.css`, `components.css`, dan `index.css` beserta font `Space Grotesk` + `Plus Jakarta Sans` dan tekstur *dot-grid* halus.
  - Mendesain ulang `MealflowBrandMark.tsx` dan `public/favicon.svg`.
  - Membangun `OnboardingModal.tsx` & `src/data/starter-templates.ts` untuk 4 persona (*Anak Kos*, *Rumah Tangga*, *Olahragawan*, *Program Diet*), lengkap dengan tombol **Panduan** di `FloatingNavbar.tsx`.
  - Menghilangkan *card-in-card* pada `BudgetTargetCard.tsx` dan menampilkan rata-rata kalori + makronutrisi harian berdampingan dengan anggaran belanja.
  - Verifikasi terkumpul (`npx tsc --noEmit`, `npm run lint`, `npm run build`) lulus 0 error.

### 2026-12-02 — Fase 5B: Refactor Struktur Folder & Pemisahan Peran
- **Selesai**:
  - Memisahkan pure domain logic ke `src/domain/` (`budget-engine.ts`, `nutrition-engine.ts`, `pantry-suggestions.ts`, `calendar-distributor.ts`).
  - Memisahkan `export-service.ts` ke `src/services/` dan menambah validasi skema/keamanan impor JSON pada `storage-engine.ts`.
  - Merapikan `src/shared/` (`types`, `utils`, `hooks`, `styles`, `brand`, `components`), `src/features/` (`dashboard`, `planner`, `calendar`, `catalog`, `layout`), dan `src/app/App.tsx`, serta menghapus duplikasi `utils/currency.ts`.
  - Verifikasi terkumpul (`npx tsc --noEmit`, `npm run lint`, `npm run build`) lulus 0 error.
- **Langkah Selanjutnya**:
  - Fase 5C: Implementasi UI **Soft Neo-Brutalism** (palet `#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`, Light & Dark Mode, anti *card-in-card*), redesain `MealflowBrandMark`, **Interactive Onboarding**, dan ringkasan target kalori diet/olahragawan.

### 2026-12-02 — Penyelarasan Visi Desain, PRD & Fondasi Refactor
- **Selesai**:
  - Memasang skill pendukung (`impeccable` untuk anti-AI-slop UI design & `vercel-react-best-practices` untuk performa/arsitektur React).
  - Menulis ulang `docs/DESIGN.md` dengan sistem **Soft Neo-Brutalism** (rounded, floating, soft shadow, anti card-in-card, Light & Dark Mode, palet Color Hunt `#293462` / `#1CD6CE` / `#FEDB39` / `#D61C4E`).
  - Membuat `docs/PRD.md`, memperbarui `docs/ARCHITECTURE.md` dan `AGENTS.md`, menggabungkan progres ke `docs/ROADMAP.md`, serta menyiapkan `CHANGELOG.md` dan `CONTRIBUTING.md`.
- **Langkah Selanjutnya**:
  - Mulai Fase 5B (pembersihan struktur folder & pemisahan `domain/` vs `features/` vs `shared/`) lalu Fase 5C (implementasi tema, logo, dan onboarding).

---

## Checklist Verifikasi Sebelum Rilis

- [ ] **Kompilasi & Build Bersih**: `npx tsc --noEmit`, `npm run lint`, dan `npm run build` lulus tanpa error.
- [ ] **Onboarding & Pemahaman Pengguna**: Pengguna baru langsung melihat tur onboarding dan memahami fungsi **Dashboard**, **Rencana**, **Kalender**, dan **Katalog** tanpa menebak.
- [ ] **Konsistensi ID Katalog**: Seluruh `itemId` pada templat awal dan paket masakan cocok dengan `src/data/catalog-items.json`.
- [ ] **Alur Budget & Kalori**: Perubahan porsi di *Rencana* atau *Kalender* memperbarui pembulatan kemasan, biaya kasir, dan rata-rata kalori/makro harian secara sinkron.
- [ ] **Audit Anti-Slop & Double Mode**: Tidak ada *card-in-card*, Light & Dark mode terbaca kontras (WCAG AA+), dan responsif di layar `375px` maupun desktop.
- [ ] **Mode Offline & Cadangan JSON**: Ekspor/impor JSON berjalan normal dan aplikasi dapat dibuka secara *offline* melalui `npm run preview`.
