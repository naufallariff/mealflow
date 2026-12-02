# Panduan Kontribusi (Contributing to Mealflow)

Terima kasih sudah tertarik berkontribusi di **Mealflow**! Proyek ini bersifat *open-source* (lisensi MIT) untuk membantu perencanaan anggaran belanja bahan pokok dan nutrisi harian secara *local-first*.

---

## 1. Persiapan Lingkungan Lokal

Pastikan **Node.js** (disarankan v20+) dan **npm** sudah terpasang.

```bash
# 1. Clone repositori
git clone <url-repositori-anda>
cd mealflow

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

*(Catatan untuk pengguna Windows PowerShell jika `npx`/`npm` terblokir Execution Policy: gunakan `npx.cmd` atau jalankan lewat CMD / Git Bash.)*

---

## 2. Arsitektur & Konvensi Kode

Sebelum menulis kode, baca dokumen utama proyek:
- [PRD.md](docs/PRD.md) — Kebutuhan fitur dan target pengguna.
- [DESIGN.md](docs/DESIGN.md) — Aturan **Soft Neo-Brutalism**, palet warna, Light/Dark mode, dan larangan *card-in-card*.
- [ARCHITECTURE.md](docs/ARCHITECTURE.md) — Pemisahan peran antara `domain/`, `services/`, `features/`, dan `shared/`.

### Aturan Penting
1. **Pure Domain Logic**: Jangan menaruh rumus kalkulasi anggaran, pembulatan kemasan, atau nutrisi di dalam komponen React. Letakkan di `src/domain/` (atau `src/utils/` sebelum migrasi selesai).
2. **Anti Card-in-Card**: Jangan menumpuk kartu ber-shadow di dalam kartu lain. Gunakan whitespace, garis pemisah halus, atau *tinted row*.
3. **Bahasa & Format**: Gunakan Bahasa Indonesia yang natural dan bernarasi untuk teks UI, format mata uang `Rp` (`Intl.NumberFormat('id-ID')`), serta `tabular-nums` pada angka finansial & kalori.
4. **Aksesibilitas**: Pertahankan target sentuh minimal `44px × 44px` dan indikator fokus keyboard (`focus-visible`).

---

## 3. Alur Pull Request (PR)

1. Buat branch baru dari `main` dengan nama deskriptif:
   - `feat/onboarding-tour`
   - `refactor/soft-neobrutalism-ui`
   - `fix/calendar-portion-sync`
2. Pastikan seluruh pemeriksaan berikut lulus tanpa error sebelum membuka PR:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

3. Jelaskan perubahan Anda secara ringkas pada deskripsi PR (sertakan tangkapan layar Light & Dark Mode jika mengubah UI).
4. Perbarui `CHANGELOG.md` di bagian `[Unreleased]` dan `docs/ROADMAP.md` bila menyelesaikan item roadmap.

---

## 4. Melaporkan Bug atau Mengusulkan Fitur

Buka **Issue** baru dengan informasi:
- Langkah reproduksi (untuk bug) atau skenario pengguna (untuk fitur baru).
- Ukuran layar / peramban yang digunakan (misalnya Mobile `375px` atau Desktop).
- Tangkapan layar jika berkaitan dengan tata letak atau kontras warna.
