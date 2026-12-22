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

  /* Soal tentang profesi, dipakai pada titik 1, 4, dan 5 di Peta Cita.
     Format: [pertanyaan, jawaban benar, salah, salah, salah, penjelasan, jenis] */
  window.SOAL_PROFESI = {
    nelayan: {
      Tugas: ["Sebelum berangkat melaut, apa yang perlu disiapkan nelayan?", "Perahu, jaring, dan bahan bakar", "Buku resep dan peralatan memasak", "Papan tulis dan spidol", "Kuas dan cat warna", "Perahu dan alat tangkap harus siap agar nelayan bekerja dengan aman.", "Tugas"],
      Keterampilan: ["Tiba-tiba awan gelap dan ombak membesar. Sikap nelayan yang tepat adalah...", "Menunda melaut sampai aman", "Berlayar lebih cepat ke tengah laut", "Berlayar tanpa pelampung", "Mematikan radio perahu", "Nelayan yang terampil mengutamakan keselamatan dan pandai membaca cuaca.", "Keterampilan"],
      Pendidikan: ["Mengapa nelayan modern perlu mengikuti pelatihan keselamatan berlayar?", "Agar tahu cara menolong diri di laut", "Agar ikan datang sendiri", "Agar perahu tidak perlu dirawat", "Agar hasil tangkapannya selalu banyak", "Pelatihan mengajarkan cara menghadapi keadaan darurat di laut.", "Pendidikan"]
    },
    penyuluh: {
      Tugas: ["Air tambak Pak Hasan keruh dan ikannya lemas. Apa yang dilakukan penyuluh?", "Memeriksa air dan memberi saran", "Membeli semua ikannya", "Meminta Pak Hasan menunggu saja", "Menggambar kolam itu", "Penyuluh mencari penyebab masalah lalu mendampingi petambak memperbaikinya.", "Tugas"],
      Keterampilan: ["Penyuluh sering berbicara di depan kelompok nelayan. Ia perlu pandai...", "Menjelaskan dengan sabar", "Menyelam sangat dalam", "Memperbaiki mesin perahu", "Memainkan alat musik", "Penjelasan yang sabar dan jelas membuat warga mudah memahami.", "Keterampilan"],
      Pendidikan: ["Jurusan kuliah yang cocok untuk calon penyuluh perikanan adalah...", "Perikanan", "Keperawatan", "Seni Rupa", "Teknik Komputer", "Di jurusan Perikanan kita belajar cara membudidayakan dan merawat ikan.", "Pendidikan"]
    },
    kelautan: {
      Tugas: ["Untuk mengetahui keadaan laut, seorang ahli kelautan biasanya...", "Mengambil sampel air laut", "Menghitung ikan yang dijual di pasar", "Mengecat perahu", "Mengatur parkir kapal", "Sampel air diperiksa untuk mengetahui keadaan laut.", "Tugas"],
      Keterampilan: ["Hasil ukur arus laut hari ini berbeda dari kemarin. Sikap ahli kelautan adalah...", "Mengukur lagi dengan teliti", "Mengganti angkanya agar sama", "Membuang alat ukurnya", "Menebak hasilnya saja", "Ahli kelautan harus teliti dan jujur pada data.", "Keterampilan"],
      Pendidikan: ["Pelajaran yang menjadi bekal penting bagi calon ahli kelautan adalah...", "IPA dan Matematika", "Tata Boga", "Seni Tari", "Tata Rias", "IPA membantu memahami laut, Matematika membantu mengolah hasil ukur.", "Pendidikan"]
    },
    konservasi: {
      Tugas: ["Petugas menemukan sarang telur penyu di pantai. Apa yang ia lakukan?", "Menjaga sarang agar aman", "Memindahkan telur ke rumah warga", "Menimbun sarang dengan sampah", "Membiarkan orang menginjaknya", "Sarang dijaga sampai telur menetas dan anak penyu kembali ke laut.", "Tugas"],
      Keterampilan: ["Warga masih membuang sampah ke pantai. Cara terbaik petugas adalah...", "Mengajak warga dengan sopan", "Membersihkan sendiri setiap hari", "Ikut membuang sampah", "Pura-pura tidak melihat", "Petugas perlu pandai mengajak orang lain peduli pada lingkungan.", "Keterampilan"],
      Pendidikan: ["Bidang kuliah yang mempelajari makhluk hidup dan cocok bagi petugas konservasi adalah...", "Biologi", "Akuntansi", "Bahasa Asing", "Teknik Mesin", "Biologi mempelajari hewan, tumbuhan, dan tempat hidupnya.", "Pendidikan"]
    },
    dokter: {
      Tugas: ["Rani datang ke puskesmas karena batuk. Apa yang pertama dilakukan dokter?", "Menanyakan keluhan dan memeriksa", "Langsung memberi obat tanpa memeriksa", "Memotong rambut Rani", "Memberi nilai rapor", "Dokter perlu tahu keluhan pasien sebelum menentukan pengobatan.", "Tugas"],
      Keterampilan: ["Seorang anak takut diperiksa. Dokter yang baik akan...", "Menenangkan dengan ramah", "Memaksa anak itu supaya cepat selesai", "Meninggalkan anak itu", "Membentak orang tuanya", "Dokter perlu sabar dan peduli supaya pasien merasa tenang.", "Keterampilan"],
      Pendidikan: ["Kebiasaan di SD yang paling membantu cita-cita menjadi dokter adalah...", "Tekun belajar IPA dan membaca", "Sering menunda tugas", "Menghindari pelajaran sulit", "Belajar hanya ketika akan ujian", "Kuliah kedokteran memerlukan dasar IPA dan kebiasaan membaca yang kuat.", "Pendidikan"]
    },
    perawat: {
      Tugas: ["Tugas perawat ketika pasien dirawat di rumah sakit adalah...", "Memantau keadaan pasien", "Merancang bangunan rumah sakit", "Memperbaiki mobil ambulans", "Menulis berita di koran", "Perawat rutin mengecek suhu, tekanan darah, dan kebutuhan pasien.", "Tugas"],
      Keterampilan: ["Banyak pasien memanggil bersamaan. Perawat yang terampil akan...", "Tenang dan mendahulukan yang darurat", "Bersembunyi di ruang lain", "Melayani pasien yang dikenalnya lebih dahulu", "Menunggu sampai semua diam", "Perawat harus cekatan dan tahu siapa yang perlu ditolong lebih dahulu.", "Keterampilan"],
      Pendidikan: ["Untuk menjadi perawat, kita melanjutkan kuliah di bidang...", "Keperawatan", "Kehutanan", "Arsitektur", "Sastra", "Kuliah Keperawatan mengajarkan cara merawat pasien dengan benar.", "Pendidikan"]
    },
    dokterhewan: {
      Tugas: ["Mengapa dokter hewan memberi vaksin kepada ternak warga?", "Agar ternak terlindung dari penyakit", "Agar ternak bisa berbicara", "Agar bulunya berganti warna", "Agar ternak tidak perlu diberi makan", "Vaksin membantu tubuh hewan melawan penyakit.", "Tugas"],
      Keterampilan: ["Hewan tidak bisa menceritakan sakitnya. Karena itu dokter hewan perlu pandai...", "Mengamati dengan teliti", "Menebak dengan cepat", "Menghitung uang", "Menggambar peta", "Tanda sakit terlihat dari gerak, nafsu makan, dan keadaan tubuh hewan.", "Keterampilan"],
      Pendidikan: ["Setelah lulus SMA, calon dokter hewan melanjutkan kuliah di fakultas...", "Kedokteran Hewan", "Hukum", "Ekonomi", "Seni Pertunjukan", "Fakultas Kedokteran Hewan mempelajari kesehatan berbagai jenis hewan.", "Pendidikan"]
    },
    apoteker: {
      Tugas: ["Saat menyerahkan obat, apa yang dijelaskan apoteker kepada pasien?", "Cara dan waktu minum obat", "Cara membuat obat di rumah", "Harga ikan di pasar", "Jadwal pelajaran sekolah", "Obat hanya bermanfaat bila diminum sesuai aturan.", "Tugas"],
      Keterampilan: ["Tulisan pada resep kurang jelas. Apoteker sebaiknya...", "Bertanya lagi kepada dokter", "Menebak obat yang paling mirip", "Memberi obat apa saja", "Membuang resep itu", "Apoteker tidak boleh menebak karena salah obat bisa berbahaya.", "Keterampilan"],
      Pendidikan: ["Pelajaran Matematika berguna bagi calon apoteker untuk...", "Menghitung takaran obat", "Mewarnai kemasan", "Mengingat nama para pasien", "Merapikan meja", "Takaran obat harus dihitung dengan tepat.", "Pendidikan"]
    },
    guru: {
      Tugas: ["Sebelum mengajar, apa yang disiapkan seorang guru?", "Bahan pelajaran untuk kelas", "Jaring dan umpan ikan", "Obat dan perban untuk pasien", "Suku cadang komputer", "Persiapan yang baik membuat pelajaran mudah dipahami.", "Tugas"],
      Keterampilan: ["Doni belum paham pecahan. Guru yang kreatif akan...", "Menjelaskan memakai potongan kue", "Menyuruh Doni menyerah", "Memberi soal yang lebih sulit lagi", "Menertawakan Doni", "Benda nyata membantu siswa memahami pelajaran.", "Keterampilan"],
      Pendidikan: ["Kebiasaan yang bisa dilatih sejak SD bila ingin menjadi guru adalah...", "Membantu teman belajar", "Menyimpan ilmu untuk diri sendiri", "Datang terlambat", "Mengganggu teman", "Membantu teman melatih kesabaran dan cara menjelaskan.", "Pendidikan"]
    },
    dosen: {
      Tugas: ["Selain mengajar mahasiswa, seorang dosen juga bertugas...", "Melakukan penelitian", "Menangkap penjahat", "Menjahit seragam", "Mengemudikan pesawat", "Dosen mengajar, meneliti, dan mengabdi kepada masyarakat.", "Tugas"],
      Keterampilan: ["Mahasiswa bertanya hal yang belum diketahui dosen. Sikap yang baik adalah...", "Mencari jawabannya bersama", "Menjawab asal supaya tampak pintar", "Melarang bertanya lagi", "Pergi dari kelas", "Dosen terus belajar dan jujur bila belum tahu.", "Keterampilan"],
      Pendidikan: ["Mengapa seorang dosen perlu melanjutkan sekolah sampai S2?", "Agar ilmunya lebih mendalam", "Agar tidak perlu membaca buku lagi", "Agar bisa libur terus", "Agar tidak perlu mengajar", "Dosen mendalami satu bidang ilmu untuk diajarkan kepada mahasiswa.", "Pendidikan"]
    },
    peneliti: {
      Tugas: ["Setelah mengamati percobaan, peneliti harus...", "Mencatat hasilnya", "Menghapus semua hasil", "Membereskan alat lalu pulang", "Mengulang dari ingatan saja", "Catatan membuat hasil percobaan dapat diperiksa kembali.", "Tugas"],
      Keterampilan: ["Percobaan pertama gagal. Peneliti yang tekun akan...", "Mencari sebabnya lalu mencoba lagi", "Mengganti hasilnya agar terlihat berhasil", "Menyalahkan temannya", "Mengubah datanya", "Kegagalan memberi petunjuk untuk percobaan berikutnya.", "Keterampilan"],
      Pendidikan: ["Kebiasaan di sekolah yang melatih kita menjadi peneliti adalah...", "Bertanya dan mencoba", "Menyalin jawaban teman", "Menghindari percobaan", "Menghafal tanpa mau memahami", "Rasa ingin tahu adalah awal dari penemuan.", "Pendidikan"]
    },
    kepsek: {
      Tugas: ["Atap kelas bocor saat hujan. Apa yang dilakukan kepala sekolah?", "Mengatur rencana perbaikannya", "Menunggu sampai musim hujan selesai", "Menyuruh siswa memanjat", "Menutup sekolah selamanya", "Kepala sekolah memastikan lingkungan belajar aman dan nyaman.", "Tugas"],
      Keterampilan: ["Ada dua pendapat berbeda dalam rapat. Kepala sekolah sebaiknya...", "Mendengarkan lalu memutuskan dengan adil", "Memilih pendapat dari teman dekatnya", "Membubarkan rapat", "Memarahi keduanya", "Pemimpin yang baik mendengarkan semua pihak.", "Keterampilan"],
      Pendidikan: ["Sebelum menjadi kepala sekolah, seseorang biasanya berpengalaman sebagai...", "Guru", "Nelayan", "Musisi", "Teknisi", "Pengalaman mengajar membantu kepala sekolah memahami kebutuhan sekolah.", "Pendidikan"]
    },
    programmer: {
      Tugas: ["Game buatanmu berhenti sendiri saat dimainkan. Tugas programmer adalah...", "Mencari dan memperbaiki kesalahan kode", "Mengganti warna meja", "Membuang komputernya", "Menunggu sampai gamenya normal sendiri", "Kesalahan pada kode disebut bug dan harus diperbaiki.", "Tugas"],
      Keterampilan: ["Programmer menyusun perintah selangkah demi selangkah. Keterampilan itu disebut berpikir...", "Logis dan berurutan", "Terburu-buru", "Cepat walau tidak urut", "Tanpa rencana", "Komputer menjalankan perintah sesuai urutannya.", "Keterampilan"],
      Pendidikan: ["Pelajaran di SD yang banyak membantu calon programmer adalah...", "Matematika", "Tata Boga", "Seni Tari", "Menjahit", "Matematika melatih logika dan pemecahan masalah.", "Pendidikan"]
    },
    robotika: {
      Tugas: ["Apa yang dibuat ahli robotika sebelum merakit robot?", "Gambar rancangan robot", "Rekaman suara robot", "Resep obat", "Jadwal melaut", "Rancangan menunjukkan bagian yang diperlukan dan cara merakitnya.", "Tugas"],
      Keterampilan: ["Robot berjalan miring ke kiri. Ahli robotika sebaiknya...", "Memeriksa roda dan motornya", "Mengganti semua bagian robotnya", "Mengecat robotnya", "Menyimpannya di gudang", "Memeriksa tiap bagian dengan teliti membantu menemukan penyebabnya.", "Keterampilan"],
      Pendidikan: ["Bidang kuliah yang mempelajari mesin, listrik, dan komputer untuk robot adalah...", "Mekatronika", "Farmasi", "Sejarah", "Perhotelan", "Mekatronika menggabungkan ilmu mesin, listrik, dan komputer.", "Pendidikan"]
    },
    ai: {
      Tugas: ["Agar komputer dapat mengenali gambar ikan, ahli AI perlu...", "Memberi banyak contoh gambar ikan", "Memberi satu gambar ikan yang bagus", "Mematikan komputernya", "Menggambar di layar", "Komputer belajar mengenali pola dari banyak contoh.", "Tugas"],
      Keterampilan: ["Komputer salah menebak kucing sebagai anjing. Ahli AI yang bertanggung jawab akan...", "Memeriksa lalu memperbaikinya", "Mengatakan itu selalu benar", "Menghapus foto yang salah ditebak", "Menyalahkan kucingnya", "Hasil AI tetap harus diperiksa oleh manusia.", "Keterampilan"],
      Pendidikan: ["Bidang kuliah yang cocok untuk calon ahli AI adalah...", "Sains Data", "Tata Busana", "Kehutanan", "Seni Tari", "Sains Data mempelajari cara mengolah data dan membuat komputer belajar.", "Pendidikan"]
    },
    teknisi: {
      Tugas: ["Komputer di sekolah tidak menyala. Langkah pertama teknisi adalah...", "Memeriksa kabel listriknya", "Membeli komputer yang baru", "Menyiram komputer", "Memukul layarnya", "Teknisi memeriksa penyebab yang paling sederhana lebih dahulu.", "Tugas"],
      Keterampilan: ["Sebelum membuka komputer, teknisi yang hati-hati akan...", "Mencabut aliran listriknya", "Membasahi tangannya", "Menyalakan komputernya dulu", "Menutup matanya", "Mencabut listrik menjaga teknisi dari sengatan.", "Keterampilan"],
      Pendidikan: ["Sekolah kejuruan yang cocok untuk calon teknisi komputer adalah SMK jurusan...", "Teknik Komputer dan Jaringan", "Tata Boga", "Tata Rias", "Perikanan", "Di sana siswa belajar merakit komputer dan memasang jaringan.", "Pendidikan"]
    },
    animator: {
      Tugas: ["Agar tokoh kartun tampak berjalan, pelukis animasi membuat...", "Banyak gambar yang berubah sedikit", "Satu gambar yang besar dan berwarna", "Tulisan tanpa gambar", "Suara tanpa gambar", "Gambar yang berganti cepat terlihat seperti bergerak.", "Tugas"],
      Keterampilan: ["Membuat animasi memerlukan ratusan gambar. Sifat yang dibutuhkan adalah...", "Telaten dan sabar", "Mudah bosan", "Ceroboh", "Suka terburu-buru", "Ketelatenan membuat gerakan animasi terlihat halus.", "Keterampilan"],
      Pendidikan: ["Cara berlatih sejak SD bila ingin menjadi pelukis animasi adalah...", "Rajin menggambar dan bercerita", "Menghindari buku gambar", "Merobek hasil karya", "Menonton kartun tanpa berlatih", "Animasi memadukan gambar yang baik dengan cerita yang menarik.", "Pendidikan"]
    },
    fotografer: {
      Tugas: ["Untuk apa foto satwa liar biasanya digunakan?", "Mengenalkan dan melindungi satwa", "Menakuti hewan", "Menjual satwa kepada pembeli", "Mengganti kandang", "Foto membuat orang mengenal satwa dan ingin menjaganya.", "Tugas"],
      Keterampilan: ["Burung yang akan difoto sedang mengerami telur. Fotografer yang baik akan...", "Memotret dari jauh dengan tenang", "Mengambil telurnya", "Menggoyang pohonnya", "Mendekat supaya fotonya lebih jelas", "Fotografer satwa harus sabar dan tidak mengganggu hewan.", "Keterampilan"],
      Pendidikan: ["Selain fotografi, fotografer satwa perlu mempelajari...", "Kebiasaan hidup hewan", "Cara meracik obat", "Cara menjahit jala", "Aturan lalu lintas udara", "Dengan mengenal kebiasaan hewan, fotografer tahu waktu yang tepat memotret.", "Pendidikan"]
    },
    musisi: {
      Tugas: ["Apa yang dilakukan musisi sebelum tampil di acara desa?", "Berlatih bersama kelompoknya", "Memilih baju yang paling mahal", "Memvaksin ternak", "Mengukur arus laut", "Latihan membuat permainan musik kompak.", "Tugas"],
      Keterampilan: ["Dalam kelompok Gendang Beleq, para pemain harus...", "Mendengarkan dan menjaga irama bersama", "Bermain sesuka hati", "Berlomba memukul gendang paling keras", "Berhenti kapan saja", "Musik kelompok memerlukan kerja sama dan kepekaan pada irama.", "Keterampilan"],
      Pendidikan: ["Tempat belajar musik yang bisa diikuti sejak SD adalah...", "Sanggar seni", "Bengkel motor", "Apotek", "Pelabuhan", "Di sanggar kita dapat berlatih musik bersama pelatih.", "Pendidikan"]
    }
  };

  window.SOAL_CAMPUR = {
    nelayan: {
      IV: ["Pak Amir menangkap 24 ekor ikan pada pagi hari dan 18 ekor pada sore hari. Berapa jumlah ikannya?", "42 ekor", "32 ekor", "44 ekor", "52 ekor", "24 + 18 = 42 ekor.", "Matematika"],
      V: ["Harga 1 kg ikan Rp25.000. Berapa uang yang diterima jika terjual 6 kg?", "Rp150.000", "Rp125.000", "Rp175.000", "Rp31.000", "6 × Rp25.000 = Rp150.000.", "Matematika"]
    },
    penyuluh: {
      IV: ["Sebuah kolam diisi 500 benih ikan. Sebanyak 45 benih mati. Berapa benih yang masih hidup?", "455 ekor", "445 ekor", "465 ekor", "545 ekor", "500 - 45 = 455 ekor.", "Matematika"],
      V: ["Satu kolam diberi 3 kg pakan setiap hari. Berapa pakan untuk 2 minggu?", "42 kg", "6 kg", "21 kg", "36 kg", "2 minggu = 14 hari, 14 × 3 = 42 kg.", "Matematika"]
    },
    kelautan: {
      IV: ["Dari 80 sampel air laut, setengahnya sudah diperiksa. Berapa yang sudah diperiksa?", "40 sampel", "20 sampel", "60 sampel", "78 sampel", "1/2 × 80 = 40 sampel.", "Matematika"],
      V: ["Kapal riset berlayar 15 km setiap jam. Berapa jarak yang ditempuh dalam 4 jam?", "60 km", "19 km", "45 km", "64 km", "15 × 4 = 60 km.", "Matematika"]
    },
    konservasi: {
      IV: ["Dari 200 bibit bakau, sebanyak 135 sudah ditanam. Berapa sisanya?", "65 bibit", "55 bibit", "75 bibit", "335 bibit", "200 - 135 = 65 bibit.", "Matematika"],
      V: ["Ada 3 sarang penyu, masing-masing berisi 90 telur. Berapa jumlah seluruh telur?", "270 butir", "93 butir", "180 butir", "370 butir", "3 × 90 = 270 butir.", "Matematika"]
    },
    dokter: {
      IV: ["Organ yang berfungsi memompa darah ke seluruh tubuh adalah...", "Jantung", "Lambung", "Paru-paru", "Ginjal", "Jantung berdetak untuk mengalirkan darah.", "IPA"],
      V: ["Jantung Rani berdetak 20 kali dalam 15 detik. Berapa kali dalam 1 menit?", "80 kali", "35 kali", "60 kali", "300 kali", "1 menit = 4 × 15 detik, jadi 4 × 20 = 80 kali.", "Matematika"]
    },
    perawat: {
      IV: ["Alat untuk mengukur suhu tubuh adalah...", "Termometer", "Barometer", "Penggaris", "Kompas", "Termometer menunjukkan suhu badan.", "IPA"],
      V: ["Mencuci tangan dengan sabun berguna untuk...", "Menghilangkan kuman penyakit", "Menambah tinggi badan", "Membuat tangan kebal panas", "Menghilangkan rasa lapar", "Sabun membantu melepas kuman dari kulit.", "IPA"]
    },
    dokterhewan: {
      IV: ["Hewan yang hanya memakan tumbuhan disebut...", "Herbivora", "Karnivora", "Omnivora", "Insektivora", "Sapi dan kambing termasuk herbivora.", "IPA"],
      V: ["Seekor sapi makan 30 kg rumput sehari. Berapa kg rumput dalam seminggu?", "210 kg", "37 kg", "180 kg", "300 kg", "30 × 7 = 210 kg.", "Matematika"]
    },
    apoteker: {
      IV: ["Gula yang diaduk dalam air akan...", "Larut", "Membeku", "Menyala", "Mengembun", "Gula larut dan tercampur merata dalam air.", "IPA"],
      V: ["Tanaman berikut yang sering dipakai sebagai obat keluarga adalah...", "Jahe", "Rumput plastik", "Eceng gondok", "Ilalang", "Jahe dapat membantu menghangatkan badan.", "IPA"]
    },
    guru: {
      IV: ["Ada 28 siswa dibagi menjadi 4 kelompok. Berapa siswa tiap kelompok?", "7 siswa", "6 siswa", "8 siswa", "24 siswa", "28 : 4 = 7 siswa.", "Matematika"],
      V: ["Kita dapat melihat benda karena benda tersebut...", "Memantulkan cahaya ke mata", "Mengeluarkan bunyi", "Menyerap semua cahaya", "Berukuran berat", "Cahaya yang dipantulkan benda masuk ke mata.", "IPA"]
    },
    dosen: {
      IV: ["Sumber energi panas dan cahaya terbesar bagi Bumi adalah...", "Matahari", "Bulan", "Lampu", "Api unggun", "Matahari menghangatkan dan menerangi Bumi.", "IPA"],
      V: ["Satu kelas kuliah berlangsung 50 menit. Berapa menit untuk 3 kelas?", "150 menit", "53 menit", "100 menit", "180 menit", "3 × 50 = 150 menit.", "Matematika"]
    },
    peneliti: {
      IV: ["Tinggi kecambah 3 cm pada hari Senin dan 11 cm pada hari Jumat. Berapa pertambahannya?", "8 cm", "7 cm", "9 cm", "14 cm", "11 - 3 = 8 cm.", "Matematika"],
      V: ["Alat untuk melihat benda yang sangat kecil, seperti sel, adalah...", "Mikroskop", "Teleskop", "Periskop", "Stetoskop", "Mikroskop memperbesar bayangan benda kecil.", "IPA"]
    },
    kepsek: {
      IV: ["Menanam pohon di halaman sekolah membuat udara segar karena pohon menghasilkan...", "Oksigen", "Asap", "Debu", "Karbon dioksida saja", "Saat fotosintesis, tumbuhan melepaskan oksigen.", "IPA"],
      V: ["Dana buku Rp500.000 sudah dipakai Rp325.000. Berapa sisanya?", "Rp175.000", "Rp125.000", "Rp275.000", "Rp825.000", "Rp500.000 - Rp325.000 = Rp175.000.", "Matematika"]
    },
    programmer: {
      IV: ["Bahan kabel yang mudah menghantarkan listrik adalah...", "Tembaga", "Karet", "Kayu kering", "Plastik", "Tembaga adalah konduktor listrik.", "IPA"],
      V: ["Saat komputer menyala, layar mengubah energi listrik terutama menjadi energi...", "Cahaya", "Kimia", "Pegas", "Angin", "Layar memancarkan cahaya sehingga gambar terlihat.", "IPA"]
    },
    robotika: {
      IV: ["Sebuah robot memiliki 4 roda. Berapa roda untuk 8 robot?", "32 roda", "12 roda", "24 roda", "36 roda", "8 × 4 = 32 roda.", "Matematika"],
      V: ["Motor pada robot mengubah energi listrik menjadi energi...", "Gerak", "Kimia", "Nuklir", "Pegas", "Motor berputar sehingga robot bergerak.", "IPA"]
    },
    ai: {
      IV: ["Kamera pada komputer bekerja mirip dengan indra...", "Penglihatan", "Penciuman", "Pengecap", "Peraba", "Kamera menangkap cahaya seperti mata.", "IPA"],
      V: ["Pada tubuh manusia, pusat untuk berpikir dan mengingat adalah...", "Otak", "Jantung", "Lambung", "Paru-paru", "Otak mengolah informasi dari seluruh indra.", "IPA"]
    },
    teknisi: {
      IV: ["Ada 5 meja, tiap meja memerlukan 3 meter kabel. Berapa panjang kabel seluruhnya?", "15 meter", "8 meter", "12 meter", "18 meter", "5 × 3 = 15 meter.", "Matematika"],
      V: ["Kabel listrik dibungkus karet atau plastik karena bahan itu...", "Tidak menghantarkan listrik", "Menambah arus listrik", "Mudah larut", "Mengeluarkan cahaya", "Karet dan plastik adalah isolator yang melindungi kita.", "IPA"]
    },
    animator: {
      IV: ["Animasi memakai 12 gambar setiap detik. Berapa gambar untuk 5 detik?", "60 gambar", "17 gambar", "50 gambar", "72 gambar", "12 × 5 = 60 gambar.", "Matematika"],
      V: ["Dari 48 gambar, sebanyak 29 sudah diwarnai. Berapa yang belum?", "19 gambar", "17 gambar", "21 gambar", "77 gambar", "48 - 29 = 19 gambar.", "Matematika"]
    },
    fotografer: {
      IV: ["Hewan yang aktif pada malam hari, seperti burung hantu, disebut...", "Nokturnal", "Diurnal", "Herbivora", "Ovovivipar", "Hewan nokturnal mencari makan saat malam.", "IPA"],
      V: ["Memotret mulai pukul 06.15 selama 45 menit. Selesai pukul...", "07.00", "06.50", "07.15", "06.45", "06.15 + 45 menit = 07.00.", "Matematika"]
    },
    musisi: {
      IV: ["Dalam satu birama ada 4 ketukan. Berapa ketukan dalam 12 birama?", "48 ketukan", "16 ketukan", "36 ketukan", "52 ketukan", "12 × 4 = 48 ketukan.", "Matematika"],
      V: ["Satu lagu berdurasi 4 menit. Berapa menit untuk menampilkan 7 lagu?", "28 menit", "11 menit", "24 menit", "32 menit", "7 × 4 = 28 menit.", "Matematika"]
    }
  };

  /* Menyusun soal kuis untuk titik ke-t (0-4) pada Peta Cita, sesuai kelas siswa ('IV' atau 'V') */
  window.soalTitik = (id, kelas, t) => {
    const satu = MISI[id][kelas], dua = MISI2[id][kelas], q = SOAL_PROFESI[id], p = PROFESI[id];
    // tiga profesi acak dari dunia lain sebagai pilihan yang salah
    const lain = Object.keys(PROFESI).filter(x => PROFESI[x].area !== p.area).sort(() => Math.random() - 0.5).slice(0, 3);
    if (t === 0) return [q.Tugas,
      [`Alat atau bahan yang dipakai ${p.nama} saat bekerja adalah...`, ALAT[id][0], ...lain.map(x => ALAT[x][0]), `${ALAT[id][0]} membantu pekerjaan ${p.nama}.`, 'Tugas'],
      [`Manakah pekerjaan sehari-hari ${p.nama}?`, p.tugas, ...lain.map(x => PROFESI[x].tugas), p.profil, 'Tugas']];
    if (t === 1) return [...satu.kuis.map(s => [...s, satu.mapel]), SOAL_CAMPUR[id][kelas]];
    if (t === 2) return dua.kuis.map(s => [...s, dua.mapel]);
    if (t === 3) return [q.Keterampilan, q.Pendidikan,
      [`Jalur sekolah yang cocok untuk menjadi ${p.nama} adalah...`, p.sekolah, ...lain.map(x => PROFESI[x].sekolah), `${p.nama}: ${p.sekolah}`, 'Pendidikan']];
    return [[...satu.latihan, satu.mapel], q.Tugas, [...dua.latihan, dua.mapel], q.Keterampilan, q.Pendidikan];
  };

  /* Data dari versi lama menyimpan penilaian "seru" sebagai angka, misalnya { nelayan: 3 }.
     Di sini diubah ke bentuk sekarang, { 'nelayan-1': ['IPA', 3] }, supaya rekap guru tetap terbaca. */
  window.rapikanProgres = (progres, kelas) => {
    const lama = (progres && progres.rasa) || {}, baru = {};
    Object.entries(lama).forEach(([id, v]) => {
      if (Array.isArray(v)) baru[id] = v;
      else if (MISI[id]) baru[id + '-1'] = [MISI[id][kelas === 'V' ? 'V' : 'IV'].mapel, Number(v)];
    });
    if (progres) progres.rasa = baru;
    return progres;
  };

  /* Alat kerja untuk permainan Cocokkan Alat: [nama alat, ikon] */
  window.ALAT = {
    nelayan: ['Jaring ikan', 'phishing'], penyuluh: ['Alat cek air tambak', 'water_ph'], kelautan: ['Botol sampel air laut', 'science'], konservasi: ['Bibit bakau', 'psychiatry'],
    dokter: ['Stetoskop', 'stethoscope'], perawat: ['Perban luka', 'healing'], dokterhewan: ['Vaksin ternak', 'vaccines'], apoteker: ['Botol obat dan resep', 'medication'],
    guru: ['Papan tulis kelas', 'co_present'], dosen: ['Bahan kuliah', 'auto_stories'], peneliti: ['Mikroskop', 'biotech'], kepsek: ['Rencana program sekolah', 'event_note'],
    programmer: ['Kode program', 'code_blocks'], robotika: ['Motor dan roda robot', 'precision_manufacturing'], ai: ['Kumpulan data latihan', 'database'], teknisi: ['Obeng dan kabel jaringan', 'build'],
    animator: ['Buku sketsa tokoh', 'draw'], fotografer: ['Kamera lensa panjang', 'photo_camera'], musisi: ['Gendang Beleq', 'music_note']
  };

  /* Narasumber Temu Profesi. Boleh diisi di sini atau lewat Halaman Guru.
     "bidang" mengikuti rancangan kegiatan pada proposal. */
  window.NARASUMBER = [
    { tahap: 'Temu Profesi Tahap I', bidang: 'Perikanan atau kelautan', nama: '', profesi: '', asal: '', waktu: '' },
    { tahap: 'Temu Profesi Tahap II', bidang: 'Bidang pekerjaan lain', nama: '', profesi: '', asal: '', waktu: '' }
  ];
})();
