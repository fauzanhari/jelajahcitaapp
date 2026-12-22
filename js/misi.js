/* MISI BELAJAR BERBASIS PROFESI
   Setiap profesi punya satu misi untuk kelas IV dan satu misi untuk kelas V.
   Urutan di layar: cerita -> tebakan -> rahasianya -> latihan -> coba sendiri -> kuis.

   m(mapel, topik, acuan, isi)
   isi.tebak  : [pertanyaan, jawaban benar, salah, salah]
   isi.latihan: [pertanyaan, jawaban benar, salah, salah, salah, penjelasan]
   isi.kuis   : dua soal, bentuknya sama dengan latihan */
(function () {
  const m = (mapel, topik, acuan, isi) => Object.assign({ mapel, topik, acuan }, isi);
  const IPAS4 = 'Buku IPAS Kelas IV, ', IPAS5 = 'Buku IPAS Kelas V, ', CPB = 'CP Fase B, ', CPC = 'CP Fase C, ';

  window.MISI = {
    nelayan: {
      IV: m('IPA', 'Musim di Indonesia', IPAS4 + 'Bab 4', {
        cerita: 'Bulan Januari, Pak Amir sudah tiga hari tidak melaut. Perahunya diikat kuat di pantai. Padahal bulan Agustus lalu ia berangkat hampir setiap hari.',
        tebak: ['Menurutmu, mengapa Pak Amir jarang melaut di bulan Januari?', 'Hujan dan ombaknya sering besar', 'Ikannya sedang libur', 'Lautnya menjadi tawar'],
        konsep: ['Angin yang bertiup di atas Indonesia berganti arah kira-kira setiap setengah tahun.', 'Sekitar Oktober sampai April, angin membawa banyak uap air. Turunlah hujan, dan ombak lebih sering tinggi.', 'Sekitar April sampai Oktober, angin yang datang lebih kering. Hujan jarang turun.'],
        istilah: 'Pak Amir menyebutnya "waktunya istirahat melaut". Di sekolah namanya musim hujan dan musim kemarau.',
        latihan: ['Pak Amir ingin menjemur ikan asin sampai kering. Bulan yang paling cocok adalah...', 'Agustus', 'Desember', 'Januari', 'Februari', 'Agustus termasuk musim kemarau, jadi panas mataharinya lebih sering.'],
        coba: 'Selama 5 hari, gambar cuaca pagi di buku: cerah, berawan, atau hujan. Tanyakan kepada nelayan di dekat rumah, apakah hari itu cocok untuk melaut.',
        guna: 'Nelayan yang paham musim bisa merencanakan kapan melaut, kapan memperbaiki jaring, dan kapan menjemur ikan.',
        kuis: [['Musim hujan di Indonesia umumnya berlangsung sekitar bulan...', 'Oktober sampai April', 'April sampai Oktober', 'Juni sampai Agustus', 'Mei sampai September', 'Pada bulan-bulan itu angin membawa banyak uap air.'],
          ['Pada musim hujan, pekerjaan yang masih aman dilakukan nelayan saat ombak tinggi adalah...', 'Memperbaiki jaring di rumah', 'Berlayar jauh ke tengah laut', 'Menyelam mencari kerang', 'Memancing di atas karang', 'Saat ombak tinggi, nelayan memakai waktunya untuk merawat alat.']] }),
      V: m('IPS', 'Kegiatan ekonomi', IPAS5 + 'Bab 2', {
        cerita: 'Subuh tadi Pak Amir menangkap 40 kg ikan. Pukul 07.00 Bu Ros membawanya ke pasar dengan motor. Siangnya, ikan itu sudah menjadi ikan bakar di rumahmu.',
        tebak: ['Berapa macam pekerjaan yang membuat ikan sampai ke piringmu?', 'Tiga: menghasilkan, mengantar, memakai', 'Satu: menangkap ikan saja', 'Tidak ada, ikan datang sendiri'],
        konsep: ['Pak Amir menghasilkan barang, yaitu ikan. Tanpa dia, tidak ada yang dijual.', 'Bu Ros membawa ikan dari pantai ke pembeli. Tanpa dia, ikan menumpuk lalu busuk.', 'Keluargamu membeli dan memakan ikan. Tanpa pembeli, Pak Amir tidak mendapat penghasilan.'],
        istilah: 'Di sekolah, tiga pekerjaan itu disebut produksi, distribusi, dan konsumsi.',
        latihan: ['Truk es membawa ikan dari Jerowaru ke Mataram. Kegiatan itu termasuk...', 'Distribusi', 'Produksi', 'Konsumsi', 'Menabung', 'Distribusi adalah menyalurkan barang dari penghasil ke pembeli.'],
        coba: 'Pilih satu benda di dapurmu. Cari tahu siapa yang membuatnya, siapa yang mengantarnya, dan siapa yang memakainya. Gambarkan jalurnya dengan panah.',
        guna: 'Nelayan yang paham kegiatan ekonomi bisa memilih menjual ikan segar, mengolahnya, atau mengirimnya ke kota.',
        kuis: [['Ibu Pak Amir mengolah ikan menjadi abon untuk dijual. Kegiatan itu termasuk...', 'Produksi', 'Distribusi', 'Konsumsi', 'Transportasi', 'Mengolah ikan menjadi abon berarti menghasilkan barang baru.'],
          ['Jika jalan ke pasar rusak berhari-hari, kegiatan yang pertama terganggu adalah...', 'Distribusi ikan', 'Produksi jaring', 'Konsumsi air laut', 'Musim ikan', 'Jalan rusak membuat ikan sulit diantar kepada pembeli.']] })
    },
    penyuluh: {
      IV: m('IPA', 'Fotosintesis', IPAS4 + 'Bab 1', {
        cerita: 'Bu Lina, penyuluh perikanan, melihat ikan di tambak lincah pada siang hari. Namun, menjelang subuh ikan-ikan itu naik ke permukaan dan membuka mulut seperti mencari udara.',
        tebak: ['Apa yang ada di tambak pada siang hari, tetapi berkurang saat malam?', 'Oksigen dari tumbuhan air', 'Garam dari laut', 'Lumpur di dasar tambak'],
        konsep: ['Di air tambak hidup tumbuhan yang sangat kecil dan berwarna hijau.', 'Saat ada cahaya matahari, tumbuhan itu "memasak" makanannya dari air dan karbon dioksida. Sisanya berupa oksigen, dan itulah yang dihirup ikan.', 'Saat malam tidak ada cahaya, jadi dapurnya tutup. Oksigen terus dipakai ikan, tetapi tidak ditambah.'],
        istilah: 'Memasak dengan cahaya matahari ini di sekolah disebut fotosintesis.',
        latihan: ['Tiga hari mendung tebal. Apa yang perlu diwaspadai Bu Lina?', 'Oksigen di tambak berkurang', 'Air tambak menjadi manis', 'Ikan berubah warna', 'Tambak menjadi lebih dalam', 'Tanpa cahaya yang cukup, tumbuhan air hanya menghasilkan sedikit oksigen.'],
        coba: 'Tutup sebagian daun di halaman dengan kertas gelap selama seminggu. Buka, lalu bandingkan warnanya dengan daun yang terkena cahaya.',
        guna: 'Penyuluh memakai pengetahuan ini untuk menentukan kapan petambak perlu menyalakan kincir air.',
        kuis: [['Bahan yang diperlukan tumbuhan untuk fotosintesis adalah air, cahaya, dan...', 'Karbon dioksida', 'Minyak goreng', 'Garam dapur', 'Pasir pantai', 'Tumbuhan memakai karbon dioksida dan air, dengan bantuan cahaya.'],
          ['Waktu yang tepat menyalakan kincir penambah oksigen adalah...', 'Malam sampai subuh', 'Siang saat terik', 'Hanya saat panen', 'Saat ikan tidur siang', 'Pada malam hari tumbuhan air tidak menghasilkan oksigen.']] }),
      V: m('IPA', 'Ekosistem', IPAS5 + 'Bab 3', {
        cerita: 'Dua tambak bersebelahan. Tambak pertama ikannya gemuk. Tambak kedua ikannya kurus dan sering mati. Bu Lina tidak langsung memeriksa ikannya. Ia justru memeriksa air, lumpur, dan tanamannya.',
        tebak: ['Mengapa Bu Lina memeriksa air dan lumpur dulu?', 'Ikan bergantung pada keadaan sekitarnya', 'Ikannya terlalu cepat berenang', 'Lumpur bisa dijual mahal'],
        konsep: ['Tambak itu seperti kampung kecil. Ada warganya yang hidup: ikan, udang, dan tumbuhan air.', 'Ada juga yang tidak hidup, tetapi dibutuhkan semua warga: air, cahaya, suhu, dan lumpur.', 'Kalau satu bagian rusak, misalnya airnya kotor, semua warga ikut terganggu.'],
        istilah: 'Di sekolah, kampung seperti ini disebut ekosistem. Yang hidup disebut biotik, yang tidak hidup disebut abiotik.',
        latihan: ['Di tambak ada udang, suhu air, lumpur, dan cahaya. Yang termasuk biotik adalah...', 'Udang', 'Suhu air', 'Lumpur', 'Cahaya', 'Udang adalah makhluk hidup, jadi termasuk komponen biotik.'],
        coba: 'Pilih satu petak kecil di halaman sekolah. Buat dua daftar: yang hidup dan yang tidak hidup. Pikirkan apa yang terjadi bila petak itu tidak pernah kena air.',
        guna: 'Penyuluh yang paham ekosistem bisa menemukan penyebab masalah, bukan hanya mengganti ikan yang mati.',
        kuis: [['Contoh komponen abiotik di tambak adalah...', 'Suhu air', 'Ikan bandeng', 'Rumput laut', 'Udang kecil', 'Suhu air bukan makhluk hidup, tetapi memengaruhi makhluk hidup.'],
          ['Sisa pakan menumpuk dan membusuk di dasar tambak. Akibatnya bagi ikan adalah...', 'Air kotor dan ikan mudah sakit', 'Ikan tumbuh dua kali lebih cepat', 'Tambak menjadi ekosistem hutan', 'Cahaya matahari bertambah', 'Perubahan air memengaruhi semua makhluk hidup di tambak.']] })
    },
    kelautan: {
      IV: m('Bahasa Inggris', 'Sea animals', CPB + 'kosakata sehari-hari', {
        cerita: 'Kapal riset kedatangan ilmuwan dari Australia. Ia menunjuk ke air dan berseru, "Look! A turtle!" Ahli kelautan kita, Kak Sinta, langsung mengambil kamera.',
        tebak: ['Hewan apa yang ditunjuk ilmuwan itu?', 'Penyu', 'Paus', 'Kepiting'],
        konsep: ['Fish = ikan. Turtle = penyu. Crab = kepiting. Whale = paus.', 'Untuk menceritakan warnanya, Kak Sinta berkata, "The fish is blue." Artinya, ikan itu berwarna biru.', 'Untuk menghitungnya: one turtle, two turtles, three turtles. Kalau lebih dari satu, tambahkan huruf s.'],
        istilah: 'Ilmuwan dari banyak negara memakai bahasa Inggris supaya bisa bekerja sama.',
        latihan: ['Kak Sinta melihat dua kepiting merah. Kalimat yang tepat adalah...', 'Two red crabs', 'One red crab', 'Two blue whales', 'Red two fish', 'Two = dua, red = merah, crabs = kepiting lebih dari satu.'],
        coba: 'Gambar tiga hewan laut. Tulis nama dan warnanya dalam bahasa Inggris, lalu tunjukkan kepada temanmu tanpa menyebut artinya.',
        guna: 'Dengan bahasa Inggris, ahli kelautan bisa membaca penelitian dan bekerja dengan ilmuwan negara lain.',
        kuis: [['"The whale is big." Arti kalimat itu adalah...', 'Paus itu besar', 'Penyu itu kecil', 'Ikan itu biru', 'Kepiting itu cepat', 'Whale = paus, big = besar.'],
          ['Bahasa Inggris dari "tiga penyu" adalah...', 'Three turtles', 'Three crabs', 'Two turtles', 'Tree turtle', 'Three = tiga. Tree artinya pohon, jadi hati-hati menulisnya.']] }),
      V: m('IPA', 'Siklus air', IPAS5 + 'Bab 4', {
        cerita: 'Kak Sinta meneteskan air laut ke lidahnya. Asin! Lalu ia menampung air hujan yang turun di atas kapal. Ternyata tawar. Padahal air hujan itu juga berasal dari laut.',
        tebak: ['Ke mana perginya garam air laut itu?', 'Tertinggal di laut', 'Dimakan awan', 'Terbang bersama angin'],
        konsep: ['Matahari memanaskan laut. Airnya naik menjadi uap, tetapi garamnya tidak ikut menguap.', 'Di atas yang dingin, uap berubah menjadi titik-titik air dan berkumpul menjadi awan.', 'Titik air makin berat, lalu jatuh sebagai hujan. Air mengalir lewat sungai dan tanah, lalu kembali ke laut.'],
        istilah: 'Di sekolah, perjalanan air ini disebut siklus air. Tahapnya: penguapan, pengembunan, lalu hujan.',
        latihan: ['Kaca jendela kapal yang dingin menjadi basah oleh titik air. Peristiwa itu mirip dengan...', 'Pengembunan uap menjadi awan', 'Penguapan air laut', 'Air sungai mengalir ke laut', 'Garam mengendap di dasar', 'Uap air yang terkena benda dingin berubah menjadi titik air.'],
        coba: 'Tuang air hangat ke mangkuk dengan bantuan orang dewasa, lalu tutup dengan piring dingin. Tunggu 10 menit dan lihat bagian bawah piringnya.',
        guna: 'Ahli kelautan memakai siklus air untuk memahami cuaca dan persediaan air bersih di pulau kecil.',
        kuis: [['Tahap siklus air yang membutuhkan panas matahari paling banyak adalah...', 'Penguapan', 'Pengembunan', 'Turunnya hujan', 'Aliran sungai', 'Panas matahari mengubah air menjadi uap.'],
          ['Jika hutan di hulu habis ditebang, air hujan akan...', 'Langsung mengalir dan bisa banjir', 'Lebih banyak tersimpan di tanah', 'Berubah menjadi air asin', 'Berhenti turun selamanya', 'Akar pohon membantu air meresap ke dalam tanah.']] })
    },
    konservasi: {
      IV: m('IPA', 'Keanekaragaman hayati', IPAS4 + 'Bab 5', {
        cerita: 'Pak Jaya menyelam di dua tempat. Di tempat pertama ada penyu, ikan badut, bintang laut, dan karang warna-warni. Di tempat kedua hanya ada satu jenis ikan dan karang yang patah.',
        tebak: ['Tempat mana yang lebih sehat?', 'Tempat yang penghuninya beragam', 'Tempat yang penghuninya satu jenis', 'Keduanya sama saja'],
        konsep: ['Makin banyak jenis makhluk hidup di suatu tempat, makin kuat tempat itu bertahan.', 'Setiap jenis punya tugas. Karang menjadi rumah ikan, bakau menjaga pantai, penyu memakan ubur-ubur.', 'Kalau satu jenis hilang, tugasnya kosong dan yang lain ikut kesulitan.'],
        istilah: 'Di sekolah, banyaknya jenis hewan dan tumbuhan disebut keanekaragaman hayati.',
        latihan: ['Tindakan yang menjaga keanekaragaman di laut adalah...', 'Menangkap ikan dengan pancing', 'Menangkap ikan dengan bom', 'Mengambil karang untuk hiasan', 'Menjual telur penyu', 'Pancing tidak merusak rumah ikan lain.'],
        coba: 'Hitung berapa jenis tumbuhan yang ada di halaman sekolahmu dalam 10 menit. Bandingkan hasilmu dengan kelompok lain.',
        guna: 'Petugas konservasi menghitung jenis makhluk hidup untuk mengetahui apakah laut kita sehat.',
        kuis: [['Terumbu karang penting karena menjadi...', 'Tempat tinggal banyak ikan', 'Bahan bakar perahu', 'Tempat membuang jangkar', 'Penghasil air tawar', 'Banyak ikan berlindung dan mencari makan di terumbu karang.'],
          ['Apa akibatnya bila hanya tersisa satu jenis ikan di suatu perairan?', 'Laut itu mudah terganggu', 'Laut itu makin kuat', 'Karang tumbuh lebih cepat', 'Nelayan makin banyak pilihan', 'Tempat yang tidak beragam lebih mudah rusak.']] }),
      V: m('IPA', 'Rantai makanan', IPAS5 + 'Bab 3', {
        cerita: 'Di suatu teluk, ikan pemangsa besar habis ditangkap. Beberapa bulan kemudian, ikan kecil pemakan rumput laut bertambah sangat banyak. Tidak lama, rumput lautnya ikut habis.',
        tebak: ['Mengapa rumput laut ikut habis?', 'Ikan pemakannya terlalu banyak', 'Rumput lautnya pindah', 'Ikan besar memakannya'],
        konsep: ['Di laut, makhluk hidup saling makan seperti mata rantai: rumput laut, ikan kecil, lalu ikan besar.', 'Rumput laut membuat makanannya sendiri. Hewan harus memakan makhluk hidup lain.', 'Kalau satu mata rantai putus, mata rantai lain ikut berubah.'],
        istilah: 'Di sekolah, urutan makan dan dimakan ini disebut rantai makanan. Rumput laut adalah produsen, hewan adalah konsumen.',
        latihan: ['Urutan rantai makanan yang tepat adalah...', 'Rumput laut → ikan kecil → ikan besar', 'Ikan besar → rumput laut → ikan kecil', 'Ikan kecil → ikan besar → rumput laut', 'Ikan besar → ikan kecil → rumput laut', 'Rantai makanan dimulai dari produsen. Tanda panah berarti dimakan oleh.'],
        coba: 'Bermainlah bertiga: satu orang menjadi rumput laut, satu ikan kecil, satu ikan besar. Ceritakan apa yang terjadi bila salah satunya keluar dari permainan.',
        guna: 'Petugas konservasi melindungi satu jenis hewan karena tahu banyak makhluk lain bergantung kepadanya.',
        kuis: [['Makhluk hidup yang membuat makanannya sendiri disebut...', 'Produsen', 'Konsumen', 'Pemangsa', 'Pengurai', 'Tumbuhan membuat makanannya melalui fotosintesis.'],
          ['Jika ikan kecil habis, yang pertama kekurangan makanan adalah...', 'Ikan besar', 'Rumput laut', 'Air laut', 'Matahari', 'Ikan besar memakan ikan kecil.']] })
    },
    dokter: {
      IV: m('PJOK', 'Kebersihan diri', CPB + 'pola hidup sehat', {
        cerita: 'Dalam satu minggu, delapan anak dari kelas yang sama sakit perut. Dokter Rani tidak hanya memberi obat. Ia bertanya, "Sebelum jajan tadi, siapa yang mencuci tangan?" Semua diam.',
        tebak: ['Mengapa Dokter Rani bertanya soal cuci tangan?', 'Kuman bisa masuk lewat tangan', 'Tangan basah membuat kenyang', 'Sabun rasanya enak'],
        konsep: ['Kuman sangat kecil. Ia menempel di meja, uang, bola, lalu pindah ke tanganmu.', 'Saat kamu makan tanpa mencuci tangan, kuman ikut masuk ke perut.', 'Air saja belum cukup. Sabun membantu melepaskan kuman, terutama di sela jari dan kuku.'],
        istilah: 'Di sekolah, kebiasaan ini termasuk pola hidup bersih dan sehat.',
        latihan: ['Kapan waktu yang paling penting untuk mencuci tangan?', 'Sebelum makan dan setelah dari toilet', 'Hanya ketika tangan terlihat kotor', 'Setelah selesai menonton televisi', 'Sebelum memakai sepatu', 'Kuman tetap ada walaupun tangan terlihat bersih.'],
        coba: 'Cuci tangan memakai sabun sambil menghitung pelan sampai 20. Pastikan punggung tangan, sela jari, dan kuku ikut tergosok.',
        guna: 'Dokter lebih senang mencegah penyakit daripada mengobatinya. Kebiasaan kecilmu adalah langkah pertamanya.',
        kuis: [['Mengapa mencuci tangan perlu memakai sabun?', 'Sabun melepaskan kuman dari kulit', 'Sabun membuat tangan lebih besar', 'Sabun mengganti rasa lapar', 'Sabun membuat air lebih dingin', 'Air saja tidak cukup untuk melepaskan kuman.'],
          ['Temanmu bersin. Kebiasaan yang mencegah penularan adalah...', 'Menutup mulut dengan siku', 'Bersin ke arah teman', 'Menutup mulut lalu bersalaman', 'Menahan bersin seharian', 'Menutup dengan siku membuat kuman tidak menempel di telapak tangan.']] }),
      V: m('PJOK', 'Makanan bergizi seimbang', CPC + 'pola hidup sehat', {
        cerita: 'Andi datang ke Dokter Rani karena sering lemas saat upacara. Ternyata sarapannya setiap hari hanya mi instan dan teh manis. "Perutmu kenyang, tetapi tubuhmu masih lapar," kata dokter.',
        tebak: ['Apa maksud ucapan Dokter Rani?', 'Makanannya kurang beragam', 'Andi harus makan lebih cepat', 'Andi tidak boleh sarapan'],
        konsep: ['Nasi, jagung, dan ubi memberi tenaga untuk belajar dan bermain.', 'Ikan, telur, tahu, dan tempe membangun otot dan memperbaiki tubuh.', 'Sayur dan buah menjaga tubuh supaya tidak mudah sakit. Air putih membantu semuanya bekerja.'],
        istilah: 'Di sekolah, isi piring yang lengkap disebut gizi seimbang: karbohidrat, protein, vitamin, dan mineral.',
        latihan: ['Sarapan yang paling lengkap untuk Andi adalah...', 'Nasi, ikan, sayur bening, pisang', 'Mi instan, nasi, teh manis', 'Roti, permen, minuman bersoda', 'Kerupuk, nasi, kecap', 'Ada sumber tenaga, protein, sayur, dan buah.'],
        coba: 'Gambar isi piring makan malammu. Beri tanda untuk sumber tenaga, protein, sayur, dan buah. Bagian mana yang belum ada?',
        guna: 'Dokter perlu tahu gizi supaya bisa menemukan penyebab sakit, bukan hanya menghilangkan rasa sakitnya.',
        kuis: [['Ikan dan tempe terutama berguna untuk...', 'Membangun dan memperbaiki tubuh', 'Memberi warna pada kulit', 'Mengganti waktu tidur', 'Menghilangkan rasa haus', 'Ikan dan tempe adalah sumber protein.'],
          ['Bahan makanan dari sekitar pantai yang kaya protein adalah...', 'Ikan', 'Singkong', 'Garam', 'Kelapa muda', 'Ikan adalah sumber protein yang mudah ditemukan di daerah pesisir.']] })
    },
    perawat: {
      IV: m('Matematika', 'Diagram batang', CPB + 'analisis data', {
        cerita: 'Perawat Dewi mencatat pasien puskesmas: Senin 8 orang, Selasa 5 orang, Rabu 12 orang, Kamis 7 orang. Kepala puskesmas bertanya, "Hari apa kita butuh perawat tambahan?"',
        tebak: ['Bagaimana cara tercepat menunjukkan jawabannya?', 'Menggambar batang tinggi dan pendek', 'Menulis cerita yang panjang', 'Menghafal semua nama pasien'],
        konsep: ['Setiap hari dibuatkan satu batang. Makin banyak pasien, makin tinggi batangnya.', 'Mata kita cepat menemukan batang yang paling tinggi: Rabu.', 'Untuk mengetahui selisih, kurangkan tinggi dua batang. Rabu dan Selasa berselisih 12 - 5 = 7 pasien.'],
        istilah: 'Di sekolah, gambar ini disebut diagram batang. Gunanya membaca data dengan cepat.',
        latihan: ['Berapa jumlah pasien hari Senin sampai Kamis?', '32 orang', '25 orang', '30 orang', '37 orang', '8 + 5 + 12 + 7 = 32 orang.'],
        coba: 'Tanyakan kepada 10 teman, olahraga apa yang paling mereka sukai. Buat diagram batangnya di buku berpetak, satu kotak untuk satu orang.',
        guna: 'Perawat memakai data untuk mengatur jadwal jaga dan menyiapkan obat.',
        kuis: [['Pada diagram pasien, batang paling pendek menunjukkan hari dengan...', 'Pasien paling sedikit', 'Pasien paling banyak', 'Perawat paling tinggi', 'Obat paling mahal', 'Tinggi batang menunjukkan banyaknya pasien.'],
          ['Senin ada 8 pasien dan Rabu ada 12 pasien. Berapa selisihnya?', '4 pasien', '3 pasien', '5 pasien', '20 pasien', '12 - 8 = 4 pasien.']] }),
      V: m('Matematika', 'Durasi waktu', CPC + 'pengukuran', {
        cerita: 'Infus Pak Darma dipasang pukul 09.45 dan harus diganti setelah 2 jam 30 menit. Perawat Dewi menulis pengingat di papan. Salah hitung sedikit saja, infusnya bisa kosong.',
        tebak: ['Pukul berapa infus itu harus diganti?', 'Pukul 12.15', 'Pukul 11.75', 'Pukul 11.45'],
        konsep: ['Tambahkan jamnya dulu: 09.45 + 2 jam = 11.45.', 'Lalu tambahkan menitnya: 45 + 30 = 75 menit.', 'Satu jam hanya 60 menit. Jadi 75 menit = 1 jam 15 menit, dan hasilnya pukul 12.15.'],
        istilah: 'Di sekolah, lama waktu dari mulai sampai selesai disebut durasi.',
        latihan: ['Perawat Dewi mulai berjaga pukul 07.20 dan selesai pukul 14.00. Berapa lama ia berjaga?', '6 jam 40 menit', '7 jam 20 menit', '6 jam 20 menit', '7 jam 40 menit', 'Dari 07.20 ke 14.00: 6 jam menjadi 13.20, lalu ditambah 40 menit.'],
        coba: 'Catat pukul berapa kamu tidur dan bangun selama 3 hari. Hitung lama tidurmu setiap malam.',
        guna: 'Ketepatan waktu perawat menjaga keselamatan pasien.',
        kuis: [['Pasien diperiksa pukul 10.50 dan harus diperiksa lagi 35 menit kemudian. Pukul berapa?', '11.25', '11.15', '10.85', '11.35', '50 + 35 = 85 menit = 1 jam 25 menit, jadi 11.25.'],
          ['Berapa menit dalam 2 jam 15 menit?', '135 menit', '215 menit', '120 menit', '145 menit', '2 × 60 = 120, lalu 120 + 15 = 135 menit.']] })
    },
    dokterhewan: {
      IV: m('Matematika', 'Satuan berat', CPB + 'pengukuran', {
        cerita: 'Drh. Bayu menimbang anak kambing: 9 kg. Untuk vitamin, ia menimbang bubuknya: 9 g. Angkanya sama-sama 9, tetapi yang satu harus digendong, yang satu muat di ujung sendok.',
        tebak: ['Mengapa berat keduanya sangat berbeda?', 'Satuannya berbeda', 'Timbangannya rusak', 'Kambingnya sedang tidur'],
        konsep: ['Kilogram (kg) dipakai untuk benda berat: kambing, sapi, karung pakan.', 'Gram (g) dipakai untuk benda ringan: bubuk vitamin, benih, sendok.', '1 kg sama dengan 1.000 g. Jadi setengah kilogram adalah 500 g.'],
        istilah: 'Di sekolah, kg dan g disebut satuan baku berat, karena ukurannya sama di mana pun.',
        latihan: ['Drh. Bayu membeli 2 kg pakan. Berapa gram pakan itu?', '2.000 g', '200 g', '20 g', '2.500 g', '1 kg = 1.000 g, jadi 2 kg = 2.000 g.'],
        coba: 'Cari tiga kemasan di dapur. Baca beratnya, lalu urutkan dari yang paling ringan. Perhatikan satuannya!',
        guna: 'Dokter hewan yang teliti membaca satuan tidak akan salah memberi takaran.',
        kuis: [['Satuan yang tepat untuk berat seekor sapi adalah...', 'Kilogram', 'Gram', 'Sentimeter', 'Liter', 'Sapi sangat berat, jadi memakai kilogram.'],
          ['Berat anak kucing 800 g. Berapa gram lagi agar beratnya 1 kg?', '200 g', '100 g', '300 g', '20 g', '1 kg = 1.000 g, dan 1.000 - 800 = 200 g.']] }),
      V: m('Bahasa Inggris', 'Describing animals', CPC + 'mendeskripsikan', {
        cerita: 'Seorang turis berlari ke klinik sambil menggendong kucing. "Please help! My cat is sick. He can\'t walk." Drh. Bayu mengangguk dan berkata, "Don\'t worry. I can help."',
        tebak: ['Apa masalah kucing itu?', 'Sakit dan tidak bisa berjalan', 'Lapar dan ingin makan', 'Hilang di pantai'],
        konsep: ['Sick = sakit. Healthy = sehat. Hungry = lapar. Tired = lelah.', 'Can = bisa. Can\'t = tidak bisa. "It can run" artinya ia bisa berlari.', 'Untuk bertanya, Drh. Bayu berkata, "How old is your cat?" Artinya, berapa umur kucingmu?'],
        istilah: 'Di sekolah, menceritakan keadaan hewan seperti ini disebut describing atau mendeskripsikan.',
        latihan: ['Seekor burung sayapnya terluka. Kalimat yang tepat adalah...', 'The bird can\'t fly', 'The bird can fly', 'The bird is a fish', 'The bird is hungry', 'Can\'t fly artinya tidak bisa terbang.'],
        coba: 'Pilih satu hewan di rumah atau di sekitarmu. Ceritakan dengan tiga kalimat: "This is a... It is... It can..."',
        guna: 'Lombok sering didatangi turis. Dokter hewan yang bisa berbahasa Inggris dapat menolong lebih banyak hewan.',
        kuis: [['"How old is your dog?" Jawaban yang cocok adalah...', 'He is two years old', 'He is brown', 'He can swim', 'He is my dog', 'How old menanyakan umur.'],
          ['Lawan kata dari "sick" adalah...', 'Healthy', 'Hungry', 'Tired', 'Small', 'Sick = sakit, healthy = sehat.']] })
    },
    apoteker: {
      IV: m('Matematika', 'Pecahan senilai', CPB + 'bilangan', {
        cerita: 'Resep menulis setengah tablet. Asisten baru bingung karena tablet itu sudah punya garis menjadi 4 bagian. "Berapa potong yang harus diambil?" tanyanya kepada apoteker, Bu Nisa.',
        tebak: ['Berapa potong yang sama dengan setengah tablet?', '2 potong dari 4', '1 potong dari 4', '3 potong dari 4'],
        konsep: ['Bayangkan tablet itu dipotong 4 sama besar. Setengahnya adalah 2 potong.', 'Jadi 1/2 sama banyaknya dengan 2/4. Potongannya lebih banyak, tetapi jumlahnya tetap.', 'Caranya: kalikan atas dan bawah dengan angka yang sama. 1/2 × 2/2 = 2/4.'],
        istilah: 'Di sekolah, pecahan yang nilainya sama ini disebut pecahan senilai.',
        latihan: ['Pecahan yang senilai dengan 1/3 adalah...', '2/6', '1/6', '2/3', '3/6', '1/3 × 2/2 = 2/6.'],
        coba: 'Lipat selembar kertas menjadi dua, lalu warnai setengahnya. Lipat lagi menjadi empat. Berapa bagian yang berwarna sekarang?',
        guna: 'Apoteker yang paham pecahan menyiapkan takaran dengan tepat. Ingat, obat hanya boleh diminum sesuai petunjuk orang dewasa dan dokter.',
        kuis: [['Setengah botol sirup sama banyaknya dengan...', '4/8 botol', '1/4 botol', '3/4 botol', '2/8 botol', '4 adalah setengah dari 8, jadi 4/8 = 1/2.'],
          ['Manakah yang lebih banyak, 1/2 atau 1/4 sendok?', '1/2 sendok', '1/4 sendok', 'Sama banyak', 'Tidak bisa dibandingkan', 'Benda yang dibagi 2 potongannya lebih besar daripada dibagi 4.']] }),
      V: m('Matematika', 'KPK', CPC + 'bilangan', {
        cerita: 'Truk obat batuk datang setiap 4 hari. Truk vitamin datang setiap 6 hari. Hari ini keduanya datang bersamaan dan gudang Bu Nisa penuh sesak. Ia ingin bersiap untuk kejadian berikutnya.',
        tebak: ['Berapa hari lagi keduanya datang bersamaan?', '12 hari lagi', '10 hari lagi', '24 hari lagi'],
        konsep: ['Tulis jadwal truk pertama: hari ke-4, 8, 12, 16, 20, 24.', 'Tulis jadwal truk kedua: hari ke-6, 12, 18, 24.', 'Hari yang sama dan paling cepat adalah hari ke-12.'],
        istilah: 'Di sekolah, angka 12 ini disebut KPK, singkatan dari kelipatan persekutuan terkecil.',
        latihan: ['Lampu merah menyala setiap 3 detik dan lampu biru setiap 5 detik. Keduanya menyala bersama setiap...', '15 detik', '8 detik', '30 detik', '10 detik', 'Kelipatan 3: 3, 6, 9, 12, 15. Kelipatan 5: 5, 10, 15. KPK-nya 15.'],
        coba: 'Bersama teman, satu orang bertepuk setiap hitungan ke-2 dan satu orang setiap hitungan ke-3. Pada hitungan berapa kalian bertepuk bersama?',
        guna: 'Apoteker memakai cara ini untuk mengatur jadwal kiriman agar gudang tidak penuh.',
        kuis: [['KPK dari 6 dan 8 adalah...', '24', '14', '48', '12', 'Kelipatan 6: 6, 12, 18, 24. Kelipatan 8: 8, 16, 24.'],
          ['Bu Nisa memeriksa kulkas obat setiap 2 hari dan rak obat setiap 5 hari. Keduanya diperiksa bersama setiap...', '10 hari', '7 hari', '5 hari', '20 hari', 'KPK dari 2 dan 5 adalah 10.']] })
    },
    guru: {
      IV: m('Bahasa Indonesia', 'Ide pokok', CPB + 'membaca', {
        cerita: 'Pak Guru Hadi membacakan cerita panjang tentang penyu. Lalu ia bertanya, "Kalau ibumu di rumah hanya punya waktu 5 detik, apa yang akan kamu ceritakan?"',
        tebak: ['Bagian mana yang perlu diceritakan?', 'Inti ceritanya', 'Semua kalimatnya', 'Kalimat paling panjang'],
        konsep: ['Setiap paragraf punya satu hal utama yang dibicarakan. Kalimat lain hanya menjelaskan hal itu.', 'Cara menemukannya: tanyakan, "Paragraf ini sebenarnya membahas apa?"', 'Intinya sering ada di kalimat pertama, tetapi bisa juga di akhir.'],
        istilah: 'Di sekolah, inti paragraf ini disebut ide pokok.',
        latihan: ['"Penyu perlu dilindungi. Telurnya sering diambil. Pantainya kotor oleh sampah." Ide pokoknya adalah...', 'Penyu perlu dilindungi', 'Telur penyu sering diambil', 'Pantai kotor oleh sampah', 'Penyu suka sampah', 'Dua kalimat lain menjelaskan mengapa penyu perlu dilindungi.'],
        coba: 'Mintalah seseorang bercerita tentang harinya selama 1 menit. Ulangi ceritanya hanya dengan satu kalimat.',
        guna: 'Guru yang pandai menemukan ide pokok bisa menjelaskan hal sulit dengan singkat dan jelas.',
        kuis: [['Kalimat penjelas berguna untuk...', 'Menerangkan ide pokok', 'Mengganti judul cerita', 'Membuat cerita salah', 'Mengakhiri buku', 'Kalimat penjelas memberi keterangan tentang ide pokok.'],
          ['"Bu Rina guru yang sabar. Ia menjelaskan berulang kali. Ia tidak pernah marah." Ide pokoknya adalah...', 'Bu Rina guru yang sabar', 'Bu Rina menjelaskan sekali', 'Bu Rina sering marah', 'Bu Rina suka mengulang', 'Kalimat lain adalah bukti kesabaran Bu Rina.']] }),
      V: m('Bahasa Indonesia', 'Kalimat majemuk', CPC + 'menulis', {
        cerita: 'Di buku tugas Sari tertulis: "Aku belajar. Aku ingin menjadi guru." Pak Hadi tersenyum. "Dua kalimat ini berteman. Coba sambungkan supaya pembaca tahu hubungannya."',
        tebak: ['Kata apa yang paling cocok menyambungkannya?', 'Karena', 'Tetapi', 'Atau'],
        konsep: ['"Aku belajar karena aku ingin menjadi guru." Sekarang pembaca tahu alasannya.', 'Kata "karena" menunjukkan sebab, "tetapi" menunjukkan hal yang berlawanan.', '"Sehingga" menunjukkan akibat, "ketika" menunjukkan waktu.'],
        istilah: 'Di sekolah, kata penyambung disebut konjungsi. Kalimat gabungannya disebut kalimat majemuk.',
        latihan: ['Hujan turun deras, ... Pak Hadi tetap datang mengajar.', 'tetapi', 'karena', 'sehingga', 'atau', 'Hujan deras dan tetap datang adalah dua hal yang berlawanan.'],
        coba: 'Tulis dua kalimat tentang cita-citamu. Gabungkan dengan "karena", lalu coba lagi dengan "sehingga". Apakah artinya berubah?',
        guna: 'Guru menulis penjelasan setiap hari. Kata sambung yang tepat membuat siswa cepat mengerti.',
        kuis: [['Rina rajin berlatih ... ia lancar membaca.', 'sehingga', 'tetapi', 'atau', 'meskipun', 'Lancar membaca adalah akibat dari rajin berlatih.'],
          ['Kalimat yang menunjukkan sebab adalah...', 'Ia terlambat karena bannya bocor', 'Ia terlambat tetapi tetap semangat', 'Ia datang ketika bel berbunyi', 'Ia ingin teh atau susu', 'Kata "karena" menunjukkan sebab.']] })
    },
    dosen: {
      IV: m('IPS', 'Membaca peta', IPAS4 + 'Bab 3', {
        cerita: 'Bu Maya, dosen dari Mataram, akan mengajak mahasiswanya ke Desa Wakan. Tidak ada yang tahu jalannya. Ia lalu membuka selembar kertas penuh warna dan simbol.',
        tebak: ['Bagaimana Bu Maya tahu mana laut dan mana daratan?', 'Dari warna pada peta', 'Dari tebal kertasnya', 'Dari bau kertasnya'],
        konsep: ['Peta adalah gambar suatu tempat dari atas yang dikecilkan. Biru biasanya berarti laut atau perairan.', 'Tanda panah berhuruf U menunjukkan arah utara.', 'Simbol punya arti, misalnya garis merah untuk jalan. Artinya ditulis di kotak keterangan.'],
        istilah: 'Di sekolah, kotak keterangan disebut legenda, dan penunjuk arah disebut mata angin.',
        latihan: ['Bu Maya ingin tahu arti gambar segitiga di peta. Ia harus melihat...', 'Legenda', 'Judul peta', 'Mata angin', 'Tepi kertas', 'Legenda menjelaskan arti setiap simbol.'],
        coba: 'Gambar peta dari rumahmu ke sekolah. Beri arah utara, tiga simbol, dan legendanya. Mintalah temanmu membacanya.',
        guna: 'Dosen dan peneliti memakai peta untuk merencanakan perjalanan dan mempelajari suatu daerah.',
        kuis: [['Jika kamu menghadap ke utara, di sebelah kananmu adalah arah...', 'Timur', 'Barat', 'Selatan', 'Barat laut', 'Urutannya searah jarum jam: utara, timur, selatan, barat.'],
          ['Warna biru pada peta biasanya menunjukkan...', 'Laut atau perairan', 'Gunung berapi', 'Hutan lebat', 'Jalan raya', 'Biru dipakai untuk laut, danau, dan sungai.']] }),
      V: m('IPS', 'Letak Indonesia', IPAS5 + 'Bab 1', {
        cerita: 'Mahasiswa dari Jepang bertanya kepada Bu Maya, "Di negara saya ada salju. Mengapa Lombok panas sepanjang tahun?" Bu Maya mengambil bola dunia dan menunjuk garis di tengahnya.',
        tebak: ['Garis apa yang ditunjuk Bu Maya?', 'Garis khatulistiwa', 'Garis pantai', 'Garis kereta api'],
        konsep: ['Khatulistiwa adalah garis khayal yang melingkari tengah Bumi. Indonesia dilewatinya.', 'Daerah di dekat garis ini mendapat sinar matahari hampir tegak sepanjang tahun, jadi selalu hangat.', 'Karena hangat dan banyak hujan, hutan dan laut kita sangat kaya.'],
        istilah: 'Di sekolah, iklim seperti ini disebut iklim tropis. Indonesia juga negara maritim karena lautnya luas.',
        latihan: ['Indonesia terletak di antara dua benua, yaitu...', 'Asia dan Australia', 'Asia dan Eropa', 'Afrika dan Amerika', 'Australia dan Antartika', 'Indonesia juga diapit Samudra Hindia dan Samudra Pasifik.'],
        coba: 'Sinari bola dengan senter. Bandingkan terang di bagian tengah dan di bagian ujungnya. Bagian mana yang lebih terang?',
        guna: 'Dosen menjelaskan letak negara kita supaya mahasiswa paham mengapa laut dan pertaniannya kaya.',
        kuis: [['Indonesia beriklim tropis karena...', 'Dilewati garis khatulistiwa', 'Dekat dengan kutub utara', 'Dikelilingi gurun pasir', 'Memiliki banyak gunung salju', 'Daerah khatulistiwa mendapat sinar matahari sepanjang tahun.'],
          ['Indonesia disebut negara maritim karena...', 'Wilayah lautnya sangat luas', 'Penduduknya sangat banyak', 'Sawahnya ada di setiap pulau', 'Hujannya turun setiap hari', 'Sebagian besar wilayah Indonesia berupa laut.']] })
    },
    peneliti: {
      IV: m('IPA', 'Gaya gesek', IPAS4 + 'Bab 2', {
        cerita: 'Kak Rizal menggelindingkan mobil mainan di tiga tempat: lantai keramik, karpet, dan pasir. Ia mendorongnya sama kuat, tetapi mobil itu berhenti di jarak yang berbeda.',
        tebak: ['Di mana mobil itu berhenti paling cepat?', 'Di pasir', 'Di lantai keramik', 'Semuanya sama'],
        konsep: ['Permukaan yang bersentuhan saling menahan. Makin kasar, makin kuat menahannya.', 'Pasir kasar, jadi mobil cepat berhenti. Keramik licin, jadi mobil meluncur jauh.', 'Tahanan ini kadang mengganggu, kadang menolong. Tanpanya, sandalmu akan terpeleset terus.'],
        istilah: 'Di sekolah, tahanan antara dua permukaan ini disebut gaya gesek.',
        latihan: ['Sol sepatu olahraga dibuat bergerigi supaya...', 'Tidak mudah terpeleset', 'Terlihat lebih mahal', 'Lebih cepat kering', 'Lebih mudah dilempar', 'Permukaan kasar memperbesar gaya gesek.'],
        coba: 'Gelindingkan kelereng di lantai dan di atas kain. Ukur jaraknya dengan penggaris, ulangi 3 kali, lalu catat.',
        guna: 'Peneliti menguji hal kecil seperti ini untuk membuat ban, sepatu, dan rem yang aman.',
        kuis: [['Agar perahu mudah didorong di pasir, nelayan menaruh kayu bulat di bawahnya. Tujuannya...', 'Memperkecil gaya gesek', 'Memperbesar gaya gesek', 'Menambah berat perahu', 'Mengganti arah angin', 'Kayu bulat menggelinding, jadi tahanannya lebih kecil.'],
          ['Permukaan yang gaya geseknya paling kecil adalah...', 'Lantai keramik basah', 'Jalan berbatu', 'Karpet tebal', 'Pasir kering', 'Permukaan licin hanya sedikit menahan.']] }),
      V: m('Matematika', 'Tabel frekuensi', CPC + 'analisis data', {
        cerita: 'Kak Rizal menanam 10 kecambah. Setelah seminggu, tingginya 6, 8, 7, 8, 8, 7, 6, 8, 9, dan 8 cm. Seorang wartawan bertanya, "Jadi, kebanyakan kecambahnya setinggi apa?"',
        tebak: ['Tinggi berapa yang paling banyak muncul?', '8 cm', '9 cm, yang paling tinggi', '6 cm, yang paling pendek'],
        konsep: ['Angka yang berserakan sulit dibaca. Kak Rizal membuat tabel: tinggi di kiri, banyaknya di kanan.', 'Tinggi 6 cm ada 2, tinggi 7 cm ada 2, tinggi 8 cm ada 5, dan tinggi 9 cm ada 1.', 'Jumlahkan untuk memeriksa: 2 + 2 + 5 + 1 = 10. Cocok, tidak ada data yang tertinggal!'],
        istilah: 'Di sekolah, banyaknya kemunculan disebut frekuensi. Tabelnya disebut tabel frekuensi.',
        latihan: ['Data ukuran sandal: 34, 35, 34, 36, 34, 35. Frekuensi ukuran 34 adalah...', '3', '34', '2', '6', 'Ukuran 34 muncul tiga kali.'],
        coba: 'Tanyakan ukuran sandal 10 temanmu. Catat di tabel frekuensi. Jumlahkan frekuensinya, apakah hasilnya 10?',
        guna: 'Peneliti merapikan data dulu sebelum membuat kesimpulan, supaya tidak hanya menebak.',
        kuis: [['Data hasil panen: 4, 5, 4, 6, 4 kg. Angka yang paling sering muncul adalah...', '4 kg', '5 kg', '6 kg', '23 kg', 'Angka 4 muncul tiga kali.'],
          ['Tabel mencatat 3 ikan merah, 6 ikan biru, dan 1 ikan kuning. Banyak data seluruhnya adalah...', '10', '6', '3', '9', '3 + 6 + 1 = 10.']] })
    },
    kepsek: {
      IV: m('Pendidikan Pancasila', 'Aturan, hak, dan kewajiban', CPB + 'warga sekolah', {
        cerita: 'Pagi ini Bu Kepala Sekolah menerima dua laporan. Kelas IV tidak mendapat giliran lapangan. Kelas IV juga lupa membersihkan lapangan minggu lalu. Beliau memanggil ketua kelasnya.',
        tebak: ['Apa yang akan dibicarakan Bu Kepala Sekolah?', 'Hak dan kewajiban kelas IV', 'Harga lapangan sekolah', 'Warna seragam baru'],
        konsep: ['Memakai lapangan adalah sesuatu yang boleh kalian terima.', 'Membersihkannya adalah sesuatu yang harus kalian lakukan.', 'Keduanya berpasangan. Kalau semua hanya mau memakai, lapangan akan rusak dan tidak ada yang bisa bermain.'],
        istilah: 'Di sekolah, yang boleh diterima disebut hak. Yang harus dilakukan disebut kewajiban.',
        latihan: ['Contoh kewajiban siswa di sekolah adalah...', 'Menjaga kebersihan kelas', 'Mendapat pelajaran', 'Memakai perpustakaan', 'Mendapat nilai rapor', 'Menjaga kebersihan harus dilakukan, yang lain adalah hak.'],
        coba: 'Buat dua kolom di buku: hakku di rumah dan kewajibanku di rumah. Isi masing-masing tiga hal, lalu bicarakan dengan orang tuamu.',
        guna: 'Kepala sekolah menjaga supaya setiap warga sekolah mendapat haknya dan menjalankan kewajibannya.',
        kuis: [['Mendapat pelajaran dari guru adalah contoh...', 'Hak siswa', 'Kewajiban siswa', 'Hukuman siswa', 'Tugas orang tua', 'Setiap siswa berhak mendapat pelajaran.'],
          ['Apa akibatnya jika aturan antre di kantin tidak dipatuhi?', 'Teman yang datang dulu dirugikan', 'Makanan menjadi lebih enak', 'Kantin menjadi lebih luas', 'Semua mendapat giliran pertama', 'Aturan dibuat supaya semua diperlakukan adil.']] }),
      V: m('Pendidikan Pancasila', 'Musyawarah', CPC + 'Pancasila', {
        cerita: 'Dana sekolah hanya cukup untuk satu hal: memperbaiki perpustakaan atau membeli bola. Setengah siswa memilih buku, setengah lagi memilih bola. Bu Kepala Sekolah tidak langsung memutuskan.',
        tebak: ['Apa yang sebaiknya beliau lakukan?', 'Mengajak semua berunding', 'Memilih yang paling keras berteriak', 'Membatalkan semuanya'],
        konsep: ['Semua pihak diberi kesempatan bicara dan menyampaikan alasannya.', 'Pendapat yang berbeda didengarkan, bukan ditertawakan.', 'Hasilnya dijalankan bersama, termasuk oleh yang usulnya tidak terpilih.'],
        istilah: 'Di sekolah, berunding untuk mencapai kesepakatan disebut musyawarah. Ini wujud sila keempat Pancasila.',
        latihan: ['Usulmu tidak terpilih dalam musyawarah kelas. Sikap yang tepat adalah...', 'Menerima dan ikut menjalankan', 'Tidak mau bekerja sama', 'Mengajak teman menolak', 'Marah kepada ketua kelas', 'Hasil musyawarah adalah kesepakatan bersama.'],
        coba: 'Bersama keluarga, musyawarahkan satu hal kecil, misalnya kegiatan hari Minggu. Pastikan semua orang sempat bicara.',
        guna: 'Kepala sekolah memimpin banyak orang. Musyawarah membuat keputusannya dipercaya.',
        kuis: [['Musyawarah merupakan pengamalan Pancasila sila ke...', 'Empat', 'Satu', 'Dua', 'Lima', 'Sila keempat berisi kerakyatan dan permusyawaratan.'],
          ['Saat teman menyampaikan pendapat yang berbeda, kita sebaiknya...', 'Mendengarkan sampai selesai', 'Memotong pembicaraannya', 'Meninggalkan ruangan', 'Menertawakan idenya', 'Menghargai pendapat adalah kunci musyawarah.']] })
    },
    programmer: {
      IV: m('Matematika', 'Pola bilangan', CPB + 'aljabar', {
        cerita: 'Kak Yoga membuat game lompat. Rintangan muncul pada detik ke-3, 6, 9, dan 12. Ia tidak mau mengetik satu per satu sampai detik ke-300. Ia mencari aturannya.',
        tebak: ['Pada detik berapa rintangan berikutnya muncul?', 'Detik ke-15', 'Detik ke-13', 'Detik ke-18'],
        konsep: ['Lihat jaraknya: dari 3 ke 6 bertambah 3, dari 6 ke 9 juga bertambah 3.', 'Aturannya "tambah 3". Cukup satu perintah, komputer mengulanginya sendiri.', 'Pola juga bisa mengecil, misalnya nyawa pemain 20, 15, 10, 5. Aturannya "kurang 5".'],
        istilah: 'Di sekolah, urutan yang punya aturan seperti ini disebut pola bilangan.',
        latihan: ['Skor bertambah: 5, 10, 15, 20, ... Skor berikutnya adalah...', '25', '21', '30', '24', 'Aturannya tambah 5.'],
        coba: 'Buat pola dengan benda di sekitarmu, misalnya batu, daun, batu, daun. Mintalah temanmu menebak benda ke-9.',
        guna: 'Programmer mencari pola supaya pekerjaan yang panjang bisa selesai dengan perintah pendek.',
        kuis: [['Nyawa pemain: 40, 34, 28, 22, ... Angka berikutnya adalah...', '16', '18', '20', '12', 'Aturannya kurang 6, jadi 22 - 6 = 16.'],
          ['Pola warna lampu game: merah, biru, biru, merah, biru, biru. Lampu ke-7 berwarna...', 'Merah', 'Biru', 'Hijau', 'Kuning', 'Pola berulang setiap 3 lampu, jadi lampu ke-7 sama dengan lampu ke-1.']] }),
      V: m('Matematika', 'Letak pada petak', CPC + 'geometri', {
        cerita: 'Karakter game Kak Yoga harus menemukan harta karun. Di layar ada petak-petak seperti papan catur. Kolomnya A sampai E, barisnya 1 sampai 5. Hartanya ada di C4.',
        tebak: ['Apa arti C4?', 'Kolom C dan baris 4', 'Harta nomor empat', 'Empat langkah ke atas'],
        konsep: ['Huruf menunjukkan kolom, dibaca ke samping. Angka menunjukkan baris, dibaca ke atas.', 'Kalau karakter ada di A4, ia perlu 2 langkah ke kanan untuk sampai ke C4.', 'Dengan cara ini, komputer tahu letak setiap benda dengan tepat.'],
        istilah: 'Di sekolah, cara ini dipakai untuk menentukan lokasi pada peta berpetak.',
        latihan: ['Karakter berada di B2, lalu bergerak 3 kolom ke kanan. Sekarang ia berada di...', 'E2', 'B5', 'D2', 'E5', 'Dari B ke kanan 3 kolom: C, D, E. Barisnya tetap 2.'],
        coba: 'Gambar petak 5 × 5 di buku. Sembunyikan "harta" di satu petak, lalu beri temanmu petunjuk langkah dari A1.',
        guna: 'Programmer game, pembuat peta, dan pilot memakai petak untuk menentukan letak.',
        kuis: [['Harta ada di D5 dan karakter di D1. Karakter harus bergerak...', '4 baris ke atas', '4 kolom ke kanan', '5 baris ke atas', '1 kolom ke kiri', 'Kolomnya sama, barisnya dari 1 ke 5, jadi 4 baris.'],
          ['Karakter bergerak dari A1, 2 kolom ke kanan, lalu 3 baris ke atas. Ia tiba di...', 'C4', 'C3', 'B4', 'D3', 'A ke kanan 2 menjadi C. Baris 1 ditambah 3 menjadi 4.']] })
    },
    robotika: {
      IV: m('IPA', 'Perubahan energi', IPAS4 + 'Bab 1', {
        cerita: 'Robot buatan Kak Wira bisa berjalan, menyalakan lampu, dan berbunyi "bip". Padahal ia hanya diberi satu benda kecil: baterai.',
        tebak: ['Bagaimana satu baterai bisa menghasilkan tiga hal itu?', 'Energinya berubah bentuk', 'Di dalamnya ada tiga baterai', 'Robotnya makan nasi'],
        konsep: ['Energi tidak hilang, ia hanya berganti baju.', 'Baterai menyimpan energi, lalu mengubahnya menjadi listrik.', 'Di motor, listrik menjadi gerak. Di lampu menjadi cahaya. Di pengeras suara menjadi bunyi.'],
        istilah: 'Di sekolah, pergantian ini disebut perubahan bentuk energi.',
        latihan: ['Kipas angin mengubah energi listrik terutama menjadi energi...', 'Gerak', 'Cahaya', 'Kimia', 'Bunyi musik', 'Baling-baling kipas berputar karena listrik diubah menjadi gerak.'],
        coba: 'Cari 5 alat listrik di rumah. Tulis energi listriknya berubah menjadi apa: gerak, cahaya, panas, atau bunyi.',
        guna: 'Ahli robotika memilih bagian robot berdasarkan energi yang ingin dihasilkan.',
        kuis: [['Setrika mengubah energi listrik terutama menjadi energi...', 'Panas', 'Bunyi', 'Gerak', 'Kimia', 'Panas setrika merapikan pakaian.'],
          ['Robot kehabisan baterai lalu berhenti. Penyebabnya adalah...', 'Tidak ada energi yang diubah', 'Rodanya terlalu bulat', 'Robotnya sudah besar', 'Lampunya terlalu terang', 'Robot memerlukan energi untuk bergerak.']] }),
      V: m('Matematika', 'Besar sudut', CPC + 'pengukuran', {
        cerita: 'Kak Wira memberi perintah "belok kanan" kepada robot pengantar obat. Robot itu berputar terlalu sedikit dan menabrak tembok. Ia lupa memberi tahu seberapa jauh harus berbelok.',
        tebak: ['Perintah apa yang lebih jelas untuk robot?', 'Belok 90 derajat', 'Belok sedikit lagi', 'Belok yang benar'],
        konsep: ['Seberapa jauh kita berputar bisa diukur dengan derajat. Satu putaran penuh adalah 360°.', 'Belok seperti sudut buku adalah 90°. Berbalik arah adalah 180°.', 'Kurang dari 90° terlihat lancip. Lebih dari 90° terlihat lebih terbuka.'],
        istilah: 'Di sekolah namanya sudut lancip, sudut siku-siku (90°), dan sudut tumpul. Alat ukurnya busur derajat.',
        latihan: ['Robot berputar 90°, lalu 90° lagi ke arah yang sama. Sekarang robot...', 'Berbalik arah', 'Kembali menghadap semula', 'Belok seperempat putaran', 'Tidak berubah arah', '90° + 90° = 180°, yaitu setengah putaran.'],
        coba: 'Berdirilah menghadap papan tulis. Mintalah temanmu memberi perintah 90°, 180°, atau 270°. Tebak kamu akan menghadap ke mana!',
        guna: 'Lengan robot, kemudi kapal, dan pintu otomatis semuanya memakai sudut.',
        kuis: [['Sudut 60° termasuk sudut...', 'Lancip', 'Siku-siku', 'Tumpul', 'Lurus', 'Sudut lancip besarnya kurang dari 90°.'],
          ['Agar kembali ke arah semula setelah berputar 270°, robot harus berputar lagi sebesar...', '90°', '180°', '60°', '270°', 'Satu putaran 360°, jadi 360 - 270 = 90°.']] })
    },
    ai: {
      IV: m('Matematika', 'Ciri bangun datar', CPB + 'geometri', {
        cerita: 'Kak Nadia melatih komputer mengenali rambu di pelabuhan. Komputer tidak tahu apa itu segitiga. Kak Nadia harus memberitahu cirinya, seperti menjelaskan kepada teman yang matanya tertutup.',
        tebak: ['Ciri apa yang paling tepat untuk segitiga?', 'Punya 3 sisi dan 3 sudut', 'Warnanya merah', 'Ukurannya besar'],
        konsep: ['Warna dan ukuran bisa berubah, tetapi jumlah sisi tidak. Jadi, sisi adalah ciri yang bisa dipercaya.', 'Segitiga: 3 sisi, 3 sudut. Segiempat: 4 sisi, 4 sudut.', 'Persegi adalah segiempat yang semua sisinya sama panjang dan semua sudutnya siku-siku.'],
        istilah: 'Di sekolah, bentuk seperti ini disebut bangun datar.',
        latihan: ['"Bangun ini punya 4 sisi sama panjang dan 4 sudut siku-siku." Bangun itu adalah...', 'Persegi', 'Segitiga', 'Lingkaran', 'Segi lima', 'Semua sisi sama dan sudut siku-siku adalah ciri persegi.'],
        coba: 'Pilih satu benda di kelas. Jelaskan bentuknya hanya dengan jumlah sisi dan sudut. Bisakah temanmu menebaknya?',
        guna: 'Ahli AI harus pandai memilih ciri yang tepat supaya komputer tidak salah mengenali.',
        kuis: [['Rambu berbentuk segi enam memiliki sisi sebanyak...', '6', '4', '5', '8', 'Segi enam mempunyai 6 sisi dan 6 sudut.'],
          ['Bangun yang tidak memiliki sudut adalah...', 'Lingkaran', 'Persegi', 'Segitiga', 'Persegi panjang', 'Lingkaran tidak memiliki sudut.']] }),
      V: m('Matematika', 'Kemungkinan', CPC + 'peluang', {
        cerita: 'Komputer Kak Nadia melihat awan gelap dan berkata, "Kemungkinan besar akan hujan." Ternyata benar. Temannya heran, "Apakah komputer bisa meramal?"',
        tebak: ['Dari mana komputer mendapat jawabannya?', 'Dari data hari-hari sebelumnya', 'Dari bola kristal', 'Dari menebak asal'],
        konsep: ['Dari 10 hari yang awannya gelap, 8 hari turun hujan. Jadi hujan lebih mungkin daripada tidak.', 'Bayangkan kotak berisi 7 kelereng biru dan 3 merah. Tanpa melihat, yang lebih mungkin terambil adalah biru.', 'Lebih mungkin bukan berarti pasti. Kelereng merah tetap bisa terambil.'],
        istilah: 'Di sekolah, membandingkan mana yang lebih mungkin terjadi termasuk pelajaran peluang.',
        latihan: ['Kotak berisi 2 bola hijau, 5 bola kuning, dan 1 bola hitam. Yang paling mungkin terambil adalah...', 'Bola kuning', 'Bola hijau', 'Bola hitam', 'Semuanya sama', 'Bola kuning paling banyak jumlahnya.'],
        coba: 'Lempar koin 20 kali dan catat hasilnya. Apakah jumlah gambar dan angkanya hampir sama?',
        guna: 'AI bekerja dengan kemungkinan. Karena itu, jawabannya tetap harus diperiksa manusia.',
        kuis: [['Komputer benar menebak 9 dari 10 gambar. Tebakan berikutnya...', 'Kemungkinan besar benar', 'Pasti selalu benar', 'Pasti salah', 'Tidak mungkin benar', 'Sering benar tidak berarti selalu benar.'],
          ['Roda putar punya 8 bagian: 6 merah dan 2 putih. Jarum lebih mungkin berhenti di...', 'Merah', 'Putih', 'Sama mungkinnya', 'Di luar roda', 'Bagian merah lebih banyak daripada putih.']] })
    },
    teknisi: {
      IV: m('IPA', 'Gaya magnet', IPAS4 + 'Bab 2', {
        cerita: 'Sekrup sekecil biji padi jatuh ke dalam komputer. Jari Bang Dedi tidak muat. Ia mengambil obeng, mendekatkan ujungnya, dan... klik! Sekrup itu menempel sendiri.',
        tebak: ['Apa rahasia obeng Bang Dedi?', 'Ujungnya bersifat magnet', 'Ujungnya diberi lem', 'Obengnya sangat tajam'],
        konsep: ['Magnet bisa menarik benda dari besi, baja, atau nikel tanpa menyentuhnya.', 'Kayu, plastik, kertas, dan aluminium tidak ditarik magnet.', 'Magnet punya dua kutub. Kutub berbeda saling menarik, kutub sama saling menolak.'],
        istilah: 'Di sekolah, tarikan dan tolakan ini disebut gaya magnet. Kutubnya utara dan selatan.',
        latihan: ['Benda yang bisa diambil dengan obeng magnet adalah...', 'Paku besi', 'Tutup botol plastik', 'Potongan kertas', 'Karet gelang', 'Magnet menarik benda dari besi.'],
        coba: 'Pinjam magnet dari hiasan kulkas. Uji 10 benda di rumah, lalu buat dua daftar: ditarik dan tidak ditarik. Jauhkan magnet dari ponsel dan komputer.',
        guna: 'Teknisi memakai magnet untuk pekerjaan kecil, dan tahu kapan magnet harus dijauhkan dari alat elektronik.',
        kuis: [['Kutub utara magnet didekatkan ke kutub utara magnet lain. Yang terjadi adalah...', 'Saling menolak', 'Saling menarik', 'Menjadi satu', 'Tidak terjadi apa-apa', 'Kutub yang sama saling menolak.'],
          ['Alat yang jarumnya memakai magnet untuk menunjukkan arah adalah...', 'Kompas', 'Termometer', 'Penggaris', 'Timbangan', 'Jarum kompas adalah magnet yang menunjuk arah utara dan selatan.']] }),
      V: m('Bahasa Indonesia', 'Teks prosedur', CPC + 'menulis', {
        cerita: 'Bang Dedi harus pulang, padahal sekolah perlu memasang komputer baru. Ia menulis di kertas: "Sambungkan kabel. Tekan tombol. Taruh di meja." Guru mengikutinya, tetapi komputernya jatuh.',
        tebak: ['Apa yang salah dari tulisan Bang Dedi?', 'Urutan langkahnya terbalik', 'Tulisannya terlalu rapi', 'Kertasnya terlalu kecil'],
        konsep: ['Petunjuk harus berurutan: taruh di meja, sambungkan kabel, baru tekan tombol.', 'Setiap langkah memakai kata perintah: taruh, sambungkan, tekan.', 'Supaya lengkap, tulis juga tujuannya dan alat yang diperlukan.'],
        istilah: 'Di sekolah, tulisan yang berisi langkah-langkah ini disebut teks prosedur.',
        latihan: ['Bagian teks prosedur yang ditulis sebelum langkah-langkah adalah...', 'Alat dan bahan', 'Pesan penutup', 'Nama tokoh', 'Akhir cerita', 'Pembaca perlu menyiapkan alat dan bahan lebih dahulu.'],
        coba: 'Tulis cara membuat minuman kesukaanmu dalam 5 langkah. Mintalah orang lain mengikutinya persis. Apakah berhasil?',
        guna: 'Petunjuk yang jelas dari teknisi membuat orang lain bisa bekerja dengan aman.',
        kuis: [['Kalimat yang cocok untuk teks prosedur adalah...', 'Sambungkan kabel ke listrik', 'Kabel itu berwarna hitam', 'Aku suka kabel baru', 'Pada suatu hari ada kabel', 'Teks prosedur memakai kalimat perintah.'],
          ['Kata yang menunjukkan urutan langkah adalah...', 'Pertama, kemudian, terakhir', 'Indah, besar, merah', 'Dia, mereka, kami', 'Tetapi, atau, meskipun', 'Kata urutan membantu pembaca mengikuti langkah.']] })
    },
    animator: {
      IV: m('Bahasa Indonesia', 'Unsur cerita', CPB + 'teks narasi', {
        cerita: 'Mbak Tia ingin membuat kartun tentang anak penyu. Sebelum menggambar, ia menulis tiga hal di kertas: siapa, di mana, dan apa masalahnya.',
        tebak: ['Mengapa Mbak Tia tidak langsung menggambar?', 'Cerita perlu dirancang dulu', 'Pensilnya hilang', 'Penyu sulit diajak bicara'],
        konsep: ['Siapa: Momo, anak penyu yang penakut.', 'Di mana dan kapan: di pantai, pada malam bulan purnama.', 'Masalahnya: Momo harus sampai ke laut, tetapi ia tersesat karena lampu jalan. Penyelesaiannya membuat penonton lega.'],
        istilah: 'Di sekolah, siapa disebut tokoh, di mana dan kapan disebut latar, urutan kejadian disebut alur.',
        latihan: ['"Pagi hari di dermaga yang ramai." Bagian cerita itu adalah...', 'Latar', 'Tokoh', 'Judul', 'Pesan', 'Latar menunjukkan tempat dan waktu.'],
        coba: 'Buat cerita 4 gambar tentang hewan di sekitarmu: perkenalan, masalah, usaha, dan penyelesaian.',
        guna: 'Gambar yang bagus menarik mata, tetapi cerita yang baik membuat orang terus menonton.',
        kuis: [['Pada kartun Mbak Tia, Momo adalah...', 'Tokoh', 'Latar', 'Alur', 'Penonton', 'Tokoh adalah pelaku dalam cerita.'],
          ['Bagian cerita saat Momo berhasil sampai ke laut disebut...', 'Penyelesaian', 'Perkenalan', 'Latar waktu', 'Judul cerita', 'Penyelesaian adalah saat masalah tokoh berakhir.']] }),
      V: m('IPA', 'Cahaya dan bayangan', IPAS5 + 'Bab 7', {
        cerita: 'Tokoh kartun Mbak Tia terlihat melayang, padahal ia sedang berdiri di tanah. Temannya berbisik, "Bayangannya belum kamu gambar." Setelah ditambah bayangan, tokoh itu tampak nyata.',
        tebak: ['Kalau matahari di sebelah kanan, bayangannya di mana?', 'Di sebelah kiri', 'Di sebelah kanan', 'Di atas kepala'],
        konsep: ['Cahaya berjalan lurus. Kalau ada benda yang menghalangi, di belakangnya terbentuk daerah gelap.', 'Saat matahari rendah, bayangan panjang. Saat matahari tepat di atas, bayangan pendek.', 'Kaca bening tidak membuat bayangan gelap karena cahaya bisa menembusnya.'],
        istilah: 'Di sekolah, daerah gelap itu disebut bayangan. Terjadinya karena cahaya merambat lurus.',
        latihan: ['Mbak Tia menggambar adegan pukul 12 siang. Bayangan tokohnya harus...', 'Pendek di dekat kaki', 'Panjang sekali ke samping', 'Lebih besar dari rumah', 'Berada di langit', 'Tengah hari matahari berada hampir di atas kepala.'],
        coba: 'Ukur bayangan sebuah tongkat pada pagi, siang, dan sore. Kapan paling panjang? Jangan melihat langsung ke matahari.',
        guna: 'Pelukis animasi memakai ilmu cahaya supaya gambar datar terlihat nyata.',
        kuis: [['Benda yang membentuk bayangan paling gelap adalah...', 'Papan kayu', 'Kaca bening', 'Plastik bening', 'Air jernih', 'Kayu tidak dapat ditembus cahaya.'],
          ['Bayangan terjadi karena cahaya...', 'Merambat lurus', 'Bisa berbelok sendiri', 'Memiliki berat', 'Berasal dari benda gelap', 'Cahaya tidak bisa membelok di balik benda yang menghalangi.']] })
    },
    fotografer: {
      IV: m('IPS', 'Bentang alam', IPAS4 + 'Bab 3', {
        cerita: 'Bang Fikri ingin memotret tiga satwa: penyu, burung hutan, dan monyet gunung. Ia tidak membawa semua alatnya sekaligus. Ia bertanya dulu, "Satwa ini tinggal di mana?"',
        tebak: ['Mengapa tempatnya perlu diketahui dulu?', 'Setiap tempat berbeda keadaannya', 'Kamera hanya bisa di pantai', 'Satwa suka berpindah negara'],
        konsep: ['Pantai: rendah, berpasir, dan dekat laut. Di sinilah penyu bertelur.', 'Gunung: tinggi dan makin ke atas makin dingin. Bang Fikri butuh jaket.', 'Dataran rendah: datar, cocok untuk sawah dan permukiman.'],
        istilah: 'Di sekolah, bentuk permukaan bumi ini disebut bentang alam.',
        latihan: ['Gunung yang menjadi ciri bentang alam Pulau Lombok adalah...', 'Gunung Rinjani', 'Gunung Merapi', 'Gunung Bromo', 'Gunung Semeru', 'Gunung Rinjani berada di Pulau Lombok.'],
        coba: 'Gambar pemandangan di sekitar rumahmu. Beri nama bentang alamnya dan tulis pekerjaan apa yang cocok di sana.',
        guna: 'Fotografer yang paham bentang alam tahu kapan, di mana, dan alat apa yang harus dibawa.',
        kuis: [['Pekerjaan yang paling cocok dengan bentang alam pantai adalah...', 'Nelayan', 'Petani teh', 'Penambang gunung', 'Pemerah susu', 'Penduduk pantai memanfaatkan hasil laut.'],
          ['Suhu udara di puncak gunung dibandingkan dengan pantai umumnya...', 'Lebih dingin', 'Lebih panas', 'Selalu sama', 'Tidak bisa diukur', 'Makin tinggi suatu tempat, udaranya makin dingin.']] }),
      V: m('Seni Budaya', 'Garis, warna, dan ruang', CPC + 'seni rupa', {
        cerita: 'Dua foto burung yang sama. Foto pertama biasa saja. Foto kedua membuat orang berhenti dan berkata, "Wah!" Burungnya sama, kameranya sama. Bedanya hanya cara mengambilnya.',
        tebak: ['Apa yang dilakukan Bang Fikri pada foto kedua?', 'Mengatur letak dan warnanya', 'Membeli burung yang mahal', 'Menekan tombol lebih keras'],
        konsep: ['Garis: ranting dan pantai bisa menuntun mata penonton ke arah burung.', 'Warna: burung merah di depan daun hijau tampak lebih menonjol.', 'Ruang: benda yang dekat terlihat besar, yang jauh terlihat kecil. Foto jadi terasa dalam.'],
        istilah: 'Di sekolah, garis, warna, bentuk, dan ruang disebut unsur seni rupa.',
        latihan: ['Agar perahu kuning terlihat paling menonjol, latar yang tepat adalah...', 'Laut biru', 'Pasir kuning', 'Bunga kuning', 'Tembok kuning', 'Warna yang berbeda membuat benda utama menonjol.'],
        coba: 'Buat bingkai dari jari tanganmu. Lihat satu benda dari depan, bawah, dan samping. Gambar sudut pandang yang paling menarik.',
        guna: 'Unsur seni membuat foto satwa mampu mengajak orang peduli pada alam.',
        kuis: [['Dalam gambar, gunung yang jauh digambar lebih kecil untuk menunjukkan...', 'Ruang atau kedalaman', 'Gunungnya rusak', 'Warna yang salah', 'Garis yang tebal', 'Ukuran kecil memberi kesan jauh.'],
          ['Unsur seni yang membuat mata mengikuti arah tertentu adalah...', 'Garis', 'Suara', 'Aroma', 'Berat', 'Garis dapat menuntun mata penonton.']] })
    },
    musisi: {
      IV: m('Seni Budaya', 'Irama dan budaya daerah', IPAS4 + 'Bab 7 dan CP Seni Musik', {
        cerita: 'Dari ujung jalan terdengar "dug, dug, tak... dug, dug, tak". Orang-orang keluar rumah. Rombongan Gendang Beleq datang mengiringi pengantin. Tanpa sadar, kakimu ikut bergoyang.',
        tebak: ['Mengapa kakimu bisa ikut bergoyang?', 'Bunyinya berulang teratur', 'Jalannya bergetar', 'Gendangnya terlalu berat'],
        konsep: ['Bunyi "dug, dug, tak" berulang dengan jarak yang sama. Tubuhmu bisa menebak kapan bunyi berikutnya.', 'Bunyi panjang, pendek, kuat, dan lemah disusun menjadi pola.', 'Dalam bahasa Sasak, beleq berarti besar. Musik ini warisan yang menyatukan warga.'],
        istilah: 'Di sekolah, pola bunyi yang berulang disebut irama atau ritme. Musik daerah termasuk kearifan lokal.',
        latihan: ['Pola: dug, dug, tak, dug, dug, ... Bunyi berikutnya adalah...', 'tak', 'dug', 'ting', 'diam selamanya', 'Polanya dua kali dug lalu satu kali tak.'],
        coba: 'Buat pola dari tepuk tangan dan hentakan kaki. Ulangi 4 kali tanpa berhenti, lalu ajak temanmu mengikutinya.',
        guna: 'Musisi yang memahami irama daerah bisa mengenalkan budaya Lombok ke tempat lain.',
        kuis: [['Gendang Beleq berasal dari budaya suku...', 'Sasak', 'Jawa', 'Batak', 'Asmat', 'Gendang Beleq adalah musik tradisional suku Sasak di Lombok.'],
          ['Cara terbaik menjaga musik daerah adalah...', 'Mempelajari dan memainkannya', 'Menyimpannya di gudang', 'Melarang orang lain melihat', 'Menunggu orang lain melestarikan', 'Budaya tetap hidup jika terus dipelajari.']] }),
      V: m('IPA', 'Bunyi', IPAS5 + 'Bab 8', {
        cerita: 'Bang Raka menaburkan beras di atas gendang, lalu memukulnya. Berasnya melompat-lompat! Saat bunyi berhenti, berasnya ikut diam.',
        tebak: ['Mengapa berasnya melompat?', 'Kulit gendangnya bergetar', 'Berasnya takut', 'Ada angin kencang'],
        konsep: ['Setiap bunyi berasal dari benda yang bergetar. Getarannya berpindah lewat udara sampai ke telingamu.', 'Bunyi bisa lewat udara, air, dan benda padat, tetapi tidak bisa lewat ruang hampa.', 'Dinding keras memantulkan bunyi. Kain dan busa meredamnya, jadi studio musik dilapisi busa.'],
        istilah: 'Di sekolah, benda yang bergetar disebut sumber bunyi. Yang dilewati bunyi disebut medium.',
        latihan: ['Bang Raka ingin studionya tidak berisik ke tetangga. Dinding sebaiknya dilapisi...', 'Busa dan kain tebal', 'Keramik licin', 'Kaca bening', 'Lembaran besi', 'Bahan lunak meredam bunyi.'],
        coba: 'Tempelkan telinga ke meja, lalu ketuk pelan ujung meja yang lain. Bandingkan dengan mendengarnya lewat udara. Mana yang lebih jelas?',
        guna: 'Musisi memakai ilmu bunyi untuk menyetel alat musik dan memilih tempat tampil.',
        kuis: [['Bunyi terjadi karena ada benda yang...', 'Bergetar', 'Membeku', 'Bercahaya', 'Menguap', 'Getaran merambat sampai ke telinga.'],
          ['Suaramu terdengar kembali ketika berteriak di depan tebing karena bunyi...', 'Dipantulkan', 'Diredam', 'Menghilang', 'Membeku', 'Tebing yang keras memantulkan bunyi.']] })
    }
  };
})();
