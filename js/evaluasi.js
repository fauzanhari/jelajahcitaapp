/* MODUL EVALUASI: tes awal & tes akhir JELAJAH CITA
   Aspek: (A) pengetahuan profesi, (B) hubungan pendidikan & cita-cita, (C) ketertarikan belajar.
   Ditambah pilihan cita-cita untuk melihat kecenderungan profesi. */
(function () {
  'use strict';
  // PIN halaman guru. Hanya pembatas agar siswa tidak iseng membuka, bukan pengaman data.
  const PIN = '2026';
  const KUNCI = 'jelajahCita.evaluasi';

  // [pertanyaan, jawaban benar, salah, salah, salah]
  const A = [
    ['Apa pekerjaan utama seorang nelayan?', 'Menangkap ikan di laut', 'Menanam padi di sawah', 'Menjahit baju', 'Mengatur lalu lintas'],
    ['Siapa yang bertugas melindungi penyu dan terumbu karang?', 'Petugas Konservasi Laut', 'Apoteker', 'Programmer', 'Pelukis Animasi'],
    ['Siapa yang membimbing petambak agar ikannya sehat?', 'Penyuluh Perikanan', 'Dosen', 'Perawat', 'Teknisi Komputer'],
    ['Siapa yang menyiapkan obat sesuai resep dan menjelaskan aturan minumnya?', 'Apoteker', 'Kepala Sekolah', 'Fotografer', 'Nelayan'],
    ['Hewan peliharaan yang sakit sebaiknya diperiksa oleh...', 'Dokter Hewan', 'Ahli Kelautan', 'Guru', 'Musisi'],
    ['Apa tugas seorang peneliti?', 'Melakukan percobaan untuk menemukan pengetahuan baru', 'Memasak makanan di restoran', 'Mengemudikan kapal', 'Menjual obat'],
    ['Siapa yang memimpin dan mengelola sekolah?', 'Kepala Sekolah', 'Nahkoda', 'Dokter', 'Penyuluh Perikanan'],
    ['Apa pekerjaan seorang programmer?', 'Menulis kode untuk membuat aplikasi', 'Merawat pasien', 'Menanam bakau', 'Memainkan gendang'],
    ['Komputer sekolah rusak. Siapa yang bisa memperbaikinya?', 'Teknisi Komputer', 'Apoteker', 'Fotografer Satwa', 'Dosen'],
    ['Siapa yang membuat gambar menjadi film kartun yang bergerak?', 'Pelukis Animasi', 'Perawat', 'Nelayan', 'Peneliti']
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
  const ASPEK = [['a', 'Pengetahuan profesi'], ['b', 'Pendidikan & cita-cita'], ['c', 'Ketertarikan belajar'], ['total', 'Rata-rata 3 aspek']];

  let E = { peserta: {}, aktif: null };
  try { E = Object.assign(E, JSON.parse(localStorage.getItem(KUNCI) || '{}')); } catch (e) { /* abaikan */ }

  /* ---------- perhitungan ---------- */
  const bulat = n => Math.round(n * 100) / 100;
  const rata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  function skor(t) {
    const a = bulat(t.a.filter((j, i) => j === A[i][1]).length / A.length * 100);
    const b = bulat(t.b.filter((j, i) => j === B[i][1]).length / B.length * 100);
    const c = bulat(t.c.reduce((x, y) => x + y - 1, 0) / (C.length * 3) * 100); // skala 1-4 menjadi 0-100
    return { a, b, c, total: bulat((a + b + c) / 3) };
  }
  const nGain = (pre, post) => pre >= 100 ? null : (post - pre) / (100 - pre);
  const kategori = g => g === null ? '-' : g < 0 ? 'Menurun' : g < 0.3 ? 'Rendah' : g <= 0.7 ? 'Sedang' : 'Tinggi';

  window.EVAL = function (ctx) {
    const { L, app, $, $$, klik, go, esc, toast, modal, BIRU, MUDA, BTN } = ctx;
    const simpanE = () => {
      try { localStorage.setItem(KUNCI, JSON.stringify(E)); return true; }
      catch (e) { toast('Data tidak tersimpan!', 'Penyimpanan browser tidak tersedia.'); return false; }
    };
    const aktif = () => E.peserta[E.aktif] || null;
    let guruMasuk = false;

    /* Progres permainan dipisah per siswa, karena satu tablet dipakai bergantian */
    function pilihPeserta(id) {
      const lama = aktif();
      if (lama) lama.progres = ctx.S;
      E.aktif = id;
      const p = E.peserta[id];
      const { suara, semuaTerbuka } = ctx.S;
      ctx.S = Object.assign(ctx.awal(), p ? p.progres : {}, { suara, semuaTerbuka }, p ? { nama: p.nama.split(' ')[0].slice(0, 14) } : {});
      ctx.simpan(); simpanE();
    }

    /* ---------- kerangka halaman ---------- */
    const kartu = isi => `<div class="bg-surface-container-lowest rounded-3xl p-margin shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-3">${isi}</div>`;
    function halaman(judul, isi) {
      app.innerHTML = `<header class="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl"><div class="h-20 max-w-[480px] mx-auto px-margin-mobile flex items-center gap-3"><button id="ev-back" aria-label="Kembali" class="w-11 h-11 rounded-2xl bg-surface-container-lowest shadow-[0_3px_0_0_#D8E9F8] flex items-center justify-center"><span class="material-symbols-outlined">arrow_back</span></button><span class="font-headline-md text-headline-md text-navy-depth">${judul}</span></div></header><main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-10 flex flex-col gap-space-md">${isi}</main>`;
      klik($('#ev-back'), () => go('beranda'));
    }
    const input = (id, label, tipe = 'text') => `<label class="flex flex-col gap-1 font-label-md text-label-md text-navy-depth">${label}<input id="${id}" type="${tipe}" maxlength="40" autocomplete="off" class="min-h-[52px] rounded-2xl bg-surface-highlight px-4 font-body-lg text-body-lg"></label>`;

    /* ---------- halaman utama evaluasi ---------- */
    L.evaluasi = () => {
      const p = aktif();
      let isi;
      if (!p) {
        const ada = Object.entries(E.peserta);
        isi = kartu(`<h2 class="font-headline-lg text-headline-lg text-navy-depth">Siapa namamu? 👋</h2>${input('ev-nama', 'Nama lengkap')}${input('ev-absen', 'Nomor absen', 'number')}
          <label class="flex flex-col gap-1 font-label-md text-label-md text-navy-depth">Kelas<select id="ev-kelas" class="min-h-[52px] rounded-2xl bg-surface-highlight px-4 font-body-lg text-body-lg"><option>IV</option><option>V</option></select></label>
          <button id="ev-daftar" class="${BIRU}">Daftar</button>`) +
          (ada.length ? kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">Sudah pernah daftar?</h3>${ada.map(([id, x]) => `<button data-id="${esc(id)}" class="${MUDA}">${esc(x.nama)} (${esc(x.kelas)}-${esc(x.absen)})</button>`).join('')}`) : '') +
          `<button id="ev-lewati" class="font-label-md text-label-md text-primary underline py-3">Lewati, hanya mencoba aplikasi</button>`;
      } else {
        const langkah = (no, judul, selesai, ket) => `<div class="flex items-center gap-3 bg-surface-highlight rounded-2xl p-3"><span class="w-9 h-9 rounded-full flex items-center justify-center font-label-lg text-label-lg ${selesai ? 'bg-success-green text-on-primary' : 'bg-surface-container-lowest text-primary'}">${selesai ? '✓' : no}</span><div><p class="font-label-md text-label-md text-navy-depth">${judul}</p><p class="font-body-md text-body-md text-on-surface-variant">${ket}</p></div></div>`;
        const main = Object.keys(ctx.S.selesai).length;
        isi = kartu(`<h2 class="font-headline-lg text-headline-lg text-navy-depth">Halo, ${esc(p.nama)}!</h2>
          ${langkah(1, 'Tes Awal', p.pre, p.pre ? 'Sudah selesai' : 'Kerjakan sebelum bermain')}
          ${langkah(2, 'Jelajahi dan mainkan kuis', main > 0, main + ' kuis profesi selesai')}
          ${langkah(3, 'Tes Akhir', p.post, p.post ? 'Sudah selesai' : 'Kerjakan setelah program selesai')}
          ${!p.pre ? `<button data-go="tes/pre" class="${BIRU}">Mulai Tes Awal</button>` : !p.post ? `<button data-go="beranda" class="${BIRU}">Bermain</button><button data-go="tes/post" class="${MUDA}">Mulai Tes Akhir</button>` : `<button data-go="beranda" class="${BIRU}">Kembali Bermain</button>`}`) +
          `<button id="ev-ganti" class="${MUDA}">Ganti Siswa</button>`;
      }
      halaman('Evaluasi', isi + `<button id="ev-guru" class="font-label-md text-label-md text-on-surface-variant underline py-3">Halaman Guru</button>`);

      klik($('#ev-daftar'), () => {
        const nama = $('#ev-nama').value.trim(), absen = $('#ev-absen').value.trim(), kelas = $('#ev-kelas').value;
        if (!nama || !absen) return toast('Lengkapi dulu ya', 'Isi nama dan nomor absen.');
        const id = `${kelas}-${absen}`;
        if (E.peserta[id]) return toast('Nomor absen sudah terdaftar', 'Pilih namamu di daftar bawah.');
        // Progres coba-coba sebelumnya tidak ikut terbawa ke siswa baru
        E.peserta[id] = { nama, kelas, absen, progres: {}, pre: null, post: null };
        pilihPeserta(id); L.evaluasi();
      });
      $$('[data-id]').forEach(b => klik(b, () => { pilihPeserta(b.dataset.id); L.evaluasi(); }));
      $$('[data-go]').forEach(b => klik(b, () => go(b.dataset.go)));
      klik($('#ev-lewati'), () => go('beranda'));
      klik($('#ev-ganti'), () => { pilihPeserta(null); L.evaluasi(); });
      klik($('#ev-guru'), () => go('rekap'));
    };

    /* ---------- pengerjaan tes ---------- */
    L.tes = jenis => {
      const p = aktif();
      if (!p || !['pre', 'post'].includes(jenis) || p[jenis] || (jenis === 'post' && !p.pre)) return go('evaluasi');
      const acak = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
      const soal = [
        ...A.map((q, i) => ({ k: 'a', i, teks: q[0], opsi: acak(q.slice(1)) })),
        ...B.map((q, i) => ({ k: 'b', i, teks: q[0], opsi: acak(q.slice(1)) })),
        ...C.map((q, i) => ({ k: 'c', i, teks: q })),
        { k: 'cita', teks: jenis === 'pre' ? 'Kalau sudah besar, kamu paling ingin menjadi apa?' : 'Setelah menjelajah, kamu paling ingin menjadi apa?' }
      ];
      const jawab = { a: [], b: [], c: [], cita: '' };
      let no = 0;
      const judul = jenis === 'pre' ? 'Tes Awal' : 'Tes Akhir';
      const tampil = () => {
        const s = soal[no];
        const nilai = s.k === 'cita' ? jawab.cita : jawab[s.k][s.i];
        let pilihan;
        if (s.k === 'c') pilihan = SKALA.map(([t, m], i) => [i + 1, `${m} ${t}`]);
        else if (s.k === 'cita') pilihan = [...Object.values(PROFESI).map(x => x.nama), ...LAIN].map(t => [t, t]);
        else pilihan = s.opsi.map(t => [t, t]);
        halaman(judul, `<div class="flex items-center justify-between font-label-md text-label-md text-primary"><span>Nomor ${no + 1} dari ${soal.length}</span><span>${{ a: 'Kenal Profesi', b: 'Sekolah & Cita-Cita', c: 'Perasaanmu', cita: 'Cita-Citaku' }[s.k]}</span></div>
          <div class="h-4 rounded-full bg-surface-highlight overflow-hidden"><div class="h-full bg-primary rounded-full" style="width:${(no + 1) / soal.length * 100}%"></div></div>
          ${kartu(`<p class="font-headline-md text-headline-md text-navy-depth">${esc(s.teks)}</p>${s.k === 'c' ? '<p class="font-body-md text-body-md text-on-surface-variant">Tidak ada jawaban salah. Pilih sesuai perasaanmu.</p>' : ''}`)}
          <div class="${s.k === 'cita' ? 'grid grid-cols-2' : 'flex flex-col'} gap-3">${pilihan.map(([v, t], i) => `<button data-i="${i}" aria-pressed="${v === nilai}" class="min-h-[56px] rounded-2xl px-4 py-2 text-left font-body-lg text-body-lg ${v === nilai ? 'bg-primary text-on-primary shadow-[0_4px_0_0_#0D56AD]' : 'bg-surface-container-lowest text-navy-depth shadow-[0_4px_0_0_#D8E9F8]'}">${esc(t)}</button>`).join('')}</div>
          <button id="ev-lanjut" class="${BTN}bg-tertiary-fixed text-on-tertiary-fixed shadow-[0_4px_0_0_#DDA210]">${no === soal.length - 1 ? 'Kirim Jawaban' : 'Lanjut'}</button>
          ${no ? `<button id="ev-sebelum" class="${MUDA}">Sebelumnya</button>` : ''}`);
        klik($('#ev-back'), () => modal('Keluar dari tes?', '<p class="text-center">Jawaban tes ini belum disimpan.</p>', [{ teks: 'Lanjutkan Tes' }, { teks: 'Keluar', fn: () => go('evaluasi') }]));
        $$('[data-i]').forEach(b => klik(b, () => {
          const v = pilihan[+b.dataset.i][0];
          if (s.k === 'cita') jawab.cita = v; else jawab[s.k][s.i] = v;
          const y = window.scrollY; tampil(); window.scrollTo(0, y);
        }));
        klik($('#ev-sebelum'), () => { no--; tampil(); window.scrollTo(0, 0); });
        klik($('#ev-lanjut'), () => {
          if (s.k === 'cita' ? !jawab.cita : jawab[s.k][s.i] === undefined) return toast('Pilih jawaban dulu ya', '');
          if (no < soal.length - 1) { no++; tampil(); return window.scrollTo(0, 0); }
          p[jenis] = Object.assign(jawab, { waktu: new Date().toISOString() });
          if (jenis === 'post') p.kuisSelesai = Object.keys(ctx.S.selesai);
          if (!simpanE()) return;
          modal('Terima kasih! 🎉', `<p class="text-center">${jenis === 'pre' ? 'Sekarang saatnya menjelajahi dunia profesi.' : 'Kamu sudah menyelesaikan seluruh petualangan.'}</p>`, [{ teks: jenis === 'pre' ? 'Mulai Menjelajah' : 'Selesai', fn: () => go('beranda') }]);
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
    function csv() {
      const kolom = ['Nama', 'Kelas', 'Absen'];
      ['Pre', 'Post'].forEach(j => kolom.push(...A.map((x, i) => `${j}_A${i + 1}`), ...B.map((x, i) => `${j}_B${i + 1}`), ...C.map((x, i) => `${j}_C${i + 1}`), `${j}_SkorA`, `${j}_SkorB`, `${j}_SkorC`, `${j}_Rata`, `${j}_CitaCita`));
      kolom.push('NGain_A', 'NGain_B', 'NGain_C', 'NGain_Rata', 'Kategori_Rata', 'Jumlah_Kuis_Selesai');
      const angka = n => n === null || n === undefined ? '' : String(bulat(n)).replace('.', ','); // desimal koma untuk Excel Indonesia
      const isiTes = t => {
        if (!t) return Array(A.length + B.length + C.length + 5).fill('');
        const s = skor(t);
        return [...A.map((q, i) => t.a[i] === q[1] ? 1 : 0), ...B.map((q, i) => t.b[i] === q[1] ? 1 : 0), ...t.c, angka(s.a), angka(s.b), angka(s.c), angka(s.total), t.cita];
      };
      const data = Object.values(E.peserta).map(p => {
        const g = p.pre && p.post ? ASPEK.map(([k]) => nGain(skor(p.pre)[k], skor(p.post)[k])) : [null, null, null, null];
        return [p.nama, p.kelas, p.absen, ...isiTes(p.pre), ...isiTes(p.post), ...g.map(angka), p.pre && p.post ? kategori(g[3]) : '', p.kuisSelesai ? p.kuisSelesai.length : ''];
      });
      // awalan ' mencegah isian siswa dibaca sebagai rumus
      const sel = v => `"${String(v).replace(/^[=+\-@]/, m => (typeof v === 'string' && !/^-\d/.test(v) ? "'" + m : m)).replace(/"/g, '""')}"`;
      return '﻿' + [kolom, ...data].map(r => r.map(sel).join(';')).join('\r\n');
    }
    const validTes = t => t === null || (t && Array.isArray(t.a) && Array.isArray(t.b) && Array.isArray(t.c) && typeof t.cita === 'string');

    L.rekap = () => {
      if (!guruMasuk) {
        halaman('Halaman Guru', kartu(`${input('ev-pin', 'Masukkan PIN guru', 'password')}<button id="ev-masuk" class="${BIRU}">Masuk</button>`));
        const masuk = () => { if ($('#ev-pin').value !== PIN) return toast('PIN salah', 'Lihat PIN di berkas BACA_SAYA.'); guruMasuk = true; L.rekap(); };
        klik($('#ev-masuk'), masuk);
        $('#ev-pin').addEventListener('keydown', e => { if (e.key === 'Enter') masuk(); });
        return;
      }
      const { semua, lengkap, aspek } = hitungRekap();
      const f = n => bulat(n).toLocaleString('id-ID');
      const batang = (label, v, warna) => `<div class="flex items-center gap-2 font-label-sm text-label-sm"><span class="w-10">${label}</span><div class="flex-1 h-3 rounded-full bg-surface-highlight overflow-hidden"><div class="h-full ${warna}" style="width:${v}%"></div></div><span class="w-10 text-right">${f(v)}</span></div>`;
      const hasil = lengkap.length ? aspek.map(x => kartu(`<h3 class="font-headline-md text-headline-md text-navy-depth">${x.nama}</h3>${batang('Awal', x.pre, 'bg-secondary-container')}${batang('Akhir', x.post, 'bg-primary')}
        <p class="font-body-md text-body-md">Selisih <b>${x.post >= x.pre ? '+' : ''}${f(x.post - x.pre)}</b> · N-Gain <b data-g="${x.k}">${x.g === null ? '-' : f(x.g)}</b> (${kategori(x.g)}, n=${x.n}) · ${x.naik} dari ${lengkap.length} siswa naik</p>`)).join('')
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

      halaman('Rekap Evaluasi', kartu(`<p class="font-body-lg text-body-lg">Terdaftar <b>${semua.length}</b> siswa · data lengkap (awal dan akhir) <b>${lengkap.length}</b></p><p class="font-body-md text-body-md text-on-surface-variant">Skor 0-100. N-Gain = (akhir − awal) / (100 − awal), dirata-rata per siswa. Rendah &lt; 0,3; sedang 0,3-0,7; tinggi &gt; 0,7. Siswa dengan skor awal 100 tidak dihitung N-Gain.</p>`) +
        hasil + minat + daftar +
        `<button id="ev-csv" class="${BIRU}">Unduh Data (Excel/CSV)</button><button id="ev-ekspor" class="${MUDA}">Unduh Cadangan (JSON)</button>
         <label class="${MUDA} cursor-pointer">Gabungkan Data Tablet Lain<input id="ev-impor" type="file" accept=".json,application/json" class="hidden"></label>`);

      klik($('#ev-csv'), () => unduh('evaluasi_jelajah_cita.csv', csv(), 'text/csv;charset=utf-8'));
      klik($('#ev-ekspor'), () => unduh('cadangan_evaluasi.json', JSON.stringify(E.peserta), 'application/json'));
      $('#ev-impor').addEventListener('change', async e => {
        try {
          const masuk = JSON.parse(await e.target.files[0].text());
          let baru = 0, lewat = 0;
          Object.values(masuk).forEach(p => {
            if (!p || typeof p.nama !== 'string' || !validTes(p.pre) || !validTes(p.post)) throw new Error('format');
            let id = `${p.kelas}-${p.absen}`;
            const lama = E.peserta[id];
            if (lama && lama.nama.toLowerCase() === p.nama.toLowerCase()) {
              // lengkapi tes yang belum ada tanpa menimpa data lama
              if (!lama.pre && p.pre) lama.pre = p.pre;
              if (!lama.post && p.post) { lama.post = p.post; lama.kuisSelesai = p.kuisSelesai; }
              lewat++; return;
            }
            while (E.peserta[id]) id += '*';
            E.peserta[id] = p; baru++;
          });
          simpanE(); L.rekap(); toast('Data digabungkan', `${baru} siswa baru, ${lewat} sudah ada.`);
        } catch (err) { toast('Berkas tidak bisa dibaca', 'Pilih berkas cadangan JSON dari aplikasi ini.'); }
      });
      $$('[data-hapus]').forEach(b => klik(b, () => {
        const id = b.dataset.hapus;
        modal('Hapus data siswa?', `<p class="text-center">Data ${esc(E.peserta[id].nama)} akan hilang permanen.</p>`, [{ teks: 'Batal' }, { teks: 'Ya, Hapus', fn: () => { if (E.aktif === id) pilihPeserta(null); delete E.peserta[id]; simpanE(); L.rekap(); } }]);
      }));
    };

    /* ---------- sambungan ke layar yang sudah ada ---------- */
    const splash = L.splash, beranda = L.beranda;
    L.splash = (...x) => {
      splash(...x);
      const b = $('#btnPlayGame'), baru = b.cloneNode(true);
      b.replaceWith(baru);
      klik(baru, () => go(aktif() && aktif().pre ? 'beranda' : 'evaluasi'));
    };
    L.beranda = (...x) => {
      beranda(...x);
      const p = aktif();
      const ket = !p ? 'Tes awal & tes akhir' : !p.pre ? 'Kerjakan tes awal dulu' : !p.post ? 'Tes akhir menunggumu' : 'Sudah lengkap ✓';
      const d = document.createElement('div');
      d.id = 'ev-kartu';
      d.className = 'bg-surface-container-lowest rounded-3xl p-margin flex items-center gap-space-sm shadow-[0_4px_0_0_#D8E9F8]';
      d.innerHTML = `<div class="w-11 h-11 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-navy-depth"><span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1">assignment</span></div><div class="flex-1"><p class="font-headline-md text-headline-md text-navy-depth">Evaluasi Petualang</p><p class="font-body-md text-body-md text-on-surface-variant">${ket}</p></div><span class="material-symbols-outlined text-primary">chevron_right</span>`;
      $('main > div').appendChild(d);
      klik(d, () => go('evaluasi'));
    };
  };
})();
