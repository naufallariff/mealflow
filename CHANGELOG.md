# Changelog

Semua perubahan penting pada proyek **Mealflow** dicatat di file ini.
Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan menggunakan [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- **Interactive Onboarding & Persona Presets (Fase 5C)**: `src/features/onboarding/OnboardingModal.tsx` dan `src/data/starter-templates.ts` untuk menyambut pengguna baru dengan pengenalan fungsi 4 menu utama, alur 3 langkah, dan preset cepat (*Anak Kos Hemat*, *Dapur Rumah Tangga*, *Olahragawan / Tinggi Protein*, *Program Diet Seimbang*), serta tombol **Panduan** di navbar.
- `docs/PRD.md`: Dokumen kebutuhan produk lengkap untuk persona Anak Kos, Ibu Rumah Tangga, Olahragawan/Fitness, dan Program Diet (budget + kalori/makro).
- `CONTRIBUTING.md`: Panduan kontribusi open-source, standar kode, dan checklist verifikasi PR.
- `CHANGELOG.md`: Catatan riwayat perubahan proyek.

### Changed
- **Performa & UX Human Taste (Fase 5C Polish)**: Menambahkan *code splitting* (`React.lazy` + `Suspense`) di `src/app/App.tsx` untuk `MonthlyFrequencyPlanner`, `WeeklyCalendarGrid`, `SlotMenuPickerModal`, dan `OnboardingModal` (bundle awal turun dari `358.03 kB` ke `315.44 kB`), mememoisasi `checkedSet` di `OngoingDashboardView.tsx` & `GrocerySummaryPanel.tsx`, serta menyempurnakan copy & empty state agar lebih hangat dan bebas menebak.
- **UI Soft Neo-Brutalism, Logo & Dual-Focus (Fase 5C)**: Memperbarui `tokens.css`, `components.css`, `index.css`, dan `index.html` ke palet Color Hunt (`#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`) untuk Light & Dark Mode dengan sudut membulat, bayangan lembut, tekstur *dot-grid*, dan penghapusan *card-in-card*; mendesain ulang `MealflowBrandMark.tsx` & `public/favicon.svg`; serta menampilkan estimasi kalori & makronutrisi harian langsung di `BudgetTargetCard.tsx`.
- **Arsitektur `src/` (Fase 5B)**: Memisahkan logika bisnis murni ke `src/domain/` (`budget-engine.ts`, `nutrition-engine.ts`, `pantry-suggestions.ts`, `calendar-distributor.ts`), layanan I/O ke `src/services/` (`export-service.ts`, `storage-engine.ts` dengan validasi skema impor JSON lebih ketat), primitif bersama ke `src/shared/`, modul UI per fitur ke `src/features/`, serta `src/app/App.tsx`. Menghapus duplikasi formatter `src/utils/currency.ts`.
- `docs/DESIGN.md`: Disesuaikan menjadi sistem desain **Soft Neo-Brutalism** (rounded, floating, soft blur shadow, anti card-in-card, Light & Dark Mode) dengan palet Color Hunt (`#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`), narasi hidup, redesain logo, dan alur onboarding interaktif.
- `docs/ARCHITECTURE.md`: Menetapkan struktur folder target yang bersih (`src/domain/`, `src/services/`, `src/features/`, `src/shared/`).
- `docs/ROADMAP.md`: Menggabungkan peta jalan dengan log progres aktif (*Progress Log*).
- `AGENTS.md`: Menambahkan konvensi desain Soft Neo-Brutalism, aturan anti card-in-card, fokus ganda budget + kalori, dan panduan efisiensi token dengan `codebase-memory`.

## [0.1.0] - 2026-11-30

### Added
- Mesin kalkulasi *unit inversion* dan pembulatan kemasan ritel (`Math.ceil`), peringatan utilisasi `< 50%`, serta *Smart Pantry Auto-Suggest*.
- Hybrid Dual-Mode UI: Dashboard & Kasir, Perencana Frekuensi Bulanan, Paket Masakan (*Meal Bundle*), dan Kalender 31 Hari opsional (`M1`–`M5`).
- Katalog 15 bahan pokok Indonesia beserta estimasi makronutrisi (`calories`, `protein`, `carbs`, `fat`).
- Persistensi lokal `localStorage`, ekspor/impor profil JSON, salin daftar belanja teks/WhatsApp, dan dukungan *offline* PWA.
