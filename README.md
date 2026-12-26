# KerjaTrack — Absensi Pekerja & Penggajian Otomatis

Paket siap upload ke **GitHub Pages** untuk aplikasi absensi pekerja harian, kerja di luar, borongan, dan perhitungan gaji otomatis (lengkap dengan uang makan, uang jamu, uang transportasi, uang pulsa, bonus kehadiran, BPJS, pajak, dan kasbon).

## Isi Paket
- `index.html` — Aplikasi web responsif (siap di-host langsung di GitHub Pages).
- `manifest.json` — Konfigurasi PWA agar bisa ditambahkan ke layar utama HP (*Add to Home Screen*).
- `google-apps-script/Code.gs` — Skrip opsional untuk sinkronisasi antar HP lewat Google Sheets.
- `README.md` — Panduan upload ke GitHub Pages.

## Cara Upload ke GitHub Pages
1. Login ke [GitHub](https://github.com) lalu buat repository baru (misal: `kerjatrack`), pilih **Public**.
2. Ekstrak file ZIP ini, lalu klik **Add file → Upload files**.
3. Tarik semua file (`index.html`, `manifest.json`, `README.md`, dan folder `google-apps-script`) ke halaman upload, lalu klik **Commit changes**.
4. Masuk ke menu **Settings → Pages**.
5. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`, klik **Save**.
6. Tunggu 1–2 menit, tautan aplikasi Anda akan aktif di `https://<username>.github.io/kerjatrack/`.

## Cara Pasang di Layar Utama HP
1. Buka tautan GitHub Pages di **Chrome** (Android) atau **Safari** (iOS).
2. Ketuk menu **⋮** (Chrome) atau **Share** (Safari), lalu pilih **Tambahkan ke Layar Utama** (*Add to Home Screen*).
