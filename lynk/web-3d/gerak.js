/* gerak.js - film yang mengikuti gulir dan ayunan pegas untuk kursor. Tanpa pustaka lain, boleh dipakai tanpa three.
   Cara pakai lengkap: references/film-gulir.md */
const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = t => t * t * (3 - 2 * t);
const tenang = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/** Kurva mulus lewat titik [[x,y],...] tanpa pernah kelewatan (kubik monoton). Dua titik ber-y sama = film berhenti. */
export function kurva(P) {
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]);
  for (let i = 0; i < n; i++) m[i] = !i || i === n - 1 ? 0 : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return x => {
    x = jepit(x, P[0][0], P[n - 1][0]); let i = 0; while (i < n - 2 && x > P[i + 1][0]) i++;
    const h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h, u = t * t, v = u * t;
    return (2 * v - 3 * u + 1) * P[i][1] + (v - 2 * u + t) * h * m[i] + (3 * u - 2 * v) * P[i + 1][1] + (v - u) * h * m[i + 1];
  };
}

/**
 * film({ wadah, jumlah, url, tempo, latar, lebar, pusat, hp, sambungan })
 * wadah     <section class="film"> berisi .film-layar > canvas + teks
 * tempo     [[layar, 0..1], ...]: posisi gulir dalam tinggi layar -> waktu film. Tinggi bagian diatur dari titik terakhir.
 * lebar     lebar film dibanding ukuran yang muat utuh di layar (1 = pas), atau [[waktu,lebar],...]; 0 = menutup layar penuh. pusat [x,y] = titik film yang ditaruh di tengah layar
 * hp        { lebar, pusat, naik } untuk layar tegak. pusat boleh berupa daftar [[waktu,x,y],...] supaya bidikan ikut bergeser
 * sambungan nomor bingkai tempat klip baru dimulai; bingkai terakhir klip lama memudar di atasnya
 * Teks: data-saat="a b c d" (masuk a-b, keluar c-d, satuan layar). Label: data-titik="x y" (0..1 di dalam film), data-titik-hp untuk layar tegak.
 */
export function film({ wadah, jumlah, url, tempo, latar = '#000', lebar = 0, pusat = [.5, .5], naik = 0, hp = {}, tepi = .14, lekat = 10, sambungan = [], simpan = 30, tiap }) {
  const kanvas = wadah.querySelector('canvas'), x = kanvas.getContext('2d', { alpha: false }), waktu = kurva(tempo), panjang = tempo[tempo.length - 1][0], diam = tenang();
  const teks = [...wadah.querySelectorAll('[data-saat]')].map(el => ({ el, s: el.dataset.saat.split(/[\s,]+/).map(Number), k: -1 }));
  const titik = [...wadah.querySelectorAll('[data-titik]')].map(el => ({ el, p: el.dataset.titik.split(/[\s,]+/).map(Number), hp: (el.dataset.titikHp || el.dataset.titik).split(/[\s,]+/).map(Number) }));
  const singgah = teks.map(t => (Math.max(0, t.s[1]) + Math.min(panjang, t.s[2])) / 2); // tempat berhenti bila gerak dikurangi
  const isi = [], petak = new Map(), rgb = latar.match(/\w\w/g)?.map(h => parseInt(h, 16)) || [0, 0, 0];
  let W = 1, H = 1, D = 1, tegak = false, kini = null, laju = 0, raf = 0, akhir = 0, kotor = true, aktif = false, dimuat = false, rasio = 16 / 9;
  // Tinggi bagian berubah saat film dipasang atau gagal; yang sedang dibaca di bawahnya tidak boleh ikut bergeser.
  const setel = n => { const a = wadah.nextElementSibling, t = a?.getBoundingClientRect().top; wadah.dataset.film = n; if (a && t < innerHeight * .5) scrollBy({ top: a.getBoundingClientRect().top - t, behavior: 'instant' }); };
  wadah.style.setProperty('--film-tinggi', (panjang + 1) * 100 + 'svh'); setel('muat');

  /* Bingkai disimpan sebagai blob kecil; hanya yang dekat dibuka menjadi bitmap, jadi memori HP aman. */
  const buka = i => {
    if (!isi[i]) return null; let e = petak.get(i);
    if (e) { petak.delete(i); petak.set(i, e); return e.b; }
    petak.set(i, e = { b: null }); createImageBitmap(isi[i]).then(b => { if (petak.get(i) !== e) return b.close(); e.b = b; rasio = b.width / b.height; kotor = true; bangun(); }).catch(() => {});
    if (petak.size > simpan) { const [k, o] = petak.entries().next().value; o.b?.close(); petak.delete(k); }
    return null;
  };
  const dekat = i => { for (let d = 0; d < jumlah; d++) for (const n of [i - d, i + d]) { const e = petak.get(n); if (e?.b) return e.b; } return null; };
  const ambil = async i => { if (isi[i]) return; try { const r = await fetch(url(i)); if (!r.ok) throw Error(r.status); isi[i] = await r.blob(); if (Math.abs(i - film0()) < 9) { buka(i); bangun(); } } catch (e) { if (!i) gagal(e); } };
  const gagal = e => { console.warn('Film dimatikan:', e.message || e); setel('diam'); };
  const film0 = () => waktu(kini ?? 0) * (jumlah - 1);
  const muat = async () => { // kasar dulu supaya gulir cepat pun ada gambarnya, lalu diisi rapat
    if (dimuat) return; dimuat = true; await ambil(0); if (wadah.dataset.film === 'diam') return;
    const antre = []; for (const l of [16, 8, 4, 2, 1]) for (let i = 0; i < jumlah; i += l) if (!antre.includes(i)) antre.push(i);
    await Promise.all(Array.from({ length: 6 }, async () => { while (antre.length) await ambil(antre.shift()); }));
  };

  const letak = f => { // kotak film di layar, dalam px CSS
    const o = tegak ? { lebar, pusat, naik, ...hp } : { lebar, pusat, naik }; let p = o.pusat;
    if (Array.isArray(p[0])) p = [1, 2].map(k => kurva(p.map(q => [q[0], q[k]]))).map(g => g(f / (jumlah - 1)));
    const lb = Array.isArray(o.lebar) ? kurva(o.lebar)(f / (jumlah - 1)) : o.lebar, w = lb ? lb * Math.min(W, H * rasio) : Math.max(W, H * rasio), h = w / rasio; let l = W / 2 - p[0] * w, t = H / 2 - p[1] * h - (o.naik || 0) * H;
    if (!o.lebar) { l = jepit(l, W - w, 0); t = jepit(t, H - h, 0); } return { l, t, w, h };
  };
  const pudar = ({ l, t, w, h }) => { // tepi film melebur ke warna halaman
    const c = a => `rgba(${rgb},${a})`, q = Math.min(w, h) * tepi;
    for (const [a, b, e, f, X, Y, P, Q] of [[l, 0, l + q, 0, 0, 0, l + q, H], [l + w, 0, l + w - q, 0, l + w - q, 0, W, H], [0, t, 0, t + q, 0, 0, W, t + q], [0, t + h, 0, t + h - q, 0, t + h - q, W, H]]) {
      const g = x.createLinearGradient(a, b, e, f); g.addColorStop(0, c(1)); g.addColorStop(1, c(0)); x.fillStyle = g; x.fillRect(X, Y, P, Q);
    }
  };
  const lukis = () => {
    const f = film0(), i = Math.floor(f), j = Math.min(jumlah - 1, i + 1), arah = laju < 0 ? -1 : 1;
    for (let k = 7; k >= -2; k--) { const n = i + k * arah; if (n >= 0 && n < jumlah) buka(n); }
    const A = buka(i) || dekat(i), B = buka(j), r = letak(f); if (!A) return;
    x.setTransform(D, 0, 0, D, 0, 0); x.globalAlpha = 1; x.fillStyle = latar; x.fillRect(0, 0, W, H);
    const g = (im, a) => { if (!im || a < .01) return; x.globalAlpha = a; x.drawImage(im, r.l, r.t, r.w, r.h); x.globalAlpha = 1; };
    // Dua bingkai dicampur selama bergerak. Begitu melambat, campuran menuju bingkai terdekat supaya gambar diam tidak ganda.
    const c = f - i, cepat = jepit(Math.abs(laju) * 4); g(A, 1); g(B, c * cepat + Math.round(c) * (1 - cepat));
    for (const s of sambungan) if (f >= s && f < s + 12) g(buka(s - 1), 1 - ss((f - s) / 12));
    pudar(r); for (const t of titik) { const q = tegak ? t.hp : t.p; t.el.style.transform = `translate3d(${(r.l + q[0] * r.w).toFixed(1)}px,${(r.t + q[1] * r.h).toFixed(1)}px,0)`; }
    if (wadah.dataset.film !== 'siap') wadah.dataset.film = 'siap';
  };
  const tulis = () => { for (const t of teks) { const [a, b, c, d] = t.s, m = a < 0 ? 1 : ss(jepit((kini - a) / (b - a))), k = ss(jepit((kini - c) / (d - c))), n = m + k * 2; if (n === t.k) continue; t.k = n;
    t.el.style.setProperty('--m', m.toFixed(3)); t.el.style.setProperty('--k', k.toFixed(3)); const mati = m * (1 - k) < .02; t.el.style.visibility = mati ? 'hidden' : 'visible'; t.el.inert = m * (1 - k) < .5; } };
  const tujuan = () => { const g = jepit(-wadah.getBoundingClientRect().top / H, 0, panjang); return diam ? singgah.reduce((p, q) => Math.abs(q - g) < Math.abs(p - g) ? q : p, singgah[0] ?? 0) : g; };
  const langkah = now => {
    raf = 0; const dt = akhir ? Math.min(.05, (now - akhir) / 1000) : 1 / 60, g = tujuan(); akhir = now; const f0 = kini === null ? null : film0();
    kini = kini === null || diam ? g : kini + (g - kini) * (1 - Math.exp(-lekat * dt)); if (Math.abs(g - kini) < .0004) kini = g;
    const v = f0 === null ? 0 : film0() - f0, l0 = laju; laju += (v - laju) * .25; if (Math.abs(laju) < .004) laju = 0;
    lukis(); tulis(); tiap?.(kini, film0()); const jalan = kini !== g || laju !== l0 || laju !== 0 || kotor; kotor = false;
    if (jalan && aktif) raf = requestAnimationFrame(langkah); else akhir = 0;
  };
  function bangun() { if (aktif) raf ||= requestAnimationFrame(langkah); }
  const susun = () => { const b = kanvas.getBoundingClientRect(); W = b.width || innerWidth; H = b.height || innerHeight; tegak = W / H < .85; D = Math.min(devicePixelRatio || 1, 2, 1920 / W); kanvas.width = W * D; kanvas.height = H * D; kotor = true; bangun(); };
  new ResizeObserver(susun).observe(kanvas); addEventListener('scroll', bangun, { passive: true });
  new IntersectionObserver(([e]) => { if (e.isIntersecting) muat(); }, { rootMargin: '150% 0px' }).observe(wadah);
  new IntersectionObserver(([e]) => { aktif = e.isIntersecting; if (aktif) bangun(); else { for (const o of petak.values()) o.b?.close(); petak.clear(); } }).observe(wadah);
  susun(); kini = tujuan(); tulis();
  return { menuju: s => scrollTo({ top: wadah.getBoundingClientRect().top + scrollY + s * H, behavior: diam ? 'auto' : 'smooth' }), status: () => ({ layar: kini, bingkai: film0(), dimuat: isi.filter(Boolean).length }) };
}

/** Pegas teredam. periode = detik per ayunan penuh, redam 0..1 (0,21 = tiap setengah ayunan sisa separuh). */
export function pegas({ periode = .5, redam = .21, batas = Infinity } = {}) {
  const w = Math.PI * 2 / periode, s = { x: 0, v: 0, dorong(v) { s.v += v; }, maju(dt, ke = 0) { for (let n = Math.ceil(dt / .004), h = dt / n; n--;) { s.v += (-w * w * (s.x - ke) - 2 * redam * w * s.v) * h; s.x += s.v * h; } if (Math.abs(s.x) > batas) { s.x = Math.sign(s.x) * batas; s.v *= -.2; } return s.x; }, get tenang() { return Math.abs(s.x) < .02 && Math.abs(s.v) < .2; } };
  return s;
}

/** Benda tergantung: berayun saat kursor melintas, makin cepat makin jauh. Titik gantung diatur lewat transform-origin. */
export function ayun(pilih = '[data-ayun]', { maks = 22, kuat = .9, ...o } = {}) {
  if (tenang() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  for (const el of document.querySelectorAll(pilih)) {
    const batas = Number(el.dataset.ayun) || maks, p = pegas({ ...o, batas }), kena = el.closest('[data-ayun-area]') || el; let raf = 0, akhir = 0, lx = null, lt = 0;
    const f = t => { const dt = akhir ? Math.min(.05, (t - akhir) / 1000) : 1 / 60; akhir = t; el.style.rotate = p.maju(dt).toFixed(2) + 'deg'; if (p.tenang) { el.style.rotate = ''; p.x = p.v = 0; raf = 0; akhir = 0; } else raf = requestAnimationFrame(f); };
    kena.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const t = e.timeStamp; if (lx !== null && t > lt && t - lt < 80) { const v = (e.clientX - lx) / (t - lt); p.dorong(-jepit(v, -2.5, 2.5) * batas * kuat * Math.min(1, (t - lt) / 16) * 1.6); raf ||= requestAnimationFrame(f); } lx = e.clientX; lt = t; }, { passive: true });
    kena.addEventListener('pointerleave', () => { lx = null; });
  }
}
