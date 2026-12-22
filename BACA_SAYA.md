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
- `js/misi.js`, `js/misi2.js` : pelajaran pertama dan kedua tiap profesi, untuk kelas IV dan V
- `js/data.js`     : profil profesi, soal profesi, alat permainan, narasumber Temu Profesi
- `js/screens.js`  : tampilan dari Stitch
- `js/app.js`      : Peta Cita, materi, kuis, kartu, Cocokkan Alat, Temu Profesi
- `js/evaluasi.js` : tes awal, tes akhir, kehadiran, observasi, rekap
- `style.css`      : gaya dasar (hasil build Tailwind)
- `splash.css`     : gaya layar depan
- `jelajah.css`    : gaya Peta Cita dan evaluasi

## Aturan Peta Cita
- Siswa memilih satu cita-cita, lalu mendapat peta berisi 5 titik:
  1 Kenali Pekerjaannya, 2 dan 3 Pelajaran Sekolah, 4 Keterampilan dan Sekolah, 5 Ujian Akhir.
- Setiap titik: materi, lalu kuis (3 soal, ujian 5 soal) dengan 3 nyawa. Lulus membuka titik berikutnya.
- Gagal boleh mengulang. Setelah gagal 2 kali di titik yang sama, muncul pilihan mengganti cita-cita.
- Mengganti cita-cita memulai peta baru dari titik 1. Peta lama tidak bisa dilanjutkan, poin tetap ada.
- Poin: titik baru lulus +20, tiap bintang +10, kartu profesi +10, Cocokkan Alat +10 (paling banyak 10 kali).
- Jelajah Profesi (5 dunia) dipakai untuk mengenal pekerjaan sebelum memilih. Semuanya terbuka.
- Tanpa mendaftar, kelas dipilih di menu Pengaturan.

## Alur evaluasi
Daftar, Tes Awal, Peta Cita, Tes Akhir. Tes Akhir terkunci sampai guru membukanya.
Halaman Guru ada di bagian bawah layar Evaluasi. PIN: **2026** (ubah di `js/evaluasi.js`).
PIN hanya mencegah siswa iseng, bukan pengaman data.

Isi Halaman Guru: buka Tes Akhir, kehadiran per pertemuan, lembar observasi 4 indikator (skala 1-4),
narasumber Temu Profesi, peta materi, refleksi siswa, rekap N-Gain, unduh CSV.

- Data tersimpan di browser perangkat. Unduh cadangan JSON setiap selesai sesi dan jangan menghapus data browser.
- Pakai cara membuka yang sama dari awal sampai akhir (klik `index.html` ATAU lewat server), karena datanya terpisah.
- Beberapa tablet: unduh cadangan JSON dari tiap tablet, lalu gabungkan di satu perangkat.
- Jangan mengubah soal tes setelah Tes Awal dimulai.
- Data tes dari versi lama tidak terbaca di versi ini karena susunan soalnya berbeda.
