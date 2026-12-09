# JELAJAH CITA (web versi mobile)

## Cara menjalankan
1. Ekstrak zip.
2. Klik dua kali `index.html` (Chrome atau Edge). Di komputer, tekan F12 lalu Ctrl+Shift+M untuk tampilan HP.

Membuka dari HP (satu Wi-Fi dengan laptop): di dalam folder ini jalankan
`python -m http.server 8000`, lalu buka `http://IP-LAPTOP:8000` di HP.

## Gambar
Ilustrasi masih diambil dari server Google bawaan Stitch (perlu internet).
Tautan seperti ini bisa kedaluwarsa, jadi segera jalankan sekali:
`python unduh_gambar.py`

## Struktur
- `js/screens.js` : tampilan asli dari Stitch
- `js/data.js`    : materi profesi dan soal kuis (silakan ubah)
- `js/app.js`     : logika klik, kuis, progres
- `style.css`     : gaya (hasil build Tailwind, sudah offline bersama font)

Progres disimpan di browser perangkat. Mode Guru di menu Pengaturan membuka semua area.
Jika menambah kelas Tailwind baru, `style.css` perlu di-build ulang.

## Modul Evaluasi
Alur per siswa: daftar → Tes Awal → bermain → Tes Akhir. Menu ada di Beranda ("Evaluasi Petualang").
Halaman Guru ada di bagian bawah layar Evaluasi. PIN: **2026** (ubah di `js/evaluasi.js`).

- Data tersimpan di browser perangkat tersebut. Unduh cadangan JSON setiap selesai sesi,
  dan jangan menghapus data browser.
- Pakai cara membuka yang sama dari awal sampai akhir (klik `index.html` ATAU lewat server),
  karena data keduanya terpisah.
- Beberapa tablet: unduh cadangan JSON dari tiap tablet, lalu gabungkan di satu perangkat.
- Soal tes ada di bagian atas `js/evaluasi.js`. Jangan diubah setelah tes awal dimulai.
