---
name: batch-refactor-and-verify
description: >-
  Workflow wajib untuk menjalankan refactoring Mealflow secara bertahap (batch),
  menunda verifikasi berat hingga beberapa batch selesai agar hemat token, serta
  memastikan keamanan dan integritas AI agent.
---

# Workflow Batch Refactor, Deferred Verification & Agent Security

Gunakan workflow ini setiap kali melakukan refactoring arsitektur, pemisahan modul, atau redesign UI **Mealflow**.

---

## 1. Persiapan & Pemetaan (Hemat Token)

1. Baca `docs/ROADMAP.md` untuk melihat batch aktif berikutnya (misal Fase 5B atau 5C).
2. Gunakan `codebase-memory` (`get_file_outline`, `search_graph`, `get_code_snippet`) sebelum membuka file penuh dengan `read_file`.
3. Rencanakan **1–3 batch kerja yang saling berkaitan** sebelum memulai edit kode (misalnya: Batch 1 = pindahkan pure domain logic ke `src/domain/`, Batch 2 = rapikan `src/services/`, Batch 3 = sesuaikan import di fitur).

---

## 2. Eksekusi Refactor Bertahap (Tanpa Build Berulang di Tengah Jalan)

- **Jangan** menjalankan `npm run build` atau `playwright` setelah setiap 1 file diedit.
- Selesaikan beberapa batch yang saling terkait terlebih dahulu:
  - Pastikan pemisahan layer mengikuti `docs/ARCHITECTURE.md`:
    - `src/domain/` = Pure TypeScript (tanpa import `react` / DOM).
    - `src/services/` = Storage & Export I/O.
    - `src/features/` = UI per fitur (`onboarding`, `dashboard`, `planner`, `calendar`, `catalog`).
    - `src/shared/` = Primitif UI datar (*anti card-in-card*), `brand/`, `hooks/`, `styles/`, `types/`, `utils/`.
  - Pastikan tampilan mengikuti `docs/DESIGN.md` (**Soft Neo-Brutalism**, palet `#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`, Light & Dark Mode, target sentuh `44px`).

---

## 3. Verifikasi Terkumpul (*Deferred Verification*)

Setelah **seluruh batch dalam satu kelompok selesai**, barulah jalankan verifikasi lengkap sekaligus:

1. **Cek Tipe & Lint**:
   ```powershell
   npx tsc --noEmit
   npm run lint
   ```
2. **Build Produksi**:
   ```powershell
   npm run build
   ```
3. **Verifikasi UI & Responsivitas (khusus batch UI/Onboarding)**:
   - Uji di viewport `375px` (mobile) dan desktop, **Light Mode & Dark Mode**.
   - Pastikan alur onboarding jelas, tidak ada *card-in-card*, dan tidak ada error di console browser.

Jika ada error pada langkah ini, perbaiki sekaligus sebelum menutup sesi batch.

---

## 4. Security & Safety Checklist (AI Agent & Aplikasi)

AI Agent **WAJIB** mematuhi batasan keamanan berikut di setiap batch:

1. **Zero Secret & Boundary Protection**:
   - Dilarang membaca, menyalin, atau memodifikasi file rahasia sistem, `.env*`, kredensial, atau file di luar workspace `mealflow`.
   - Dilarang mem-bypass sandbox atau kontrol akses untuk hal yang tidak perlu.
2. **No Dangerous Code Execution**:
   - Dilarang keras menggunakan `eval()`, `new Function()`, atau `dangerouslySetInnerHTML` di komponen React (cegah XSS saat merender input nama bahan/paket kustom pengguna).
   - Validasi seluruh input JSON pada `importProfileJson()` sebelum masuk ke state/localStorage (*prototype pollution* & *schema guard*).
3. **Local-First Network Hygiene**:
   - Jangan menambahkan request jaringan eksternal, telemetry, atau dependensi npm baru tanpa persetujuan pengguna.
4. **Destructive Action Guardrail**:
   - Jangan menghapus data/file penting atau menjalankan `git reset --hard` / `rm` massal tanpa izin eksplisit.
   - Di level UI aplikasi, setiap aksi penimpaan rencana/reset tetap wajib melalui `ConfirmDialog`.

---

## 5. Penutupan Batch

Setelah seluruh verifikasi lulus:
1. Perbarui status checklist dan **Log Progres** di `docs/ROADMAP.md`.
2. Catat perubahan signifikan di `CHANGELOG.md` pada bagian `[Unreleased]`.
