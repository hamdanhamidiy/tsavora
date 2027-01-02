/* studio.js - mesin gerak untuk skill uiux-web. Tanpa pustaka, tanpa CDN. Pasang: <script src="studio.js" defer></script>
   Semuanya lewat atribut HTML, jadi halaman tidak perlu menulis JavaScript gerak sendiri. Daftar lengkap: references/gerak.md.
   Tanpa JavaScript, dengan prefers-reduced-motion, atau dengan ?foto di alamat: semua isi tampil diam dan utuh. */
(() => {
  const akar = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const diam = matchMedia('(prefers-reduced-motion:reduce)').matches || new URLSearchParams(location.search).has('foto');
  const tikus = matchMedia('(hover:hover) and (pointer:fine)').matches, jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const OUT = 'cubic-bezier(.16,1,.3,1)', IO = 'cubic-bezier(.65,0,.35,1)';
  akar.classList.add('js');

  /* ===== Pecah teks tanpa merusak elemen di dalamnya (misalnya <span class="redup"> untuk nada kedua) ===== */
  const pecah = (el, buat) => {
    const jalan = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), semua = []; let n; while ((n = jalan.nextNode())) semua.push(n);
    const hasil = []; for (const t of semua) { if (!t.data.trim()) continue; const f = document.createDocumentFragment();
      for (const k of t.data.split(/(\s+)/)) { if (!k.trim()) { if (k) f.append(' '); continue; } const e = buat(k); f.append(e); hasil.push(e); } t.replaceWith(f); } return hasil; };
  const bungkus = k => { const a = document.createElement('span'), b = document.createElement('span'); a.className = 'g-k'; b.textContent = k; a.append(b); return a; };

  /* ===== 1. Gerak saat muncul ===== */
  const JURUS = {
    naik: [{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }, 900, OUT],
    kabur: [{ opacity: 0, transform: 'translateY(24px)', filter: 'blur(10px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }, 850, OUT],
    tirai: [{ opacity: 1, clipPath: 'inset(100% 0 0 0 round var(--r))' }, { opacity: 1, clipPath: 'inset(0 0 0 0 round var(--r))' }, 1150, IO],
    skala: [{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }, 900, OUT],
  };
  const main = el => {
    if (el.dataset.sudah) return; el.dataset.sudah = 1; const jenis = el.dataset.a || 'naik', tunda = (+el.dataset.d || 0) * 1000, lepas = () => el.classList.remove('tunggu');
    if (jenis === 'kata') { const kata = pecah(el, k => { const s = document.createElement('span'); s.textContent = k; s.style.display = 'inline-block'; return s; }); lepas(); return kata.forEach((k, i) => k.animate([{ opacity: 0, filter: 'blur(5px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 850, delay: tunda + i * 42, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' })); }
    if (jenis === 'baris' || jenis === 'huruf') {
      const kata = pecah(el, bungkus); let baris = -1, atas = null;
      const urut = kata.map(k => { const y = k.offsetTop; if (atas === null || Math.abs(y - atas) > k.offsetHeight * .5) { baris++; atas = y; } return baris; });
      lepas(); return kata.forEach((k, i) => k.firstChild.animate([{ transform: 'translateY(calc(112% + var(--lega, 0em)))' }, { transform: 'none' }], { duration: 1200, delay: tunda + (jenis === 'baris' ? urut[i] * 95 : i * 48), easing: OUT, fill: 'backwards' }).onfinish = () => k.classList.add('usai'));
    }
    const j = JURUS[jenis] || JURUS.naik, benda = 'grup' in el.dataset ? [...el.children] : [el]; lepas();
    benda.forEach((b, i) => { b.animate([j[0], j[1]], { duration: j[2], delay: tunda + i * (+el.dataset.jeda || 90), easing: j[3], fill: 'backwards' });
      if (jenis === 'tirai') { const g = $('img,video', b); g?.animate([{ transform: 'scale(1.22)' }, { transform: 'none' }], { duration: 1600, delay: tunda + i * 90, easing: OUT, fill: 'backwards' }); } });
  };
  const muncul = $$('[data-a]'), dalamLayar = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight * .96 && r.bottom > 0; };
  const pantau = new IntersectionObserver(m => m.forEach(x => { if (x.isIntersecting) { pantau.unobserve(x.target); main(x.target); } }), { rootMargin: '0px 0px -9% 0px' });
  const angka = el => { const asli = el.textContent, c = asli.match(/[\d.,]+/); if (!c) return; const ribu = /\.\d{3}/.test(c[0]), n = parseFloat(ribu ? c[0].replace(/\./g, '') : c[0].replace(',', '.')), koma = ribu ? 0 : (c[0].split(',')[1] || '').length, t0 = performance.now();
    const f = t => { const p = jepit((t - t0) / 1400), v = n * (1 - (1 - p) ** 4); el.textContent = p < 1 ? asli.replace(c[0], v.toLocaleString('id-ID', { minimumFractionDigits: koma, maximumFractionDigits: koma, useGrouping: ribu })) : asli; if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };

  /* ===== 2. Gerak terikat gulir: tiap elemen [data-gulir] menerima --p 0..1 ===== */
  const gulir = $$('[data-gulir]').map(el => ({ el, j: el.dataset.gulir, anak: [...el.children], adegan: [...($('.tempel', el)?.children || [])].filter(a => !('tetap' in a.dataset)), kini: -1 }));
  for (const g of gulir) { if (g.j === 'terang' && !diam) g.kata = pecah(g.el, k => { const s = document.createElement('span'); s.className = 'g-t'; s.textContent = k; return s; }); if (g.j === 'tumpuk') g.anak.forEach((a, i) => a.style.setProperty('--n', i)); $$('.cincin>*>*', g.el).forEach((a, i, s) => { a.style.setProperty('--n', i); g.el.style.setProperty('--jumlah', s.length); }); if (g.j === 'adegan') g.el.style.setProperty('--banyak', g.adegan.length); }
  const samping = () => gulir.filter(g => g.j === 'samping').forEach(g => { const rel = $('.rel', g.el), bisa = akar.classList.contains('gerak') && innerWidth > 820 && tikus; g.el.classList.remove('pasang'); g.el.style.height = ''; g.jarak = 0; if (!bisa || !rel) return;
    const kiri = rel.getBoundingClientRect().left, lebar = rel.scrollWidth, jarak = Math.round(lebar + kiri * 2 - document.documentElement.clientWidth); if (jarak < 120) return; rel.scrollLeft = 0; g.jarak = jarak; g.el.classList.add('pasang'); g.el.style.setProperty('--jarak', jarak); g.el.style.height = `calc(100svh + ${jarak}px)`; });
  const hitung = () => {
    const h = innerHeight; for (const g of gulir) {
      const r = g.el.getBoundingClientRect(); if (r.bottom < -h * .6 || r.top > h * 1.6) continue; const set = v => g.el.style.setProperty('--p', v.toFixed(4));
      if (g.j === 'besar') set(jepit((h - r.top) / (h * .86)));
      else if (g.j === 'susut') set(jepit(-r.top / r.height));
      else if (g.j === 'terang') { const p = jepit((h * .86 - r.top) / (h * .42 + r.height)) * (g.kata.length + 6); g.kata.forEach((k, i) => k.style.setProperty('--o', jepit((p - i) / 6).toFixed(2))); }
      else if (g.j === 'samping') { if (g.jarak) { set(jepit(-r.top / g.jarak)); $('.kemajuan', g.el)?.style.setProperty('--p', jepit(-r.top / g.jarak)); } }
      else if (g.j === 'tumpuk') g.anak.forEach((a, i) => { const b = g.anak[i + 1]; if (!b) return; const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); a.style.setProperty('--t', jepit((ra.top + a.offsetHeight - rb.top) / a.offsetHeight).toFixed(3)); });
      else if (g.j === 'tempel') set(jepit(-r.top / (r.height - h)));
      else if (g.j === 'adegan') {
        set(jepit(-r.top / (r.height - h)));
        const n = g.adegan.length, q = jepit(-r.top / (r.height - h)) * (n - .55); let kini = 0;
        g.adegan.forEach((a, i) => { const m = i ? jepit((q - i + .62) / .62) : 1, e = m * m * (3 - 2 * m); a.style.setProperty('--m', e.toFixed(4)); if (e > .5) kini = i; });
        g.adegan.forEach((a, i) => { const m = +a.style.getPropertyValue('--m'); a.classList.toggle('on', i === kini); a.classList.toggle('lewat', i !== kini && (i > kini ? m > 0 : i >= kini - 1)); a.inert = i !== kini; });
        if (kini !== g.kini) { g.kini = kini; g.el.dispatchEvent(new CustomEvent('adegan', { detail: kini, bubbles: true })); $$('[data-hitungan]', g.el).forEach(e => e.textContent = kini + 1); }
      } else set(jepit((h - r.top) / (h + r.height)));
    }
  };

  /* ===== 3. Nav ===== */
  const nav = $('.nav'); let yLalu = scrollY, arah = 0;
  const gulirNav = () => { const y = scrollY, d = y - yLalu; yLalu = y; arah = Math.sign(d) === Math.sign(arah) ? arah + d : d; if (!nav) return; nav.classList.toggle('isi', y > 30); if (y < 120 || arah < -24) nav.classList.remove('pergi'); else if (arah > 60) nav.classList.add('pergi'); };
  const burger = $('.burger', nav || document); if (burger) { const buka = v => { nav.classList.toggle('buka', v); burger.setAttribute('aria-expanded', v); akar.style.overflow = v ? 'hidden' : ''; }; burger.setAttribute('aria-expanded', false); burger.addEventListener('click', () => buka(!nav.classList.contains('buka'))); nav.addEventListener('click', e => e.target.closest('.menu a') && buka(false)); addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('buka')) { buka(false); burger.focus(); } }); matchMedia('(min-width:901px)').addEventListener('change', () => buka(false)); }

  /* ===== 4. Bangun: tinggi adegan dan sembunyi dulu baru dipasang saat pengunjung mulai bergerak ===== */
  let jadwal = 0; const segar = () => { jadwal ||= requestAnimationFrame(() => { jadwal = 0; gulirNav(); if (akar.classList.contains('gerak')) hitung(); }); };
  const mulai = () => { if (diam || akar.classList.contains('gerak')) return; akar.classList.add('gerak'); samping(); hitung(); muncul.forEach(el => { if (el.dataset.sudah) return; if (dalamLayar(el)) { el.dataset.sudah = 1; return; } el.classList.add('tunggu'); pantau.observe(el); }); $$('[data-hitung]').forEach(el => { if (!dalamLayar(el)) hitungPantau.observe(el); }); };
  const hitungPantau = new IntersectionObserver(m => m.forEach(x => { if (x.isIntersecting) { hitungPantau.unobserve(x.target); angka(x.target); } }), { threshold: .6 });
  addEventListener('scroll', () => { mulai(); segar(); }, { passive: true }); for (const e of ['pointerdown', 'touchstart', 'wheel', 'keydown']) addEventListener(e, mulai, { once: true, passive: true });
  if (!diam) { const awal = muncul.filter(dalamLayar); awal.forEach(el => el.classList.add('tunggu')); const putar = () => awal.forEach(main); Promise.race([document.fonts?.ready, new Promise(s => setTimeout(s, 900))]).then(putar, putar); if (scrollY > 4 || location.hash || gulir.some(g => g.j === 'adegan' && g.el.getBoundingClientRect().top < innerHeight)) mulai(); }
  let lebarLalu = innerWidth; addEventListener('resize', () => { if (innerWidth !== lebarLalu) { lebarLalu = innerWidth; samping(); } segar(); pas(); }); addEventListener('load', () => { samping(); segar(); pas(); });

  /* ===== 5. Wordmark pas lebar, pita, video, tombol gulung ===== */
  const pas = () => $$('.wordmark').forEach(w => { const s = w.firstElementChild; if (!s) return; w.style.setProperty('--fs', '100px'); const k = (w.clientWidth - 1) / s.getBoundingClientRect().width; w.style.setProperty('--fs', (100 * k).toFixed(2) + 'px'); });
  pas(); document.fonts?.ready.then(pas);
  $$('.pita').forEach(p => { const a = p.firstElementChild; if (!a || diam) return; for (let i = 0; i < 2; i++) { const b = a.cloneNode(true); b.setAttribute('aria-hidden', true); b.inert = true; p.append(b); } });
  $$('.gulung>span').forEach(s => s.dataset.t ||= s.textContent);
  const putarVideo = new IntersectionObserver(m => m.forEach(x => x.isIntersecting && !diam ? x.target.play().catch(() => {}) : x.target.pause())); $$('video[data-main]').forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; putarVideo.observe(v); });

  /* ===== 6. Rel: seret dengan tikus, tombol, garis kemajuan ===== */
  $$('.rel').forEach(rel => {
    const id = rel.id && `#${rel.id}`, bar = id && $$(`.kemajuan[data-untuk="${id}"]`), mundur = id && $$(`[data-mundur="${id}"]`), maju = id && $$(`[data-maju="${id}"]`), langkah = () => (rel.children[1]?.offsetLeft - rel.children[0]?.offsetLeft) || rel.clientWidth * .8;
    const kabar = () => { const m = rel.scrollWidth - rel.clientWidth, p = m > 4 ? jepit(rel.scrollLeft / m) : 1; bar && bar.forEach(b => b.style.setProperty('--p', p)); mundur && mundur.forEach(b => b.disabled = rel.scrollLeft < 4); maju && maju.forEach(b => b.disabled = rel.scrollLeft > m - 4); };
    rel.addEventListener('scroll', kabar, { passive: true }); new ResizeObserver(kabar).observe(rel); for (const [l, a] of [[mundur, -1], [maju, 1]]) l && l.forEach(b => b.addEventListener('click', () => rel.scrollBy({ left: a * langkah(), behavior: diam ? 'auto' : 'smooth' })));
    let x0 = null, s0, v = 0, xl; rel.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; x0 = xl = e.clientX; s0 = rel.scrollLeft; v = 0; });
    addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 6) rel.classList.add('seret'); if (rel.classList.contains('seret')) { rel.scrollLeft = s0 - d; v = v * .6 + (xl - e.clientX) * .4; xl = e.clientX; } });
    addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; if (!rel.classList.contains('seret')) return; const luncur = () => { v *= .94; rel.scrollLeft += v; if (Math.abs(v) > .6 && x0 === null) requestAnimationFrame(luncur); else if (x0 === null) rel.classList.remove('seret'); }; luncur(); }); rel.addEventListener('dragstart', e => e.preventDefault());
  });

  /* Formulir ke WhatsApp: <form data-wa="6281234567890" data-pembuka="Halo, saya mau tanya."> isian dikirim sebagai pesan rapi, tanpa server */
  $$('form[data-wa]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const isi = [...f.elements].filter(x => x.name && x.value.trim() && !(/radio|checkbox/.test(x.type) && !x.checked)).map(x => `${x.labels?.[0]?.innerText.trim() || x.name}: ${x.value.trim()}`); open(`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent([f.dataset.pembuka, ...isi].filter(Boolean).join('\n'))}`, '_blank', 'noopener'); }));

  /* ===== 7. Pilihan: tab, warna produk, foto. <div data-pilih="#wadah"><button data-nilai="a">; isi #wadah memakai data-nilai yang sama ===== */
  $$('[data-pilih]').forEach(g => { const wadah = g.dataset.pilih ? $(g.dataset.pilih) : null, tombol = $$('button', g), tab = g.getAttribute('role') === 'tablist', sifat = tab ? 'aria-selected' : 'aria-pressed';
    const tirai = wadah?.dataset.ganti === 'tirai'; let urut = 0;
    const ganti = (v, gerak) => { if (!wadah) return; const semua = $$('[data-nilai]', wadah); if (!tirai || !gerak || diam) return semua.forEach(e => { e.hidden = e.dataset.nilai !== v; e.style.zIndex = ''; }); const n = ++urut;
      semua.filter(e => e.dataset.nilai === v).forEach(e => { e.hidden = false; e.style.zIndex = 2; e.animate([{ clipPath: 'inset(100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 950, easing: IO }).finished.then(() => { if (n === urut) { semua.forEach(x => x.hidden = x.dataset.nilai !== v); e.style.zIndex = ''; } }); $('img', e)?.animate([{ transform: 'scale(1.3) translateY(8%)' }, { transform: 'none' }], { duration: 1250, easing: OUT }); }); semua.filter(e => e.dataset.nilai !== v).forEach(e => e.style.zIndex = 1); };
    const pilih = (b, gerak = true) => { const ubah = () => { tombol.forEach(t => { t.setAttribute(sifat, t === b); if (tab) t.tabIndex = t === b ? 0 : -1; }); if (b.dataset.var) for (const s of b.dataset.var.split(';')) { const [k, v] = s.split(':'); v && (g.closest('section') || akar).style.setProperty(k.trim(), v.trim()); } ganti(b.dataset.nilai, gerak); g.dispatchEvent(new CustomEvent('pilih', { detail: b.dataset.nilai, bubbles: true })); };
      if (gerak && !diam && !tirai && document.startViewTransition) { akar.classList.add('g-ganti'); document.startViewTransition(ubah).finished.finally(() => akar.classList.remove('g-ganti')); } else ubah(); };
    tombol.forEach(b => { if (tab) b.setAttribute('role', 'tab'); b.addEventListener('click', () => pilih(b)); }); if (tab) g.addEventListener('keydown', e => { const a = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!a) return; const b = tombol[(tombol.indexOf(document.activeElement) + a + tombol.length) % tombol.length]; b.focus(); pilih(b); }); const awal = tombol.find(b => b.getAttribute(sifat) === 'true') || tombol[0]; awal && pilih(awal, false);
    if (g.dataset.otomatis && !diam) { let t = 0, tampak = false; const jalan = () => { clearInterval(t); if (tampak) t = setInterval(() => pilih(tombol[(tombol.findIndex(b => b.getAttribute(sifat) === 'true') + 1) % tombol.length]), +g.dataset.otomatis || 3200); }, o = new IntersectionObserver(m => { tampak = m[0].isIntersecting; jalan(); }, { threshold: .4 }), henti = () => { clearInterval(t); o.disconnect(); }; o.observe(g); for (const e of ['pointerenter', 'focusin', 'pointerdown']) g.addEventListener(e, henti, { once: true }); } });

  /* ===== 8. Tikus: sorot, miring, magnet, kursor, foto intip, jejak foto ===== */
  if (tikus) {
    addEventListener('pointermove', e => { const el = e.target.closest?.('.tumpah,.menyala,.sorot'); if (el) { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); } }, { passive: true });
  }
  if (tikus && !diam) {
    $$('[data-miring]').forEach(el => { const k = +el.dataset.miring || 7; el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.classList.add('aktif'); el.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * k * 2); el.style.setProperty('--ry', (.5 - (e.clientY - r.top) / r.height) * k * 2); }); el.addEventListener('pointerleave', () => { el.classList.remove('aktif'); el.style.setProperty('--rx', 0); el.style.setProperty('--ry', 0); }); });
    $$('[data-magnet]').forEach(el => { const k = +el.dataset.magnet || .3; el.style.transition = 'translate .5s var(--pegas)'; el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transitionDuration = '.12s'; el.style.translate = `${(e.clientX - r.left - r.width / 2) * k}px ${(e.clientY - r.top - r.height / 2) * k}px`; }); el.addEventListener('pointerleave', () => { el.style.transitionDuration = '.7s'; el.style.translate = '0 0'; }); });
    const jenis = akar.dataset.kursor, ikut = []; let mx = innerWidth / 2, my = innerHeight / 2, hidup = 0;
    const putar = () => { let sisa = 0; for (const i of ikut) { const dx = mx - i.x, dy = my - i.y; i.x += dx * i.k; i.y += dy * i.k; sisa += Math.abs(dx) + Math.abs(dy); i.el.style.transform = `translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px) rotate(${jepit(dx * (i.r || 0), -12, 12).toFixed(1)}deg)`; } hidup = sisa > .3 ? requestAnimationFrame(putar) : 0; };
    if (jenis || $('[data-label]')) { const c = document.createElement('div'); c.className = `g-kursor ${jenis || ''}`; c.setAttribute('aria-hidden', true); document.body.append(c); ikut.push({ el: c, x: mx, y: my, k: .22 }); let ada = !!jenis; addEventListener('pointermove', e => { if (e.movementX || e.movementY) c.classList.toggle('ada', ada); }, { passive: true });
      addEventListener('pointerover', e => { const l = e.target.closest?.('[data-label]'), a = e.target.closest?.('a,button,summary,input,label'); c.textContent = l ? l.dataset.label : ''; c.classList.toggle('label', !!l); c.classList.toggle('atas', !!a && !l); ada = !!(jenis || l); }); addEventListener('pointerdown', () => c.classList.add('tekan')); addEventListener('pointerup', () => c.classList.remove('tekan')); document.addEventListener('pointerleave', () => c.classList.remove('ada')); }
    const daftar = $$('[data-intip]'); if (daftar.length) { const w = document.createElement('div'); w.className = 'g-intip'; w.setAttribute('aria-hidden', true); document.body.append(w); ikut.push({ el: w, x: mx, y: my, k: .12, r: .05 });
      daftar.forEach(d => { const im = new Image(); im.alt = ''; im.loading = 'lazy'; im.src = d.dataset.intip; im.style.opacity = 0; w.append(im); let z = 0; d.addEventListener('pointerenter', () => { [...w.children].forEach(x => x.style.zIndex = x === im ? 2 : 1); im.style.opacity = 1; im.animate([{ clipPath: 'inset(100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 520, easing: OUT }).finished.then(() => [...w.children].forEach(x => x !== im && x.style.zIndex < 2 && (x.style.opacity = 0))).catch(() => {}); w.classList.add('ada'); }); d.addEventListener('pointerleave', () => w.classList.remove('ada')); }); }
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (ikut.length) hidup ||= requestAnimationFrame(putar); }, { passive: true });
    $$('[data-jejak]').forEach(w => { const src = w.dataset.jejak.split(/^data:|\|/.test(w.dataset.jejak) ? '|' : ',').map(s => s.trim()); src.forEach(s => { new Image().src = s; }); let i = 0, x = 0, y = 0; w.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x, e.clientY - y) < 110) return; const dx = e.clientX - x, dy = e.clientY - y; x = e.clientX; y = e.clientY; const im = new Image(); im.src = src[i++ % src.length]; im.alt = ''; im.className = 'g-jejak'; document.body.append(im);
      im.animate([{ transform: `translate(${x - dx * .4}px,${y - dy * .4}px) translate(-50%,-50%) scale(.5)`, clipPath: 'inset(40%)' }, { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1)`, clipPath: 'inset(0)', offset: .35, easing: IO }, { transform: `translate(${x}px,${y + 90}px) translate(-50%,-50%) scale(.9)`, clipPath: 'inset(0 0 100%)' }], { duration: 1100, easing: OUT }).finished.then(() => im.remove()); }); });
  }

  /* ===== 9. Gulir halus untuk roda tikus: <html data-halus>. Trackpad, sentuh, dan papan ketik tetap bawaan ===== */
  if ('halus' in akar.dataset && tikus && !diam) { let t = scrollY, c = scrollY, j = 0; const f = () => { c += (t - c) * .11; if (Math.abs(t - c) < .5) { c = t; j = 0; } else j = requestAnimationFrame(f); scrollTo({ top: c, behavior: 'instant' }); };
    addEventListener('wheel', e => { if (e.ctrlKey || e.shiftKey || akar.style.overflow === 'hidden' || (e.deltaMode === 0 && Math.abs(e.deltaY) < 60)) { if (j) { cancelAnimationFrame(j); j = 0; } return; } for (let n = e.target; n && n !== document.body; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return; e.preventDefault(); if (!j) t = c = scrollY; t = jepit(t + e.deltaY * (e.deltaMode ? 40 : 1), 0, akar.scrollHeight - innerHeight); j ||= requestAnimationFrame(f); }, { passive: false }); addEventListener('keydown', () => { cancelAnimationFrame(j); j = 0; }); addEventListener('pointerdown', () => { cancelAnimationFrame(j); j = 0; }); }

  /* ===== 10. Tandai menu yang sedang dibaca ===== */
  const menu = $$('.nav .menu a[href^="#"]').map(a => [a, a.hash.length > 1 && $(a.hash)]).filter(x => x[1]); if (menu.length) { const o = new IntersectionObserver(m => m.forEach(x => { const a = menu.find(p => p[1] === x.target)?.[0]; if (x.isIntersecting) { menu.forEach(p => p[0].removeAttribute('aria-current')); a?.setAttribute('aria-current', 'true'); } }), { rootMargin: '-45% 0px -50%' }); menu.forEach(p => o.observe(p[1])); }
  window.studio = { mulai, segar, pecah, diam };
})();
