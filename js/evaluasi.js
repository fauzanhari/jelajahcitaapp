/* MODUL EVALUASI: tes awal, tes akhir, kehadiran, observasi, dan narasumber.
   Aspek tes mengikuti Bab 3.4 proposal:
   (A) jenis profesi, (K) tugas dan keterampilan, (B) hubungan pendidikan dan cita-cita.
   (C) ketertarikan belajar berupa angket, dilaporkan terpisah dari skor pengetahuan. */
(function () {
  'use strict';
  // PIN halaman guru. Hanya pembatas agar siswa tidak iseng membuka, bukan pengaman data.
  const PIN = '2026';
  const KUNCI = 'jelajahCita.evaluasi.v2'; // v2: susunan soal berbeda dari versi pertama

  // [pertanyaan, jawaban benar, salah, salah, salah]
  const A = [
    ['Siapa yang bertugas melindungi penyu dan terumbu karang?', 'Petugas Konservasi Laut', 'Apoteker', 'Programmer', 'Pelukis Animasi'],
    ['Siapa yang membimbing petambak agar ikannya sehat?', 'Penyuluh Perikanan', 'Dosen', 'Perawat', 'Teknisi Komputer'],
    ['Siapa yang menyiapkan obat sesuai resep dan menjelaskan aturan minumnya?', 'Apoteker', 'Kepala Sekolah', 'Fotografer', 'Nelayan'],
    ['Hewan peliharaan yang sakit sebaiknya diperiksa oleh...', 'Dokter Hewan', 'Ahli Kelautan', 'Guru', 'Musisi'],
    ['Komputer sekolah rusak. Siapa yang bisa memperbaikinya?', 'Teknisi Komputer', 'Apoteker', 'Fotografer Satwa', 'Dosen'],
    ['Siapa yang membuat gambar menjadi film kartun yang bergerak?', 'Pelukis Animasi', 'Perawat', 'Nelayan', 'Peneliti']
  ];
  const K = [
    ['Apa pekerjaan utama seorang nelayan?', 'Menangkap ikan di laut', 'Menanam padi di sawah', 'Menjahit baju', 'Mengatur lalu lintas'],
    ['Apa tugas seorang peneliti?', 'Melakukan percobaan', 'Memasak di restoran', 'Mengemudikan kapal', 'Menjual obat'],
    ['Apa pekerjaan seorang programmer?', 'Menulis kode aplikasi', 'Merawat pasien', 'Menanam bakau', 'Memainkan gendang'],
    ['Keterampilan apa yang dibutuhkan nelayan sebelum berlayar?', 'Membaca cuaca dan arah angin', 'Meracik obat sesuai resep', 'Menggambar tokoh kartun', 'Memasang kabel komputer'],
    ['Apoteker harus sangat teliti karena...', 'Salah obat bisa berbahaya', 'Obat mudah berubah warna', 'Resep ditulis di kertas', 'Apotek buka sampai malam'],
    ['Sikap apa yang paling dibutuhkan seorang guru?', 'Sabar dan pandai menjelaskan', 'Kuat mengangkat beban berat', 'Berani menyelam ke dasar laut', 'Cepat memperbaiki mesin']
  ];
  const B = [
    ['Jika ingin menjadi dokter, setelah SMA kita perlu kuliah di...', 'Fakultas Kedokteran', 'Fakultas Seni', 'Jurusan Perikanan', 'Tidak perlu sekolah lagi'],
    ['Untuk menjadi guru SD, jurusan yang sesuai adalah...', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'Farmasi', 'Teknik Mesin', 'Ilmu Kelautan'],
    ['Orang yang ingin menjadi programmer dapat kuliah di jurusan...', 'Teknik Informatika', 'Keperawatan', 'Seni Musik', 'Kedokteran Hewan'],
    ['Sekolah kejuruan yang cocok untuk menjadi nelayan modern adalah...', 'SMK Perikanan dan Kelautan', 'SMK Tata Busana', 'SMK Perhotelan', 'SMK Akuntansi'],
    ['Untuk menjadi apoteker, kita perlu kuliah di jurusan...', 'Farmasi', 'Hukum', 'Animasi', 'Pariwisata'],
    ['Mengapa kita perlu rajin belajar sejak SD?', 'Menjadi bekal untuk meraih cita-cita', 'Agar tidak perlu belajar saat dewasa', 'Karena cita-cita datang sendiri', 'Hanya agar mendapat hadiah']
  ];
  const C = [
    'Saya senang belajar tentang berbagai pekerjaan.',
    'Saya bersemangat mengikuti pelajaran di sekolah.',
    'Saya ingin rajin belajar Matematika dan IPA karena berguna untuk cita-cita.',
    'Saya senang belajar sambil bermain.',
    'Saya berani bertanya saat belajar.',
    'Saya ingin tahu lebih banyak tentang cita-cita saya.'
  ];
  const SKALA = [['Sangat tidak setuju', '😟'], ['Tidak setuju', '🙁'], ['Setuju', '🙂'], ['Sangat setuju', '😄']];
  const LAIN = ['Polisi', 'Tentara', 'Petani', 'Pilot', 'Atlet', 'Pekerjaan lain', 'Belum tahu'];
  const IKON_LAIN = ['local_police', 'military_tech', 'agriculture', 'flight', 'sports_soccer', 'more_horiz', 'help'];
  const ASPEK = [['a', 'Jenis profesi'], ['k', 'Tugas & keterampilan'], ['b', 'Pendidikan & cita-cita'], ['total', 'Skor pengetahuan (18 soal)'], ['c', 'Ketertarikan belajar (angket)']];

  // Indikator observasi sesuai Bab 3.4 proposal, skala 1-4
  const OBSERVASI = ['Aktif mengikuti permainan digital', 'Rasa ingin tahu dan berani bertanya', 'Terlibat dalam Temu Profesi', 'Menyampaikan cita-cita dan langkahnya'];
  const SKALA_OBS = ['Belum terlihat', 'Mulai terlihat', 'Sering terlihat', 'Konsisten'];
  const HADIR = [['H', 'Hadir'], ['S', 'Sakit'], ['I', 'Izin'], ['A', 'Alpa']];
  // Kegiatan 1-11 sesuai tabel rancangan program pada proposal
  const PERTEMUAN = ['Koordinasi, sosialisasi, pre-test', 'Pengenalan JELAJAH CITA', 'Temu Profesi Tahap I', 'Temu Profesi Tahap II', 'Jelajah Profesi Tahap I', 'Jelajah Profesi Tahap II', 'Jelajah Profesi Tahap III', 'Refleksi Cita-Cita', 'Peta Cita-Cita dan post-test', 'Evaluasi', 'Handover dan terminasi', 'Pertemuan tambahan'];

  let E = { peserta: {}, aktif: null, bukaPost: false, hadir: {}, obs: {}, nara: null };
  try { E = Object.assign(E, JSON.parse(localStorage.getItem(KUNCI) || '{}')); } catch (e) { /* abaikan */ }

  Object.values(E.peserta).forEach(p => rapikanProgres(p.progres, p.kelas));

  /* ---------- perhitungan ---------- */
  const bulat = n => Math.round(n * 100) / 100;
  const rata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  function skor(t) {
    const benar = (jawab, soal) => jawab.filter((j, i) => j === soal[i][1]).length;
    const a = benar(t.a, A), k = benar(t.k, K), b = benar(t.b, B);
    const c = bulat(t.c.reduce((x, y) => x + y - 1, 0) / (C.length * 3) * 100); // skala 1-4 menjadi 0-100
    const persen = (n, soal) => bulat(n / soal * 100);
    return { a: persen(a, A.length), k: persen(k, K.length), b: persen(b, B.length), c, total: persen(a + k + b, A.length + K.length + B.length) };
  }
  const nGain = (pre, post) => pre >= 100 ? null : (post - pre) / (100 - pre);
  const kategori = g => g === null ? '-' : g < 0 ? 'Menurun' : g < 0.3 ? 'Rendah' : g <= 0.7 ? 'Sedang' : 'Tinggi';

  window.EVAL_KELAS_AWAL = () => (E.peserta[E.aktif] || {}).kelas;

  window.EVAL = function (ctx) {
    const { L, app, $, $$, klik, go, esc, toast, modal, BIRU, MUDA, BTN } = ctx;
    const simpanE = () => {
      try { localStorage.setItem(KUNCI, JSON.stringify(E)); return true; }
      catch (e) { toast('Data tidak tersimpan!', 'Penyimpanan browser tidak tersedia.'); return false; }
    };
    const aktif = () => E.peserta[E.aktif] || null;
    let guruMasuk = false;

    /* ---------- dipakai oleh app.js ---------- */
    window.EVAL_SINKRON = S => { const p = aktif(); if (p) { p.progres = S; simpanE(); } };
    window.EVAL_WAJIB_PRE = () => !!aktif() && !aktif().pre;
    window.EVAL_KELAS = () => (aktif() ? aktif().kelas : '');
    window.DAFTAR_NARASUMBER = () => E.nara || window.NARASUMBER;
    window.MINTA_PIN = lanjut => {
      const m = modal('Khusus Guru', input('pin-guru', 'Masukkan PIN guru', 'password'), [{ teks: 'Lanjut', fn: () => (isi === PIN ? lanjut() : toast('PIN salah', 'Tanyakan kepada guru pendamping.')) }, { teks: 'Batal' }]);
      let isi = '';
      const e = m.querySelector('#pin-guru');
      e.addEventListener('input', () => { isi = e.value; });
      e.addEventListener('keydown', x => { if (x.key === 'Enter') m.querySelector('button').click(); });
      e.focus();
    };

    /* Progres permainan dipisah per siswa, karena satu tablet dipakai bergantian */
    function pilihPeserta(id) { // progres siswa sebelumnya sudah tersimpan lewat EVAL_SINKRON
      E.aktif = id;
      const p = E.peserta[id];
      const { suara, semuaTerbuka } = ctx.S;
      ctx.S = Object.assign(ctx.awal(), p ? JSON.parse(JSON.stringify(p.progres || {})) : {}, { suara, semuaTerbuka }, p ? { nama: p.nama.split(' ')[0].slice(0, 14) } : {});
      ctx.simpan(); simpanE();
    }

    /* ---------- kerangka halaman ---------- */
    const kartu = isi => `<div class="bg-surface-container-lowest rounded-3xl p-margin shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-3">${isi}</div>`;
    function halaman(judul, isi, kembali = 'beranda') {
      app.innerHTML = `<header class="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl"><div class="h-20 max-w-[480px] mx-auto px-margin-mobile flex items-center gap-3"><button id="ev-back" aria-label="Kembali" class="w-11 h-11 rounded-2xl bg-surface-container-lowest shadow-[0_3px_0_0_#D8E9F8] flex items-center justify-center"><span class="material-symbols-outlined">arrow_back</span></button><span class="font-headline-md text-headline-md text-navy-depth">${judul}</span></div></header><main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-10 flex flex-col gap-space-md">${isi}</main>`;
      klik($('#ev-back'), () => go(kembali));
    }
    const input = (id, label, tipe = 'text') => `<label class="flex flex-col gap-1 font-label-md text-label-md text-navy-depth">${label}<input id="${id}" type="${tipe}" maxlength="40" autocomplete="off" class="min-h-[52px] rounded-2xl bg-surface-highlight px-4 font-body-lg text-body-lg"></label>`;

    /* ---------- halaman utama evaluasi ---------- */
    // Halaman siswa: pita laut di atas, isi di bawahnya. kelasPita 'akhir' memberi warna hijau untuk Tes Akhir.
    function halamanSiswa(pita, isi, kelasPita = '', kembali = 'beranda') {
      app.innerHTML = `<div class="ev ${kelasPita}"><header class="ev-pita"><button id="ev-back" type="button" aria-label="Kembali"><span class="material-symbols-outlined">arrow_back</span></button>${pita}<svg class="ev-ombak" viewBox="0 0 480 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22q30-20 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V40H0Z"/></svg></header><main class="ev-isi">${isi}</main></div>`;
      klik($('#ev-back'), () => (typeof kembali === 'function' ? kembali() : go(kembali)));
    }
    const kepalaPita = (ikon, judul, ket) => `<div class="ev-sapa"><span class="ev-ikon"><span class="material-symbols-outlined">${ikon}</span></span><div><h1>${judul}</h1><p>${ket}</p></div></div>`;

    L.evaluasi = () => {
      guruMasuk = false; // halaman guru terkunci lagi setelah ditinggalkan
      const p = aktif(), bawah = '<button id="ev-guru" type="button" class="ev-tautan">Halaman Guru</button>';
      if (!p) {
        const ada = Object.entries(E.peserta);
        halamanSiswa(kepalaPita('waving_hand', 'Halo, siapa namamu?', 'Isi dulu, lalu petualanganmu dimulai.'), `<section class="ev-kartu">${input('ev-nama', 'Nama lengkap')}${input('ev-absen', 'Nomor absen', 'number')}
          <div class="ev-kelas" role="radiogroup" aria-label="Kelas"><span>Kelas</span>${['IV', 'V'].map((k, i) => `<label><input type="radio" name="ev-kelas" value="${k}" ${i ? '' : 'checked'}><b>${k}</b></label>`).join('')}</div>
          <button id="ev-daftar" type="button" class="ev-utama">Ayo Mulai</button></section>` +
          (ada.length ? `<section class="ev-kartu"><h2>Sudah pernah daftar?</h2><div class="ev-nama2">${ada.map(([id, x]) => `<button type="button" data-id="${esc(id)}"><i>${esc(x.nama.charAt(0).toUpperCase())}</i><span><b>${esc(x.nama)}</b><small>Kelas ${esc(x.kelas)}, absen ${esc(x.absen)}</small></span></button>`).join('')}</div></section>` : '') +
          `<button id="ev-lewati" type="button" class="ev-tautan">Lewati, hanya mencoba aplikasi</button>${bawah}`);
      } else {
        const n = Object.keys(ctx.S.capai).length, lanjutPre = p.draf && p.draf.jenis === 'pre', lanjutPost = p.draf && p.draf.jenis === 'post';
        const langkah = [
          ['assignment', 'Tes Awal', p.pre ? 'Sudah selesai. Terima kasih!' : 'Ceritakan yang sudah kamu tahu. 25 pertanyaan.', p.pre ? 'selesai' : 'kini', p.pre ? '' : `<button type="button" data-go="tes/pre" class="ev-utama">${lanjutPre ? 'Lanjutkan' : 'Mulai'} Tes Awal</button>`],
          ['explore', 'Jelajahi Peta Cita', !p.pre ? 'Terbuka setelah Tes Awal' : n ? n + ' titik sudah lulus' : 'Pilih cita-cita dan mulai belajar', !p.pre ? 'kunci' : p.post ? 'selesai' : 'kini', p.pre && !p.post ? `<button type="button" data-go="cita" class="ev-utama">Buka Peta Cita</button>` : ''],
          ['trophy', 'Tes Akhir', p.post ? 'Sudah selesai. Hebat!' : p.pre && E.bukaPost ? 'Sudah dibuka. Tunjukkan yang sudah kamu pelajari!' : 'Menunggu dibuka oleh guru', p.post ? 'selesai' : p.pre && E.bukaPost ? 'kini' : 'kunci', p.pre && !p.post && E.bukaPost ? `<button type="button" data-go="tes/post" class="ev-utama hijau">${lanjutPost ? 'Lanjutkan' : 'Mulai'} Tes Akhir</button>` : '']];
        halamanSiswa(kepalaPita('sailing', 'Halo, ' + esc(p.nama.split(' ')[0]) + '!', `Kelas ${esc(p.kelas)}, absen ${esc(p.absen)}`), `<ol class="ev-jejak">${langkah.map(([ik, jd, kt, st, tb]) => `<li class="${st}"><span class="ev-bulat"><span class="material-symbols-outlined">${st === 'selesai' ? 'check' : st === 'kunci' ? 'lock' : ik}</span></span><div><h2>${jd}</h2><p>${kt}</p>${tb}</div></li>`).join('')}</ol>
          ${p.post ? '<button type="button" data-go="cita" class="ev-utama">Lanjut Menjelajah</button>' : ''}<button id="ev-ganti" type="button" class="ev-tautan">Bukan kamu? Ganti siswa</button>${bawah}`);
      }
      klik($('#ev-daftar'), () => {
        const nama = $('#ev-nama').value.trim(), absen = String(Number($('#ev-absen').value)), kelas = $('[name="ev-kelas"]:checked').value;
        if (!nama || !/^[1-9]\d?$/.test(absen)) return toast('Lengkapi dulu ya', 'Isi nama dan nomor absen (1 sampai 99).');
        const id = `${kelas}-${absen}`;
        if (E.peserta[id]) return toast('Nomor absen sudah terdaftar', 'Pilih namamu di daftar bawah.');
        // Progres coba-coba sebelumnya tidak ikut terbawa ke siswa baru
        E.peserta[id] = { nama, kelas, absen, progres: {}, pre: null, post: null };
        pilihPeserta(id); L.evaluasi(); window.scrollTo(0, 0);
      });
      $$('[data-id]').forEach(b => klik(b, () => {
        const x = E.peserta[b.dataset.id];
        modal(`Benar kamu ${x.nama}?`, `<p class="text-center">Kelas ${esc(x.kelas)}, nomor absen ${esc(x.absen)}. Jangan memakai nama teman, ya.</p>`, [{ teks: 'Ya, ini aku', fn: () => { pilihPeserta(b.dataset.id); L.evaluasi(); window.scrollTo(0, 0); } }, { teks: 'Bukan' }]);
      }));
      $$('[data-go]').forEach(b => klik(b, () => go(b.dataset.go)));
      klik($('#ev-lewati'), () => go('beranda'));
      klik($('#ev-ganti'), () => { pilihPeserta(null); L.evaluasi(); });
      klik($('#ev-guru'), () => go('rekap'));
    };

    /* ---------- pengerjaan tes ---------- */
    L.tes = jenis => {
      const p = aktif();
      if (!p || !['pre', 'post'].includes(jenis) || p[jenis] || (jenis === 'post' && (!p.pre || !E.bukaPost))) return go('evaluasi');
      const acak = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
      const soal = [
        ...A.map((q, i) => ({ k: 'a', i, teks: q[0], opsi: acak(q.slice(1)) })),
        ...K.map((q, i) => ({ k: 'k', i, teks: q[0], opsi: acak(q.slice(1)) })),
        ...B.map((q, i) => ({ k: 'b', i, teks: q[0], opsi: acak(q.slice(1)) })),
        ...C.map((q, i) => ({ k: 'c', i, teks: q })),
        { k: 'cita', teks: jenis === 'pre' ? 'Kalau sudah besar, kamu paling ingin menjadi apa?' : 'Setelah menjelajah, kamu paling ingin menjadi apa?' }
      ];
      // Jawaban disimpan setiap kali memilih, jadi tidak hilang bila halaman tertutup
      if (!p.draf || p.draf.jenis !== jenis) p.draf = { jenis, no: 0, jawab: { a: [], k: [], b: [], c: [], cita: '' } };
      const draf = p.draf, jawab = draf.jawab;
      let no = Math.min(draf.no, soal.length - 1);
      const judul = jenis === 'pre' ? 'Tes Awal' : 'Tes Akhir', gaya = jenis === 'post' ? 'akhir' : '';
      const BAGIAN = {
        a: ['badge', 'Kenal Profesi', 'Siapa mengerjakan apa? Pilih satu jawaban yang menurutmu benar.'],
        k: ['handyman', 'Tugas dan Keterampilan', 'Apa yang dikerjakan dan apa yang perlu dilatih?'],
        b: ['school', 'Sekolah dan Cita-Cita', 'Belajar apa supaya cita-cita tercapai?'],
        c: ['favorite', 'Perasaanmu', 'Tidak ada jawaban salah. Pilih wajah yang paling mirip dengan perasaanmu.'],
        cita: ['rocket_launch', 'Cita-Citaku', 'Satu pertanyaan terakhir tentang impianmu.']
      };
      const urutan = Object.keys(BAGIAN), pertama = k => soal.findIndex(s => s.k === k), banyak = k => soal.filter(s => s.k === k).length;
      let sudahBuka = no > 0 ? soal[no].k : null; // halaman pembuka tiap bagian tampil sekali
      const keluar = () => modal('Keluar dari tes?', '<p class="text-center">Jawabanmu tersimpan. Kamu bisa melanjutkannya nanti.</p>', [{ teks: 'Lanjutkan Tes' }, { teks: 'Keluar', fn: () => go('evaluasi') }]);
      // Perahu berlayar dari dermaga ke bendera sesuai nomor soal
      const layar = (n, ket) => `<div class="ev-layar"><div class="ev-ket"><b>${judul}</b><span>${ket}</span></div><div class="ev-lintas" role="progressbar" aria-valuemin="0" aria-valuemax="${soal.length}" aria-valuenow="${n}"><i style="width:${n / soal.length * 100}%"></i>${urutan.slice(1).map(k => `<u style="left:${pertama(k) / soal.length * 100}%"></u>`).join('')}<span class="material-symbols-outlined ev-kapal" style="left:${n / soal.length * 100}%">sailing</span><span class="material-symbols-outlined ev-bendera">flag</span></div></div>`;
      const pembuka = s => {
        const [ikon, nama, ket] = BAGIAN[s.k], ke = urutan.indexOf(s.k) + 1;
        halamanSiswa(layar(no, `Bagian ${ke} dari 5`), `<section class="ev-buka"><span class="ev-besar"><span class="material-symbols-outlined">${ikon}</span></span><small>Bagian ${ke}</small><h1>${nama}</h1><p>${ket}</p><em>${banyak(s.k)} pertanyaan</em></section><button id="ev-bagian" type="button" class="ev-utama">${no ? 'Lanjut' : 'Aku Siap!'}</button>`, gaya, keluar);
        klik($('#ev-bagian'), () => { sudahBuka = s.k; tampil(); window.scrollTo(0, 0); });
      };
      const tampil = () => {
        const s = soal[no];
        if (sudahBuka !== s.k) return pembuka(s);
        const nilai = s.k === 'cita' ? jawab.cita : jawab[s.k][s.i], profesi = Object.values(PROFESI);
        let pilihan, kisi;
        if (s.k === 'c') { pilihan = SKALA.map((x, i) => i + 1); kisi = ['ev-wajah', SKALA.map(([t, m]) => `<span class="ev-emo">${m}</span>${t}`)]; }
        else if (s.k === 'cita') { pilihan = [...profesi.map(x => x.nama), ...LAIN]; kisi = ['ev-cita', [...profesi.map(x => x.ikon), ...IKON_LAIN].map((ik, i) => `<span class="material-symbols-outlined">${ik}</span>${esc(pilihan[i])}`)]; }
        else { pilihan = s.opsi; kisi = ['ev-opsi', s.opsi.map((t, i) => `<i>${'ABCD'[i]}</i><span>${esc(t)}</span>`)]; }
        halamanSiswa(layar(no + 1, `Nomor ${no + 1} dari ${soal.length}`), `<section class="ev-tanya"><small><span class="material-symbols-outlined">${BAGIAN[s.k][0]}</span>${BAGIAN[s.k][1]}</small><h1>${esc(s.teks)}</h1></section>
          <div class="${kisi[0]}">${pilihan.map((v, i) => `<button type="button" data-i="${i}" aria-pressed="${v === nilai}">${kisi[1][i]}</button>`).join('')}</div>
          <div class="ev-bawah">${no ? '<button id="ev-sebelum" type="button" aria-label="Sebelumnya"><span class="material-symbols-outlined">arrow_back</span></button>' : ''}<button id="ev-lanjut" type="button" class="ev-utama ${nilai == null || nilai === '' ? 'pudar' : ''}">${no === soal.length - 1 ? 'Kirim Jawaban' : 'Lanjut'}</button></div>`, gaya, keluar);
        $$('[data-i]').forEach(b => klik(b, () => {
          const v = pilihan[+b.dataset.i];
          if (s.k === 'cita') jawab.cita = v; else jawab[s.k][s.i] = v;
          simpanE();
          $$('[data-i]').forEach(x => x.setAttribute('aria-pressed', x === b));
          $('#ev-lanjut').classList.remove('pudar');
        }));
        klik($('#ev-sebelum'), () => { no--; draf.no = no; sudahBuka = soal[no].k; simpanE(); tampil(); window.scrollTo(0, 0); });
        klik($('#ev-lanjut'), () => {
          if (s.k === 'cita' ? !jawab.cita : jawab[s.k][s.i] == null) return toast('Pilih jawaban dulu ya', '');
          if (no < soal.length - 1) { no++; draf.no = no; simpanE(); tampil(); return window.scrollTo(0, 0); }
          p[jenis] = Object.assign(jawab, { waktu: new Date().toISOString() });
          if (jenis === 'post') p.titikLulus = Object.keys(ctx.S.capai).length;
          delete p.draf;
          if (!simpanE()) return;
          halamanSiswa(kepalaPita('celebration', 'Terima kasih!', judul + ' selesai'), `<section class="ev-buka"><span class="ev-besar emas"><span class="material-symbols-outlined">${jenis === 'pre' ? 'explore' : 'trophy'}</span></span><h1>${jenis === 'pre' ? 'Sekarang saatnya bertualang' : 'Kamu menyelesaikan seluruh petualangan'}</h1><p>${jenis === 'pre' ? 'Pilih cita-citamu, lalu ikuti peta perjalanannya.' : 'Terus belajar dan jaga cita-citamu, ya.'}</p></section><button id="ev-selesai" type="button" class="ev-utama">${jenis === 'pre' ? 'Pilih Cita-Citaku' : 'Kembali ke Beranda'}</button>`, gaya);
          window.scrollTo(0, 0);
          klik($('#ev-selesai'), () => go(jenis === 'pre' ? 'cita' : 'beranda'));
        });
      };
      tampil();
    };

    /* ---------- rekap untuk guru / peneliti ---------- */
    function hitungRekap() {
      const semua = Object.values(E.peserta);
      const lengkap = semua.filter(p => p.pre && p.post);
      const baris = lengkap.map(p => ({ p, pre: skor(p.pre), post: skor(p.post) }));
      const aspek = ASPEK.map(([k, nama]) => {
        const g = baris.map(r => nGain(r.pre[k], r.post[k])).filter(x => x !== null);
        const m = g.length ? rata(g) : null;
        return { k, nama, pre: rata(baris.map(r => r.pre[k])), post: rata(baris.map(r => r.post[k])), g: m, n: g.length, naik: baris.filter(r => r.post[k] > r.pre[k]).length };
      });
      return { semua, lengkap, baris, aspek };
    }

    function unduh(nama, teks, tipe) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([teks], { type: tipe }));
      a.download = nama; document.body.appendChild(a); a.click(); a.remove();
    }
    /* ---------- kehadiran dan observasi ---------- */
    function hadirDari(id) {
      const s = Object.values(E.hadir).map(h => h[id]).filter(Boolean);
      return { hadir: s.filter(x => x === 'H').length, total: s.length };
    }
    // [cita-cita sekarang, titik lulus pada petanya, jumlah peta tamat, berapa kali ganti cita-cita]
    const ringkasPeta = S => [PROFESI[S.cita] ? PROFESI[S.cita].nama : '', S.jalur ? S.jalur.sampai : 0, Object.keys(S.lulus || {}).length, (S.riwayat || []).length];
    function rataObs(id) { // rata-rata tiap indikator dari semua pertemuan yang dinilai
      return OBSERVASI.map((x, i) => { const n = Object.values(E.obs).map(o => o[id] && o[id][i]).filter(Boolean); return n.length ? rata(n) : null; });
    }
    function csv() {
      const kolom = ['Nama', 'Kelas', 'Absen'];
      ['Pre', 'Post'].forEach(j => kolom.push(...A.map((x, i) => `${j}_A${i + 1}`), ...K.map((x, i) => `${j}_K${i + 1}`), ...B.map((x, i) => `${j}_B${i + 1}`), ...C.map((x, i) => `${j}_C${i + 1}`), `${j}_SkorA`, `${j}_SkorK`, `${j}_SkorB`, `${j}_SkorPengetahuan`, `${j}_SkorAngket`, `${j}_CitaCita`));
      kolom.push('NGain_A', 'NGain_K', 'NGain_B', 'NGain_Pengetahuan', 'Kategori_NGain', 'Selisih_Angket', 'Cita_Cita_Peta', 'Titik_Lulus', 'Peta_Tamat', 'Ganti_Cita', 'Rata_Seru', 'Hadir', 'Pertemuan_Tercatat', ...OBSERVASI.map((x, i) => `Observasi_${i + 1}`), 'Alasan', 'Keterampilan', 'Pelajaran', 'Tanya_Temu1', 'Belajar_Temu1', 'Tanya_Temu2', 'Belajar_Temu2');
      const angka = n => n === null || n === undefined ? '' : String(bulat(n)).replace('.', ','); // desimal koma untuk Excel Indonesia
      const isiTes = t => {
        if (!t) return Array(A.length + K.length + B.length + C.length + 6).fill('');
        const s = skor(t);
        return [...A.map((q, i) => t.a[i] === q[1] ? 1 : 0), ...K.map((q, i) => t.k[i] === q[1] ? 1 : 0), ...B.map((q, i) => t.b[i] === q[1] ? 1 : 0), ...t.c, angka(s.a), angka(s.k), angka(s.b), angka(s.total), angka(s.c), t.cita];
      };
      const data = Object.entries(E.peserta).map(([id, p]) => {
        const dua = p.pre && p.post, x = dua && skor(p.pre), y = dua && skor(p.post);
        const g = ['a', 'k', 'b', 'total'].map(k => (dua ? nGain(x[k], y[k]) : null));
        const S = p.progres || {}, h = hadirDari(id), f = S.refleksi || {}, t = S.tanya || {};
        return [p.nama, p.kelas, p.absen, ...isiTes(p.pre), ...isiTes(p.post), ...g.map(angka), dua ? kategori(g[3]) : '', dua ? angka(y.c - x.c) : '', ...ringkasPeta(S), Object.keys(S.rasa || {}).length ? angka(rata(Object.values(S.rasa).map(v => v[1]))) : '',
          h.hadir, h.total, ...rataObs(id).map(angka), f.alasan || '', f.keterampilan || '', f.pelajaran || '',
          ...[0, 1].flatMap(i => [(t[i] || {}).tanya || '', (t[i] || {}).belajar || ''])];
      });
      // awalan ' mencegah isian siswa dibaca sebagai rumus
      const sel = v => `"${String(v).replace(/^[=+\-@]/, m => (typeof v === 'string' && !/^-\d/.test(v) ? "'" + m : m)).replace(/"/g, '""')}"`;
      return '﻿' + [kolom, ...data].map(r => r.map(sel).join(';')).join('\r\n');
    }
    const validTes = t => t === null || (t && Array.isArray(t.a) && Array.isArray(t.k) && Array.isArray(t.b) && Array.isArray(t.c) && typeof t.cita === 'string');

    L.rekap = () => {
      if (!guruMasuk) {
        halaman('Halaman Guru', kartu(`${input('ev-pin', 'Masukkan PIN guru', 'password')}<button id="ev-masuk" class="${BIRU}">Masuk</button>`));
        const masuk = () => { if ($('#ev-pin').value !== PIN) return toast('PIN salah', 'Tanyakan kepada tim pelaksana.'); guruMasuk = true; L.rekap(); };
        klik($('#ev-masuk'), masuk);
        $('#ev-pin').addEventListener('keydown', e => { if (e.key === 'Enter') masuk(); });
        return;
      }
      const { semua, lengkap, aspek } = hitungRekap();
      const f = n => bulat(n).toLocaleString('id-ID');
      const batang = (label, v, warna) => `<div class="flex items-center gap-2 font-label-sm text-label-sm"><span class="w-10">${label}</span><div class="flex-1 h-3 rounded-full bg-surface-highlight overflow-hidden"><div class="h-full ${warna}" style="width:${v}%"></div></div><span class="w-10 text-right">${f(v)}</span></div>`;
      const hasil = lengkap.length ? aspek.map(x => kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">${x.nama}</h3>${batang('Awal', x.pre, 'bg-secondary-container')}${batang('Akhir', x.post, 'bg-primary')}
        <p class="font-body-md text-body-md">Selisih <b>${x.post >= x.pre ? '+' : ''}${f(x.post - x.pre)}</b> · ${x.k === 'c' ? '' : `N-Gain <b data-g="${x.k}">${x.g === null ? '-' : f(x.g)}</b> (${kategori(x.g)}, n=${x.n}) · `}${x.naik} dari ${lengkap.length} siswa naik</p>`)).join('')
        : kartu('<p class="font-body-lg text-body-lg">Belum ada siswa yang menyelesaikan tes awal dan tes akhir.</p>');

      // kecenderungan cita-cita: hanya siswa berpasangan agar awal dan akhir sebanding
      const hit = {};
      lengkap.forEach(p => { [['pre', p.pre.cita], ['post', p.post.cita]].forEach(([j, c]) => { (hit[c] = hit[c] || { pre: 0, post: 0 })[j]++; }); });
      const urut = Object.entries(hit).sort((x, y) => y[1].post - x[1].post || y[1].pre - x[1].pre);
      const bidang = {};
      lengkap.forEach(p => { const x = Object.values(PROFESI).find(q => q.nama === p.post.cita); const k = x ? AREA[x.area].judul : 'Di luar 5 dunia / belum tahu'; bidang[k] = (bidang[k] || 0) + 1; });
      const tabel = (kepala, isi) => `<table class="w-full font-body-md text-body-md"><thead><tr class="text-left text-on-surface-variant">${kepala.map(k => `<th class="py-1 pr-2">${k}</th>`).join('')}</tr></thead><tbody>${isi.map(r => `<tr class="border-t border-bevel-card">${r.map(c => `<td class="py-1 pr-2">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      const minat = lengkap.length ? kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Kecenderungan Cita-Cita</h3>${tabel(['Profesi', 'Awal', 'Akhir'], urut.map(([n, v]) => [n, v.pre, v.post]))}
        <h4 class="font-label-lg text-label-lg text-navy-depth mt-2">Bidang yang diminati setelah program</h4>${tabel(['Bidang', 'Siswa'], Object.entries(bidang).sort((x, y) => y[1] - x[1]))}`) : '';
      const daftar = semua.length ? kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Data Siswa</h3>${Object.entries(E.peserta).map(([id, p]) => `<div class="flex items-center gap-2 border-t border-bevel-card pt-2"><div class="flex-1 min-w-0"><p class="font-label-md text-label-md">${esc(p.nama)} (${esc(p.kelas)}-${esc(p.absen)})</p><p class="font-body-md text-body-md text-on-surface-variant">Awal: ${p.pre ? f(skor(p.pre).total) : 'belum'} · Akhir: ${p.post ? f(skor(p.post).total) : 'belum'}${p.post ? ' · ' + esc(p.post.cita) : ''}</p></div><button data-hapus="${esc(id)}" aria-label="Hapus" class="w-11 h-11 flex items-center justify-center text-error"><span class="material-symbols-outlined">delete</span></button></div>`).join('')}`) : '';

      const h = Object.keys(E.peserta).map(hadirDari), jh = h.reduce((n, x) => n + x.hadir, 0), jt = h.reduce((n, x) => n + x.total, 0);
      const tercatat = Object.keys(E.hadir).filter(k => Object.keys(E.hadir[k]).length).sort((x, y) => x - y);
      const o = OBSERVASI.map((nama, i) => { const v = Object.keys(E.peserta).map(id => rataObs(id)[i]).filter(x => x !== null); return [nama, v.length ? f(rata(v)) : '-', v.length]; });
      const kegiatan = kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Kehadiran dan Observasi</h3>
        <p class="font-body-md text-body-md">Kehadiran keseluruhan <b>${jt ? f(jh / jt * 100) + '%' : 'belum dicatat'}</b></p>
        ${tercatat.map(k => { const v = Object.values(E.hadir[k]); return batang('P' + k, bulat(v.filter(x => x === 'H').length / v.length * 100), 'bg-primary'); }).join('')}
        ${tabel(['Indikator observasi (1-4)', 'Rata', 'Siswa'], o)}`);
      // Minat dan ketepatan per mata pelajaran, dari misi dan percobaan kuis pertama
      const pel = {};
      Object.values(E.peserta).forEach(p => {
        const S = p.progres || {}, ambil = m => (pel[m] = pel[m] || { tepat: 0, soal: 0, rasa: [] });
        Object.entries(S.mapel || {}).forEach(([m, [t, n]]) => { const x = ambil(m); x.tepat += t; x.soal += n; });
        Object.values(S.rasa || {}).forEach(([m, v]) => ambil(m).rasa.push(v));
      });
      const isiPel = Object.entries(pel).filter(([m]) => !['Tugas', 'Keterampilan', 'Pendidikan'].includes(m)).sort((x, y) => x[0].localeCompare(y[0])).map(([m, x]) => [m, x.soal ? f(x.tepat / x.soal * 100) + '%' : '-', x.rasa.length ? f(rata(x.rasa)) : '-']);
      const pelajaran = kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Belajar lewat Profesi</h3>${isiPel.length ? tabel(['Pelajaran', 'Tepat', 'Seru (1-3)'], isiPel) : '<p class="font-body-md text-body-md">Belum ada pelajaran yang dikerjakan.</p>'}<p class="font-body-md text-body-md text-on-surface-variant">Tepat = jawaban benar sekali coba pada kuis pertama. Seru = 1 biasa saja, 2 seru, 3 seru sekali.</p>`);
      const peta = semua.length ? kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Perjalanan Peta Cita</h3>${tabel(['Siswa', 'Cita-cita', 'Titik', 'Ganti'], semua.map(p => { const [c, t, , g] = ringkasPeta(p.progres || {}); return [p.nama, c || '-', c ? t + '/5' : '-', g]; }))}`) : '';
      const menuGuru = kartu(`<button id="ev-post" class="${E.bukaPost ? BIRU : MUDA}">Tes Akhir: ${E.bukaPost ? 'Dibuka 🔓' : 'Terkunci 🔒'}</button><p class="font-body-md text-body-md text-on-surface-variant">Buka hanya pada pertemuan post-test. Pengaturan ini berlaku untuk perangkat ini.</p>
        <button data-go="kehadiran" class="${MUDA}">Catat Kehadiran</button><button data-go="observasi" class="${MUDA}">Lembar Observasi</button><button data-go="narasumber" class="${MUDA}">Narasumber Temu Profesi</button><button data-go="petamateri" class="${MUDA}">Peta Materi Belajar</button><button data-go="refleksi" class="${MUDA}">Refleksi dan Pertanyaan Siswa</button>`);
      halaman('Rekap Evaluasi', menuGuru + kartu(`<p class="font-body-lg text-body-lg">Terdaftar <b>${semua.length}</b> siswa · data lengkap (awal dan akhir) <b>${lengkap.length}</b></p><p class="font-body-md text-body-md text-on-surface-variant">Skor 0-100. N-Gain = (akhir − awal) / (100 − awal), dirata-rata per siswa. Rendah &lt; 0,3; sedang 0,3-0,7; tinggi &gt; 0,7. Siswa dengan skor awal 100 tidak dihitung N-Gain. Angket ketertarikan dilaporkan terpisah karena bukan soal benar atau salah.</p>`) +
        hasil + peta + pelajaran + kegiatan + minat + daftar +
        `<button id="ev-csv" class="${BIRU}">Unduh Data (Excel/CSV)</button><button id="ev-ekspor" class="${MUDA}">Unduh Cadangan (JSON)</button>
         <label class="${MUDA} cursor-pointer">Gabungkan Data Tablet Lain<input id="ev-impor" type="file" accept=".json,application/json" class="hidden"></label>`);

      klik($('#ev-post'), () => { E.bukaPost = !E.bukaPost; simpanE(); L.rekap(); });
      $$('[data-go]').forEach(b => klik(b, () => go(b.dataset.go)));
      klik($('#ev-csv'), () => unduh('evaluasi_jelajah_cita.csv', csv(), 'text/csv;charset=utf-8'));
      klik($('#ev-ekspor'), () => unduh('cadangan_evaluasi.json', JSON.stringify({ versi: 2, peserta: E.peserta, hadir: E.hadir, obs: E.obs, nara: E.nara }), 'application/json'));
      $('#ev-impor').addEventListener('change', async e => {
        try {
          const data = JSON.parse(await e.target.files[0].text());
          if (!data || data.versi !== 2) throw new Error('format');
          const semuaMasuk = Object.entries(data.peserta);
          if (semuaMasuk.some(([, p]) => !p || typeof p.nama !== 'string' || !validTes(p.pre) || !validTes(p.post))) throw new Error('format');
          semuaMasuk.forEach(([, p]) => rapikanProgres(p.progres, p.kelas));
          let baru = 0, lewat = 0;
          const idBaru = {};
          semuaMasuk.forEach(([asal, p]) => {
            let id = `${p.kelas}-${p.absen}`;
            const lama = E.peserta[id];
            if (lama && lama.nama.toLowerCase() === p.nama.toLowerCase()) {
              // lengkapi tes yang belum ada tanpa menimpa data lama
              if (!lama.pre && p.pre) lama.pre = p.pre;
              if (!lama.post && p.post) { lama.post = p.post; lama.titikLulus = p.titikLulus; }
              if (Object.keys((p.progres || {}).capai || {}).length > Object.keys((lama.progres || {}).capai || {}).length) lama.progres = p.progres;
              idBaru[asal] = id; lewat++; return;
            }
            while (E.peserta[id]) id += '*';
            E.peserta[id] = p; idBaru[asal] = id; baru++;
          });
          ['hadir', 'obs'].forEach(j => Object.entries(data[j] || {}).forEach(([k, isi]) => Object.entries(isi).forEach(([asal, v]) => {
            const id = idBaru[asal], t = E[j][k] = E[j][k] || {};
            if (id && !t[id]) t[id] = v;
          })));
          if (!E.nara && data.nara) E.nara = data.nara;
          if (E.aktif) pilihPeserta(E.aktif); // muat ulang progres siswa yang sedang aktif
          simpanE(); L.rekap(); toast('Data digabungkan', `${baru} siswa baru, ${lewat} sudah ada.`);
        } catch (err) { toast('Berkas tidak bisa dibaca', 'Pilih berkas cadangan JSON dari aplikasi ini.'); }
      });
      $$('[data-hapus]').forEach(b => klik(b, () => {
        const id = b.dataset.hapus;
        modal('Hapus data siswa?', `<p class="text-center">Data ${esc(E.peserta[id].nama)} akan hilang permanen.</p>`, [{ teks: 'Batal' }, { teks: 'Ya, Hapus', fn: () => { if (E.aktif === id) pilihPeserta(null); delete E.peserta[id]; [E.hadir, E.obs].forEach(j => Object.values(j).forEach(x => delete x[id])); simpanE(); L.rekap(); } }]);
      }));
    };

    /* ---------- halaman kerja guru ---------- */
    let ptm = 1;
    const pilihPtm = () => `<label class="flex flex-col gap-1 font-label-md text-label-md text-navy-depth">Pertemuan<select id="gr-ptm" class="min-h-[52px] rounded-2xl bg-surface-highlight px-4 font-body-md text-body-md">${PERTEMUAN.map((x, i) => `<option value="${i + 1}" ${i + 1 === ptm ? 'selected' : ''}>${i + 1}. ${x}</option>`).join('')}</select></label>`;
    const tanda = (on) => `rounded-2xl font-label-md text-label-md ${on ? 'bg-primary text-on-primary' : 'bg-surface-highlight text-navy-depth'}`;
    const urutSiswa = () => Object.entries(E.peserta).sort(([, x], [, y]) => x.kelas.localeCompare(y.kelas) || x.absen - y.absen);
    const kosong = () => kartu('<p class="font-body-lg text-body-lg">Belum ada siswa yang terdaftar.</p>');
    const halamanGuru = (nama, isi) => { L[nama] = () => { if (!guruMasuk) return go('rekap'); isi(); }; };
    const ulang = fn => { const y = window.scrollY; fn(); window.scrollTo(0, y); };
    const pasangPtm = nama => $('#gr-ptm').addEventListener('change', e => { ptm = +e.target.value; L[nama](); });

    halamanGuru('kehadiran', () => {
      const h = E.hadir[ptm] || {}, siswa = urutSiswa();
      halaman('Kehadiran', kartu(pilihPtm() + (siswa.length ? `<button id="gr-semua" class="${MUDA}">Yang belum ditandai: Hadir</button>` : '')) +
        (siswa.length ? siswa.map(([id, p]) => kartu(`<p class="font-label-lg text-label-lg text-navy-depth">${esc(p.nama)} (${esc(p.kelas)}-${esc(p.absen)})</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${HADIR.map(([k, n]) => `<button data-s="${esc(id)}" data-v="${k}" aria-pressed="${h[id] === k}" style="min-height:44px" class="${tanda(h[id] === k)}">${n}</button>`).join('')}</div>`)).join('') : kosong()), 'rekap');
      pasangPtm('kehadiran');
      $$('[data-s]').forEach(b => klik(b, () => {
        const t = E.hadir[ptm] = E.hadir[ptm] || {}, { s: id, v } = b.dataset;
        if (t[id] === v) delete t[id]; else t[id] = v; // ketuk lagi untuk membatalkan
        simpanE(); ulang(L.kehadiran);
      }));
      klik($('#gr-semua'), () => { const t = E.hadir[ptm] = E.hadir[ptm] || {}; siswa.forEach(([id]) => { t[id] = t[id] || 'H'; }); simpanE(); ulang(L.kehadiran); });
    });

    halamanGuru('observasi', () => {
      const o = E.obs[ptm] || {}, siswa = urutSiswa();
      halaman('Lembar Observasi', kartu(pilihPtm() + `<p class="font-body-md text-body-md text-on-surface-variant">${SKALA_OBS.map((x, i) => `${i + 1} = ${x}`).join(' · ')}. Kosongkan indikator yang tidak diamati.</p>`) +
        (siswa.length ? siswa.map(([id, p]) => kartu(`<p class="font-label-lg text-label-lg text-navy-depth">${esc(p.nama)} (${esc(p.kelas)}-${esc(p.absen)})</p>${OBSERVASI.map((x, i) => `<div class="flex flex-col gap-1"><p class="font-body-md text-body-md">${x}</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${[1, 2, 3, 4].map(n => { const on = !!o[id] && o[id][i] === n; return `<button data-s="${esc(id)}" data-n="${i}" data-v="${n}" aria-pressed="${on}" style="min-height:44px" class="${tanda(on)}">${n}</button>`; }).join('')}</div></div>`).join('')}`)).join('') : kosong()), 'rekap');
      pasangPtm('observasi');
      $$('[data-s]').forEach(b => klik(b, () => {
        const t = E.obs[ptm] = E.obs[ptm] || {}, { s: id, n, v } = b.dataset;
        t[id] = t[id] || [null, null, null, null];
        t[id][n] = t[id][n] === +v ? null : +v;
        if (t[id].every(x => !x)) delete t[id];
        simpanE(); ulang(L.observasi);
      }));
    });

    halamanGuru('narasumber', () => {
      const d = JSON.parse(JSON.stringify(window.DAFTAR_NARASUMBER())), kolom = [['nama', 'Nama praktisi'], ['profesi', 'Profesi'], ['asal', 'Asal atau tempat bekerja'], ['waktu', 'Hari dan tanggal']];
      halaman('Narasumber', d.map((n, i) => kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">${esc(n.tahap)}</h3><p class="font-body-md text-body-md text-on-surface-variant">${esc(n.bidang)}</p>${kolom.map(([k, l]) => input(`n-${i}-${k}`, l)).join('')}`)).join('') + `<button id="gr-simpan" class="${BIRU}">Simpan Narasumber</button>`, 'rekap');
      d.forEach((n, i) => kolom.forEach(([k]) => { $(`#n-${i}-${k}`).value = n[k] || ''; }));
      klik($('#gr-simpan'), () => { d.forEach((n, i) => kolom.forEach(([k]) => { n[k] = $(`#n-${i}-${k}`).value.trim(); })); E.nara = d; if (simpanE()) toast('Tersimpan', 'Narasumber tampil di halaman Temu Profesi.'); });
    });

    halamanGuru('petamateri', () => {
      halaman('Peta Materi', kartu('<p class="font-body-md text-body-md">Setiap Peta Cita berisi lima titik. Titik 2 dan 3 adalah pelajaran sekolah berikut, sedangkan titik 1, 4, dan 5 berisi pengenalan profesi, keterampilan dan jalur sekolah, serta ujian akhir. Topik mengikuti daftar isi Buku IPAS Kurikulum Merdeka dan Capaian Pembelajaran (CP). </p>') +
        ['IV', 'V'].map(k => kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Kelas ${k}</h3>${Object.keys(MISI).map(id => { return `<div class="border-t border-bevel-card pt-2"><p class="font-label-md text-label-md text-navy-depth">${esc(PROFESI[id].nama)}</p>${[MISI, MISI2].map(M => M[id][k]).map(x => `<p class="font-body-md text-body-md">${esc(x.mapel)}: ${esc(x.topik)} <span class="text-on-surface-variant">(${esc(x.acuan)})</span></p>`).join('')}</div>`; }).join('')}`)).join(''), 'rekap');
    });

    halamanGuru('refleksi', () => {
      const siswa = urutSiswa(), bar = (l, v) => (v ? `<p class="font-body-md text-body-md"><b>${l}:</b> ${esc(v)}</p>` : '');
      halaman('Refleksi Siswa', siswa.length ? siswa.map(([, p]) => {
        const S = p.progres || {}, f = S.refleksi || {}, t = S.tanya || {}, l = S.langkah || [];
        const isi = bar('Cita-cita', PROFESI[S.cita] && PROFESI[S.cita].nama) + bar('Alasan', f.alasan) + bar('Keterampilan', f.keterampilan) + bar('Pelajaran', f.pelajaran) +
          bar('Langkah selesai', l.length ? `${l.filter(x => x.s === 2).length} dari ${l.length}` : '') + [0, 1].map(i => bar(`Pertanyaan Tahap ${i ? 'II' : 'I'}`, (t[i] || {}).tanya) + bar(`Pelajaran Tahap ${i ? 'II' : 'I'}`, (t[i] || {}).belajar)).join('');
        return kartu(`<p class="font-label-lg text-label-lg text-navy-depth">${esc(p.nama)} (${esc(p.kelas)}-${esc(p.absen)})</p>${isi || '<p class="font-body-md text-body-md text-on-surface-variant">Belum mengisi.</p>'}`);
      }).join('') : kosong(), 'rekap');
    });

    /* ---------- sambungan ke layar yang sudah ada ---------- */
    const splash = L.splash, beranda = L.beranda;
    L.splash = (...x) => {
      guruMasuk = false;
      splash(...x);
      const b = $('#btnPlayGame'), baru = b.cloneNode(true);
      b.replaceWith(baru);
      klik(baru, () => go(aktif() && aktif().pre ? 'beranda' : 'evaluasi'));
    };
    L.beranda = (...x) => {
      guruMasuk = false;
      beranda(...x);
      const p = aktif();
      const ket = !p ? 'Tes awal & tes akhir' : !p.pre ? 'Kerjakan tes awal dulu' : !p.post ? (E.bukaPost ? 'Tes akhir sudah dibuka' : 'Selamat menjelajah!') : 'Sudah lengkap ✓';
      const d = document.createElement('div');
      d.id = 'ev-kartu';
      d.className = 'bg-surface-container-lowest rounded-3xl p-margin flex items-center gap-space-sm shadow-[0_4px_0_0_#D8E9F8]';
      d.innerHTML = `<div class="w-11 h-11 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-navy-depth"><span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1">assignment</span></div><div class="flex-1"><p class="font-headline-md text-headline-md text-navy-depth">Evaluasi Petualang</p><p class="font-body-md text-body-md text-on-surface-variant">${ket}</p></div><span class="material-symbols-outlined text-primary">chevron_right</span>`;
      $('main > div').appendChild(d);
      klik(d, () => go('evaluasi'));
    };
  };
})();
