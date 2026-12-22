/* JELAJAH CITA - logika aplikasi (navigasi, kuis, koleksi, peta cita) */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const $ = (s, r = app) => r.querySelector(s);
  const $$ = (s, r = app) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'jelajahCita.v1';
  /* jalur : perjalanan pada cita-cita yang sedang dipilih { id, sampai: jumlah titik lulus, materi: {titik: true}, gagal: {titik: kali} }
     capai : bintang terbaik tiap titik { 'dokter-1': 3 }, dipakai untuk poin dan tetap ada walau cita-cita diganti
     lulus : profesi yang petanya sudah tamat, riwayat: cita-cita yang pernah ditinggalkan */
  const jalurBaru = id => ({ id, sampai: 0, materi: {}, gagal: {} });
  const awal = () => ({ nama: 'Petualang', suara: true, dibaca: {}, jalur: null, capai: {}, nilai: {}, lulus: {}, riwayat: [], cocok: 0, rasa: {}, mapel: {}, kelas: 'IV', semuaTerbuka: false, cita: null, langkah: null, langkahUntuk: null, refleksi: {}, tanya: {} });
  let S = awal();
  try { S = Object.assign(awal(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* abaikan */ }
  const kelasAktif = window.EVAL_KELAS_AWAL ? window.EVAL_KELAS_AWAL() : S.kelas;
  rapikanProgres(S, kelasAktif);
  const simpan = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ }
    if (window.EVAL_SINKRON) window.EVAL_SINKRON(S); // progres ikut tersimpan di data siswa
  };

  /* ---------- utilitas ---------- */
  const go = p => { if (location.hash === '#/' + p) render(); else location.hash = '#/' + p; };
  const back = () => { if (history.length > 1) history.back(); else go('beranda'); };
  const klik = (el, fn) => { if (!el) return; el.style.cursor = 'pointer'; el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); fn(e); }); };
  const tombol = (teks, root = app) => $$('button, a', root).filter(b => b.textContent.includes(teks));
  function ganti(root, lama, baru) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) if (n.nodeValue.includes(lama)) n.nodeValue = n.nodeValue.split(lama).join(baru);
  }
  // Mengisi batang progres yang berada satu kotak dengan teks tertentu
  function batang(teks, persen) {
    let e = $$('span,p').find(x => !x.children.length && x.textContent.includes(teks));
    while (e && e !== app && !e.querySelector('div.h-full')) e = e.parentElement;
    if (e && e !== app) e.querySelector('div.h-full').style.width = persen + '%';
  }
  const daun = (teks, root = app) => $$('*', root).find(e => !e.children.length && e.textContent.trim() === teks);

  function bicara(teks, selesai) {
    if (!S.suara) { toast('Suara dimatikan', 'Nyalakan lewat menu Pengaturan.'); return false; }
    if (!('speechSynthesis' in window)) { toast('Suara tidak tersedia', 'Browser ini belum mendukung suara.'); return false; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = 'id-ID'; u.rate = 0.9;
    u.onend = u.onerror = () => selesai && selesai();
    speechSynthesis.speak(u);
    return true;
  }
  function nada(benar) {
    if (!S.suara) return;
    try {
      const c = nada.c || (nada.c = new (window.AudioContext || window.webkitAudioContext)());
      (benar ? [523, 659, 784] : [220, 180]).forEach((f, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.frequency.value = f; g.gain.value = 0.08; o.connect(g); g.connect(c.destination);
        o.start(c.currentTime + i * 0.12); o.stop(c.currentTime + i * 0.12 + 0.11);
      });
    } catch (e) { /* abaikan */ }
  }

  let tToast, wToast = 0;
  const tutupToast = () => { const t = document.getElementById('jc-toast'); if (t) t.remove(); };
  function toast(judul, isi) {
    let t = document.getElementById('jc-toast');
    if (!t) { t = document.createElement('div'); t.id = 'jc-toast'; document.body.appendChild(t); }
    t.className = 'fixed left-1/2 -translate-x-1/2 bottom-24 z-[70] w-[calc(100%-2rem)] max-w-[440px] bg-inverse-surface text-inverse-on-surface rounded-2xl px-4 py-3 shadow-[0_4px_0_0_#001b3c]';
    t.innerHTML = `<p class="font-label-md text-label-md">${esc(judul)}</p><p class="font-body-md text-body-md opacity-80">${esc(isi || '')}</p>`;
    wToast = Date.now(); clearTimeout(tToast); tToast = setTimeout(() => t.remove(), 2600);
  }

  const BTN = 'w-full min-h-[52px] rounded-full font-label-lg text-label-lg flex items-center justify-center gap-2 px-4 active:translate-y-1 active:shadow-none transition-all ';
  const BIRU = BTN + 'bg-primary text-on-primary shadow-[0_4px_0_0_#0D56AD]';
  const MUDA = BTN + 'bg-surface-highlight text-primary shadow-[0_4px_0_0_#58B5E8]';
  function tutupModal() { const m = document.getElementById('jc-modal'); if (m) m.remove(); }
  function modal(judul, isi, aksi = [{ teks: 'Tutup' }], wajib = false) { // wajib: harus memilih tombol
    tutupModal(); tutupToast();
    const m = document.createElement('div');
    m.id = 'jc-modal';
    m.className = 'fixed inset-0 z-[60] flex items-end justify-center bg-navy-depth/40 backdrop-blur-sm p-4';
    m.innerHTML = `<div class="w-full max-w-[440px] max-h-[85vh] overflow-y-auto bg-surface-container-lowest rounded-3xl p-5 flex flex-col gap-3 text-on-surface"><h3 class="font-headline-lg text-headline-lg text-navy-depth text-center">${esc(judul)}</h3><div class="flex flex-col gap-2 font-body-md text-body-md">${isi}</div></div>`;
    aksi.forEach((a, i) => {
      const b = document.createElement('button');
      b.className = (i === 0 ? BIRU : MUDA) + ' shrink-0';
      b.textContent = a.teks;
      b.onclick = () => { tutupModal(); a.fn && a.fn(); };
      m.firstChild.appendChild(b);
    });
    m.addEventListener('click', e => { if (e.target === m && !wajib) tutupModal(); });
    document.body.appendChild(m);
    return m;
  }
  const baris = (ikon, judul, ket, id = '') => `<div ${id} class="flex items-center gap-3 bg-surface-highlight rounded-2xl p-3"><span class="material-symbols-outlined text-primary" style="font-variation-settings:'FILL' 1">${ikon}</span><div class="flex-1"><p class="font-label-md text-label-md text-navy-depth">${esc(judul)}</p><p class="text-on-surface-variant">${esc(ket)}</p></div></div>`;

  /* ---------- progres ---------- */
  let HASIL = null;
  const URUT = ['pesisir', 'kesehatan', 'pendidikan', 'teknologi', 'kreatif'];
  const SEMUA = Object.keys(PROFESI);
  const jumlahTitik = () => Object.keys(S.capai).length;
  // Bintang kartu: 1 profil dibaca, 2 petanya sudah lewat titik ke-3, 3 petanya tamat
  const bintangDari = id => (S.lulus[id] ? 3 : S.capai[id + '-2'] ? 2 : S.dibaca[id] ? 1 : 0);
  const jumlahDi = a => AREA[a].list.filter(bintangDari).length;
  const persenDi = a => Math.round(jumlahDi(a) / AREA[a].list.length * 100);
  const tuntas = a => jumlahDi(a) === AREA[a].list.length;
  const jumlahKartu = () => SEMUA.filter(bintangDari).length;
  const totalBintang = () => Object.values(S.capai).reduce((n, b) => n + b, 0);
  const totalPoin = () => jumlahKartu() * 10 + jumlahTitik() * 20 + totalBintang() * 10 + Math.min(10, S.cocok) * 10;
  const GELAR = ['Penjelajah Pemula', 'Penjelajah Rajin', 'Penjelajah Tangguh', 'Penjelajah Hebat', 'Penjelajah Cita'];
  const level = () => Math.min(5, 1 + Math.floor(jumlahTitik() / 2));
  const kelas = () => (window.EVAL_KELAS && window.EVAL_KELAS()) || S.kelas; // kelas siswa yang sedang aktif

  /* ---------- lima titik pada Peta Cita ---------- */
  const TITIK = [
    { jenis: 'kenal', nama: 'Kenali Pekerjaannya', ikon: 'badge' },
    { jenis: 'pelajaran' }, { jenis: 'pelajaran' },
    { jenis: 'jalur', nama: 'Keterampilan dan Sekolah', ikon: 'school' },
    { jenis: 'ujian', nama: 'Ujian Akhir', ikon: 'military_tech' }
  ];
  const IKON_MAPEL = { IPA: 'science', IPS: 'public', Matematika: 'calculate', 'Bahasa Indonesia': 'menu_book', 'Bahasa Inggris': 'translate', PJOK: 'directions_run', 'Pendidikan Pancasila': 'handshake', 'Seni Budaya': 'palette' };
  const pelajaran = (id, t) => (t === 1 ? MISI : MISI2)[id][kelas()];
  const infoTitik = (id, t) => {
    if (TITIK[t].jenis !== 'pelajaran') return { nama: TITIK[t].nama, ikon: TITIK[t].ikon, ket: { kenal: 'Profil, tugas, dan alat kerjanya', jalur: 'Yang perlu dilatih dan ditempuh', ujian: '5 soal dari semua titik' }[TITIK[t].jenis] };
    const x = pelajaran(id, t); return { nama: x.topik, ikon: IKON_MAPEL[x.mapel], ket: x.mapel };
  };
  const jalur = () => { if (!S.jalur || S.jalur.id !== S.cita) S.jalur = jalurBaru(S.cita); return S.jalur; };
  const titikTerbuka = t => S.semuaTerbuka || t <= jalur().sampai;
  const titikIni = () => Math.min(jalur().sampai, TITIK.length - 1);
  function pilihCita(id) {
    if (S.cita === id) return go('cita');
    const mulai = () => {
      if (S.cita) S.riwayat.push({ id: S.cita, sampai: jalur().sampai });
      S.cita = id; S.jalur = jalurBaru(id); S.dibaca[id] = true; K = HASIL = null; simpan(); nada(true); go('cita');
    };
    if (S.cita && jalur().sampai > 0 && jalur().sampai < TITIK.length)
      return modal('Ganti cita-cita?', `<p class="text-center">Kamu sudah melewati <b>${jalur().sampai} dari ${TITIK.length} titik</b> di Peta ${esc(PROFESI[S.cita].nama)}. Peta ${esc(PROFESI[id].nama)} dimulai dari titik pertama, dan perjalanan yang lama tidak bisa dilanjutkan.</p>`,
        [{ teks: 'Tetap ' + PROFESI[S.cita].nama }, { teks: 'Ganti ke ' + PROFESI[id].nama, fn: mulai }]);
    mulai();
  }

  function profil() {
    modal('Profil Petualang', baris('person', S.nama, 'Siswa SDN 5 Wakan') + baris('monetization_on', totalPoin() + ' Poin', 'Poin petualangan') + baris('star', totalBintang() + ' Bintang', 'Bintang terkumpul') + baris('style', jumlahKartu() + ` dari ${SEMUA.length} Kartu`, 'Koleksi profesi'),
      [{ teks: 'Tutup' }, { teks: 'Ubah di Pengaturan', fn: () => go('pengaturan') }]);
  }
  function lencana() {
    const L = [['sailing', 'Sahabat Bahari', 'pesisir'], ['health_and_safety', 'Pahlawan Sehat', 'kesehatan'], ['school', 'Bintang Kelas', 'pendidikan'], ['smart_toy', 'Jagoan Teknologi', 'teknologi'], ['palette', 'Seniman Cilik', 'kreatif']];
    modal('Piala Juara', L.map(([i, n, a]) => baris(tuntas(a) ? i : 'lock', n, tuntas(a) ? 'Sudah kamu raih!' : `Kenali ${jumlahDi(a)} dari ${AREA[a].list.length} profesi ${AREA[a].judul}`)).join('') + Object.keys(S.lulus).map(id => baris('trophy', 'Peta ' + PROFESI[id].nama + ' tamat', 'Kamu melewati semua titiknya!')).join(''));
  }
  function misiHarian() {
    const t = S.cita ? titikIni() : 0, tamat = S.cita && jalur().sampai >= TITIK.length, baca = SEMUA.find(id => !S.dibaca[id]);
    const m = modal('Misi Harian',
      baris('explore', !S.cita ? 'Pilih cita-citamu' : tamat ? 'Peta ' + PROFESI[S.cita].nama + ' tamat!' : `Titik ${t + 1}: ${infoTitik(S.cita, t).nama}`, !S.cita ? 'Lalu mulai perjalananmu' : tamat ? 'Coba cita-cita lain' : 'Lanjutkan Peta ' + PROFESI[S.cita].nama, `data-m="${tamat ? 'pilih' : 'cita'}"`) +
      (baca ? baris('menu_book', 'Baca profil ' + PROFESI[baca].nama, 'Dapatkan kartunya', `data-m="${PROFESI[baca].area === 'pesisir' ? 'profesi/' + baca : PROFESI[baca].area}"`) : baris('menu_book', 'Baca Profil', 'Semua profesi sudah kamu kenal ✓')) +
      baris('extension', 'Cocokkan Alat', 'Pasangkan profesi dan alatnya', 'data-m="cocok"'));
    $$('[data-m]', m).forEach(e => klik(e, () => { tutupModal(); K = null; go(e.dataset.m); }));
  }

  /* ---------- bagian yang dipakai banyak layar ---------- */
  // Urutan gambar: berkas lokal (assets/img), server Google, lalu ikon bila keduanya gagal
  function pasangGambar(img, ikon) {
    const berkas = (img.getAttribute('src') || '').split('/').pop().replace('.png', '');
    ikon = ikon || { 'pesisir-1': 'sailing', 'pesisir-2': 'set_meal', 'pesisir-3': 'water', 'pesisir-4': 'eco', 'profesi-1': 'sailing', 'kuis-1': 'sailing', 'hasil-1': 'sailing', 'kesehatan-1': 'health_and_safety', 'pendidikan-1': 'school', 'teknologi-1': 'smart_toy', 'beranda-1': 'person', 'benar-1': 'thumb_up', 'benar-2': 'sailing', 'peta-1': 'waves', 'peta-2': ' ' }[berkas] || 'travel_explore';
    img.onerror = () => {
      const url = img.dataset.url;
      if (url) { delete img.dataset.url; img.src = url; return; }
      const d = document.createElement('div');
      d.className = img.className;
      d.style.cssText = 'display:flex;align-items:center;justify-content:center;color:#005ab6;background:linear-gradient(160deg,#EAF6FF 0%,#C2E8FF 60%,#8BD5FD 100%)';
      d.innerHTML = `<span class="material-symbols-outlined" style="font-size:${Math.max(28, Math.min(88, img.clientHeight * 0.45 || 48))}px;font-variation-settings:'FILL' 1">${img.dataset.ikon || ikon}</span>`;
      img.replaceWith(d);
    };
  }
  function umum(nama) {
    $$('img[data-url]').forEach(img => pasangGambar(img));
    $$('nav a[data-path]').forEach(a => {
      const p = a.dataset.path === 'peta-cita' ? 'cita' : a.dataset.path;
      const aktif = p === nama || (nama === 'koleksi' && p === 'beranda');
      a.classList.toggle('bg-surface-highlight', aktif); a.classList.toggle('text-primary', aktif); a.classList.toggle('text-on-surface-variant', !aktif);
      klik(a, () => go(p));
    });
    const h = $('header');
    if (!h) return;
    $$('span', h).filter(s => !s.children.length).forEach(s => {
      const t = s.textContent.trim();
      if (t === 'arrow_back') klik(s.closest('button') || s.parentElement, back);
      if (t === 'person' || t === 'account_circle') klik(s.closest('button') || s.parentElement, profil);
      if (t === '120' || t === '1.250') s.textContent = totalPoin();
      if (t === '120 Poin') s.textContent = totalPoin() + ' Poin';
      if (t === '12 Bintang') s.textContent = totalBintang() + ' Bintang';
      if (t === '12 ⭐') s.textContent = totalBintang() + ' ⭐';
      if (t === 'Lv. 4') s.textContent = 'Lv. ' + level();
    });
  }

  /* ---------- layar ---------- */
  const L = {};

  L.splash = () => {
    const buka = id => { const m = $(id); m.classList.remove('hidden', 'opacity-0'); m.firstElementChild.classList.remove('scale-95'); };
    const tutup = id => $(id).classList.add('hidden', 'opacity-0');
    klik($('#btnGuide'), () => buka('#modalGuide'));
    klik($('#btnAbout'), () => buka('#modalAbout'));
    ['#btnCloseGuide', '#btnUnderstood'].forEach(b => klik($(b), () => tutup('#modalGuide')));
    ['#btnCloseAbout', '#btnOkAbout'].forEach(b => klik($(b), () => tutup('#modalAbout')));
    const ikon = () => { $('#soundIcon').textContent = S.suara ? 'volume_up' : 'volume_off'; };
    ikon();
    klik($('#soundToggleBtn'), () => { S.suara = !S.suara; simpan(); ikon(); if (!S.suara && window.speechSynthesis) speechSynthesis.cancel(); });
    klik($('#btnPlayGame'), () => { nada(true); go('beranda'); });
    // Kata "Hari ini aku jadi ..." berganti sendiri, atau saat ikon profesi diketuk
    const kata = $('#sp-kata'), ikon8 = $$('.sp-ikon');
    let ke = 0, jeda = 0;
    const jadi = i => { ke = i; kata.textContent = PROFESI[ikon8[i].dataset.prof].nama; [kata, ikon8[i]].forEach((e, j) => { const c = j ? 'kena' : 'ganti'; e.classList.remove(c); void e.offsetWidth; e.classList.add(c); }); };
    ikon8.forEach((b, i) => { const n = PROFESI[b.dataset.prof].nama; b.setAttribute('aria-label', n); klik(b, () => { jeda = 2; jadi(i); nada(true); if (S.suara && 'speechSynthesis' in window) bicara(n); }); });
    const putar = setInterval(() => { if (!kata.isConnected) return clearInterval(putar); if (jeda) { jeda--; return; } jadi((ke + 1) % ikon8.length); }, 2200);
    if (L.splash.sudah) $('.sp').classList.add('cepat'); // pembukaan penuh hanya sekali setiap aplikasi dibuka
    L.splash.sudah = true;
    klik($('#btnExit'), () => modal('Istirahat dulu?', '<p class="text-center">Progres petualanganmu sudah tersimpan.</p>', [{ teks: 'Lanjut Bermain' }, { teks: 'Ya, Keluar', fn: () => { window.close(); modal('Sampai jumpa! 👋', '<p class="text-center">Kamu boleh menutup halaman ini.</p>', [{ teks: 'Main Lagi' }]); } }]));
  };

  L.beranda = () => {
    ganti(app, 'Halo, Budi!', `Halo, ${S.nama}!`);
    const angka = (t, v) => { const e = daun(t); if (e) e.textContent = v; };
    const p = PROFESI[S.cita], t = p ? titikIni() : 0, sampai = p ? jalur().sampai : 0, persen = sampai / TITIK.length * 100;
    angka('180', totalPoin()); angka('12', totalBintang()); angka('3', sampai + '/5'); angka('Kunci', 'Titik');
    ganti(app, 'Lv. 2', 'Lv. ' + level()); ganti(app, 'Penjelajah Pemula', GELAR[level() - 1]);
    ganti(app, '4/20 Kartu', `${jumlahKartu()}/${SEMUA.length} Kartu`); ganti(app, '2 Baru', 'Ada misi');
    // Petualangan utama adalah Peta Cita dari cita-cita yang dipilih
    batang('65%', persen); ganti(app, '65%', persen + '%');    ganti(app, 'JELAJAH PROFESI', 'PETA CITA'); ganti(app, 'Petualangan 5 Dunia Pekerjaan Seru!', p ? 'Perjalananmu menjadi ' + p.nama : 'Pilih cita-citamu, lalu jelajahi petanya!'); ganti(app, '5 Dunia', '5 Titik');
    ganti(app, 'Dunia Pesisir & Kelautan', !p ? 'Belum memilih cita-cita' : sampai < 5 ? `Titik ${t + 1}: ${infoTitik(S.cita, t).nama}` : 'Semua titik lulus!');
    ganti(app, 'Lanjut Petualangan', !p ? 'Pilih Cita-Cita' : sampai >= 5 ? 'Lihat Petaku' : sampai ? 'Lanjutkan Perjalanan' : 'Mulai Perjalanan');
    const target = !p ? 'Pilih satu cita-cita' : sampai < 5 ? 'Luluskan titik ' + (t + 1) : 'Kenali profesi lain';
    ganti(app, 'Selesaikan 1 kuis di Desa Nelayan', target);
    const kartu = j => $$('h4').find(h => h.textContent.trim() === j).closest('.group');
    klik(kartu('Misi Harian'), misiHarian);
    klik(kartu('Koleksi Kartu'), () => go('koleksi'));
    klik(kartu('Piala Juara'), lencana);
    const kj = kartu('Peta Cita-Cita');
    klik(kj, () => go('peta'));
    // Dua menu tambahan memakai bentuk kartu yang sama
    const menu = (ikon, judul, ket, label, tuju) => {
      const k = kartu('Koleksi Kartu').cloneNode(true);
      $('.material-symbols-outlined', k).textContent = ikon; $('h4', k).textContent = judul; $('p', k).textContent = ket;
      $$('span', k).find(e => e.textContent.includes('Kartu')).textContent = label;
      kartu('Peta Cita-Cita').parentElement.appendChild(k); klik(k, () => go(tuju));
    };
    menu('extension', 'Cocokkan Alat', 'Pasangkan profesi dan alatnya', 'Permainan', 'cocok');
    menu('groups', 'Temu Profesi', 'Tulis pertanyaanmu', 'Praktisi', 'temu');
    ganti(kj, 'Peta Cita-Cita', 'Jelajah Profesi'); ganti(kj, 'Rancang mimpimu', 'Kenali 19 pekerjaan'); ganti(kj, 'Impian', '5 Dunia');
    const hero = $$('h2').find(h => h.textContent.includes('PETA CITA')).closest('.rounded-3xl');
    klik(hero, () => go('cita'));
    klik(tombol('Mulai')[0], () => go(S.cita && jalur().sampai >= 5 ? 'peta' : 'cita'));
    const fakta = ['Nelayan modern menggunakan radar dan GPS untuk melacak rute ikan ramah lingkungan! 🌊🐠', 'Penyu bisa kembali ke pantai tempat ia menetas untuk bertelur. 🐢', 'Akar hutan bakau menahan ombak dan menjadi rumah anak ikan. 🌱', 'Gendang Beleq adalah musik tradisional khas Lombok. 🥁'];
    const teks = $$('p').find(p => p.textContent.includes('radar dan GPS')); teks.textContent = fakta[0];
    let i = 0;
    klik(teks.closest('.rounded-3xl'), () => { i = (i + 1) % fakta.length; teks.textContent = fakta[i]; });
    klik(daun('Halo, ' + S.nama + '!').closest('.rounded-3xl'), profil);
  };

  L.peta = () => {
    const n = jumlahDi('pesisir'), p = persenDi('pesisir'), persen = Math.round(jumlahKartu() / SEMUA.length * 100);
    batang('Progres Petualangan Dunia', persen); batang('Misi Selesai di Dunia Ini', p);
    ganti(app, '★ Level 3', '★ Level ' + level()); ganti(app, 'Petualang Cilik Cerdas', GELAR[level() - 1]); ganti(app, '40%', persen + '%');
    ganti(app, '12 / 30 Bintang Terkumpul', `${jumlahKartu()} / ${SEMUA.length} Profesi Dikenal`); ganti(app, 'Progres Petualangan Dunia:', 'Kartu profesi:'); ganti(app, 'PETA JELAJAH CITA', 'JELAJAH PROFESI'); ganti(app, 'Misi Profesi', 'Jelajah Profesi');
    ganti(app, '3 dari 4 Misi Selesai (75%)', `${n} dari 4 Profesi (${p}%)`); ganti(app, '3 dari 4 Misi Selesai', `${n} dari 4 Profesi Dikenal`);
    ganti(app, '75% Misi', p + '% Dikenal'); ganti(app, '75% Tuntas', p + '% Tuntas');
    ganti(app, '3/4 Bintang ⭐', `${n}/4 Kartu`); ganti(app, '3/4 ⭐', n + '/4 ⭐'); ganti(app, '0/4', jumlahDi('kesehatan') + '/4');
    ganti(app, 'Misi Selesai di Dunia Ini:', 'Profesi di Dunia Ini:'); ganti(app, 'Profesi Dibuka', 'Profesi Dikenal'); ganti(app, '3 / 4', n + ' / 4');
    ganti(app, 'Lencana Khusus', 'Lencana'); ganti(app, '2 Didapat', URUT.filter(tuntas).length + ' / 5');
    ganti(app, 'Temukan 4 Profesi Bahari & Buka Pintu Area 2!', 'Kenali 4 profesi bahari di dekat kita!');
    if (tuntas('pesisir')) ganti(app, 'Sedang Dijelajahi 🧭', 'Tuntas ✓');
    $$('span.material-symbols-outlined').filter(e => e.textContent.trim() === 'sparkles').forEach(e => { e.textContent = 'auto_awesome'; });
    // Setiap dunia adalah anak langsung dari wadah peta, jadi area kliknya terpisah
    const wadah = $('#preview-sheet').parentElement.querySelector('.gap-10');
    const kotak = nama => { let e = $$('h2,h3', wadah).find(x => x.textContent.trim() === nama); while (e && e.parentElement !== wadah) e = e.parentElement; return e; };
    URUT.forEach((a, i) => {
      const k = kotak(AREA[a].judul);
      if (!k) return;
      $$('p', k).filter(e => e.textContent.includes('•')).forEach(e => { e.textContent = AREA[a].list.map(id => PROFESI[id].nama).join(' • '); });
      if (i) $$('span', k).filter(e => !e.children.length && /^(Syarat:|🔒 Buka:)/.test(e.textContent.trim())).forEach(e => { e.textContent = `✨ ${jumlahDi(a)} dari ${AREA[a].list.length} profesi dikenal`; });
      ganti(k, 'Siap Dibuka! 🔓', 'Terbuka ✨'); ganti(k, 'Buka Area Baru', 'Masuk Dunia'); ganti(k, 'Terkunci', 'Terbuka'); ganti(k, 'Puncak Petualangan 🔒', 'Terbuka ✨'); ganti(k, 'Area ', 'Dunia ');
      $$('span.material-symbols-outlined', k).filter(e => e.textContent.trim() === 'lock').forEach(e => { e.textContent = 'lock_open'; });
      klik(k, () => go(a));
    });
    const tb = tombol('Lanjut Petualangan');
    klik(tb[0], () => $('#preview-sheet').scrollIntoView({ behavior: 'smooth' }));
    klik(tb[tb.length - 1], () => go('pesisir'));
  };

  L.pesisir = () => {
    const ids = AREA.pesisir.list, n = jumlahDi('pesisir');
    batang('Progres Petualangan', persenDi('pesisir')); ganti(app, '3 dari 4 Profesi (75%)', `${n} dari 4 Profesi (${persenDi('pesisir')}%)`);
    const awalTombol = [tombol('Baca Ulang Rangkuman')[0], ...tombol('Mulai Belajar'), tombol('Mulai Petualangan')[0]];
    awalTombol.forEach((b, i) => {
      klik(b, () => go('profesi/' + ids[i]));
      const k = b.closest('.rounded-2xl'), bintang = bintangDari(ids[i]);
      ['Selesai Dipelajari', 'Tersedia', 'Misi Baru ✨'].forEach(t => ganti(k, t, bintang ? 'Sudah kenal ✓' : 'Belum kenal')); ganti(k, '+50 Poin', '+1 Kartu');
      if (!i) {
        if (!bintang) ganti(b, 'Baca Ulang Rangkuman', 'Mulai Belajar');
        $$('span.material-symbols-outlined', k).filter(e => e.textContent.trim() === 'star').forEach((e, j) => { e.style.opacity = j < bintang ? 1 : 0.25; });
        $$('span.material-symbols-outlined', k).filter(e => ['check_circle', 'verified'].includes(e.textContent.trim())).forEach(e => { if (!bintang) e.textContent = 'sailing'; });
      }
      if (bintang) {
        ganti(b, 'Mulai Belajar', 'Belajar Lagi'); ganti(b, 'Mulai Petualangan', 'Jelajahi Lagi');
        const baru = daun('BARU', k); if (baru) baru.remove();
      }
    });
    if (!bintangDari('nelayan')) { ganti(app, 'Ingin Mengulang Nelayan?', 'Mulai dari Nelayan, yuk!'); }
    ganti(app, 'Ulangi kuisnya untuk meraih 3 bintang!', 'Kenali pekerjaan yang dekat dengan kita.');
    klik(tombol('Lanjut Belajar Nelayan')[0], () => go('profesi/nelayan'));
  };

  L.profesi = id => {
    const p = PROFESI[id];
    if (!p) return go('peta');
    S.dibaca[id] = true; simpan();
    const tab = ['profil', 'tugas', 'pendidikan', 'keterampilan'];
    tab.forEach(t => klik($('#tab-btn-' + t), () => tab.forEach(x => {
      $('#content-' + x).classList.toggle('hidden', x !== t);
      $('#tab-btn-' + x).className = 'flex-1 py-2 px-1 flex flex-col items-center justify-center gap-0.5 rounded-xl transition-all ' + (x === t ? 'bg-primary text-on-primary shadow-[0_3px_0_0_#0D56AD]' : 'bg-transparent text-navy-depth');
    })));
    if (id !== 'nelayan') {
      ganti(app, 'Pak Nelayan', p.nama);
      ganti(app, 'Siapakah Nelayan?', `Siapakah ${p.nama}?`);
      const isi = (judul, ikon, teks) => `<div class="bg-surface-container-lowest rounded-2xl p-space-md shadow-[0_4px_0_0_#D8E9F8] flex gap-3"><span class="material-symbols-outlined text-primary">${ikon}</span><div><h3 class="font-headline-md text-headline-md text-navy-depth">${judul}</h3><p class="font-body-md text-body-md text-on-surface mt-1">${esc(teks)}</p></div></div>`;
      $('#content-profil').innerHTML = isi('Siapakah ' + esc(p.nama) + '?', p.ikon, p.profil) + isi('Aktivitas Seru', 'lightbulb', p.aktivitas);
      $('#content-tugas').innerHTML = isi('Tugas Sehari-hari', 'checklist', p.tugas);
      $('#content-pendidikan').innerHTML = isi('Jalur Sekolah', 'school', p.sekolah);
      $('#content-keterampilan').innerHTML = isi('Keahlian Hebat', 'auto_awesome', p.ahli);
      ganti(app, 'Uji pengetahuan Nelayanmu', 'Uji pengetahuanmu');
      ganti(app, 'Mengenal Tokoh Laut', 'Mengenal Profesi'); ganti(app, 'Bidang Maritim', AREA[p.area].judul);
      $$('main span.material-symbols-outlined').filter(e => ['waves', 'sailing'].includes(e.textContent.trim())).forEach(e => { e.textContent = p.ikon; });
      const kartu = { penyuluh: 1, kelautan: 2, konservasi: 3 }[id];
      const hero = $('main img');
      pakaiGambar(hero, kartu, p.ikon);
    }
    let main_ = false;
    const set = v => { main_ = v; $('#audio-icon').textContent = v ? 'pause_circle' : 'play_circle'; $('#audio-status').textContent = v ? 'Bercerita...' : 'Putar Suara'; };
    klik($('#audio-toggle-btn'), () => {
      if (main_) { speechSynthesis.cancel(); return set(false); }
      if (bicara(`${p.nama}. ${p.profil} Tugasnya: ${p.tugas}`, () => set(false))) set(true);
    });
    klik(tombol('share')[0], async () => {
      const teks = `JELAJAH CITA - ${p.nama}: ${p.profil}`;
      try { if (navigator.share) await navigator.share({ title: 'Jelajah Cita', text: teks }); else { await navigator.clipboard.writeText(teks); toast('Disalin!', 'Cerita profesi siap ditempel.'); } } catch (e) { toast('Belum bisa dibagikan', 'Coba lagi nanti.'); }
    });
    const mb = tombol('Tantangan Kuis')[0], punya = S.cita === id;
    ganti(mb, 'Tantangan Kuis!', punya ? 'Buka Peta Cita' : 'Jadikan Cita-Citaku'); ganti(mb, id === 'nelayan' ? 'Uji pengetahuan Nelayanmu' : 'Uji pengetahuanmu', punya ? 'Lanjutkan perjalananmu' : 'Mulai peta perjalanannya'); ganti(mb, '+50 Poin', '5 Titik');
    klik(mb, () => pilihCita(id));
  };

  // Memakai gambar profesi pesisir ke-n, atau ikon profesi bila tidak ada gambarnya
  function pakaiGambar(img, n, ikon) {
    if (!img) return;
    img.dataset.ikon = ikon;
    const d = document.createElement('template');
    d.innerHTML = SCREENS.pesisir.html;
    const g = n === undefined ? null : d.content.querySelectorAll('img')[n];
    if (g) { img.dataset.url = g.dataset.url; img.src = g.getAttribute('src'); }
    else { delete img.dataset.url; img.src = 'data:,'; }
  }

  /* ---------- kuis pesisir (layar 6, 7, 8) ---------- */
  let K = null;
  const acak = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const kuisBaru = (id, t) => ({ id, t, soal: soalTitik(id, kelas(), t), no: 0, nyawa: 3, tepat: 0, salah: false, opsi: null, terjawab: false, catatan: [] });

  L.kuis = nomor => {
    const t = +nomor, id = S.cita;
    if (!jalur().materi[t]) return location.replace('#/materi/' + t); // materi dulu, baru kuis
    if (!K || K.id !== id || K.t !== t || K.no >= K.soal.length) K = kuisBaru(id, t);
    if (K.terjawab) return location.replace('#/benar/' + t); // soal yang sudah benar tidak bisa dijawab dua kali
    const soal = K.soal[K.no], total = K.soal.length;
    ganti(app, 'Misi Profesi', `Kuis Titik ${t + 1}`);
    ganti(app, 'Soal 3 dari 5', `Soal ${K.no + 1} dari ${total}`);
    const q = $$('h1,h2,h3,p').find(e => e.textContent.includes('Alat apakah'));
    q.textContent = soal[0];
    ganti($('main'), 'Tantangan Bahari', `${PROFESI[id].nama} • ${soal[6]}`);
    if (id !== 'nelayan') pakaiGambar($('main img'), { penyuluh: 1, kelautan: 2, konservasi: 3 }[id], PROFESI[id].ikon);
    batang(`Soal ${K.no + 1} dari ${total}`, (K.no + 1) / total * 100);
    const nyawa = () => {
      $$('span.material-symbols-outlined').filter(s => s.textContent.trim() === 'favorite').forEach((h, i) => { h.style.opacity = i < K.nyawa ? 1 : 0.25; });
      const t = $$('span').find(s => /^\d Nyawa$/.test(s.textContent.trim())); if (t) t.textContent = K.nyawa + ' Nyawa';
    };
    nyawa();
    const btns = $$('#quiz-options-container button');
    const opsi = K.opsi || (K.opsi = acak(soal.slice(1, 5)));
    const tpl = btns[1].cloneNode(true), tplPilih = btns[0].cloneNode(true);
    let pilih = -1, els = [];
    const gambar = () => {
      const c = $('#quiz-options-container');
      c.innerHTML = ''; els = [];
      opsi.forEach((teks, i) => {
        const b = (i === pilih ? tplPilih : tpl).cloneNode(true);
        const badge = b.querySelector('div:first-child > div'); badge.textContent = 'ABCD'[i];
        const s = b.querySelector('div:first-child > span'); s.textContent = teks; s.classList.remove('truncate');
        klik(b, () => { pilih = i; gambar(); });
        c.appendChild(b); els.push(b);
      });
    };
    gambar();
    klik($('#btn-submit'), () => {
      if (pilih < 0) return toast('Pilih jawaban dulu ya!', 'Ketuk salah satu pilihan.');
      if (opsi[pilih] === soal[1]) { nada(true); if (!K.salah) K.tepat++; K.terjawab = true; K.catatan.push([soal[6], !K.salah]); return location.replace('#/benar/' + t); }
      nada(false); K.salah = true; K.nyawa--; nyawa();
      const b = els[pilih]; b.classList.add('goyang'); b.style.background = '#FEF2F2'; b.style.boxShadow = '0 4px 0 0 #DC2626';
      if (K.nyawa <= 0) {
        const g = jalur().gagal, kali = g[t] = (g[t] || 0) + 1; simpan();
        const pilihan = [{ teks: t === 4 ? 'Lihat Persiapan Ujian' : 'Baca Materi Lagi', fn: () => { K = null; go('materi/' + t); } }, { teks: 'Coba Kuis Lagi', fn: () => { K = null; render(); } }];
        if (kali >= 2) pilihan.push({ teks: 'Ganti Cita-Cita', fn: () => { K = null; go('pilih'); } });
        modal('Belum lulus, tidak apa-apa! 💪', `<p class="text-center">${kali < 2 ? 'Nyawamu habis. Baca lagi materinya sebentar, lalu coba kembali.' : `Kamu sudah mencoba ${kali} kali, hebat! Coba baca materinya pelan-pelan, atau ajak teman belajar bersama. Kalau ternyata minatmu berbeda, kamu juga boleh mengganti cita-cita.`}</p>`, pilihan, true);
      }
      else toast('Belum tepat', 'Coba pilihan lain, kamu pasti bisa!');
    });
  };

  const judulSoal = (soal, id) => (['Tugas', 'Keterampilan', 'Pendidikan'].includes(soal[6]) ? `${soal[6]} ${PROFESI[id].nama}` : `${soal[6]} untuk ${PROFESI[id].nama}`);
  L.benar = nomor => {
    const t = +nomor, id = S.cita;
    if (!K || K.t !== t || !K.terjawab) return location.replace('#/kuis/' + t);
    const soal = K.soal[K.no], terakhir = K.no === K.soal.length - 1;
    ganti(app, 'Misi Profesi', `Kuis Titik ${t + 1}`);
    const p = $$('p').find(e => e.textContent.includes('Tepat sekali! Jaring'));
    if (p) p.textContent = soal[5];
    ganti(app, 'Alat Nelayan Ramah Laut', judulSoal(soal, id));
    ganti(app, 'Jaring tradisional menjaga terumbu karang tetap lestari untuk masa depan!', TITIK[t].jenis === 'pelajaran' ? pelajaran(id, t).guna : PROFESI[id].aktivitas);
    ganti(app, '+10 Poin', `${K.tepat} soal`); ganti(app, '+1 Bintang ⭐', `${K.no + 1} dari ${K.soal.length}`);
    if (id !== 'nelayan') $$('main img').slice(1).forEach(img => pakaiGambar(img, undefined, PROFESI[id].ikon));
    const c = $('#confetti-field');
    const warna = ['#005ab6', '#FFD447', '#22C55E', '#FB923C', '#A78BFA'];
    for (let i = 0; c && i < 30; i++) {
      const d = document.createElement('div');
      d.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:${Math.random() * 60}%;width:8px;height:8px;border-radius:${i % 2 ? '50%' : '2px'};background:${warna[i % 5]};opacity:.7`;
      c.appendChild(d);
    }
    if (terakhir) ganti($('#btn-next-question'), 'Lanjut ke Soal Berikutnya', 'Lihat Hasil');
    klik($('#btn-next-question'), () => {
      K.no++; K.salah = false; K.opsi = null; K.terjawab = false;
      if (K.no >= K.soal.length) return selesaiKuis();
      location.replace('#/kuis/' + t);
    });
  };

  function selesaiKuis() {
    const { id, t, tepat, catatan } = K, total = K.soal.length, kunci = id + '-' + t, j = jalur();
    const nilai = Math.round(tepat / total * 100), bintang = Math.max(1, 3 - (total - tepat)); // tiap soal yang tidak tepat sekali coba mengurangi 1 bintang
    const lama = S.capai[kunci] || 0, lulusBaru = t === j.sampai;
    if (!lama) catatan.forEach(([m, benar]) => { const x = S.mapel[m] || [0, 0]; S.mapel[m] = [x[0] + (benar ? 1 : 0), x[1] + 1]; }); // hanya percobaan pertama
    S.capai[kunci] = Math.max(lama, bintang); S.nilai[kunci] = Math.max(S.nilai[kunci] || 0, nilai);
    if (lulusBaru) j.sampai++;
    if (j.sampai >= TITIK.length) S.lulus[id] = true;
    HASIL = { kunci, nilai, bintang, total, tepat, tambah: Math.max(0, bintang - lama), poin: (lama ? 0 : 20) + Math.max(0, bintang - lama) * 10, baru: lulusBaru };
    K = null; simpan();
    location.replace('#/hasil/' + t);
  }

  L.hasil = nomor => {
    const t = +nomor, id = S.cita, kunci = id + '-' + t;
    if (!S.capai[kunci] || jalur().sampai <= t && !S.semuaTerbuka) return location.replace('#/cita');
    const total = t === 4 ? 5 : 3, terbaik = S.nilai[kunci] || 0, akhir = t === TITIK.length - 1;
    // Setelah halaman dimuat ulang, yang ditampilkan adalah nilai terbaik yang tersimpan
    const h = HASIL && HASIL.kunci === kunci ? HASIL : { nilai: terbaik, bintang: S.capai[kunci], total, tepat: Math.round(terbaik / 100 * total), poin: 0, tambah: 0, baru: false };
    ganti(app, 'Nilai Sempurna: 100!', h.nilai === 100 ? 'Nilai Sempurna: 100!' : `Nilai Kamu: ${h.nilai}`);
    ganti(app, 'Menjawab 5 Soal dengan Benar', `Menyelesaikan ${h.total} Soal (${h.tepat} tepat sekali coba)`);
    const info = infoTitik(id, t), nama = PROFESI[id].nama;
    ganti(app, 'Misi Profesi', 'Peta ' + nama); ganti(app, 'Misi Bahari Selesai!', akhir ? `Peta ${nama} Tamat!` : `Titik ${t + 1} Lulus!`);
    ganti(app, 'Kartu Koleksi', `Titik ${t + 1} dari 5`); ganti(app, 'Nelayan Tangguh', info.nama);
    ganti(app, 'Penjaga kelestarian laut Nusantara yang andal mengarungi ombak samudera.', akhir ? `Kamu sudah melewati seluruh perjalanan menjadi ${nama}!` : `Selanjutnya: ${infoTitik(id, t + 1).nama}`);
    ganti(app, 'Mengenal Profil & Alat Nelayan', `Melewati titik ${info.nama}`); ganti(app, 'Membuka Fakta Konservasi Laut', akhir ? 'Menamatkan Peta Cita' : `Membuka titik ${t + 2} di peta`); ganti(app, 'Bintang Bahari', 'Bintang');
    pakaiGambar($('main img'), undefined, info.ikon);
    const plus3 = daun('+3'); if (plus3) plus3.textContent = '+' + h.tambah;
    const plus50 = daun('+50'); if (plus50) plus50.textContent = '+' + h.poin;
    if (!h.baru) { const b = daun('Baru!'); if (b) b.textContent = 'Lulus'; }
    $$('main span.material-symbols-outlined').filter(s => s.textContent.trim() === 'star').slice(-3).forEach((s, i) => { if (i >= h.bintang) s.style.opacity = 0.25; });
    const [b1, b2, b3] = [tombol('Simpan ke Koleksi')[0], tombol('Ulangi Misi')[0], tombol('Pilih Misi Lain')[0]];
    ganti(b1, 'Simpan ke Koleksi & Lanjut', akhir ? 'Lihat Petaku' : 'Lanjut Perjalanan'); ganti(b1, 'bookmarks', 'explore'); ganti(b2, 'Ulangi Misi', 'Ulangi Kuis'); ganti(b3, 'Pilih Misi Lain di Peta', akhir ? 'Coba cita-cita lain' : 'Baca materinya lagi');
    klik(b1, () => go('cita'));
    klik(b2, () => { K = null; go('kuis/' + t); });
    klik(b3, () => go(akhir ? 'pilih' : 'materi/' + t));
    konfeti($('#confetti-canvas'));
  };

  function konfeti(cv) {
    if (!cv) return;
    const x = cv.getContext('2d'), w = cv.width = cv.offsetWidth, h = cv.height = cv.offsetHeight;
    const warna = ['#005ab6', '#FFD447', '#22C55E', '#FB923C', '#A78BFA'];
    const P = Array.from({ length: 60 }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, v: 0.5 + Math.random(), c: warna[i % 5] }));
    (function f() {
      if (!cv.isConnected) return;
      x.clearRect(0, 0, w, h);
      P.forEach(p => { p.y = (p.y + p.v) % h; x.fillStyle = p.c; x.fillRect(p.x, p.y, 6, 8); });
      requestAnimationFrame(f);
    })();
  }

  /* ---------- koleksi ---------- */
  L.koleksi = () => {
    const filter = $$('.filter-btn'), contoh = $$('.card-item'), grid = $('#cardsGrid');
    const kategori = ['semua', ...URUT], label = { pesisir: 'Pesisir', kesehatan: 'Kesehatan', pendidikan: 'Pendidikan', teknologi: 'Teknologi', kreatif: 'Kreatif' };
    const foto = { nelayan: 0, dokter: 1, guru: 2, robotika: 4 }; // profesi yang punya ilustrasi kartu
    const polosBuka = contoh[1].cloneNode(true), polosKunci = contoh[5].cloneNode(true);
    // Satu kartu untuk setiap profesi; terbuka setelah kuisnya selesai
    const kartu = SEMUA.map(id => {
      const p = PROFESI[id], b = bintangDari(id), c = (b && foto[id] !== undefined ? contoh[foto[id]] : b ? polosBuka : polosKunci).cloneNode(true);
      const teks = (lama, baru) => { const e = $$('span,div', c).find(x => !x.children.length && x.textContent.trim() === lama); if (e) e.textContent = baru; };
      c.dataset.category = p.area; c.dataset.id = id;
      if (b) {
        ['Ahli Bahari', 'Kesehatan', 'Pendidikan', 'Teknologi'].forEach(t => teks(t, label[p.area]));
        ['Nelayan Tangguh', 'Dokter Cilik', 'Guru Inspiratif', 'Ahli IT & Robotik'].forEach(t => teks(t, p.nama));
        $$('span.material-symbols-outlined', c).filter(e => e.textContent.trim() === 'star').forEach((e, i) => { e.style.cssText = `font-variation-settings:'FILL' 1;color:#DDA210;opacity:${i < b ? 1 : 0.25}`; });
        const img = $('img', c); img.dataset.ikon = p.ikon;
        if (foto[id] === undefined) { delete img.dataset.url; img.src = 'data:,'; }
        pasangGambar(img, p.ikon);
      } else { teks('Rahasia', label[p.area]); teks('Petani Modern', p.nama); teks('agriculture', p.ikon); teks('Selesaikan Dunia Pangan', 'Baca profilnya'); }
      return c;
    });
    grid.replaceChildren(...kartu);
    filter.forEach((b, i) => klik(b, () => {
      filter.forEach(o => {
        const on = o === b;
        ['bg-primary', 'text-on-primary', 'shadow-[0_3px_0_0_#0D56AD]'].forEach(c => o.classList.toggle(c, on));
        ['bg-surface-container-lowest', 'text-navy-depth', 'shadow-[0_3px_0_0_#D8E9F8]'].forEach(c => o.classList.toggle(c, !on));
      });
      kartu.forEach(c => { c.style.display = i === 0 || c.dataset.category === kategori[i] ? '' : 'none'; });
    }));
    const buka = (judul, kat, fakta, b) => {
      $('#modalStarsText').textContent = b + ' Bintang';
      $('#modalCardTitle').textContent = judul; $('#modalCategoryBadge').textContent = kat; $('#modalFactText').textContent = fakta;
      $('#cardDetailModal').classList.remove('hidden');
      klik0 = () => bicara(judul + '. ' + fakta);
    };
    let klik0 = () => {};
    klik($('#audioButton'), () => klik0());
    kartu.forEach(c => {
      const id = c.dataset.id, p = PROFESI[id], b = bintangDari(id);
      klik(c, () => {
        if (b) return buka(p.nama, label[p.area], p.profil, b);
        $('#lockedCardName').textContent = p.nama; $('#lockedHintMsg').textContent = `Baca profil ${p.nama} di ${AREA[p.area].judul} untuk membuka kartu ini.`;
        $('#lockedHintModal').classList.remove('hidden');
      });
      $$('span.material-symbols-outlined', c).filter(s => s.textContent.trim() === 'volume_up').forEach(s => klik(s.parentElement, () => bicara(p.nama + '. ' + p.profil)));
    });
    $$('#cardDetailModal button').filter(b => b.id !== 'audioButton').forEach(b => klik(b, () => { $('#cardDetailModal').classList.add('hidden'); if (window.speechSynthesis) speechSynthesis.cancel(); }));
    $$('#lockedHintModal button').forEach(b => klik(b, () => $('#lockedHintModal').classList.add('hidden')));
    const n = jumlahKartu(), persen = Math.round(n / SEMUA.length * 100);
    batang('5 dari 20 Kartu', persen);
    ganti(app, '5 dari 20 Kartu', `${n} dari ${SEMUA.length} Kartu`); ganti(app, '25%', persen + '%');
    if (n >= 8) ganti(app, 'Dapatkan 3 kartu lagi untuk membuka lencana', 'Selamat, kamu meraih lencana');
    else ganti(app, 'Dapatkan 3 kartu lagi', `Dapatkan ${8 - n} kartu lagi`);
  };

  /* ---------- peta cita-cita ---------- */
  const KARTU_LANGKAH = 'step-card bg-surface-container-lowest rounded-xl p-3 flex items-start gap-3 shadow-[0_3px_0_0_#D8E9F8] cursor-pointer transition-transform active:scale-[0.99]';
  function htmlLangkah(l) {
    const selesai = l.s === 2, jalan = l.s === 1;
    return `<div class="${KARTU_LANGKAH}">
      <button type="button" class="check-toggle shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 ${selesai ? 'bg-success-green text-on-primary shadow-[0_2px_0_0_#15803D]' : 'bg-surface-container-lowest text-outline-variant shadow-[0_2px_0_0_#D8E9F8]'}"><span class="material-symbols-outlined text-[20px]">${selesai ? 'check' : 'radio_button_unchecked'}</span></button>
      <div class="flex flex-col flex-1 min-w-0"><p class="step-text font-body-md text-body-md text-on-surface ${selesai ? 'line-through opacity-70' : ''}">${esc(l.t)}</p>
      <div class="flex items-center gap-2 mt-1"><span class="step-tag font-label-sm text-label-sm px-2 py-0.5 rounded-md ${selesai ? 'text-success-green bg-surface-container-high' : jalan ? 'text-primary bg-surface-container-highest' : 'text-on-surface-variant bg-surface-container-low'}">${selesai ? '✓ SELESAI' : jalan ? '⚡ SEDANG DIKERJAKAN' : 'RENCANA'}</span></div></div>
      ${l.sendiri ? '<span class="hapus material-symbols-outlined text-[18px] text-outline" role="button" aria-label="Hapus">delete</span>' : ''}</div>`;
  }
  L.rencana = () => {
    const daftar = $('#steps-list');
    if (!PROFESI[S.cita]) return go('cita');
    ganti($('header'), 'Peta Cita', 'Rencanaku');
    // Langkah bawaan mengikuti cita-cita yang dipilih; langkah buatan siswa tetap dipertahankan
    if (!S.langkah || S.langkahUntuk !== S.cita) {
      const p = PROFESI[S.cita], buat = t => ({ t, s: 0 });
      const bawaan = p ? [`Menamatkan Peta Cita ${p.nama}`, `Mencari tahu jalur sekolahnya: ${p.sekolah}`, `Mencoba aktivitas: ${p.aktivitas}`, 'Bertanya kepada narasumber Temu Profesi', 'Menceritakan cita-citaku kepada orang tua atau guru'].map(buat) : [];
      S.langkah = [...bawaan, ...(S.langkah || []).filter(l => l.sendiri)]; S.langkahUntuk = S.cita; simpan();
    }
    const sorot = () => $$('.step-card', daftar).forEach((c, i) => { if (S.langkah[i].s === 1) c.classList.add('!bg-surface-highlight', '!shadow-[0_3px_0_0_#58B5E8]'); });
    const gambar = () => {
      daftar.innerHTML = S.langkah.map(htmlLangkah).join('') || '<p class="font-body-md text-body-md text-on-surface-variant text-center p-3">Pilih cita-citamu dulu, lalu langkahnya akan muncul di sini.</p>'; sorot();
      const n = S.langkah.filter(l => l.s === 2).length, t = S.langkah.length, p = t ? Math.round(n / t * 100) : 0;
      $('#progress-text').textContent = `${n} dari ${t} Selesai (${p}%)`;
      $('#progress-bar-fill').style.width = p + '%';
    };
    gambar();
    daftar.addEventListener('click', e => {
      const c = e.target.closest('.step-card'); if (!c) return;
      const i = $$('.step-card', daftar).indexOf(c);
      if (e.target.closest('.hapus')) S.langkah.splice(i, 1);
      else { S.langkah[i].s = S.langkah[i].s === 2 ? 1 : 2; nada(S.langkah[i].s === 2); }
      simpan(); gambar();
    });
    const m = $('#modal-new-step'), input = $('#input-step-text');
    const tutup = () => m.classList.add('hidden');
    klik($('#btn-add-step'), () => { m.classList.remove('hidden'); input.value = ''; input.focus(); });
    klik($('#btn-close-modal'), tutup); klik($('#btn-cancel-modal'), tutup);
    const tambah = () => {
      const t = input.value.trim(); if (!t) return toast('Tulis dulu langkahmu', '');
      S.langkah.push({ t: t.slice(0, 120), s: 0, sendiri: true }); simpan(); tutup(); gambar();
    };
    klik($('#btn-submit-step'), tambah);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); tambah(); } });
    // Refleksi Cita-Cita: jawabannya masuk ke rekap guru
    const TANYA = [['alasan', 'Mengapa kamu memilih cita-cita itu?'], ['keterampilan', 'Keterampilan apa yang ingin kamu latih?'], ['pelajaran', 'Pelajaran apa yang perlu kamu tekuni?']];
    const ref = document.createElement('div');
    ref.className = 'bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-3';
    ref.innerHTML = '<h3 class="font-headline-md text-headline-md text-navy-depth">Refleksi Cita-Citaku</h3>' + TANYA.map(([k, t]) => `<label class="flex flex-col gap-1 font-label-md text-label-md text-navy-depth">${t}<textarea data-r="${k}" maxlength="200" rows="2" class="rounded-2xl bg-surface-highlight px-4 py-3 font-body-md text-body-md">${esc(S.refleksi[k] || '')}</textarea></label>`).join('');
    $('#btn-save-plan').parentElement.before(ref);
    $$('[data-r]', ref).forEach(t => t.addEventListener('input', () => { S.refleksi[t.dataset.r] = t.value; simpan(); }));
    ganti(app, 'Kelas 4 • SDN 5 Wakan', (window.EVAL_KELAS && window.EVAL_KELAS() ? 'Kelas ' + window.EVAL_KELAS() + ' • ' : '') + 'SDN 5 Wakan');
    klik($('#btn-save-plan'), () => { simpan(); toast('Berhasil Disimpan! ⭐', 'Rencanamu tersimpan di perangkat ini.'); });
    const tampil = () => {
      const p = PROFESI[S.cita];
      ganti(app, 'Nahkoda Kapal Laut 🚢', p.nama);
      ganti(app, 'Menjelajahi samudra luas nusantara', AREA[p.area].judul);
      const img = $('main img');
      if (img) { const d = document.createElement('div'); d.className = img.className + ' flex items-center justify-center bg-secondary-container'; d.innerHTML = `<span class="material-symbols-outlined text-primary" style="font-size:44px">${p.ikon}</span>`; img.replaceWith(d); }
    };
    tampil();
    ganti(app, 'Simpan Peta Cita-Cita', 'Simpan Rencanaku');
    ganti(app, 'Ganti Cita-Cita ✏️', 'Buka Peta Cita'); klik($('#btn-change-dream'), () => go('cita'));
  };

  /* ---------- area 2, 3, 4 (dan 5) ---------- */
  function area(a, awalId) {
    const ids = AREA[a].list;
    const judulDetail = { kesehatan: 'Dokter Cilik', pendidikan: 'Guru Inspiratif', teknologi: 'Programmer Cilik' }[a];
    const h = daun(judulDetail) || $$('h2,h3,h4,span').find(e => e.textContent.trim().startsWith(judulDetail));
    const detail = h.closest('section') || $('#detail-preview') || h.closest('main > div > div');
    const paragraf = ['Profil Utama', 'Tugas Sehari-hari', 'Sekolah & Jalur Cita-Cita', 'Keahlian & Karakter Hebat'].map(j => {
      const e = $$('h3,h4,h5,span,p').find(x => x.textContent.trim() === j);
      return e && (e.nextElementSibling || e.parentElement.querySelector('p'));
    });
    const w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
    let aktTeks = null, n, lewatJudul = false;
    while ((n = w.nextNode())) {
      const t = n.nodeValue.trim();
      if (lewatJudul && t) { aktTeks = n; break; }
      const m = t.match(/^Aktivitas (Utama:|Kelas:|Kelas Seru!)\s*/);
      if (m) { if (t.length > m[0].length) { aktTeks = n.splitText(n.nodeValue.indexOf(m[0].trim()) + m[0].trim().length); break; } lewatJudul = true; }
    }
    const titik = $('header') && $$('header span').find(e => e.textContent.trim() === '•'); if (titik) titik.remove();
    const n4 = jumlahDi(a), pr = persenDi(a);
    batang('1 dari 4 Profesi (25%)', pr); ganti(app, '1 dari 4 Profesi (25%)', `${n4} dari 4 Profesi (${pr}%)`);
    ['1 / 4 Sehat', '1 / 4 Terbuka', '1 / 4 Ahli Terbuka'].forEach(t => ganti(app, t, `${n4} / 4 Dikenal`));
    let aktif = ids[0];
    // Kotak kuis lama di halaman ini diganti alur misi
    let kotak = $$('span,p').find(e => e.textContent.trim() === 'Soal 1 dari 3');
    while (!kotak.textContent.includes('Siapakah yang bertugas')) kotak = kotak.parentElement;
    while (kotak.parentElement.textContent.trim() === kotak.textContent.trim() || !kotak.textContent.includes('Kuis Cepat')) kotak = kotak.parentElement;
    kotak.classList.add('hidden');
    const tm = $$('button, a').find(b => /Coba Tantangan Kuis/.test(b.textContent));
    ganti(app, '+50 Poin Eksplorasi', '+1 Kartu Profesi'); ganti(app, '+50 Poin', '+1 Kartu Profesi');
    const teksMisi = $$('span', tm).find(e => /Coba/.test(e.textContent)) || tm;
    klik(tm, () => pilihCita(aktif));
    const pilih = (id, gulir) => {
      aktif = id; const p = PROFESI[id];
      h.childNodes[0].nodeValue = id === ids[0] ? judulDetail + ' ' : p.nama;
      [p.profil, p.tugas, p.sekolah, p.ahli].forEach((t, i) => { if (paragraf[i]) paragraf[i].textContent = t; });
      if (aktTeks) aktTeks.nodeValue = ' ' + p.aktivitas;
      teksMisi.textContent = S.cita === id ? 'Buka Peta Cita' : 'Jadikan Cita-Citaku';
      if (gulir) h.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const btns = $$('button').filter(b => /Pelajari/.test(b.textContent));
    btns.forEach((b, i) => { // label status tiap kartu mengikuti progres
      let k = b; while (!k.querySelector('h4')) k = k.parentElement;
      const s = bintangDari(ids[i]) ? 'Sudah kenal ✓' : 'Belum kenal';
      $$('span', k).forEach(e => [...e.childNodes].filter(x => x.nodeType === 3 && /^(Siap Belajar • Populer|Tersedia|Misi Baru( 💡)?|Aktif Dipilih|Level 2|Level 2 • Tersedia)$/.test(x.nodeValue.trim())).forEach(x => { x.nodeValue = s; }));
    });
    btns.forEach((b, i) => klik(b, () => { if (!S.dibaca[ids[i]]) toast('Kartu baru! 🎴', PROFESI[ids[i]].nama + ' masuk ke koleksimu.'); S.dibaca[ids[i]] = true; simpan(); pilih(ids[i], true); }));
    klik(tombol('Putar Suara')[0], () => { const p = PROFESI[aktif]; bicara(`${p.nama}. ${p.profil} ${p.tugas}`); });
    $$('button').filter(b => /Kembali ke Peta/.test(b.textContent)).forEach(b => klik(b, () => go('peta')));
    pilih(ids.includes(awalId) ? awalId : ids[0], false);
  }

  L.kesehatan = id => area('kesehatan', id);
  L.pendidikan = id => area('pendidikan', id);
  L.teknologi = id => area('teknologi', id);

  const kepala = judul => `<header class="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl"><div class="h-20 max-w-[480px] mx-auto px-margin-mobile flex items-center gap-3"><button id="kb" aria-label="Kembali" class="w-11 h-11 rounded-2xl bg-surface-container-lowest shadow-[0_3px_0_0_#D8E9F8] flex items-center justify-center"><span class="material-symbols-outlined">arrow_back</span></button><span class="font-headline-md text-headline-md text-navy-depth">${judul}</span></div></header>`;

  /* Area 5 memakai gaya yang sama (di desain Stitch belum ada layarnya) */
  L.kreatif = () => {
    app.innerHTML = `<header class="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl"><div class="h-20 max-w-[480px] mx-auto px-margin-mobile flex items-center gap-3"><button id="kb" class="w-11 h-11 rounded-2xl bg-surface-container-lowest shadow-[0_3px_0_0_#D8E9F8] flex items-center justify-center"><span class="material-symbols-outlined">arrow_back</span></button><span class="font-headline-md text-headline-md text-navy-depth">Dunia Kreatif &amp; Seni</span></div></header>
    <main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-20 pb-10 flex flex-col gap-space-md">
      <div class="bg-primary text-on-primary rounded-3xl p-margin shadow-[0_6px_0_0_#0D56AD]"><span class="font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full">ZONA EKSPLORASI • AREA 5</span><h1 class="font-headline-xl-mobile text-headline-xl-mobile mt-2">Dunia Kreatif &amp; Seni</h1><p class="font-body-md text-body-md">Mengenal para pencipta karya yang indah</p></div>
      ${AREA.kreatif.list.map(k => { const p = PROFESI[k]; return `<div class="bg-surface-container-lowest rounded-3xl p-space-md shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-2"><div class="flex items-center gap-3"><div class="w-12 h-12 rounded-2xl bg-surface-highlight flex items-center justify-center text-primary"><span class="material-symbols-outlined">${p.ikon}</span></div><div><h3 class="font-headline-md text-headline-md text-navy-depth">${p.nama}</h3><span class="font-label-sm text-label-sm text-primary">${bintangDari(k) ? 'Sudah kenal ✓' : 'Belum kenal'}</span></div></div><p class="font-body-md text-body-md text-on-surface-variant">${p.profil}</p><button data-p="${k}" class="${MUDA}">Pelajari Profesi</button></div>`; }).join('')}
</main>`;
    klik($('#kb'), back);
    $$('[data-p]').forEach(b => klik(b, () => { const p = PROFESI[b.dataset.p]; S.dibaca[b.dataset.p] = true; simpan(); modal(p.nama, baris('badge', 'Profil', p.profil) + baris('checklist', 'Tugas', p.tugas) + baris('school', 'Sekolah', p.sekolah) + baris('auto_awesome', 'Keahlian', p.ahli) + baris('lightbulb', 'Aktivitas', p.aktivitas), [{ teks: S.cita === b.dataset.p ? 'Buka Peta Cita' : 'Jadikan Cita-Citaku', fn: () => pilihCita(b.dataset.p) }, { teks: 'Putar Suara', fn: () => bicara(p.nama + '. ' + p.profil) }, { teks: 'Tutup' }]); }));
  };

  /* ---------- memilih cita-cita ---------- */
  // Kerangka halaman dengan kepala dan menu bawah yang sama seperti Beranda
  function bingkai(judul, isi) {
    const tpl = document.createElement('template');
    tpl.innerHTML = SCREENS.beranda.html;
    app.innerHTML = tpl.content.querySelector('header').outerHTML + isi + tpl.content.querySelector('nav').outerHTML;
    ganti($('header'), 'Beranda', judul);
    umum('cita');
  }
  L.pilih = () => {
    bingkai('Pilih Cita-Cita', `<main class="pc-utama">
      <div class="pc-ajak"><span class="material-symbols-outlined">rocket_launch</span><div><h1>${S.cita ? 'Mau mencoba cita-cita lain?' : 'Kamu ingin menjadi apa?'}</h1><p>${S.cita ? 'Peta yang baru selalu dimulai dari titik pertama.' : 'Pilih satu. Setiap cita-cita punya peta perjalanannya sendiri.'}</p></div></div>
      ${URUT.map(a => `<section><h2>${AREA[a].judul}</h2><div class="pc-kisi">${AREA[a].list.map(id => `<button type="button" data-c="${id}" class="pc-pilihan ${a}" ${S.cita === id ? 'aria-current="true"' : ''}><span class="material-symbols-outlined">${PROFESI[id].ikon}</span>${esc(PROFESI[id].nama)}${S.lulus[id] ? '<i>Tamat</i>' : S.cita === id ? '<i>Sekarang</i>' : ''}</button>`).join('')}</div></section>`).join('')}</main>`);
    $$('[data-c]').forEach(b => klik(b, () => {
      const id = b.dataset.c, p = PROFESI[id];
      modal(p.nama, `<p class="text-center">${esc(p.profil)}</p>` + [1, 2].map(t => { const x = pelajaran(id, t); return baris(IKON_MAPEL[x.mapel], x.topik, 'Belajar ' + x.mapel); }).join(''),
        [{ teks: S.cita === id ? 'Lanjutkan Petaku' : 'Pilih Cita-Cita Ini', fn: () => pilihCita(id) }, { teks: 'Lihat yang Lain' }]);
    }));
  };

  /* ---------- Peta Cita: perjalanan satu profesi ---------- */
  L.cita = () => {
    if (!S.cita) return L.pilih();
    const id = S.cita, p = PROFESI[id], j = jalur(), tamat = j.sampai >= TITIK.length, kini = titikIni();
    // Letak tiap titik: [kiri dalam persen, jarak dari bawah dalam piksel]. Titik terakhir adalah piala.
    const LETAK = [[73, 96], [27, 266], [73, 436], [27, 606], [73, 776], [50, 960]], TINGGI = 1090;
    const garis = n => LETAK.slice(0, n + 1).reduce((d, [x, y], i, L_) => { const Y = TINGGI - y; if (!i) return `M${x} ${Y}`; const [x0, y0] = L_[i - 1], Y0 = TINGGI - y0; return d + ` C${x0} ${Y0 - 85} ${x} ${Y + 85} ${x} ${Y}`; }, '');
    const hiasan = [[12, 60], [88, 190], [54, 330], [10, 420], [90, 560], [56, 690], [12, 820], [90, 930]];
    const ikonHias = [p.ikon, ALAT[id][1]];
    const titik = TITIK.map((_, t) => {
      const x = infoTitik(id, t), lulus = t < j.sampai, buka = titikTerbuka(t), b = S.capai[id + '-' + t] || 0, ini = !tamat && t === kini;
      return `<div class="pc-titik ${lulus ? 'lulus' : ini ? 'kini' : buka ? 'buka' : 'kunci'}" style="left:${LETAK[t][0]}%;bottom:${LETAK[t][1]}px">
        ${ini ? '<span class="pc-aku">Kamu di sini</span>' : ''}
        <button type="button" data-t="${t}" aria-label="Titik ${t + 1}, ${esc(x.nama)}, ${lulus ? 'lulus' : buka ? 'terbuka' : 'terkunci'}"><span class="material-symbols-outlined">${buka ? x.ikon : 'lock'}</span><i>${lulus ? '<span class="material-symbols-outlined">check</span>' : t + 1}</i></button>
        <div class="pc-label"><b>${esc(x.nama)}</b><small>${lulus ? '⭐'.repeat(b) : esc(x.ket)}</small></div></div>`;
    }).join('');
    bingkai('Peta Cita', `<main class="pc-utama">
      <section class="pc-kepala ${p.area}"><div class="pc-lencana"><span class="material-symbols-outlined">${p.ikon}</span></div><div class="pc-judul"><small>Perjalananku menjadi</small><h1>${esc(p.nama)}</h1><p>${tamat ? 'Semua titik lulus!' : `${j.sampai} dari 5 titik lulus`}</p></div>
        <div class="pc-bilah">${TITIK.map((_, t) => `<i class="${t < j.sampai ? 'isi' : ''}"></i>`).join('')}</div>
        <button type="button" id="pc-ganti"><span class="material-symbols-outlined">swap_horiz</span>${tamat ? 'Pilih cita-cita lain' : 'Ganti cita-cita'}</button></section>
      <section class="pc-peta ${p.area}" style="height:${TINGGI}px">
        ${hiasan.map(([x, y], i) => `<span class="material-symbols-outlined pc-hias" aria-hidden="true" style="left:${x}%;bottom:${y}px;transform:translateX(-50%) rotate(${i % 2 ? 14 : -12}deg)">${ikonHias[i % 2]}</span>`).join('')}
        <svg viewBox="0 0 100 ${TINGGI}" preserveAspectRatio="none" aria-hidden="true"><path class="alas" d="${garis(5)}"/><path class="putus" d="${garis(5)}"/>${j.sampai ? `<path class="lewat" d="${garis(j.sampai)}"/>` : ''}</svg>
        <div class="pc-titik piala ${tamat ? 'lulus' : 'kunci'}" style="left:50%;bottom:${LETAK[5][1]}px"><button type="button" id="pc-piala" aria-label="Piala ${esc(p.nama)}"><span class="material-symbols-outlined">trophy</span></button><div class="pc-label"><b>${tamat ? 'Hebat, Calon ' + esc(p.nama) + '!' : 'Calon ' + esc(p.nama)}</b></div></div>
        ${titik}</section>
      <button type="button" id="pc-rencana" class="pc-rencana"><span class="material-symbols-outlined">edit_note</span><span><b>Refleksi dan Langkah Nyata</b><small>Tulis alasan dan rencanamu</small></span><span class="material-symbols-outlined">chevron_right</span></button></main>`);
    klik($('#pc-ganti'), () => go('pilih'));
    klik($('#pc-rencana'), () => go('rencana'));
    klik($('#pc-piala'), () => (tamat ? modal('Selamat! 🏆', `<p class="text-center">Kamu sudah menamatkan Peta ${esc(p.nama)}. Pelajaran, keterampilan, dan sekolahnya sudah kamu kenal. Teruskan langkah nyatamu!</p>`, [{ teks: 'Tulis Rencanaku', fn: () => go('rencana') }, { teks: 'Tutup' }]) : toast('Piala menunggumu!', 'Luluskan kelima titik untuk mendapatkannya.')));
    $$('[data-t]').forEach(b => klik(b, () => {
      const t = +b.dataset.t, x = infoTitik(id, t);
      if (!titikTerbuka(t)) { b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); return toast('Titik ini masih terkunci', `Luluskan dulu titik ${j.sampai + 1}: ${infoTitik(id, kini).nama}.`); }
      const aksi = [{ teks: j.materi[t] ? 'Buka Materi Lagi' : 'Mulai Belajar', fn: () => { K = null; go('materi/' + t); } }];
      if (j.materi[t]) aksi.push({ teks: t < j.sampai ? 'Ulangi Kuis' : 'Kerjakan Kuis', fn: () => { K = null; go('kuis/' + t); } });
      aksi.push({ teks: 'Tutup' });
      modal(`Titik ${t + 1}`, baris(x.ikon, x.nama, x.ket) + `<p class="text-center">${t < j.sampai ? `Sudah lulus dengan ${S.capai[id + '-' + t] || 1} bintang.` : 'Pelajari materinya, lalu luluskan kuisnya untuk membuka titik berikutnya.'}</p>`, aksi);
    }));
    // Langsung menuju titik yang sedang ditempuh
    const el = $(tamat ? '.pc-titik.piala' : `.pc-titik [data-t="${kini}"]`);
    setTimeout(() => el.isConnected && el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250);
  };

  /* ---------- materi pada tiap titik (pelajaran ada di js/misi.js dan js/misi2.js) ---------- */
  L.materi = nomor => {
    const t = +nomor, id = S.cita, p = PROFESI[id], jenis = TITIK[t].jenis, info = infoTitik(id, t), x = jenis === 'pelajaran' ? pelajaran(id, t) : null;
    const kotak = (ikon, judul, isi, warna = 'bg-surface-container-lowest') => `<div class="${warna} rounded-3xl p-margin shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-2"><p class="flex items-center gap-2 font-label-lg text-label-lg text-primary"><span class="material-symbols-outlined">${ikon}</span>${judul}</p>${isi}</div>`;
    const besar = s => `<p class="font-body-lg text-body-lg text-navy-depth">${esc(s)}</p>`;
    const nomorkan = daftar => daftar.map((s, i) => `<div class="bg-surface-container-lowest rounded-3xl p-4 shadow-[0_4px_0_0_#D8E9F8] flex gap-3"><span class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">${i + 1}</span>${besar(s)}</div>`).join('');
    const opsi = (daftar, tanda) => daftar.map((s, i) => `<button data-o="${i}" class="w-full min-h-[54px] rounded-2xl bg-surface-container-lowest shadow-[0_4px_0_0_#D8E9F8] text-navy-depth font-body-lg text-body-lg text-left px-4 py-2" style="${tanda(s)}">${esc(s)}</button>`).join('');
    const HIJAU = 'background:#DCFCE7;box-shadow:0 4px 0 0 #15803D', huruf = s => s.trim().charAt(0).toUpperCase() + s.trim().slice(1);
    const kunciRasa = id + '-' + t;
    let no = 0, tebak = null, benar = false;
    // Setiap langkah: nama, isi(), suara, teks tombol, dan siap() untuk membuka tombol lanjut
    let langkah;
    if (jenis === 'kenal') langkah = [
      { nama: 'Kenalan', suara: p.profil, isi: () => `<div class="pc-gambar ${p.area}"><span class="material-symbols-outlined">${p.ikon}</span></div>` + kotak(p.ikon, 'Siapakah ' + esc(p.nama) + '?', besar(p.profil)), tombol: 'Lihat Tugasnya' },
      { nama: 'Tugas dan Alat', suara: 'Tugasnya: ' + p.tugas + ' Alatnya: ' + ALAT[id][0], isi: () => kotak('checklist', 'Tugas sehari-hari', besar(p.tugas)) + kotak(ALAT[id][1], 'Alat atau bahannya', besar(ALAT[id][0]), 'bg-surface-highlight'), tombol: 'Mulai Kuis' }];
    else if (jenis === 'jalur') langkah = [
      { nama: 'Keterampilan', suara: p.ahli + ' ' + p.aktivitas, isi: () => kotak('auto_awesome', 'Yang perlu dilatih', besar(p.ahli)) + kotak('science', 'Coba sendiri, yuk!', besar(p.aktivitas), 'bg-surface-highlight'), tombol: 'Lihat Jalur Sekolahnya' },
      { nama: 'Jalur Sekolah', suara: p.sekolah, isi: () => `<p class="font-headline-md text-headline-md text-navy-depth">Langkah menuju ${esc(p.nama)}</p>` + nomorkan(['Sekarang: rajin belajar di SD'].concat(p.sekolah.replace(/\.$/, '').split(/,? lalu /).map(huruf))) + kotak('lightbulb', 'Ingat, ya', besar('Pelajaran di titik 2 dan 3 tadi adalah bekal pertamamu.'), 'bg-surface-highlight'), tombol: 'Mulai Kuis' }];
    else if (jenis === 'ujian') langkah = [
      { nama: 'Persiapan', suara: 'Ujian akhir berisi lima soal dari semua titik yang sudah kamu lewati.', isi: () => `<div class="pc-gambar ${p.area}"><span class="material-symbols-outlined">military_tech</span></div>` + kotak('flag', 'Tinggal satu langkah lagi!', besar('Ada 5 soal dan 3 nyawa. Ingat kembali yang sudah kamu pelajari:')) + nomorkan([0, 1, 2, 3].map(n => infoTitik(id, n).nama)), tombol: 'Mulai Ujian' }];
    else {
      const tebakan = acak(x.tebak.slice(1)), pilihan = acak(x.latihan.slice(1, 5));
      langkah = [
        { nama: 'Cerita', suara: x.cerita + ' ' + x.tebak[0], tombol: 'Buka Rahasianya', siap: () => tebak !== null, daftar: tebakan,
          isi: () => kotak(p.ikon, 'Di tempat kerja ' + esc(p.nama), besar(x.cerita)) + `<p class="font-headline-md text-headline-md text-navy-depth">${esc(x.tebak[0])}</p>` + opsi(tebakan, s => (tebak === null ? '' : s === x.tebak[1] ? HIJAU : s === tebak ? 'background:#FEF9C3' : 'opacity:.6')) +
            (tebak === null ? '<p class="font-body-md text-body-md text-on-surface-variant text-center">Tebak saja dulu, tidak ada nilainya.</p>' : `<p class="font-body-lg text-body-lg text-center">${tebak === x.tebak[1] ? 'Tebakanmu jitu! Ayo cari tahu alasannya.' : 'Tebakan yang menarik! Jawabannya yang hijau. Kenapa, ya?'}</p>`) },
        { nama: 'Rahasianya', suara: x.konsep.join(' ') + ' ' + x.istilah, tombol: 'Lanjut Latihan', isi: () => nomorkan(x.konsep) + kotak(info.ikon, 'Kata sekolahnya', besar(x.istilah), 'bg-surface-highlight') },
        { nama: 'Latihan', suara: x.latihan[0], tombol: 'Lanjut', siap: () => benar, daftar: pilihan,
          isi: () => kotak('edit_note', 'Bantu ' + esc(p.nama), besar(x.latihan[0])) + opsi(pilihan, s => (benar && s === x.latihan[1] ? HIJAU : '')) + (benar ? kotak('lightbulb', 'Kenapa?', besar(x.latihan[5]), 'bg-surface-highlight') : '') },
        { nama: 'Coba Sendiri', suara: x.coba + ' ' + x.guna, tombol: 'Mulai Kuis', siap: () => !!S.rasa[kunciRasa],
          isi: () => kotak('science', 'Coba sendiri, yuk!', besar(x.coba)) + kotak('work', 'Dipakai untuk apa?', besar(x.guna), 'bg-surface-highlight') + `<p class="font-headline-md text-headline-md text-navy-depth text-center">Bagaimana belajar dengan cara ini?</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[['😕', 'Biasa saja'], ['🙂', 'Seru'], ['🤩', 'Seru sekali']].map(([e, s], i) => { const on = S.rasa[kunciRasa] && S.rasa[kunciRasa][1] === i + 1; return `<button data-rasa="${i + 1}" aria-pressed="${!!on}" class="rounded-2xl p-3 font-label-md text-label-md ${on ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-navy-depth'}"><span style="font-size:28px;line-height:36px;display:block">${e}</span>${s}</button>`; }).join('')}</div>` }];
    }
    const tampil = () => {
      const l = langkah[no], siap = !l.siap || l.siap();
      app.innerHTML = kepala(`Titik ${t + 1} • ${esc(p.nama)}`) + `<main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-10 flex flex-col gap-space-md">
        <div class="flex items-center justify-between gap-2"><span class="flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-label-md text-label-md"><span class="material-symbols-outlined text-[18px]">${info.ikon}</span>${esc(x ? x.mapel : 'Dunia Kerja')}</span><button id="ms-suara" class="flex items-center gap-1 text-primary font-label-md text-label-md p-3"><span class="material-symbols-outlined text-[20px]">volume_up</span>Dengarkan</button></div>
        <div><h1 class="font-headline-lg text-headline-lg text-navy-depth">${esc(info.nama)}</h1><p class="font-label-md text-label-md text-on-surface-variant">Langkah ${no + 1} dari ${langkah.length}: ${l.nama}</p></div>
        <div style="display:grid;grid-template-columns:repeat(${langkah.length},1fr);gap:6px">${langkah.map((_, i) => `<div style="height:8px;border-radius:9px;background:${i <= no ? '#005ab6' : '#D8E9F8'}"></div>`).join('')}</div>${l.isi()}
        <button id="ms-lanjut" class="${BIRU}" ${siap ? '' : 'disabled style="opacity:.45"'}>${l.tombol}</button></main>`;
      klik($('#kb'), () => { if (no) { no--; pindah(); } else go('cita'); });
      klik($('#ms-suara'), () => bicara(l.suara));
      $$('[data-o]').forEach(b => klik(b, () => {
        const s = l.daftar[+b.dataset.o], y = window.scrollY;
        if (no === 0) { if (tebak !== null) return; tebak = s; nada(true); }
        else {
          if (benar) return;
          if (s !== x.latihan[1]) { nada(false); b.style.background = '#FEF2F2'; b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); return toast('Belum tepat', 'Ingat lagi rahasianya, lalu coba pilihan lain.'); }
          benar = true; nada(true);
        }
        const pesan = document.getElementById('jc-toast'); if (pesan) pesan.remove(); // jangan menutupi tombol Lanjut
        tampil(); window.scrollTo(0, y); $('#ms-lanjut').scrollIntoView({ behavior: 'smooth', block: 'end' });
      }));
      $$('[data-rasa]').forEach(b => klik(b, () => { S.rasa[kunciRasa] = [x.mapel, +b.dataset.rasa]; simpan(); const y = window.scrollY; tampil(); window.scrollTo(0, y); }));
      $('#ms-lanjut').addEventListener('click', () => {
        if (no < langkah.length - 1) { no++; return pindah(); }
        jalur().materi[t] = true; K = null; simpan();
        location.replace('#/kuis/' + t);
      });
    };
    const pindah = () => { if (window.speechSynthesis) speechSynthesis.cancel(); tampil(); window.scrollTo(0, 0); };
    tampil();
  };

  /* ---------- permainan Cocokkan Alat ---------- */
  L.cocok = () => {
    const pilihan = acak(SEMUA).slice(0, 4);
    const kiri = pilihan, kanan = acak(pilihan);
    let a = null, b = null, benar = 0, salah = 0;
    const kotak = (id, sisi) => { const [t, i] = sisi === 'a' ? [PROFESI[id].nama, PROFESI[id].ikon] : ALAT[id]; return `<button data-${sisi}="${id}" class="w-full min-h-[56px] rounded-2xl bg-surface-container-lowest text-navy-depth shadow-[0_4px_0_0_#D8E9F8] flex flex-col items-center justify-center gap-1 p-3 text-center font-label-md text-label-md" style="height:104px"><span class="material-symbols-outlined text-primary">${i}</span>${esc(t)}</button>`; };
    app.innerHTML = kepala('Cocokkan Alat') + `<main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-10 flex flex-col gap-space-md">
      <p class="font-body-lg text-body-lg text-navy-depth">Ketuk satu profesi, lalu ketuk alat atau bahan yang dipakainya bekerja.</p>
      <div class="grid grid-cols-2 gap-3"><div class="flex flex-col gap-3">${kiri.map(id => kotak(id, 'a')).join('')}</div><div class="flex flex-col gap-3">${kanan.map(id => kotak(id, 'b')).join('')}</div></div></main>`;
    klik($('#kb'), () => go('beranda'));
    const warna = (e, w) => { e.style.background = w; };
    const cek = () => {
      if (!a || !b) return;
      const x = a, y = b; a = b = null;
      if (x.dataset.a === y.dataset.b) {
        nada(true); benar++; [x, y].forEach(e => { warna(e, '#DCFCE7'); e.disabled = true; });
        if (benar < pilihan.length) return;
        const dapat = S.cocok < 10; S.cocok++; simpan();
        modal('Semua cocok! 🎉', `<p class="text-center">${salah ? `Selesai dengan ${salah} kali salah pasang.` : 'Tidak ada yang salah pasang!'} ${dapat ? '+10 poin' : ''}</p>`, [{ teks: 'Main Lagi', fn: () => render() }, { teks: 'Kembali', fn: () => go('beranda') }], true);
      } else {
        nada(false); salah++; [x, y].forEach(e => { warna(e, ''); e.classList.remove('goyang'); void e.offsetWidth; e.classList.add('goyang'); });
        toast('Belum cocok', 'Coba pasangan yang lain.');
      }
    };
    $$('[data-a]').forEach(e => klik(e, () => { if (a) warna(a, ''); a = e; warna(e, '#C2E8FF'); cek(); }));
    $$('[data-b]').forEach(e => klik(e, () => { if (b) warna(b, ''); b = e; warna(e, '#C2E8FF'); cek(); }));
  };

  /* ---------- Temu Profesi (sisi siswa) ---------- */
  L.temu = () => {
    const isian = (i, k, label) => `<label class="flex flex-col gap-1 font-label-md text-label-md text-navy-depth">${label}<textarea data-t="${i}" data-k="${k}" maxlength="200" rows="2" class="rounded-2xl bg-surface-highlight px-4 py-3 font-body-md text-body-md">${esc((S.tanya[i] || {})[k] || '')}</textarea></label>`;
    app.innerHTML = kepala('Temu Profesi') + `<main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-10 flex flex-col gap-space-md">
      <p class="font-body-lg text-body-lg text-navy-depth">Kita akan bertemu praktisi langsung di sekolah. Siapkan pertanyaanmu, ya!</p>
      ${window.DAFTAR_NARASUMBER().map((n, i) => `<div class="bg-surface-container-lowest rounded-3xl p-margin shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-3"><div class="flex items-center gap-3"><div class="w-12 h-12 rounded-2xl bg-surface-highlight flex items-center justify-center text-primary"><span class="material-symbols-outlined">${i ? 'groups' : 'sailing'}</span></div><div class="flex-1 min-w-0"><p class="font-label-sm text-label-sm text-primary">${esc(n.tahap)}</p><h3 class="font-headline-md text-headline-md text-navy-depth">${esc(n.nama || 'Segera diumumkan')}</h3><p class="font-body-md text-body-md text-on-surface-variant">${esc([n.profesi || n.bidang, n.asal, n.waktu].filter(Boolean).join(' • '))}</p></div></div>
        ${isian(i, 'tanya', 'Yang ingin kutanyakan')}${isian(i, 'belajar', 'Yang kupelajari setelah bertemu')}</div>`).join('')}
      <button id="tm" class="${BIRU}">Simpan</button></main>`;
    klik($('#kb'), () => go('beranda'));
    $$('[data-t]').forEach(t => t.addEventListener('input', () => { (S.tanya[t.dataset.t] = S.tanya[t.dataset.t] || {})[t.dataset.k] = t.value; simpan(); }));
    klik($('#tm'), () => { simpan(); toast('Tersimpan!', 'Jangan ragu bertanya saat praktisi datang.'); });
  };

  /* ---------- pengaturan ---------- */
  L.pengaturan = () => {
    const tpl = document.createElement('template');
    tpl.innerHTML = SCREENS.beranda.html;
    app.innerHTML = tpl.content.querySelector('header').outerHTML + `<main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-28 flex flex-col gap-space-md">
      <div class="bg-surface-container-lowest rounded-3xl p-margin shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-2"><label for="nm" class="font-headline-md text-headline-md text-navy-depth">Nama Petualang</label><input id="nm" maxlength="14" class="w-full min-h-[52px] rounded-2xl bg-surface-highlight px-4 font-body-lg text-body-lg" value="${esc(S.nama)}"><button id="sn" class="${BIRU}">Simpan Nama</button></div>
      <button id="ss" class="${MUDA}">Suara: ${S.suara ? 'Nyala 🔊' : 'Mati 🔇'}</button>
      ${window.EVAL_KELAS() ? '' : `<button id="kl" class="${MUDA}">Materi kelas: ${S.kelas} (ketuk untuk ganti)</button>`}
      <button id="sg" class="${MUDA}">Mode Guru (buka semua titik peta): ${S.semuaTerbuka ? 'Aktif' : 'Mati'}</button>
      <button id="sk" class="${MUDA}">Koleksi Kartu Profesi</button>
      <button id="sh" class="${MUDA}">Halaman Depan</button>
      <button id="sr" class="${BTN}bg-error-container text-on-error-container shadow-[0_4px_0_0_#93000a]">Ulang dari Awal</button></main>` + tpl.content.querySelector('nav').outerHTML;
    ganti($('header'), 'Beranda', 'Pengaturan');
    umum('pengaturan');
    klik($('#sn'), () => { S.nama = $('#nm').value.trim() || 'Petualang'; simpan(); toast('Nama tersimpan', 'Halo, ' + S.nama + '!'); });
    klik($('#ss'), () => { S.suara = !S.suara; simpan(); render(); });
    klik($('#kl'), () => { S.kelas = S.kelas === 'IV' ? 'V' : 'IV'; K = null; simpan(); render(); });
    klik($('#sg'), () => window.MINTA_PIN(() => { S.semuaTerbuka = !S.semuaTerbuka; simpan(); render(); }));
    klik($('#sk'), () => go('koleksi'));
    klik($('#sh'), () => go('splash'));
    klik($('#sr'), () => window.MINTA_PIN(() => modal('Hapus progres permainan?', '<p class="text-center">Poin, bintang, kartu, Peta Cita, dan pertanyaan Temu Profesi akan kembali ke awal. Hasil tes tidak ikut terhapus.</p>', [{ teks: 'Batal' }, { teks: 'Ya, Hapus', fn: () => { S = Object.assign(awal(), { nama: S.nama, suara: S.suara }); K = HASIL = null; simpan(); go('splash'); } }])));
  };

  /* ---------- router ---------- */
  function render() {
    tutupModal();
    if (Date.now() - wToast > 300) tutupToast(); // pesan dari layar sebelumnya tidak ikut terbawa
    if (window.speechSynthesis) speechSynthesis.cancel();
    const [nama = 'splash', arg] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const layar = L[nama] ? nama : 'splash';
    // Siswa yang terdaftar harus menyelesaikan Tes Awal sebelum belajar
    const belajar = AREA[layar] || ['cita', 'pilih', 'rencana', 'materi', 'kuis', 'benar', 'hasil', 'profesi', 'cocok'].includes(layar);
    if (belajar && window.EVAL_WAJIB_PRE && window.EVAL_WAJIB_PRE()) { location.replace('#/evaluasi'); return toast('Tes Awal dulu, ya!', 'Setelah itu kamu bisa bermain.'); }
    if (S.cita && !PROFESI[S.cita]) S.cita = null;
    if (['materi', 'kuis', 'benar', 'hasil'].includes(layar) && (!S.cita || !TITIK[arg] || !titikTerbuka(+arg))) { location.replace('#/cita'); return toast('Titik ini masih terkunci', 'Luluskan titik sebelumnya dulu.'); }
    const scr = SCREENS[layar];
    document.body.className = scr ? scr.cls : 'bg-surface font-body-md text-on-surface flex flex-col min-h-screen';
    app.innerHTML = scr ? scr.html : '';
    window.scrollTo(0, 0);
    $$('#modal-new-step, #cardDetailModal, #lockedHintModal').forEach(m => { m.style.zIndex = 60; });
    if (scr) umum(layar);
    L[layar](arg || (layar === 'profesi' ? 'nelayan' : undefined));
  }
  if (window.EVAL) window.EVAL({ L, app, $, $$, klik, go, esc, toast, modal, BIRU, MUDA, BTN, simpan, awal, bintangDari, get S() { return S; }, set S(v) { S = v; K = HASIL = null; } });
  window.addEventListener('hashchange', render);
  render();
})();
