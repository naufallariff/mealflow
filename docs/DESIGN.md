# Mealflow Design System — Soft Neo-Brutalism

> **Filosofi**: *Tegas tapi ramah, ekspresif tapi terstruktur, bernarasi, dan bebas "AI slop".*
> Mealflow memadukan karakter berani dari Neo-Brutalism dengan sentuhan **Soft & Rounded** — sudut membulat yang nyaman, bayangan lembut (*soft blur* atau *soft offset shadow*), elemen mengambang (*floating*), tanpa border kaku yang berlebihan, serta **larangan keras menumpuk kartu di dalam kartu** (*anti card-in-card*).

---

## 1. Prinsip Utama (Anti-AI-Slop Rules)

1. **Anti Card-in-Card (Hierarki Datar & Bernapas)**
   - **DILARANG** meletakkan kartu ber-shadow/ber-background di dalam kartu lain lebih dari 1 tingkat.
   - Gunakan pemisahan berbasis **ruang (*whitespace*)**, **tipografi**, **garis pemisah halus (*hairline divider*)**, atau **pill/tag** di dalam satu permukaan (*surface*) utama.
2. **Soft Neo-Brutalism (Tanpa Kaku)**
   - Sudut membulat lega: `16px`–`24px` untuk kartu/panel, `9999px` (pill) untuk tombol aksi & lencana, `12px` untuk input.
   - **Tanpa border tebal wajib**: Permukaan mengandalkan kontras *surface*, *soft shadow blur*, atau border sangat tipis (`1px solid var(--border-subtle)`) / aksen tebal selektif hanya pada elemen fokus.
   - **Floating & Tactile**: Elemen interaktif terasa mengambang (*elevated*) dengan *soft-brutal shadow* (perpaduan bayangan halus dan kedalaman fisik) serta efek tekan (*press*) yang responsif saat diklik.
3. **Hidup & Bernarasi (*Storytelling UI*)**
   - Setiap layar dan bagian punya **judul bernarasi** dan **konteks mikro** dalam Bahasa Indonesia yang natural (bukan sekadar label teknis).
   - Angka finansial (`Rp`) dan nutrisi (`kkal`, `g`) selalu dipasangkan dengan konteks (*"Sisa budget aman untuk 9 hari lagi"*, *"Setara 14% dari target protein harian"*).
4. **Onboarding Jelas Tanpa Menebak**
   - Pengguna baru langsung disambut **Interactive Onboarding** yang menjelaskan tujuan Mealflow, fungsi tiap menu (**Dashboard**, **Rencana**, **Kalender**, **Katalog**), dan alur kerja 3 langkah.

---

## 2. Palet Warna (Color Hunt `#293462` · `#1CD6CE` · `#FEDB39` · `#D61C4E`)

Palet inti diambil dari [Color Hunt Palette](https://colorhunt.co/palette/2934621cd6cefedb39d61c4e) dan dikalibrasi untuk **Double Mode (Light & Dark)** dengan kontras aksesibel (WCAG AA+).

| Peran | Nama Token | Hex Dasar | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| **Deep Navy** | `--brand-navy` | `#293462` | Teks utama (Light), permukaan utama/aksen gelap (Dark), kontras tinggi |
| **Electric Teal** | `--brand-teal` | `#1CD6CE` | Aksen segar: nutrisi/kalori sehat, progres aman, tombol sekunder aktif |
| **Sunburst Yellow** | `--brand-yellow` | `#FEDB39` | CTA utama, highlight penghematan, onboarding spotlight, badge penting |
| **Crimson Berry** | `--brand-crimson` | `#D61C4E` | Peringatan over-budget, utilisasi `< 50%`, aksi destruktif, batas kalori |

### Token Light Mode (`:root` / `[data-theme="light"]`)
- **Canvas Background (`--bg-canvas`)**: `#F7F8FC` (off-white sejuk dengan rona navy sangat tipis) + tekstur *subtle dot-grid* / *soft noise* (`opacity: 0.03`).
- **Surface Elevated (`--bg-surface`)**: `#FFFFFF`
- **Surface Tinted (`--bg-tinted`)**: `#EEF1FA` (untuk area grup tanpa membuat kartu bersarang)
- **Text Primary (`--text-primary`)**: `#293462`
- **Text Secondary (`--text-secondary`)**: `#525E8A`
- **Text Muted (`--text-muted`)**: `#7A84A8`
- **Border Subtle (`--border-subtle`)**: `rgba(41, 52, 98, 0.10)`
- **Shadow Floating (`--shadow-float`)**: `0 12px 32px -8px rgba(41, 52, 98, 0.12), 0 4px 10px -2px rgba(41, 52, 98, 0.06)`
- **Shadow Soft-Brutal (`--shadow-brutal`)**: `0 10px 24px -6px rgba(41, 52, 98, 0.16), 4px 4px 0 rgba(41, 52, 98, 0.08)`

### Token Dark Mode (`[data-theme="dark"]`)
- **Canvas Background (`--bg-canvas`)**: `#12172E` (deep midnight navy)
- **Surface Elevated (`--bg-surface`)**: `#1B2347`
- **Surface Tinted (`--bg-tinted`)**: `#232D59`
- **Text Primary (`--text-primary`)**: `#F4F6FC`
- **Text Secondary (`--text-secondary`)**: `#B8C1E0`
- **Text Muted (`--text-muted`)**: `#8591BD`
- **Border Subtle (`--border-subtle`)**: `rgba(255, 255, 255, 0.10)`
- **Shadow Floating (`--shadow-float`)**: `0 16px 36px -8px rgba(5, 8, 22, 0.55), 0 4px 12px rgba(5, 8, 22, 0.35)`
- **Shadow Soft-Brutal (`--shadow-brutal`)**: `0 12px 28px -6px rgba(5, 8, 22, 0.65), 4px 4px 0 rgba(28, 214, 206, 0.14)`
- **Kalibrasi Aksen Dark Mode**:
  - `--brand-teal` tetap cerah (`#26E6DD`) untuk teks/ikon di atas `#1B2347`.
  - `--brand-yellow` (`#FEDB39`) selalu dipasangkan dengan teks gelap `#12172E` saat menjadi background tombol/badge.
  - `--brand-crimson` (`#F23868`) sedikit dinaikkan luminansinya agar terbaca jelas di latar gelap.

---

## 3. Tipografi & Tekstur

### Font Stack
- **Display & Headings**: `'Space Grotesk', 'Plus Jakarta Sans', sans-serif` — geometris, berkarakter, tegas tanpa harus selalu huruf kapital semua (*Sentence case* atau *Title Case* agar terasa ramah & bernarasi).
- **Body & UI**: `'Plus Jakarta Sans', 'Inter', sans-serif` — sangat nyaman dibaca untuk label Bahasa Indonesia yang panjang.
- **Angka Finansial & Nutrisi**: `font-variant-numeric: tabular-nums` wajib pada semua nominal `Rp`, porsi, berat gram, dan `kkal`.

### Skala Tipografi
- **Hero / Page Title**: `clamp(1.75rem, 3.2vw, 2.5rem)`, weight `800`, tracking `-0.03em`, line-height `1.12`.
- **Section Heading**: `clamp(1.25rem, 2vw, 1.5rem)`, weight `700`, tracking `-0.02em`, line-height `1.25`.
- **Card / Panel Title**: `1.0625rem` (`17px`), weight `700`.
- **Body**: `0.9375rem` (`15px`), weight `400–500`, line-height `1.6`.
- **Narrative Micro-label / Eyebrow**: `0.75rem` (`12px`), weight `700`, tracking `0.06em`, uppercase selektif hanya pada eyebrow/badge.

### Tekstur Permukaan
- Latar kanvas menggunakan **radial soft glow** tipis (teal di kanan atas, yellow sangat lembut di kiri bawah, `opacity <= 0.08`) dipadukan dengan pola **dot-grid halus** (`24px × 24px`, `1px` titik dengan `opacity: 0.06`) agar terasa hidup dan taktil tanpa mengganggu keterbacaan.

---

## 4. Brand Logo & Identitas Visual

Logo **Mealflow** dirancang ulang agar selaras dengan Soft Neo-Brutalism:
- **Bentuk**: Mangkuk geometris membulat (*rounded bowl*) yang di dalamnya mengalir gelombang nutrisi (`#1CD6CE`) dan koin/percikan energi (`#FEDB39`) di atas dasar `#293462` (atau `#1B2347` pada dark mode), dengan aksen titik `#D61C4E`.
- **Karakter**: Tidak memakai sudut tajam kaku; menggunakan *rounded stroke* (`strokeLinecap="round"`, `strokeLinejoin="round"`) dan radius container `14px` dengan *soft floating shadow*.
- **Wordmark**: `Mealflow` dengan bobot `800` dan sub-tagline opsional *"Atur Gizi & Belanja"*.

---

## 5. Komponen & Pola Interaksi

### Floating Navbar & Mobile Bottom Nav
- **Floating Pill Navbar** di desktop: mengambang (`margin-top: 12px`, `border-radius: 9999px`, `backdrop-filter: blur(16px)`), menampilkan logo, 4 menu utama (**Dashboard**, **Rencana**, **Kalender**, **Katalog**), tombol **Panduan / Tur**, sakelar **Light/Dark Mode**, dan **Reset**.
- **Mobile Bottom Nav**: target sentuh minimal `44px × 44px`, indikator tab aktif berupa pill berwarna `--brand-yellow` (teks `--brand-navy`).

### Tombol (Soft Tactile Press)
- **Primary CTA**: Background `#FEDB39`, teks `#293462`, `border-radius: 9999px` (atau `14px`), shadow lembut `0 6px 16px -4px rgba(254, 219, 57, 0.55)`. Hover mengangkat sedikit (`translateY(-2px)`), active menekan (`translateY(1px)`).
- **Secondary / Teal Action**: Background `#1CD6CE`, teks `#12172E`, untuk aksi perencanaan/nutrisi.
- **Danger / Destructive**: Background `#D61C4E`, teks `#FFFFFF`, hanya untuk konfirmasi hapus/reset.
- **Ghost / Outline**: Tanpa background, hover mengisi `--bg-tinted`.

### Surface & Bento Section (Tanpa Card-in-Card)
- Setiap blok fitur menggunakan **satu permukaan `.surface-card`** (`border-radius: 20px`, `padding: 20px–24px`, `--bg-surface`, `--shadow-float`).
- Di dalam `.surface-card`, **dilarang** menaruh `.surface-card` lain. Sub-bagian dipisahkan oleh:
  - Grid metrik datar (hanya angka + label tanpa kotak ber-border),
  - Garis pemisah `1px solid var(--border-subtle)`, atau
  - Baris daftar interaktif (*list row*) dengan hover `--bg-tinted` (`border-radius: 12px`).

### Interactive Onboarding Flow
1. **Welcome Banner / Modal Pengenalan** (muncul otomatis pada kunjungan pertama atau via tombol *"Mulai Tur"*):
   - Menjelaskan dalam 1 kalimat apa itu Mealflow (*"Hitung budget belanja kemasan utuh & target kalori harian tanpa ribet"*).
   - Memilih **Profil Tujuan** cepat (opsional): *Anak Kos Hemat*, *Rumah Tangga*, *Olahragawan / Bulking*, atau *Program Diet*.
2. **Menu Spotlight (4 Langkah Ringkas)**:
   - Menyorot fungsi **Dashboard** (pantau budget, kalori, & checklist kasir), **Rencana** (atur porsi bulanan & paket masakan), **Kalender** (jadwal opsional 31 hari), dan **Katalog** (atur harga & nutrisi bahan).

---

## 6. Aksesibilitas & Responsivitas

- Target sentuh minimum **`44px × 44px`** untuk semua tombol, tab, stepper `+/-`, dan input utama.
- Fokus keyboard jelas: `outline: 3px solid var(--brand-teal); outline-offset: 2px;` melalui `focus-visible`.
- Mendukung `prefers-reduced-motion: reduce` (menonaktifkan animasi transisi/floating).
- Tidak pernah mengandalkan warna saja untuk status: selalu sertai ikon atau label teks (misalnya ikon peringatan + teks `"Sisa > 50%"` untuk `#D61C4E`).
