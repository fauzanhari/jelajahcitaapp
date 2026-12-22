# JELAJAH CITA (web versi mobile)

## Cara menjalankan
1. Ekstrak zip.
2. Klik dua kali `index.html` (Chrome atau Edge). Di komputer, tekan F12 lalu Ctrl+Shift+M untuk tampilan HP.

Membuka dari HP (satu Wi-Fi dengan laptop): di dalam folder ini jalankan
`python -m http.server 8000`, lalu buka `http://IP-LAPTOP:8000` di HP.

## Gambar
Jalankan sekali saat ada internet: `python unduh_gambar.py`
Gambar tersimpan di `assets/img` dan aplikasi bisa dipakai tanpa internet.
Aplikasi mencari gambar lokal dulu, lalu server Google, lalu memakai ikon profesi bila keduanya tidak ada.

## Struktur
- `js/misi.js`     : 38 misi belajar (19 profesi x kelas IV dan V)
- `js/data.js`     : profil profesi, soal profesi, alat permainan, narasumber Temu Profesi
- `js/screens.js`  : tampilan dari Stitch
- `js/app.js`      : peta, kuis, kartu, Cocokkan Alat, Temu Profesi, Peta Cita-Cita
- `js/evaluasi.js` : tes awal, tes akhir, kehadiran, observasi, rekap
- `style.css`      : gaya (hasil build Tailwind)

## Aturan permainan
- Alur: cerita, rahasianya, latihan, coba sendiri, lalu kuis. Kuis terbuka setelah misi selesai (+20 poin).
- Tiap kuis 5 soal: 3 soal pelajaran dan 2 soal profesi. Isinya mengikuti kelas siswa.
- Tanpa mendaftar, kelas dipilih di menu Pengaturan.
- Kuis pertama kali selesai: +50 poin dan kartu profesi. Nilai 100 = 3 bintang, 80 = 2, 60 = 1.
- Dunia berikutnya terbuka setelah 2 kuis (`MIN_KUIS` di `js/app.js`).
- Cocokkan Alat: +10 poin per permainan, paling banyak 10 kali.

## Alur evaluasi
Daftar, Tes Awal, bermain, Tes Akhir. Tes Akhir terkunci sampai guru membukanya.
Halaman Guru ada di bagian bawah layar Evaluasi. PIN: **2026** (ubah di `js/evaluasi.js`).
PIN hanya mencegah siswa iseng, bukan pengaman data.

Isi Halaman Guru: buka Tes Akhir, kehadiran per pertemuan, lembar observasi 4 indikator (skala 1-4),
narasumber Temu Profesi, peta materi, refleksi siswa, rekap N-Gain, unduh CSV.

- Data tersimpan di browser perangkat. Unduh cadangan JSON setiap selesai sesi dan jangan menghapus data browser.
- Pakai cara membuka yang sama dari awal sampai akhir (klik `index.html` ATAU lewat server), karena datanya terpisah.
- Beberapa tablet: unduh cadangan JSON dari tiap tablet, lalu gabungkan di satu perangkat.
- Jangan mengubah soal tes setelah Tes Awal dimulai.
- Data tes dari versi lama tidak terbaca di versi ini karena susunan soalnya berbeda.
