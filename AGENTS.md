# AGENTS.md — Mealflow Workspace

## Gambaran Proyek

**Mealflow** adalah aplikasi web _local-first_ untuk perencanaan anggaran belanja bahan pokok bulanan, pembulatan kemasan ritel, paket masakan, estimasi kalori/makronutrisi harian, dan jadwal makan 31 hari opsional bagi anak kos, ibu rumah tangga, olahragawan, maupun pengguna program diet di Indonesia.

## Stack & Konvensi Teknis

- **Framework & Bahasa**: React 19, TypeScript (`verbatimModuleSyntax`), Vite.
- **Styling**: Tailwind CSS v4 (`outline-hidden`, `ring-3`, `shadow-xs`, `shrink-0`, `size-*`) + CSS Custom Properties (`--*`) untuk **Double Mode (Light & Dark)**.
- **Ikon**: `lucide-react`.
- **Bahasa UI**: Bahasa Indonesia yang jelas, hangat, bernarasi (*storytelling*), dengan format mata uang `Rp` (`Intl.NumberFormat('id-ID')`).

## Panduan Desain (Soft Neo-Brutalism & Anti-Slop)

1. **Palet Warna Resmi**: `#293462` (Deep Navy), `#1CD6CE` (Electric Teal), `#FEDB39` (Sunburst Yellow), `#D61C4E` (Crimson Berry). Rincian token Light & Dark Mode ada di `docs/DESIGN.md`.
2. **Soft & Rounded**: Gunakan sudut membulat (`16px`–`24px` untuk permukaan, pill untuk tombol/lencana), *soft floating shadow* / *soft-brutal shadow*, dan hindari border kaku berlebihan.
3. **Anti Card-in-Card**: DILARANG menumpuk kartu di dalam kartu. Pisahkan sub-bagian di dalam satu `.surface-card` dengan whitespace, tipografi, garis pemisah tipis, atau *tinted row*.
4. **Onboarding Jelas**: Pengguna baru wajib mendapat panduan awal yang menjelaskan tujuan aplikasi, fungsi setiap menu (**Dashboard**, **Rencana**, **Kalender**, **Katalog**), dan alur penggunaan tanpa menebak-nebak.

## Aturan Domain Utama

1. **Unit Inversion**: Input berorientasi satuan konsumsi harian (`consumptionUnit`), sedangkan output belanja berorientasi pembulatan kemasan ritel utuh (`Math.ceil(usedPortions / portionsPerPack)`) beserta sisa porsi (`leftoverPortions`) dan peringatan utilisasi `< 50%`.
2. **Dual-Focus (Budget + Kalori)**: Perubahan porsi harus selalu memperbarui estimasi belanja kasir sekaligus estimasi kalori & makronutrisi harian secara deterministik.
3. **Hierarki Nilai & Tab Awal**: Prioritaskan **Dashboard** (`grocery`) sebagai tab awal dan hasil reset; jangan memaksa pengguna mengisi kalender 31 hari hanya untuk melihat anggaran & kalori.
4. **Guardrail Konfirmasi**: Tindakan yang menimpa state (menerapkan templat awal, menyebar pola ke 31 hari, reset workspace) wajib melewati `ConfirmDialog`.
5. **Aksesibilitas & Sentuhan**: Target sentuh minimal `44px`, fokus keyboard (`focus-visible`), dan `tabular-nums` pada angka finansial/kuantitas.

## Efisiensi Token & Manajemen Codebase (Untuk AI Agent)

- **Gunakan `codebase-memory` terlebih dahulu** (`get_file_outline`, `search_graph`, `get_code_snippet`, `search_code`) sebelum membaca file utuh dengan `read_file`.
- Baca hanya rentang baris (`StartLine`–`EndLine`) yang relevan.
- Jaga pemisahan peran file sesuai `docs/ARCHITECTURE.md`: logika bisnis murni di `src/domain/`, I/O di `src/services/`, UI per fitur di `src/features/`, dan primitif bersama di `src/shared/`.

## Dokumen Referensi

- `docs/PRD.md` — Kebutuhan produk & persona pengguna.
- `docs/DESIGN.md` — Sistem desain Soft Neo-Brutalism, palet, tipografi, & onboarding.
- `docs/ARCHITECTURE.md` — Pemisahan layer & struktur folder target.
- `docs/ROADMAP.md` — Peta jalan & log progres pengembangan.

## Perintah Verifikasi

- Cek tipe: `npx tsc --noEmit`
- Lint: `npm run lint`
- Build produksi: `npm run build`
