# Product Requirements Document (PRD) — Mealflow

## 1. Ringkasan Produk

**Mealflow** adalah aplikasi web *local-first* (berjalan penuh di peramban tanpa login/server) untuk membantu pengguna di Indonesia merencanakan **anggaran belanja bahan pokok bulanan** sekaligus **estimasi kalori dan makronutrisi harian** secara realistis.

Masalah utama perencanaan makan & belanja adalah ketidaksesuaian antara **satuan konsumsi** (1 piring nasi, 1 butir telur, 1 potong ayam) dengan **kemasan ritel di pasar/supermarket** (beras 5 kg, telur 1 kg, minyak 1 liter), serta terpisahnya aplikasi pencatat kalori dari aplikasi pencatat anggaran belanja.

---

## 2. Target Pengguna (Personas)

| Persona | Kebutuhan Utama | Fitur Kunci Mealflow |
| :--- | :--- | :--- |
| **Anak Kos** | Budget terbatas, minim peralatan masak, ingin tahu total belanja bulanan & sisa stok agar tidak mubazir. | Templat *Anak Kos Hemat*, peringatan utilisasi kemasan `< 50%`, checklist kasir, ekspor WhatsApp. |
| **Ibu Rumah Tangga** | Mengatur belanja dapur keluarga, paket masakan harian, dan variasi menu 31 hari tanpa over-budget. | *Meal Bundle* (paket masakan), saran minyak/bumbu otomatis, Kalender 31 hari (`M1`–`M5`). |
| **Olahragawan / Fitness** | Mengejar target protein tinggi & surplus/maintenance kalori dengan biaya bahan baku yang efisien. | Target kalori & makro harian (Protein, Karbo, Lemak), biaya per gram protein/kalori, katalog bahan kustom. |
| **Pengguna Program Diet** | Menjaga defisit kalori yang konsisten tanpa menguras dompet dan tetap tahu apa yang harus dibeli di pasar. | Profil target kalori diet, ringkasan rata-rata kalori harian di Dashboard, filter/katalog bahan rendah kalori. |

---

## 3. Tujuan & Prinsip Produk

1. **Paham dalam 10 Detik (Onboarding Jelas)**: Pengguna baru harus langsung mengerti fungsi web, arti setiap menu, dan langkah pertama yang harus dilakukan tanpa menebak-nebak.
2. **Budget + Kalori dalam Satu Alur**: Setiap perubahan porsi di *Rencana* atau *Kalender* otomatis memperbarui estimasi biaya kasir (pembulatan kemasan utuh) **dan** estimasi kalori/makronutrisi harian.
3. **Zero-Friction Local-First**: Data tersimpan otomatis di `localStorage`, bisa diekspor/impor ke file JSON, dan berjalan *offline* sebagai PWA.

---

## 4. Kebutuhan Fungsional (*Functional Requirements*)

### FR-1: First-Run Onboarding & Panduan Kontekstual
- Menampilkan **Interactive Onboarding** saat pertama kali membuka aplikasi (dapat dibuka ulang kapan saja dari navbar).
- Menjelaskan tujuan aplikasi, alur kerja 3 langkah (*Pilih Profil/Rencana → Cek Dashboard & Kasir → Jadwalkan ke Kalender jika perlu*), dan fungsi masing-masing dari 4 menu utama.
- Menyediakan pilihan **Profil Awal** sesuai persona (*Anak Kos*, *Rumah Tangga*, *Olahragawan / Tinggi Protein*, *Diet Defisit Kalori*).

### FR-2: Dashboard Terpadu (Budget, Kalori & Kasir)
- Tab awal default (`grocery` / **Dashboard**).
- Menampilkan ringkasan **Budget Bulanan** (target vs estimasi kasir vs biaya konsumsi aktual) dengan indikator visual jelas.
- Menampilkan ringkasan **Target Kalori & Makro Harian** (Energi `kkal`, Protein `g`, Karbohidrat `g`, Lemak `g`) berdampingan secara bersih (tanpa *card-in-card*).
- Daftar belanja terkelompok + **Checklist Kasir** + tombol salin daftar belanja ke format WhatsApp.

### FR-3: Perencana Bulanan & Paket Masakan (*Planner*)
- Mengatur frekuensi konsumsi 31 hari per bahan atau per paket masakan (*Meal Bundle*) dengan tombol stepper `+/-` dan input angka langsung.
- Membuat, mengedit, dan menghapus **Paket Masakan** yang otomatis memecah kebutuhan bahan baku.
- Guardrail `ConfirmDialog` sebelum menerapkan templat awal atau menimpa rencana aktif.

### FR-4: Jadwal Kalender 31 Hari Opsional (*Calendar*)
- Opsional (tidak memblokir perhitungan budget jika kosong).
- Terbagi menjadi 5 minggu (`M1`–`M5`) dan 3 waktu makan (`Pagi`, `Siang`, `Malam`).
- Mendukung distribusi porsi otomatis dari *Rencana* ke kalender serta pemilihan menu langsung per slot (`SlotMenuPickerModal`).

### FR-5: Katalog Bahan & Nutrisi (*Catalog*)
- Katalog bawaan bahan pokok Indonesia lengkap dengan harga pasar, satuan konsumsi, isi per kemasan (`portionsPerPack`), dan data makronutrisi (`calories`, `protein`, `carbs`, `fat`).
- Mendukung penambahan bahan kustom, edit harga/isi kemasan, dan sembunyikan bahan yang tidak dipakai.

### FR-6: Mesin Kalkulasi Deterministik
- **Unit Inversion & Retail-Pack Rounding**: `packsToBuy = Math.ceil(usedPortions / portionsPerPack)`.
- **Peringatan Utilisasi**: Menandai item dengan utilisasi kemasan `< 50%` agar pengguna bisa menyesuaikan porsi atau memilih kemasan lebih kecil.
- **Smart Pantry Auto-Suggest**: Menyarankan kebutuhan minyak goreng dan bumbu dasar sesuai jumlah sesi masak (`requiresCooking`).

### FR-7: Tema Ganda, Persistensi & PWA
- Mendukung **Light Mode** dan **Dark Mode** dengan palet Soft Neo-Brutalism (`#293462`, `#1CD6CE`, `#FEDB39`, `#D61C4E`).
- Simpan otomatis ke `localStorage` + ekspor/impor JSON + dukungan *offline* via Service Worker.

---

## 5. Kebutuhan Non-Fungsional (*Non-Functional Requirements*)

- **Performa**: Kalkulasi reaktif cepat tanpa *re-render* berlebih; ukuran bundle ringan; *lazy loading* untuk tab/modal sekunder bila diperlukan.
- **Aksesibilitas**: Target sentuh minimal `44px × 44px`, navigasi keyboard (`focus-visible`), `tabular-nums` pada angka, tidak mengandalkan warna saja untuk status.
- **Responsivitas**: Nyaman di layar seluler (`375px`) hingga desktop lebar.
- **Bahasa**: Bahasa Indonesia yang natural, hangat, dan bernarasi.
