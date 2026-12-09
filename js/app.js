/* JELAJAH CITA - logika aplikasi (navigasi, kuis, koleksi, peta cita) */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const $ = (s, r = app) => r.querySelector(s);
  const $$ = (s, r = app) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'jelajahCita.v1';
  const awal = () => ({ nama: 'Budi', suara: true, poin: 0, bintang: 0, selesai: {}, dibaca: {}, semuaTerbuka: false, cita: null, langkah: null });
  let S = awal();
  try { S = Object.assign(awal(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* abaikan */ }
  const simpan = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ } };

  /* ---------- utilitas ---------- */
  const go = p => { if (location.hash === '#/' + p) render(); else location.hash = '#/' + p; };
  const back = () => { if (history.length > 1) history.back(); else go('beranda'); };
  const klik = (el, fn) => { if (!el) return; el.style.cursor = 'pointer'; el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); fn(e); }); };
  const tombol = (teks, root = app) => $$('button, a', root).filter(b => b.textContent.includes(teks));
  function ganti(root, lama, baru) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) if (n.nodeValue.includes(lama)) n.nodeValue = n.nodeValue.split(lama).join(baru);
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

  let tToast;
  function toast(judul, isi) {
    let t = document.getElementById('jc-toast');
    if (!t) { t = document.createElement('div'); t.id = 'jc-toast'; document.body.appendChild(t); }
    t.className = 'fixed left-1/2 -translate-x-1/2 bottom-24 z-[70] w-[calc(100%-2rem)] max-w-[440px] bg-inverse-surface text-inverse-on-surface rounded-2xl px-4 py-3 shadow-[0_4px_0_0_#001b3c]';
    t.innerHTML = `<p class="font-label-md text-label-md">${esc(judul)}</p><p class="font-body-md text-body-md opacity-80">${esc(isi || '')}</p>`;
    clearTimeout(tToast); tToast = setTimeout(() => t.remove(), 2600);
  }

  const BTN = 'w-full min-h-[52px] rounded-full font-label-lg text-label-lg flex items-center justify-center gap-2 px-4 active:translate-y-1 active:shadow-none transition-all ';
  const BIRU = BTN + 'bg-primary text-on-primary shadow-[0_4px_0_0_#0D56AD]';
  const MUDA = BTN + 'bg-surface-highlight text-primary shadow-[0_4px_0_0_#58B5E8]';
  function tutupModal() { const m = document.getElementById('jc-modal'); if (m) m.remove(); }
  function modal(judul, isi, aksi = [{ teks: 'Tutup' }]) {
    tutupModal();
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
    m.addEventListener('click', e => { if (e.target === m) tutupModal(); });
    document.body.appendChild(m);
    return m;
  }
  const baris = (ikon, judul, ket, id = '') => `<div ${id} class="flex items-center gap-3 bg-surface-highlight rounded-2xl p-3"><span class="material-symbols-outlined text-primary" style="font-variation-settings:'FILL' 1">${ikon}</span><div class="flex-1"><p class="font-label-md text-label-md text-navy-depth">${esc(judul)}</p><p class="text-on-surface-variant">${esc(ket)}</p></div></div>`;

  /* ---------- progres ---------- */
  const URUT = ['pesisir', 'kesehatan', 'pendidikan', 'teknologi', 'kreatif'];
  const tuntas = a => !!S.selesai[a] || AREA[a].list.some(k => S.selesai[k]);
  const terbuka = a => a === 'pesisir' || S.semuaTerbuka || tuntas(URUT[URUT.indexOf(a) - 1]);
  const jumlahKartu = () => 5 + [S.selesai.konservasi, S.selesai.kelautan, tuntas('kreatif')].filter(Boolean).length;

  function profil() {
    modal('Profil Petualang', baris('person', S.nama, 'Siswa SDN 5 Wakan') + baris('monetization_on', (180 + S.poin) + ' Poin', 'Poin petualangan') + baris('star', (12 + S.bintang) + ' Bintang', 'Bintang terkumpul') + baris('style', jumlahKartu() + ' dari 20 Kartu', 'Koleksi profesi'),
      [{ teks: 'Tutup' }, { teks: 'Ubah di Pengaturan', fn: () => go('pengaturan') }]);
  }
  function lencana() {
    const L = [['sailing', 'Sahabat Bahari', 'pesisir'], ['health_and_safety', 'Pahlawan Sehat', 'kesehatan'], ['school', 'Bintang Kelas', 'pendidikan'], ['smart_toy', 'Jagoan Teknologi', 'teknologi'], ['palette', 'Seniman Cilik', 'kreatif']];
    modal('Piala Juara', L.map(([i, n, a]) => baris(tuntas(a) ? i : 'lock', n, tuntas(a) ? 'Sudah kamu raih!' : 'Tuntaskan kuis ' + AREA[a].judul)).join(''));
  }
  function misiHarian() {
    const m = modal('Misi Harian', baris('sports_esports', 'Kuis Nelayan', S.selesai.nelayan ? 'Selesai ✓' : 'Ketuk untuk mulai (+50 poin)', 'data-m="kuis/nelayan"') + baris('menu_book', 'Baca profil Penyuluh', S.dibaca.penyuluh ? 'Selesai ✓' : 'Ketuk untuk membaca', 'data-m="profesi/penyuluh"') + baris('explore', 'Isi Peta Cita-Cita', 'Rancang langkahmu', 'data-m="cita"'));
    $$('[data-m]', m).forEach(e => klik(e, () => { tutupModal(); go(e.dataset.m); }));
  }

  /* ---------- bagian yang dipakai banyak layar ---------- */
  function umum(nama) {
    $$('img[data-local]').forEach(img => img.addEventListener('error', () => {
      if (!img.dataset.coba) { img.dataset.coba = 1; img.src = img.dataset.local; } else { img.style.background = 'linear-gradient(135deg,#8bd5fd,#EAF6FF)'; img.removeAttribute('src'); }
    }));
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
      if (t === '120') s.textContent = 120 + S.poin;
      if (t === '120 Poin') s.textContent = (120 + S.poin) + ' Poin';
      if (t === '12 Bintang') s.textContent = (12 + S.bintang) + ' Bintang';
      if (t === '12 ⭐') s.textContent = (12 + S.bintang) + ' ⭐';
      if (t === '1.250') s.textContent = (1250 + S.poin).toLocaleString('id-ID');
    });
  }

  /* ---------- layar ---------- */
  const L = {};

  L.splash = () => {
    ganti(app, 'Desan Wakan', 'Desa Wakan');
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
    klik($('#btnExit'), () => modal('Istirahat dulu?', '<p class="text-center">Progres petualanganmu sudah tersimpan.</p>', [{ teks: 'Lanjut Bermain' }, { teks: 'Ya, Keluar', fn: () => { window.close(); modal('Sampai jumpa! 👋', '<p class="text-center">Kamu boleh menutup halaman ini.</p>', [{ teks: 'Main Lagi' }]); } }]));
  };

  L.beranda = () => {
    ganti(app, 'Halo, Budi!', `Halo, ${S.nama}!`);
    const angka = (t, v) => { const e = daun(t); if (e) e.textContent = v; };
    angka('180', 180 + S.poin); angka('12', 12 + S.bintang);
    ganti(app, '4/20 Kartu', (jumlahKartu() - 1) + '/20 Kartu');
    const kartu = j => $$('h4').find(h => h.textContent.trim() === j).closest('.group');
    klik(kartu('Misi Harian'), misiHarian);
    klik(kartu('Koleksi Kartu'), () => go('koleksi'));
    klik(kartu('Piala Juara'), lencana);
    klik(kartu('Peta Cita-Cita'), () => go('cita'));
    const hero = $$('h2').find(h => h.textContent.includes('JELAJAH PROFESI')).closest('.rounded-3xl');
    klik(hero, () => go('peta'));
    klik(tombol('Mulai')[0], () => go('kuis/nelayan'));
    const fakta = ['Nelayan modern menggunakan radar dan GPS untuk melacak rute ikan ramah lingkungan! 🌊🐠', 'Penyu bisa kembali ke pantai tempat ia menetas untuk bertelur. 🐢', 'Akar hutan bakau menahan ombak dan menjadi rumah anak ikan. 🌱', 'Gendang Beleq adalah musik tradisional khas Lombok. 🥁'];
    const teks = $$('p').find(p => p.textContent.includes('radar dan GPS'));
    let i = 0;
    klik(teks.closest('.rounded-3xl'), () => { i = (i + 1) % fakta.length; teks.textContent = fakta[i]; });
    klik(daun('Halo, ' + S.nama + '!').closest('.rounded-3xl'), profil);
  };

  L.peta = () => {
    ganti(app, '12 / 30 Bintang', Math.min(30, 12 + S.bintang) + ' / 30 Bintang');
    $$('span.material-symbols-outlined').filter(e => e.textContent.trim() === 'sparkles').forEach(e => { e.textContent = 'auto_awesome'; });
    const node = nama => $$('h2,h3,h4,span,p').find(e => e.textContent.trim() === nama);
    const kotak = nama => { let e = node(nama); while (e && e.parentElement && !(e.className && String(e.className).includes('z-10'))) e = e.parentElement; return e; };
    URUT.forEach((a, i) => {
      const k = kotak(AREA[a].judul);
      if (!k) return;
      if (terbuka(a) && i >= 2) {
        ganti(k, `Area ${i + 1} • Terkunci`, `Area ${i + 1} • Terbuka`);
        ganti(k, 'Puncak Petualangan 🔒', 'Puncak Petualangan 🔓');
        $$('span.material-symbols-outlined', k).filter(s => s.textContent.trim() === 'lock').forEach(s => { s.textContent = 'lock_open'; });
        $$('span,p,div', k).filter(e => !e.children.length && /^(Syarat:|🔒 Buka:)/.test(e.textContent.trim())).forEach(e => { e.textContent = '✨ Ketuk untuk menjelajah'; });
      }
      klik(k, () => {
        if (a === 'pesisir') return go('pesisir');
        if (terbuka(a)) return go(a);
        modal('Masih Terkunci 🔒', `<p class="text-center">Selesaikan kuis di <b>${esc(AREA[URUT[i - 1]].judul)}</b> untuk membuka ${esc(AREA[a].judul)}.</p>`,
          [{ teks: 'Ke ' + AREA[URUT[i - 1]].judul, fn: () => (terbuka(URUT[i - 1]) ? go(URUT[i - 1] === 'pesisir' ? 'pesisir' : URUT[i - 1]) : null) }, { teks: 'Nanti Saja' }]);
      });
    });
    if (terbuka('kesehatan')) {
      ganti(app, 'Siap Dibuka! 🔓', 'Terbuka ✨');
      ganti(app, 'Syarat: Tersisa 1 Bintang Pesisir lagi! (4/5)', 'Area sudah terbuka!');
      ganti(app, 'Buka Area Baru', 'Masuk Area');
    }
    const tb = tombol('Lanjut Petualangan');
    klik(tb[0], () => $('#preview-sheet').scrollIntoView({ behavior: 'smooth' }));
    klik(tb[tb.length - 1], () => go('pesisir'));
    klik($('#locked-toast button'), () => $('#locked-toast').classList.add('hidden'));
  };

  L.pesisir = () => {
    const ids = AREA.pesisir.list;
    const awalTombol = [tombol('Baca Ulang Rangkuman')[0], ...tombol('Mulai Belajar'), tombol('Mulai Petualangan')[0]];
    awalTombol.forEach((b, i) => {
      klik(b, () => go('profesi/' + ids[i]));
      if (i && S.selesai[ids[i]]) { ganti(b.closest('.rounded-3xl') || b.parentElement, 'Tersedia', 'Selesai ✓'); ganti(b, 'Mulai Belajar', 'Belajar Lagi'); ganti(b, 'Mulai Petualangan', 'Jelajahi Lagi'); }
    });
    klik(tombol('Lanjut Belajar Nelayan')[0], () => go('profesi/nelayan'));
  };

  L.profesi = id => {
    const p = PROFESI[id] || PROFESI.nelayan;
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
      const kartu = { penyuluh: 1, kelautan: 2, konservasi: 3 }[id];
      const hero = $('main img');
      const urlLain = gambarDari('pesisir', kartu);
      if (urlLain && hero) { hero.dataset.local = urlLain.local; delete hero.dataset.coba; hero.src = urlLain.src; }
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
    klik(tombol('Tantangan Kuis')[0], () => { K = null; go('kuis/' + id); });
  };

  function gambarDari(layar, n) {
    const d = document.createElement('template');
    d.innerHTML = SCREENS[layar].html;
    const img = d.content.querySelectorAll('img')[n];
    return img ? { src: img.getAttribute('src'), local: img.dataset.local } : null;
  }

  /* ---------- kuis pesisir (layar 6, 7, 8) ---------- */
  let K = null;
  const acak = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const kuisBaru = id => ({ id, no: 0, nyawa: 3, tepat: 0, salah: false, opsi: null });

  L.kuis = id => {
    if (!KUIS[id] || !PROFESI[id]) return go('kuis/nelayan');
    if (!K || K.id !== id || K.no >= KUIS[id].length) K = kuisBaru(id);
    const soal = KUIS[id][K.no], total = KUIS[id].length;
    ganti(app, 'Soal 3 dari 5', `Soal ${K.no + 1} dari ${total}`);
    const q = $$('h1,h2,h3,p').find(e => e.textContent.includes('Alat apakah'));
    q.textContent = soal[0];
    const tag = daun('Tantangan Bahari'); if (tag) tag.textContent = `${PROFESI[id].nama} • ${soal[6]}`;
    const foto = gambarDari('pesisir', { penyuluh: 1, kelautan: 2, konservasi: 3 }[id]), img = $('main img');
    if (id !== 'nelayan' && foto && img) { img.dataset.local = foto.local; img.src = foto.src; }
    const jalur = $$('div').find(d => d.style.width === '60%');
    if (jalur) jalur.style.width = ((K.no + 1) / total * 100) + '%';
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
        b.querySelector('div:first-child > span').textContent = teks;
        klik(b, () => { pilih = i; gambar(); });
        c.appendChild(b); els.push(b);
      });
    };
    gambar();
    klik($('#btn-submit'), () => {
      if (pilih < 0) return toast('Pilih jawaban dulu ya!', 'Ketuk salah satu pilihan.');
      if (opsi[pilih] === soal[1]) { nada(true); if (!K.salah) K.tepat++; return go('benar/' + id); }
      nada(false); K.salah = true; K.nyawa--; nyawa();
      const b = els[pilih]; b.classList.add('goyang'); b.style.background = '#FEF2F2'; b.style.boxShadow = '0 4px 0 0 #DC2626';
      if (K.nyawa <= 0) { modal('Yuk coba lagi! 💪', '<p class="text-center">Nyawamu habis. Baca lagi profilnya, lalu ulangi kuis.</p>', [{ teks: 'Ulangi Kuis', fn: () => { K = null; render(); } }, { teks: 'Baca Profil', fn: () => { K = null; go('profesi/' + id); } }]); }
      else toast('Belum tepat', 'Coba pilihan lain, kamu pasti bisa!');
    });
  };

  L.benar = id => {
    if (!K || K.id !== id) return go('kuis/' + id);
    const soal = KUIS[id][K.no], terakhir = K.no === KUIS[id].length - 1;
    const p = $$('p').find(e => e.textContent.includes('Tepat sekali! Jaring'));
    if (p) p.textContent = soal[5];
    ganti(app, 'Alat Nelayan Ramah Laut', `${soal[6]} untuk ${PROFESI[id].nama}`);
    ganti(app, 'Jaring tradisional menjaga terumbu karang tetap lestari untuk masa depan!', PROFESI[id].aktivitas);
    const c = $('#confetti-field');
    const warna = ['#005ab6', '#FFD447', '#22C55E', '#FB923C', '#A78BFA'];
    for (let i = 0; c && i < 30; i++) {
      const d = document.createElement('div');
      d.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:${Math.random() * 60}%;width:8px;height:8px;border-radius:${i % 2 ? '50%' : '2px'};background:${warna[i % 5]};opacity:.7`;
      c.appendChild(d);
    }
    if (terakhir) ganti($('#btn-next-question'), 'Lanjut ke Soal Berikutnya', 'Lihat Hasil Misi');
    klik($('#btn-next-question'), () => {
      K.no++; K.salah = false; K.opsi = null;
      if (K.no >= KUIS[id].length) return selesaiKuis(id);
      location.replace('#/kuis/' + id);
    });
  };

  let HASIL = null;
  function beriHadiah(id, poin, bintang) {
    const baru = !S.selesai[id];
    if (baru) { S.poin += poin; S.bintang += bintang; S.selesai[id] = true; simpan(); }
    return baru;
  }
  function selesaiKuis(id) {
    const total = KUIS[id].length, nilai = Math.round(K.tepat / total * 100);
    const bintang = nilai === 100 ? 3 : nilai >= 60 ? 2 : 1;
    HASIL = { id, nilai, bintang, total, tepat: K.tepat, poin: 50, baru: beriHadiah(id, 50, bintang) };
    K = null;
    location.replace('#/hasil/' + id);
  }

  L.hasil = id => {
    const h = HASIL && HASIL.id === id ? HASIL : { id, nilai: 100, bintang: 3, total: (KUIS[id] || []).length, tepat: (KUIS[id] || []).length, baru: false };
    const area = PROFESI[id] ? PROFESI[id].area : id;
    ganti(app, 'Nilai Sempurna: 100!', h.nilai === 100 ? 'Nilai Sempurna: 100!' : `Nilai Kamu: ${h.nilai}`);
    ganti(app, 'Menjawab 5 Soal dengan Benar', `Menyelesaikan ${h.total} Soal (${h.tepat} sekali coba)`);
    if (id !== 'nelayan') {
      const nama = PROFESI[id] ? PROFESI[id].nama : AREA[area].judul;
      ganti(app, 'Nelayan Tangguh', nama);
      ganti(app, 'Misi Bahari Selesai!', `Misi ${PROFESI[id] ? nama : area[0].toUpperCase() + area.slice(1)} Selesai!`);
      ganti(app, 'Penjaga kelestarian laut Nusantara yang handal mengarungi ombak samudera.', PROFESI[id] ? PROFESI[id].profil : 'Kamu sudah menjelajahi ' + AREA[area].judul + '!');
      ganti(app, 'Mengenal Profil & Alat Nelayan', 'Mengenal ' + nama);
      ganti(app, 'Membuka Fakta Konservasi Laut', 'Membuka Fakta Baru');
      ganti(app, 'Bintang Bahari', 'Bintang Misi');
    }
    const plus3 = daun('+3'); if (plus3) plus3.textContent = h.baru ? '+' + h.bintang : '+0';
    const plus50 = daun('+50'); if (plus50) plus50.textContent = h.baru ? '+' + h.poin : '+0';
    $$('span.material-symbols-outlined').filter(s => s.textContent.trim() === 'star').slice(-3).forEach((s, i) => { if (i >= h.bintang) s.style.opacity = 0.25; });
    klik(tombol('Simpan ke Koleksi')[0], () => { go('koleksi'); toast('Tersimpan!', 'Progres misi masuk ke koleksimu.'); });
    klik(tombol('Ulangi Misi')[0], () => { K = null; go(area === 'pesisir' ? 'kuis/' + id : area + '/' + id); });
    klik(tombol('Pilih Misi Lain')[0], () => go('peta'));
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
    const filter = $$('.filter-btn'), kartu = $$('.card-item');
    const kategori = ['semua', 'pesisir', 'kesehatan', 'pendidikan', 'teknologi', 'kreatif'];
    filter.forEach((b, i) => klik(b, () => {
      filter.forEach(o => {
        const on = o === b;
        ['bg-primary', 'text-on-primary', 'shadow-[0_3px_0_0_#0D56AD]'].forEach(c => o.classList.toggle(c, on));
        ['bg-surface-container-lowest', 'text-navy-depth', 'shadow-[0_3px_0_0_#D8E9F8]'].forEach(c => o.classList.toggle(c, !on));
      });
      let n = 0;
      kartu.forEach(c => { const ok = i === 0 || c.dataset.category === kategori[i]; c.style.display = ok ? '' : 'none'; n += ok ? 1 : 0; });
      if (!n) toast('Belum ada kartu', 'Selesaikan misi di area ini dulu ya.');
    }));
    const buka = (judul, kat, fakta) => {
      $('#modalCardTitle').textContent = judul; $('#modalCategoryBadge').textContent = kat; $('#modalFactText').textContent = fakta;
      $('#cardDetailModal').classList.remove('hidden');
      klik0 = () => bicara(judul + '. ' + fakta);
    };
    let klik0 = () => {};
    klik($('#audioButton'), () => klik0());
    const sudah = k => (AREA[k] ? tuntas(k) : !!S.selesai[k]);
    const data = [
      ['Nelayan Tangguh', 'Ahli Bahari', PROFESI.nelayan.profil], ['Dokter Cilik', 'Kesehatan', PROFESI.dokter.profil], ['Guru Inspiratif', 'Pendidikan', PROFESI.guru.profil],
      ['Polisi Sahabat', 'Pelindung', 'Polisi menjaga keamanan dan membantu kita menyeberang jalan dengan selamat.'], ['Ahli IT & Robotik', 'Teknologi', PROFESI.robotika.profil],
      ['Petani Modern', 'Pangan', 'Petani menanam padi, jagung, dan sayur memakai cara serta alat yang makin canggih.', 'kreatif', 'Selesaikan kuis Dunia Kreatif & Seni untuk membuka kartu ini.'],
      ['Petugas Konservasi', 'Pesisir', PROFESI.konservasi.profil, 'konservasi', 'Selesaikan kuis Petugas Konservasi Laut untuk membuka kartu ini.'],
      ['Ahli Kelautan', 'Pesisir', PROFESI.kelautan.profil, 'kelautan', 'Selesaikan kuis Ahli Kelautan untuk membuka kartu ini.']
    ];
    kartu.forEach((c, i) => {
      const [judul, kat, fakta, syarat, petunjuk] = data[i];
      if (syarat && sudah(syarat)) {
        c.classList.remove('opacity-80', 'opacity-75', 'grayscale');
        ganti(c, 'Terkunci', 'Terbuka ✓');
        $$('span.material-symbols-outlined', c).filter(s => s.textContent.trim() === 'lock').forEach(s => { s.textContent = 'lock_open'; });
      }
      klik(c, () => {
        if (!syarat || sudah(syarat)) return buka(judul, kat, fakta);
        $('#lockedCardName').textContent = judul; $('#lockedHintMsg').textContent = petunjuk;
        $('#lockedHintModal').classList.remove('hidden');
      });
      $$('span.material-symbols-outlined', c).filter(s => s.textContent.trim() === 'volume_up').forEach(s => klik(s.closest('button') || s.parentElement, () => bicara(judul + '. ' + fakta)));
    });
    $$('#cardDetailModal button').filter(b => b.id !== 'audioButton').forEach(b => klik(b, () => { $('#cardDetailModal').classList.add('hidden'); if (window.speechSynthesis) speechSynthesis.cancel(); }));
    $$('#lockedHintModal button').forEach(b => klik(b, () => $('#lockedHintModal').classList.add('hidden')));
    ganti(app, 'Selesaikan Dunia Pangan', 'Selesaikan Dunia Kreatif');
    ganti(app, 'Kumpulkan 8 Bintang Laut', 'Kuis Konservasi Laut');
    ganti(app, 'Misi Level 6', 'Kuis Ahli Kelautan');
    const n = jumlahKartu();
    ganti(app, '5 dari 20 Kartu', n + ' dari 20 Kartu');
    ganti(app, '25%', (n * 5) + '%');
    ganti(app, 'Dapatkan 3 kartu lagi', n >= 8 ? 'Selamat, kamu meraih' : `Dapatkan ${8 - n} kartu lagi`);
  };

  /* ---------- peta cita-cita ---------- */
  const KARTU_LANGKAH = 'step-card bg-surface-container-lowest rounded-xl p-3 flex items-start gap-3 shadow-[0_3px_0_0_#D8E9F8] cursor-pointer transition-transform active:scale-[0.99]';
  function htmlLangkah(l) {
    const selesai = l.s === 2, jalan = l.s === 1;
    return `<div class="${KARTU_LANGKAH}">
      <button type="button" class="check-toggle shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 ${selesai ? 'bg-success-green text-on-primary shadow-[0_2px_0_0_#15803D]' : 'bg-surface-container-lowest text-outline-variant shadow-[0_2px_0_0_#D8E9F8]'}"><span class="material-symbols-outlined text-[20px]">${selesai ? 'check' : 'radio_button_unchecked'}</span></button>
      <div class="flex flex-col flex-1 min-w-0"><p class="step-text font-body-md text-body-md text-on-surface ${selesai ? 'line-through opacity-70' : ''}">${esc(l.t)}</p>
      <div class="flex items-center gap-2 mt-1"><span class="step-tag font-label-sm text-label-sm px-2 py-0.5 rounded-md ${selesai ? 'text-success-green bg-surface-container-high' : jalan ? 'text-primary bg-surface-container-highest' : 'text-on-surface-variant bg-surface-container-low'}">${selesai ? '✓ SELESAI' : jalan ? '⚡ SEDANG DIKERJAKAN' : 'RENCANA BARU'}</span>
      <span class="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-0.5"><span class="material-symbols-outlined text-[12px] text-tertiary-fixed-dim" style="font-variation-settings:'FILL' 1">star</span>+${l.b} Bintang</span></div></div>
      ${l.sendiri ? '<span class="hapus material-symbols-outlined text-[18px] text-outline" role="button" aria-label="Hapus">delete</span>' : ''}</div>`;
  }
  L.cita = () => {
    const daftar = $('#steps-list');
    const asli = $$('.step-card', daftar);
    const bawaan = asli.map((c, i) => ({ t: $('.step-text', c).textContent.trim(), s: [2, 2, 1, 0, 0][i], b: [15, 15, 20, 15, 25][i] }));
    if (!S.langkah) S.langkah = bawaan;
    const sorot = () => $$('.step-card', daftar).forEach((c, i) => { if (S.langkah[i].s === 1) c.classList.add('!bg-surface-highlight', '!shadow-[0_3px_0_0_#58B5E8]'); });
    const gambar = () => {
      daftar.innerHTML = S.langkah.map(htmlLangkah).join(''); sorot();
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
      S.langkah.push({ t: t.slice(0, 120), s: 0, b: 15, sendiri: true }); simpan(); tutup(); gambar();
    };
    klik($('#btn-submit-step'), tambah);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); tambah(); } });
    klik($('#btn-save-plan'), () => { simpan(); toast('Berhasil Disimpan! ⭐', 'Peta Cita-Citamu tersimpan di perangkat ini.'); });
    const tampil = () => {
      if (!S.cita) return;
      const p = PROFESI[S.cita];
      ganti(app, 'Nahkoda Kapal Laut 🚢', p.nama);
      ganti(app, 'Menjelajahi samudra luas nusantara', AREA[p.area].judul);
      const img = $('main img');
      if (img) { const d = document.createElement('div'); d.className = img.className + ' flex items-center justify-center bg-secondary-container'; d.innerHTML = `<span class="material-symbols-outlined text-primary" style="font-size:44px">${p.ikon}</span>`; img.replaceWith(d); }
    };
    tampil();
    klik($('#btn-change-dream'), () => {
      const md = modal('Pilih Cita-Citamu', Object.entries(PROFESI).map(([k, p]) => baris(p.ikon, p.nama, AREA[p.area].judul, `data-c="${k}"`)).join(''), [{ teks: 'Batal' }]);
      $$('[data-c]', md).forEach(e => klik(e, () => { S.cita = e.dataset.c; simpan(); tutupModal(); render(); }));
    });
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
    let aktif = ids[0], kuis = null;
    const pilih = (id, gulir) => {
      aktif = id; const p = PROFESI[id];
      h.childNodes[0].nodeValue = id === ids[0] ? judulDetail + ' ' : p.nama;
      [p.profil, p.tugas, p.sekolah, p.ahli].forEach((t, i) => { if (paragraf[i]) paragraf[i].textContent = t; });
      if (aktTeks) aktTeks.nodeValue = ' ' + p.aktivitas;
      if (kuis) kuis(id);
      if (gulir) h.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const btns = $$('button').filter(b => /Pelajari/.test(b.textContent));
    btns.forEach((b, i) => klik(b, () => { S.dibaca[ids[i]] = true; simpan(); pilih(ids[i], true); }));
    klik(tombol('Putar Suara')[0], () => { const p = PROFESI[aktif]; bicara(`${p.nama}. ${p.profil} ${p.tugas}`); });
    $$('button').filter(b => /Kembali ke Peta/.test(b.textContent)).forEach(b => klik(b, () => go('peta')));
    kuis = kuisArea(a);
    pilih(ids.includes(awalId) ? awalId : ids[0], false);
    if (ids.includes(awalId)) setTimeout(() => $('[data-isi]').scrollIntoView({ block: 'center' }), 50);
  }

  function kuisArea(a) {
    const contoh = { kesehatan: 'Siapakah yang bertugas memeriksa', pendidikan: 'Siapakah yang bertugas membimbing', teknologi: 'Siapakah yang bertugas membuat' }[a];
    let id = AREA[a].list[0], soalSemua = KUIS[id];
    const hitung = $$('span,p').find(e => e.textContent.trim() === 'Soal 1 dari 3');
    let root = hitung.parentElement;
    while (!root.textContent.includes(contoh)) root = root.parentElement;
    const q = $$('p,h3,h4', root).find(e => e.textContent.includes(contoh));
    const label = t => $$('span', root).find(s => s.textContent.trim() === t);
    const asli = { kesehatan: ['Dokter', 'Petani', 'Nelayan', 'Fotografer'], pendidikan: ['Guru', 'Nelayan', 'Dokter', 'Polisi'], teknologi: ['Programmer', 'Dokter', 'Guru', 'Petani'] }[a];
    const spans = asli.map(label);
    const baris_ = spans.map(s => { let e = s; while (e.parentElement && !spans.some(x => x !== s && e.parentElement.contains(x))) e = e.parentElement; return e; });
    const wadah = baris_[0].parentElement;
    const tbl = $$('button', root).concat($$('button')).find(b => /Lanjut (Soal 2|Misi Berikutnya)/.test(b.textContent));
    let kotak = tbl;
    while (kotak.parentElement && !kotak.parentElement.contains(wadah)) kotak = kotak.parentElement;
    kotak.classList.add('hidden');
    const penjelas = $$('p', kotak).sort((x, y) => y.textContent.length - x.textContent.length)[0];

    let no = 0, nyawa = 3, tepat = 0, salah = false, kunci = false;
    const hati = $$('span', root).filter(s => ['favorite', '❤️'].includes(s.textContent.trim()));
    const gaya = (i, warna, bayang) => { baris_[i].style.background = warna; baris_[i].style.boxShadow = bayang; };

    // samakan tampilan semua pilihan (belum ada yang dipilih)
    baris_.forEach((b, i) => {
      const c = baris_[1].cloneNode(true);
      c.classList.remove('opacity-80');
      const daunTeks = [...c.querySelectorAll('*')].filter(e => !e.children.length);
      daunTeks.find(e => e.textContent.trim() === 'B').textContent = 'ABCD'[i];
      const isi = daunTeks.find(e => e.textContent.trim() === asli[1]);
      isi.dataset.isi = 1;
      daunTeks.filter(e => ['cancel', 'check_circle', 'check'].includes(e.textContent.trim())).forEach(e => e.classList.add('opacity-0'));
      wadah.replaceChild(c, b); baris_[i] = c;
      klik(c, () => jawab(i));
    });

    let opsi;
    const tampil = () => {
      const s = soalSemua[no];
      opsi = acak(s.slice(1, 5)); salah = false; kunci = false;
      q.textContent = s[0];
      hitung.textContent = `Soal ${no + 1} dari ${soalSemua.length} • ${PROFESI[id].nama} • ${s[6]}`;
      opsi.forEach((t, i) => { baris_[i].querySelector('[data-isi]').textContent = t; gaya(i, '', ''); });
      kotak.classList.add('hidden');
    };
    const jawab = i => {
      if (kunci) return;
      const s = soalSemua[no];
      if (opsi[i] === s[1]) {
        kunci = true; nada(true); if (!salah) tepat++;
        gaya(i, '#DCFCE7', '0 4px 0 0 #15803D');
        penjelas.textContent = s[5];
        const label2 = tbl.querySelector('span:not(.material-symbols-outlined)') || tbl;
        label2.textContent = no === soalSemua.length - 1 ? 'Lihat Hasil' : `Lanjut Soal ${no + 2}`;
        kotak.classList.remove('hidden');
        kotak.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        salah = true; nyawa--; nada(false);
        gaya(i, '#FEF2F2', '0 4px 0 0 #DC2626');
        baris_[i].classList.remove('goyang'); void baris_[i].offsetWidth; baris_[i].classList.add('goyang');
        hati.forEach((h, j) => { h.style.opacity = j < nyawa ? 1 : 0.25; });
        if (nyawa <= 0) { kunci = true; modal('Yuk coba lagi! 💪', '<p class="text-center">Nyawamu habis. Ulangi kuisnya, ya.</p>', [{ teks: 'Ulangi Kuis', fn: () => mulai(id) }, { teks: 'Kembali ke Peta', fn: () => go('peta') }]); }
      }
    };
    klik(tbl, () => {
      if (no < soalSemua.length - 1) { no++; return tampil(); }
      const nilai = Math.round(tepat / soalSemua.length * 100), bintang = nilai === 100 ? 3 : nilai >= 60 ? 2 : 1;
      HASIL = { id, nilai, bintang, total: soalSemua.length, tepat, poin: 30, baru: beriHadiah(id, 30, bintang) };
      go('hasil/' + id);
    });
    function mulai(baru) {
      id = baru; soalSemua = KUIS[id]; no = 0; nyawa = 3; tepat = 0;
      hati.forEach(x => { x.style.opacity = 1; });
      tampil();
    }
    tampil();
    // tombol "Coba Tantangan Kuis" menggulir ke kotak kuis
    $$('button, a').filter(b => /Coba Tantangan Kuis/.test(b.textContent)).forEach(b => klik(b, () => root.scrollIntoView({ behavior: 'smooth' })));
    return mulai;
  }
  L.kesehatan = id => area('kesehatan', id);
  L.pendidikan = id => area('pendidikan', id);
  L.teknologi = id => area('teknologi', id);

  /* Area 5 memakai gaya yang sama (di desain Stitch belum ada layarnya) */
  L.kreatif = awalId => {
    let id = AREA.kreatif.list.includes(awalId) ? awalId : AREA.kreatif.list[0];
    let no = 0, tepat = 0, salah = false;
    app.innerHTML = `<header class="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl"><div class="h-20 max-w-[480px] mx-auto px-margin-mobile flex items-center gap-3"><button id="kb" class="w-11 h-11 rounded-2xl bg-surface-container-lowest shadow-[0_3px_0_0_#D8E9F8] flex items-center justify-center"><span class="material-symbols-outlined">arrow_back</span></button><span class="font-headline-md text-headline-md text-navy-depth">Dunia Kreatif &amp; Seni</span></div></header>
    <main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-20 pb-10 flex flex-col gap-space-md">
      <div class="bg-primary text-on-primary rounded-3xl p-margin shadow-[0_6px_0_0_#0D56AD]"><span class="font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full">ZONA EKSPLORASI • AREA 5</span><h1 class="font-headline-xl-mobile text-headline-xl-mobile mt-2">Dunia Kreatif &amp; Seni</h1><p class="font-body-md text-body-md">Mengenal para pencipta karya yang indah</p></div>
      ${AREA.kreatif.list.map(k => { const p = PROFESI[k]; return `<div class="bg-surface-container-lowest rounded-3xl p-space-md shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-2"><div class="flex items-center gap-3"><div class="w-12 h-12 rounded-2xl bg-surface-highlight flex items-center justify-center text-primary"><span class="material-symbols-outlined">${p.ikon}</span></div><h3 class="font-headline-md text-headline-md text-navy-depth">${p.nama}</h3></div><p class="font-body-md text-body-md text-on-surface-variant">${p.profil}</p><button data-p="${k}" class="${MUDA}">Pelajari Profesi</button></div>`; }).join('')}
      <div id="kq" class="bg-surface-container-lowest rounded-3xl p-space-md shadow-[0_6px_0_0_#D8E9F8] flex flex-col gap-3"></div></main>`;
    klik($('#kb'), back);
    $$('[data-p]').forEach(b => klik(b, () => { const p = PROFESI[b.dataset.p]; modal(p.nama, baris('badge', 'Profil', p.profil) + baris('checklist', 'Tugas', p.tugas) + baris('school', 'Sekolah', p.sekolah) + baris('auto_awesome', 'Keahlian', p.ahli) + baris('lightbulb', 'Aktivitas', p.aktivitas), [{ teks: 'Kerjakan Kuis', fn: () => { id = b.dataset.p; no = 0; tepat = 0; tampil(); $('#kq').scrollIntoView({ behavior: 'smooth' }); } }, { teks: 'Putar Suara', fn: () => bicara(p.nama + '. ' + p.profil) }, { teks: 'Tutup' }]); }));
    const kq = $('#kq');
    const tampil = () => {
      const s = KUIS[id][no]; salah = false;
      kq.innerHTML = `<h3 class="font-headline-md text-headline-md text-navy-depth">Kuis ${PROFESI[id].nama}</h3><span class="font-label-md text-label-md text-primary">Soal ${no + 1} dari 5 • ${s[6]}</span><p class="font-body-lg text-body-lg">${s[0]}</p>`;
      acak(s.slice(1, 5)).forEach(t => {
        const b = document.createElement('button');
        b.className = 'w-full min-h-[54px] rounded-2xl bg-surface-container-low shadow-[0_4px_0_0_#D8E9F8] font-body-lg text-body-lg text-left px-4';
        b.textContent = t;
        b.onclick = () => {
          if (t !== s[1]) { salah = true; nada(false); b.style.background = '#FEF2F2'; return toast('Belum tepat', 'Coba pilihan lain.'); }
          nada(true); if (!salah) tepat++;
          modal('Jawaban Tepat! 🎉', `<p class="text-center">${esc(s[5])}</p>`, [{ teks: 'Lanjut', fn: () => {
            if (++no < 5) return tampil();
            const nilai = Math.round(tepat / 5 * 100), bintang = nilai === 100 ? 3 : nilai >= 60 ? 2 : 1;
            HASIL = { id, nilai, bintang, total: 5, tepat, poin: 30, baru: beriHadiah(id, 30, bintang) };
            go('hasil/' + id);
          } }]);
        };
        kq.appendChild(b);
      });
    };
    tampil();
  };

  /* ---------- pengaturan ---------- */
  L.pengaturan = () => {
    const tpl = document.createElement('template');
    tpl.innerHTML = SCREENS.beranda.html;
    app.innerHTML = tpl.content.querySelector('header').outerHTML + `<main class="w-full max-w-[480px] mx-auto px-margin-mobile pt-24 pb-28 flex flex-col gap-space-md">
      <div class="bg-surface-container-lowest rounded-3xl p-margin shadow-[0_4px_0_0_#D8E9F8] flex flex-col gap-2"><label for="nm" class="font-headline-md text-headline-md text-navy-depth">Nama Petualang</label><input id="nm" maxlength="14" class="w-full min-h-[52px] rounded-2xl bg-surface-highlight px-4 font-body-lg text-body-lg" value="${esc(S.nama)}"><button id="sn" class="${BIRU}">Simpan Nama</button></div>
      <button id="ss" class="${MUDA}">Suara: ${S.suara ? 'Nyala 🔊' : 'Mati 🔇'}</button>
      <button id="sg" class="${MUDA}">Mode Guru (buka semua area): ${S.semuaTerbuka ? 'Aktif' : 'Mati'}</button>
      <button id="sk" class="${MUDA}">Koleksi Kartu Profesi</button>
      <button id="sh" class="${MUDA}">Halaman Depan</button>
      <button id="sr" class="${BTN}bg-error-container text-on-error-container shadow-[0_4px_0_0_#93000a]">Ulang dari Awal</button></main>` + tpl.content.querySelector('nav').outerHTML;
    ganti($('header'), 'Beranda', 'Pengaturan');
    umum('pengaturan');
    klik($('#sn'), () => { S.nama = $('#nm').value.trim() || 'Budi'; simpan(); toast('Nama tersimpan', 'Halo, ' + S.nama + '!'); });
    klik($('#ss'), () => { S.suara = !S.suara; simpan(); render(); });
    klik($('#sg'), () => { S.semuaTerbuka = !S.semuaTerbuka; simpan(); render(); });
    klik($('#sk'), () => go('koleksi'));
    klik($('#sh'), () => go('splash'));
    klik($('#sr'), () => modal('Hapus semua progres?', '<p class="text-center">Poin, bintang, dan peta cita akan kembali ke awal.</p>', [{ teks: 'Batal' }, { teks: 'Ya, Hapus', fn: () => { S = awal(); K = HASIL = null; simpan(); go('splash'); } }]));
  };

  /* ---------- router ---------- */
  function render() {
    tutupModal();
    if (window.speechSynthesis) speechSynthesis.cancel();
    const [nama = 'splash', arg] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const layar = L[nama] ? nama : 'splash';
    const scr = SCREENS[layar];
    document.body.className = scr ? scr.cls : 'bg-surface font-body-md text-on-surface flex flex-col min-h-screen';
    app.innerHTML = scr ? scr.html : '';
    window.scrollTo(0, 0);
    $$('#modal-new-step, #cardDetailModal, #lockedHintModal').forEach(m => { m.style.zIndex = 60; });
    if (scr) umum(layar);
    L[layar](arg || (['profesi', 'kuis', 'benar', 'hasil'].includes(layar) ? 'nelayan' : undefined));
  }
  if (window.EVAL) window.EVAL({ L, app, $, $$, klik, go, esc, toast, modal, BIRU, MUDA, BTN, simpan, awal, get S() { return S; }, set S(v) { S = v; K = HASIL = null; } });
  window.addEventListener('hashchange', render);
  render();
})();
