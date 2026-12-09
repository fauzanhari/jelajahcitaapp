/* Isi materi profesi dan soal kuis. Silakan ubah teksnya sesuai kebutuhan. */
(function () {
  const P = (area, nama, ikon, profil, tugas, sekolah, ahli, aktivitas) =>
    ({ area, nama, ikon, profil, tugas, sekolah, ahli, aktivitas });

  window.PROFESI = {
    nelayan: P('pesisir', 'Nelayan', 'sailing', 'Nelayan adalah pahlawan laut yang menangkap ikan, udang, dan hasil laut lainnya untuk memenuhi kebutuhan gizi masyarakat.', 'Menyiapkan perahu dan jaring, membaca cuaca, lalu menangkap ikan.', 'SD, lalu SMK Perikanan dan Kelautan, serta pelatihan keselamatan berlayar.', 'Berenang, navigasi, kerja sama tim, dan fisik yang kuat.', 'Mengenal jenis ikan dan alat tangkap ramah lingkungan.'),
    penyuluh: P('pesisir', 'Penyuluh Perikanan', 'set_meal', 'Penyuluh Perikanan membantu petambak dan nelayan agar ikan tumbuh sehat dan hasilnya meningkat.', 'Memberi pelatihan budidaya, memeriksa kualitas air, dan mendampingi kelompok nelayan.', 'Rajin belajar IPA, lalu SMK Perikanan atau kuliah Sarjana Perikanan.', 'Sabar, pandai menjelaskan, dan peduli pada masyarakat.', 'Mengamati kejernihan air dan membuat poster cara merawat ikan.'),
    kelautan: P('pesisir', 'Ahli Kelautan', 'water', 'Ahli Kelautan (Oseanografer) mempelajari arus samudra, ombak, dan kehidupan di dasar laut.', 'Mengambil sampel air laut, mengukur arus, dan menulis hasil penelitian.', 'Belajar IPA dan Matematika, lalu kuliah di Fakultas atau Jurusan Ilmu Kelautan.', 'Rasa ingin tahu tinggi, teliti, dan berani menyelam.', 'Mencoba percobaan air asin dan air tawar.'),
    konservasi: P('pesisir', 'Petugas Konservasi Laut', 'eco', 'Petugas Konservasi Laut melindungi penyu langka, terumbu karang, dan hutan bakau.', 'Menjaga sarang telur penyu, menanam karang, dan mengajak warga menjaga pantai.', 'Rajin belajar IPA, lalu kuliah Biologi atau Konservasi Kelautan.', 'Cinta alam, berani, dan bertanggung jawab.', 'Memilah sampah dan bersih-bersih pantai bersama.'),
    dokter: P('kesehatan', 'Dokter', 'stethoscope', 'Orang yang memeriksa tubuh saat kita sakit dan memberi resep obat agar bugar kembali.', 'Memeriksa denyut nadi, mendengar detak jantung dengan stetoskop, dan menyemangati pasien.', 'Rajin belajar IPA, lalu kuliah di Fakultas Kedokteran.', 'Teliti, sabar, peduli, serta berani mengambil keputusan yang baik.', 'Menyapa pasien dengan ramah, mengecek suhu badan, dan memberi senyum penenang!'),
    perawat: P('kesehatan', 'Perawat', 'medical_services', 'Orang yang merawat pasien dengan kasih sayang selama masa pemulihan.', 'Mengukur suhu dan tekanan darah, membantu pasien, serta mendampingi dokter.', 'Belajar IPA, lalu kuliah Keperawatan.', 'Ramah, cekatan, dan penuh perhatian.', 'Berlatih membalut luka ringan pada boneka.'),
    dokterhewan: P('kesehatan', 'Dokter Hewan', 'pets', 'Orang yang memeriksa dan menyembuhkan hewan peliharaan maupun satwa liar.', 'Memeriksa hewan, memberi vaksin, dan mengobati luka.', 'Belajar IPA, lalu kuliah di Fakultas Kedokteran Hewan.', 'Sayang binatang, berani, dan teliti.', 'Mengamati cara merawat ayam atau sapi di desa.'),
    apoteker: P('kesehatan', 'Apoteker', 'prescriptions', 'Orang yang ahli tentang obat dan cara memakainya dengan aman.', 'Menyiapkan obat sesuai resep dan menjelaskan aturan minumnya.', 'Belajar IPA dan Matematika, lalu kuliah Farmasi.', 'Sangat teliti, jujur, dan pandai menjelaskan.', 'Mengenal tanaman obat keluarga di halaman sekolah.'),
    guru: P('pendidikan', 'Guru', 'menu_book', 'Pendidik yang mendampingi dan mengajar kita di sekolah agar pintar membaca, berhitung, dan berakhlak mulia.', 'Menyiapkan materi, menerangkan di kelas, memeriksa tugas, dan menyemangati murid.', 'Lulus SMA/SMK, lalu kuliah di FKIP atau program PGSD.', 'Sabar, ramah, pandai berkomunikasi, dan kreatif.', 'Membaca dongeng bersama dan percobaan IPA sederhana.'),
    dosen: P('pendidikan', 'Dosen', 'podium', 'Pengajar di perguruan tinggi yang membimbing mahasiswa dan melakukan penelitian.', 'Memberi kuliah, membimbing penelitian, dan mengabdi kepada masyarakat.', 'Kuliah sarjana, lalu lanjut S2 atau S3.', 'Gemar membaca, kritis, dan pandai menjelaskan.', 'Mencoba presentasi singkat di depan kelas.'),
    peneliti: P('pendidikan', 'Peneliti', 'biotech', 'Orang yang melakukan percobaan untuk menemukan pengetahuan dan inovasi baru.', 'Mengamati, mencoba, mencatat data, dan menarik kesimpulan.', 'Rajin belajar IPA dan Matematika, lalu kuliah sesuai bidang yang disukai.', 'Penasaran, tekun, dan jujur pada data.', 'Mengamati pertumbuhan biji kacang hijau.'),
    kepsek: P('pendidikan', 'Kepala Sekolah', 'corporate_fare', 'Pemimpin sekolah yang menjaga suasana belajar nyaman, tertib, dan berprestasi.', 'Mengatur program sekolah, membimbing guru, dan bekerja sama dengan orang tua.', 'Menjadi guru berpengalaman lalu mengikuti pelatihan kepemimpinan sekolah.', 'Bijaksana, adil, dan bisa memimpin.', 'Berlatih menjadi ketua kelompok piket.'),
    programmer: P('teknologi', 'Programmer', 'code', 'Orang yang menulis kode perintah agar komputer dan ponsel dapat menjalankan game dan aplikasi.', 'Menyusun logika program, menguji aplikasi, memperbaiki eror, dan membuat fitur baru.', 'Rajin belajar Matematika, lalu kuliah Teknik Informatika, Ilmu Komputer, atau Sistem Informasi.', 'Suka teka-teki, teliti, pantang menyerah, dan bisa bekerja sama.', 'Mencoba coding blok sederhana (Scratch) dan membuat game tebak kata!'),
    robotika: P('teknologi', 'Ahli Robotika', 'smart_toy', 'Orang yang merancang dan merakit robot untuk membantu pekerjaan manusia.', 'Menggambar rancangan, merakit komponen, dan memprogram gerak robot.', 'Belajar IPA dan Matematika, lalu kuliah Teknik Elektro, Mekatronika, atau Informatika.', 'Kreatif, teliti, dan suka merakit.', 'Merakit robot sederhana dari barang bekas.'),
    ai: P('teknologi', 'Ahli AI', 'psychology', 'Orang yang membuat komputer bisa belajar dan membantu menyelesaikan tugas rumit.', 'Mengumpulkan data, melatih model, dan memeriksa apakah jawabannya benar dan aman.', 'Kuat di Matematika, lalu kuliah Informatika atau Sains Data.', 'Logis, penasaran, dan bertanggung jawab.', 'Bermain tebak pola gambar bersama teman.'),
    teknisi: P('teknologi', 'Teknisi Komputer', 'home_repair_service', 'Orang yang memasang jaringan dan memperbaiki perangkat komputer.', 'Memeriksa komponen, mengganti bagian rusak, dan memasang internet.', 'SMK Teknik Komputer dan Jaringan atau kuliah bidang komputer.', 'Cekatan, sabar, dan suka mencari penyebab masalah.', 'Mengenal nama bagian-bagian komputer.'),
    animator: P('kreatif', 'Pelukis Animasi', 'animation', 'Orang yang membuat gambar bergerak menjadi cerita yang seru.', 'Menggambar tokoh, menyusun gerakan, dan mewarnai adegan.', 'Rajin menggambar, lalu SMK Animasi atau kuliah Desain.', 'Imajinatif, telaten, dan suka bercerita.', 'Membuat buku balik (flipbook) dari kertas.'),
    fotografer: P('kreatif', 'Fotografer Satwa', 'photo_camera', 'Orang yang memotret hewan di alam untuk mengenalkan dan melindunginya.', 'Mengamati satwa dengan sabar dan memotret tanpa mengganggu.', 'Belajar fotografi, bisa lewat SMK Multimedia atau kuliah.', 'Sabar, peka, dan cinta alam.', 'Menggambar atau memotret burung di sekitar sekolah.'),
    musisi: P('kreatif', 'Musisi', 'music_note', 'Orang yang menciptakan dan memainkan musik untuk menghibur dan melestarikan budaya.', 'Berlatih alat musik, mengarang lagu, dan tampil.', 'Rajin berlatih, bisa lewat sanggar, SMK, atau jurusan Seni Musik.', 'Tekun, percaya diri, dan bisa bekerja sama.', 'Mengenal Gendang Beleq, musik khas Lombok.')
  };

  window.AREA = {
    pesisir: { judul: 'Dunia Pesisir & Kelautan', list: ['nelayan', 'penyuluh', 'kelautan', 'konservasi'] },
    kesehatan: { judul: 'Dunia Kesehatan', list: ['dokter', 'perawat', 'dokterhewan', 'apoteker'] },
    pendidikan: { judul: 'Dunia Pendidikan', list: ['guru', 'dosen', 'peneliti', 'kepsek'] },
    teknologi: { judul: 'Dunia Teknologi', list: ['programmer', 'robotika', 'ai', 'teknisi'] },
    kreatif: { judul: 'Dunia Kreatif & Seni', list: ['animator', 'fotografer', 'musisi'] }
  };

  // Format soal: [pertanyaan, jawaban benar, salah, salah, salah, penjelasan, mata pelajaran]
  window.KUIS = {
    nelayan: [
      ["Pak Amir menangkap 24 ekor ikan pada pagi hari dan 18 ekor pada sore hari. Berapa jumlah ikannya?", "42 ekor", "32 ekor", "44 ekor", "52 ekor", "24 + 18 = 42 ekor.", "Matematika"],
      ["Dengan organ apakah ikan bernapas di dalam air?", "Insang", "Paru-paru", "Kulit kering", "Sirip", "Insang menyerap oksigen yang larut dalam air.", "IPA"],
      ["Harga 1 kg ikan Rp25.000. Berapa uang yang diterima jika terjual 6 kg?", "Rp150.000", "Rp125.000", "Rp175.000", "Rp31.000", "6 × Rp25.000 = Rp150.000.", "Matematika"],
      ["Nelayan tradisional berangkat melaut pada malam hari dengan memanfaatkan...", "Angin darat", "Angin laut", "Angin puting beliung", "Angin gunung", "Pada malam hari angin bertiup dari darat ke laut.", "IPA"],
      ["Hasil tangkapan 96 ikan dibagi rata ke dalam 8 keranjang. Berapa isi tiap keranjang?", "12 ikan", "10 ikan", "14 ikan", "88 ikan", "96 : 8 = 12 ikan.", "Matematika"]
    ],
    penyuluh: [
      ["Sebuah kolam diisi 500 benih ikan. Sebanyak 45 benih mati. Berapa benih yang masih hidup?", "455 ekor", "445 ekor", "465 ekor", "545 ekor", "500 - 45 = 455 ekor.", "Matematika"],
      ["Kincir air di tambak berguna untuk...", "Menambah oksigen di dalam air", "Membuat air menjadi asin", "Mengusir hujan", "Memanaskan ikan", "Percikan air membantu oksigen dari udara larut ke air.", "IPA"],
      ["Kolam berukuran panjang 8 m dan lebar 5 m. Berapa luasnya?", "40 m²", "13 m²", "26 m²", "45 m²", "Luas = 8 × 5 = 40 m².", "Matematika"],
      ["Ikan baik untuk pertumbuhan tubuh karena banyak mengandung...", "Protein", "Serat kayu", "Plastik", "Pasir", "Protein membantu membangun dan memperbaiki tubuh.", "IPA"],
      ["Satu kolam diberi 3 kg pakan setiap hari. Berapa pakan untuk 2 minggu?", "42 kg", "6 kg", "21 kg", "36 kg", "2 minggu = 14 hari, 14 × 3 = 42 kg.", "Matematika"]
    ],
    kelautan: [
      ["Seorang penyelam turun 12 meter, lalu turun lagi 9 meter. Berapa kedalamannya sekarang?", "21 meter", "3 meter", "19 meter", "23 meter", "12 + 9 = 21 meter.", "Matematika"],
      ["Pasang surut air laut terutama dipengaruhi oleh gaya tarik...", "Bulan", "Awan", "Pelangi", "Kapal", "Gravitasi Bulan menarik air laut sehingga terjadi pasang.", "IPA"],
      ["Kapal riset berlayar 15 km setiap jam. Berapa jarak yang ditempuh dalam 4 jam?", "60 km", "19 km", "45 km", "64 km", "15 × 4 = 60 km.", "Matematika"],
      ["Garam dapat diperoleh dari air laut melalui proses...", "Penguapan", "Pembekuan", "Pengembunan", "Pelapukan", "Air menguap oleh panas matahari, garamnya tertinggal.", "IPA"],
      ["Dari 80 sampel air laut, setengahnya sudah diperiksa. Berapa yang sudah diperiksa?", "40 sampel", "20 sampel", "60 sampel", "78 sampel", "1/2 × 80 = 40 sampel.", "Matematika"]
    ],
    konservasi: [
      ["Ada 3 sarang penyu, masing-masing berisi 90 telur. Berapa jumlah seluruh telur?", "270 butir", "93 butir", "180 butir", "370 butir", "3 × 90 = 270 butir.", "Matematika"],
      ["Penyu termasuk kelompok hewan...", "Reptil", "Ikan", "Amfibi", "Mamalia", "Penyu adalah reptil yang bernapas dengan paru-paru.", "IPA"],
      ["Dari 200 bibit bakau, sebanyak 135 sudah ditanam. Berapa sisanya?", "65 bibit", "55 bibit", "75 bibit", "335 bibit", "200 - 135 = 65 bibit.", "Matematika"],
      ["Akar tanaman bakau berguna untuk mencegah...", "Abrasi pantai", "Gerhana", "Hujan", "Gempa bumi", "Akar bakau menahan kikisan ombak.", "IPA"],
      ["Sebanyak 48 relawan dibagi menjadi 6 kelompok sama banyak. Berapa orang tiap kelompok?", "8 orang", "6 orang", "9 orang", "42 orang", "48 : 6 = 8 orang.", "Matematika"]
    ],
    dokter: [
      ["Dokter memeriksa 8 pasien setiap jam. Berapa pasien yang diperiksa dalam 5 jam?", "40 pasien", "13 pasien", "35 pasien", "45 pasien", "8 × 5 = 40 pasien.", "Matematika"],
      ["Organ yang berfungsi memompa darah ke seluruh tubuh adalah...", "Jantung", "Lambung", "Paru-paru", "Ginjal", "Jantung berdetak untuk mengalirkan darah.", "IPA"],
      ["Jantung Rani berdetak 20 kali dalam 15 detik. Berapa kali dalam 1 menit?", "80 kali", "35 kali", "60 kali", "300 kali", "1 menit = 4 × 15 detik, jadi 4 × 20 = 80 kali.", "Matematika"],
      ["Pertukaran oksigen dan karbon dioksida saat bernapas terjadi di...", "Paru-paru", "Usus", "Hati", "Tulang", "Di paru-paru, oksigen masuk ke darah.", "IPA"],
      ["Suhu badan Budi 39 °C, lalu turun 2 °C. Berapa suhunya sekarang?", "37 °C", "35 °C", "36 °C", "41 °C", "39 - 2 = 37 °C.", "Matematika"]
    ],
    perawat: [
      ["Pasien minum obat 3 kali sehari. Berapa kali ia minum obat dalam 5 hari?", "15 kali", "8 kali", "12 kali", "18 kali", "3 × 5 = 15 kali.", "Matematika"],
      ["Alat untuk mengukur suhu tubuh adalah...", "Termometer", "Barometer", "Penggaris", "Kompas", "Termometer menunjukkan suhu badan.", "IPA"],
      ["Perawat datang pukul 07.00 dan bekerja selama 8 jam. Pukul berapa ia pulang?", "15.00", "14.00", "16.00", "18.00", "07.00 + 8 jam = 15.00.", "Matematika"],
      ["Mencuci tangan dengan sabun berguna untuk...", "Menghilangkan kuman penyakit", "Menambah tinggi badan", "Membuat tangan kebal panas", "Menghilangkan rasa lapar", "Sabun membantu melepas kuman dari kulit.", "IPA"],
      ["Ada 36 perban yang dibagi rata ke 4 ruangan. Berapa perban tiap ruangan?", "9 perban", "8 perban", "12 perban", "32 perban", "36 : 4 = 9 perban.", "Matematika"]
    ],
    dokterhewan: [
      ["Dokter hewan memvaksin 14 kucing dan 23 ayam. Berapa hewan seluruhnya?", "37 hewan", "27 hewan", "35 hewan", "47 hewan", "14 + 23 = 37 hewan.", "Matematika"],
      ["Hewan yang hanya memakan tumbuhan disebut...", "Herbivora", "Karnivora", "Omnivora", "Insektivora", "Sapi dan kambing termasuk herbivora.", "IPA"],
      ["Seekor sapi makan 30 kg rumput sehari. Berapa kg rumput dalam seminggu?", "210 kg", "37 kg", "180 kg", "300 kg", "30 × 7 = 210 kg.", "Matematika"],
      ["Hewan yang menyusui anaknya termasuk...", "Mamalia", "Reptil", "Burung", "Ikan", "Kucing, sapi, dan kambing adalah mamalia.", "IPA"],
      ["Berat anak kambing 12 kg, sebulan kemudian 17 kg. Berapa kenaikannya?", "5 kg", "4 kg", "7 kg", "29 kg", "17 - 12 = 5 kg.", "Matematika"]
    ],
    apoteker: [
      ["Satu strip berisi 10 tablet. Berapa tablet dalam 7 strip?", "70 tablet", "17 tablet", "60 tablet", "77 tablet", "7 × 10 = 70 tablet.", "Matematika"],
      ["Tanaman berikut yang sering dipakai sebagai obat keluarga adalah...", "Jahe", "Rumput plastik", "Eceng gondok", "Ilalang", "Jahe dapat membantu menghangatkan badan.", "IPA"],
      ["Botol sirup berisi 60 ml. Sekali minum 5 ml. Cukup untuk berapa kali minum?", "12 kali", "10 kali", "15 kali", "55 kali", "60 : 5 = 12 kali.", "Matematika"],
      ["Gula yang diaduk dalam air akan...", "Larut", "Membeku", "Menyala", "Mengembun", "Gula larut dan tercampur merata dalam air.", "IPA"],
      ["Harga obat Rp12.500. Dibayar Rp20.000. Berapa kembaliannya?", "Rp7.500", "Rp8.500", "Rp6.500", "Rp32.500", "Rp20.000 - Rp12.500 = Rp7.500.", "Matematika"]
    ],
    guru: [
      ["Ada 28 siswa dibagi menjadi 4 kelompok. Berapa siswa tiap kelompok?", "7 siswa", "6 siswa", "8 siswa", "24 siswa", "28 : 4 = 7 siswa.", "Matematika"],
      ["Kita dapat melihat benda karena benda tersebut...", "Memantulkan cahaya ke mata", "Mengeluarkan bunyi", "Menyerap semua cahaya", "Berukuran berat", "Cahaya yang dipantulkan benda masuk ke mata.", "IPA"],
      ["Bu Guru membagikan 3 buku kepada setiap siswa. Berapa buku untuk 25 siswa?", "75 buku", "28 buku", "65 buku", "85 buku", "25 × 3 = 75 buku.", "Matematika"],
      ["Perubahan wujud dari es menjadi air disebut...", "Mencair", "Membeku", "Menguap", "Menyublim", "Es mencair ketika terkena panas.", "IPA"],
      ["Pecahan yang senilai dengan 1/2 adalah...", "2/4", "1/4", "2/3", "3/4", "1/2 = 2/4.", "Matematika"]
    ],
    dosen: [
      ["Dosen memeriksa 45 tugas dan masih ada 27 tugas lagi. Berapa jumlah semua tugas?", "72 tugas", "62 tugas", "18 tugas", "82 tugas", "45 + 27 = 72 tugas.", "Matematika"],
      ["Sumber energi panas dan cahaya terbesar bagi Bumi adalah...", "Matahari", "Bulan", "Lampu", "Api unggun", "Matahari menghangatkan dan menerangi Bumi.", "IPA"],
      ["Satu kelas kuliah berlangsung 50 menit. Berapa menit untuk 3 kelas?", "150 menit", "53 menit", "100 menit", "180 menit", "3 × 50 = 150 menit.", "Matematika"],
      ["Planet tempat kita tinggal adalah...", "Bumi", "Mars", "Venus", "Jupiter", "Bumi memiliki air dan udara untuk kehidupan.", "IPA"],
      ["Keliling persegi dengan sisi 9 cm adalah...", "36 cm", "18 cm", "27 cm", "81 cm", "Keliling = 4 × 9 = 36 cm.", "Matematika"]
    ],
    peneliti: [
      ["Tinggi kecambah 3 cm pada hari Senin dan 11 cm pada hari Jumat. Berapa pertambahannya?", "8 cm", "7 cm", "9 cm", "14 cm", "11 - 3 = 8 cm.", "Matematika"],
      ["Alat untuk melihat benda yang sangat kecil, seperti sel, adalah...", "Mikroskop", "Teleskop", "Periskop", "Stetoskop", "Mikroskop memperbesar bayangan benda kecil.", "IPA"],
      ["Data suhu: 28, 30, dan 32 °C. Berapa rata-ratanya?", "30 °C", "29 °C", "31 °C", "90 °C", "(28 + 30 + 32) : 3 = 30 °C.", "Matematika"],
      ["Agar bisa berkecambah, biji kacang hijau paling membutuhkan...", "Air", "Minyak", "Pasir kering", "Garam banyak", "Air membangunkan biji sehingga mulai tumbuh.", "IPA"],
      ["Dalam 1 liter air terdapat berapa mililiter?", "1.000 ml", "10 ml", "100 ml", "10.000 ml", "1 liter = 1.000 ml.", "Matematika"]
    ],
    kepsek: [
      ["Sekolah memiliki 6 kelas, masing-masing 24 siswa. Berapa jumlah siswanya?", "144 siswa", "30 siswa", "124 siswa", "164 siswa", "6 × 24 = 144 siswa.", "Matematika"],
      ["Menanam pohon di halaman sekolah membuat udara segar karena pohon menghasilkan...", "Oksigen", "Asap", "Debu", "Karbon dioksida saja", "Saat fotosintesis, tumbuhan melepaskan oksigen.", "IPA"],
      ["Dana buku Rp500.000 sudah dipakai Rp325.000. Berapa sisanya?", "Rp175.000", "Rp125.000", "Rp275.000", "Rp825.000", "Rp500.000 - Rp325.000 = Rp175.000.", "Matematika"],
      ["Sampah yang mudah membusuk adalah...", "Daun kering", "Botol plastik", "Kaleng", "Kaca", "Daun termasuk sampah organik.", "IPA"],
      ["Ada 120 kursi disusun menjadi 10 baris sama banyak. Berapa kursi tiap baris?", "12 kursi", "10 kursi", "20 kursi", "110 kursi", "120 : 10 = 12 kursi.", "Matematika"]
    ],
    programmer: [
      ["Pola angka pada program: 2, 4, 8, 16, ... Angka berikutnya adalah...", "32", "18", "24", "20", "Setiap angka dikali 2, jadi 16 × 2 = 32.", "Matematika"],
      ["Saat komputer menyala, layar mengubah energi listrik terutama menjadi energi...", "Cahaya", "Kimia", "Pegas", "Angin", "Layar memancarkan cahaya sehingga gambar terlihat.", "IPA"],
      ["Robot di game maju 3 langkah setiap perintah. Berapa langkah setelah 9 perintah?", "27 langkah", "12 langkah", "24 langkah", "39 langkah", "9 × 3 = 27 langkah.", "Matematika"],
      ["Bahan kabel yang mudah menghantarkan listrik adalah...", "Tembaga", "Karet", "Kayu kering", "Plastik", "Tembaga adalah konduktor listrik.", "IPA"],
      ["Jika x = 7, maka hasil x + x + 5 adalah...", "19", "12", "17", "26", "7 + 7 + 5 = 19.", "Matematika"]
    ],
    robotika: [
      ["Sebuah robot memiliki 4 roda. Berapa roda untuk 8 robot?", "32 roda", "12 roda", "24 roda", "36 roda", "8 × 4 = 32 roda.", "Matematika"],
      ["Motor pada robot mengubah energi listrik menjadi energi...", "Gerak", "Kimia", "Nuklir", "Pegas", "Motor berputar sehingga robot bergerak.", "IPA"],
      ["Robot berjalan 20 cm setiap detik. Berapa jarak dalam 6 detik?", "120 cm", "26 cm", "100 cm", "140 cm", "20 × 6 = 120 cm.", "Matematika"],
      ["Baterai menyimpan energi dalam bentuk energi...", "Kimia", "Cahaya", "Bunyi", "Angin", "Energi kimia baterai diubah menjadi listrik.", "IPA"],
      ["Sudut belok robot siku-siku besarnya...", "90 derajat", "45 derajat", "180 derajat", "360 derajat", "Sudut siku-siku = 90 derajat.", "Matematika"]
    ],
    ai: [
      ["Komputer belajar dari 150 foto kucing dan 250 foto ayam. Berapa jumlah fotonya?", "400 foto", "100 foto", "300 foto", "450 foto", "150 + 250 = 400 foto.", "Matematika"],
      ["Kamera pada komputer bekerja mirip dengan indra...", "Penglihatan", "Penciuman", "Pengecap", "Peraba", "Kamera menangkap cahaya seperti mata.", "IPA"],
      ["AI menebak 9 gambar benar dari 10. Berapa persen yang benar?", "90%", "9%", "19%", "99%", "9/10 = 90%.", "Matematika"],
      ["Pada tubuh manusia, pusat untuk berpikir dan mengingat adalah...", "Otak", "Jantung", "Lambung", "Paru-paru", "Otak mengolah informasi dari seluruh indra.", "IPA"],
      ["Pola: 5, 10, 15, 20, ... Angka berikutnya adalah...", "25", "21", "30", "40", "Setiap angka bertambah 5.", "Matematika"]
    ],
    teknisi: [
      ["Ada 5 meja, tiap meja memerlukan 3 meter kabel. Berapa panjang kabel seluruhnya?", "15 meter", "8 meter", "12 meter", "18 meter", "5 × 3 = 15 meter.", "Matematika"],
      ["Kabel listrik dibungkus karet atau plastik karena bahan itu...", "Tidak menghantarkan listrik", "Menambah arus listrik", "Mudah larut", "Mengeluarkan cahaya", "Karet dan plastik adalah isolator yang melindungi kita.", "IPA"],
      ["Dari 30 komputer, 7 rusak. Berapa yang masih baik?", "23 komputer", "13 komputer", "27 komputer", "37 komputer", "30 - 7 = 23 komputer.", "Matematika"],
      ["Kipas di dalam komputer berguna untuk...", "Mengurangi panas", "Menambah debu", "Membuat listrik padam", "Menyimpan data", "Aliran udara membawa panas keluar.", "IPA"],
      ["1 GB = 1.024 MB. Berapa MB dalam 2 GB?", "2.048 MB", "1.026 MB", "2.000 MB", "4.096 MB", "2 × 1.024 = 2.048 MB.", "Matematika"]
    ],
    animator: [
      ["Animasi memakai 12 gambar setiap detik. Berapa gambar untuk 5 detik?", "60 gambar", "17 gambar", "50 gambar", "72 gambar", "12 × 5 = 60 gambar.", "Matematika"],
      ["Bayangan terbentuk karena cahaya...", "Terhalang oleh benda", "Berubah menjadi bunyi", "Larut di udara", "Berhenti selamanya", "Cahaya merambat lurus, jika terhalang muncul bayangan.", "IPA"],
      ["Dari 48 gambar, sebanyak 29 sudah diwarnai. Berapa yang belum?", "19 gambar", "17 gambar", "21 gambar", "77 gambar", "48 - 29 = 19 gambar.", "Matematika"],
      ["Tiga warna dasar cahaya pada layar adalah...", "Merah, hijau, biru", "Hitam, putih, abu-abu", "Cokelat, ungu, jingga", "Merah muda, emas, perak", "Layar mencampur cahaya merah, hijau, dan biru.", "IPA"],
      ["Bangun datar yang memiliki 3 sisi disebut...", "Segitiga", "Persegi", "Lingkaran", "Segi lima", "Segitiga mempunyai 3 sisi.", "Matematika"]
    ],
    fotografer: [
      ["Fotografer memotret 35 burung dan 18 kupu-kupu. Berapa selisih jumlah fotonya?", "17", "13", "23", "53", "35 - 18 = 17.", "Matematika"],
      ["Bagian mata yang mengatur banyaknya cahaya masuk adalah...", "Pupil", "Alis", "Bulu mata", "Kelopak telinga", "Pupil mengecil saat terang dan melebar saat gelap.", "IPA"],
      ["Satu album memuat 24 foto. Berapa foto dalam 4 album?", "96 foto", "28 foto", "86 foto", "104 foto", "4 × 24 = 96 foto.", "Matematika"],
      ["Hewan yang aktif pada malam hari, seperti burung hantu, disebut...", "Nokturnal", "Diurnal", "Herbivora", "Ovovivipar", "Hewan nokturnal mencari makan saat malam.", "IPA"],
      ["Memotret mulai pukul 06.15 selama 45 menit. Selesai pukul...", "07.00", "06.50", "07.15", "06.45", "06.15 + 45 menit = 07.00.", "Matematika"]
    ],
    musisi: [
      ["Satu lagu berdurasi 4 menit. Berapa menit untuk menampilkan 7 lagu?", "28 menit", "11 menit", "24 menit", "32 menit", "7 × 4 = 28 menit.", "Matematika"],
      ["Bunyi dihasilkan oleh benda yang...", "Bergetar", "Diam saja", "Membeku", "Berwarna terang", "Kulit gendang bergetar saat dipukul sehingga berbunyi.", "IPA"],
      ["Ada 16 pemain dibagi menjadi 2 barisan sama banyak. Berapa pemain tiap barisan?", "8 pemain", "6 pemain", "14 pemain", "32 pemain", "16 : 2 = 8 pemain.", "Matematika"],
      ["Bunyi tidak dapat merambat melalui...", "Ruang hampa", "Udara", "Air", "Besi", "Bunyi memerlukan zat perantara.", "IPA"],
      ["Dalam satu birama ada 4 ketukan. Berapa ketukan dalam 12 birama?", "48 ketukan", "16 ketukan", "36 ketukan", "52 ketukan", "12 × 4 = 48 ketukan.", "Matematika"]
    ]
  };
})();
