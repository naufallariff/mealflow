---
trigger: always_on
---

# Aturan Keamanan & Alur Kerja AI Agent (Mealflow)

1. **Ikuti Workflow Batch Refactor**: Saat melakukan refactoring kode atau UI, kerjakan dalam beberapa batch yang terstruktur lalu jalankan pengujian (`npx tsc --noEmit`, `npm run lint`, `npm run build`) secara terkumpul setelah batch selesai — jangan boros token dengan build berulang di setiap perubahan kecil.
2. **Keamanan Aplikasi (*Local-First Security*)**:
   - Dilarang menggunakan `dangerouslySetInnerHTML`, `eval`, atau `innerHTML` pada data masukan pengguna (nama bahan kustom, paket masakan, atau hasil impor JSON).
   - Validasi struktur & tipe data saat mengimpor JSON ke `localStorage`.
   - Jangan menambah panggilan API eksternal atau dependensi npm baru tanpa izin pengguna.
3. **Keamanan Operasional AI Agent**:
   - Dilarang mengakses/membocorkan file kredensial (`.env`, token, SSH key) atau memodifikasi konfigurasi di luar workspace proyek tanpa permintaan eksplisit.
   - Jangan menjalankan perintah destruktif (hapus massal, overwrite git history) tanpa konfirmasi.
4. **Update Progres**: Setiap selesai satu fase/kelompok batch, perbarui `docs/ROADMAP.md` dan `CHANGELOG.md`.
