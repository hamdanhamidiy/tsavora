/* Tsavora Studio, 10 detik: balok -> pita -> leher -> kepala -> mata -> logo -> nama */
import React from 'react'; import {AbsoluteFill} from 'remotion';
import {bz, clamp, FPS, gabungLaju, gepeng, H, kf, KURVA, lajuRentang, Laju, maju, mix, pegas, per, useT, W, warna} from './gerak';
import {pakaiHuruf, lebarTeks} from './teks';
import {Balok, BH, BR, BW, GELAP, GESER, JARAK, kedipan, Kepala, KOTAK, MATA, SELA_KEPALA, tekuk, TENGAH, TERANG} from './jerapah';
pakaiHuruf('Outfit');

/* ===== waktu ===== */
const JONGKOK = .52, PITA = .7, SUSUT = 1.5, NAIK = 2.08, LOMPAT = 3.4, MENDARAT = 3.74, MASUK = 4.72, TIBA = 5.72, GESERKIRI = 6.2, KETUK = 6.86, GOYANG = 8.5;

/* ===== dunia krem: menara 25 balok, satuan piksel layar pada perbesaran 1 ===== */
const N = 25, S0 = 1.25, TANAH = 985, P = JARAK * S0, X0 = 960, dariAtas = (n: number) => N - 1 - n;
const yN = (n: number) => TANAH - 8 - BH * S0 / 2 - n * P, gN = (n: number) => GESER[dariAtas(n) % 5] * S0, PUNCAK = yN(N - 1) - BH * S0 / 2 - SELA_KEPALA * S0;
const KX = X0 + 92, KY = PUNCAK - 74, S1 = 1.3, naikE = bz(.55, 0, .12, 1);
const kamY = (t: number) => mix(H / 2, KY, maju(t, NAIK, 1.55, naikE));
/** detik lahir balok ke-n: saat ujung pandangan kamera sampai di sana */
const LAHIR = Array.from({length: N}, (_, n) => { if (n < 5) return 0; let a = NAIK, b = NAIK + 1.55; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (kamY(m) - 420 > yN(n)) a = m; else b = m; } return b; });
/** leher tinggi berayun seperti tiang: makin ke atas makin jauh */
const ayun = (t: number) => t < 3.3 ? kf(t, [[NAIK, 0], [2.66, -70], [3.3, 118]]) : 118 * Math.exp(-3.1 * (t - 3.3)) * Math.cos(6.4 * (t - 3.3)) * (1 - clamp((t - 4.35) / .35));
const lentur = (t: number, y: number) => { const h = (TANAH - y) / (TANAH - PUNCAK), A = ayun(t); return {dx: A * h * h, rot: Math.atan(2 * A * h / (TANAH - PUNCAK)) * 180 / Math.PI}; };
/** tekanan saat kepala mendarat, merambat ke bawah */
const tekan = (t: number, j: number) => { const z = t - MENDARAT - j * .022; return z < 0 ? 0 : 34 * Math.exp(-j * .3) * Math.exp(-z * 9) * Math.sin(z * 26); };

/* ===== kamera dunia krem, lalu masuk ke mata ===== */
const S2 = 420, SL = .91;
const kepalaDunia = (t: number) => { const l = lentur(t, PUNCAK), rot = l.rot + kf(t, [[4.02, 0], [4.24, -9, bz(.3, 0, .2, 1)], [4.5, -7.5], [4.72, 0, bz(.5, 0, .2, 1)]]); return {x: X0 + l.dx, y: PUNCAK + tekan(t, 0), rot}; };
const mataDunia = (t: number) => { const k = kepalaDunia(t), q = k.rot * Math.PI / 180, [mx, my] = [MATA[0] * S0, MATA[1] * S0]; return [k.x + mx * Math.cos(q) - my * Math.sin(q), k.y + mx * Math.sin(q) + my * Math.cos(q)]; };
const kam = (t: number) => {
  const dekat = mix(1, S1, maju(t, NAIK + .1, 1.6, bz(.45, 0, .2, 1))) * (1 + .035 * clamp((t - 3.7) / 1.1)), y = kamY(t), x = mix(X0, KX, maju(t, 2.9, .95, bz(.4, 0, .1, 1))) + lentur(t, y).dx * .5;
  if (t < MASUK) return {x, y, s: dekat};
  const [ex, ey] = mataDunia(t), d = TIBA - MASUK, s = Math.exp(mix(Math.log(dekat), Math.log(S2), maju(t, MASUK, d, bz(.6, 0, .16, 1)))), o = 1 - maju(t, MASUK, d * .5, bz(.5, 0, .3, 1));
  return {x: ex + (x - ex) * o * dekat / s, y: ey + (y - ey) * o * dekat / s, s};
};

/* ===== awan dari bahasa bentuk yang sama: dua pil bergeser ===== */
const AWAN: [number, number, number][] = [[330, 330, 1], [1560, 120, 1.25], [250, -300, 1.3], [1640, -640, .9], [360, -1010, 1.05], [1570, -1330, 1.3], [430, -1660, .85], [1500, -1960, 1]];
const Awan = () => { const t = useT(), c = kam(t); return <>{AWAN.map(([x, y, s], i) => { const X = x + (c.x - W / 2) * .35 + 26 * (t - 2) * (i % 2 ? -1 : 1), Y = y + (c.y - H / 2) * .28; return <g key={i} fill="#FFFFFF" transform={`translate(${X} ${Y}) scale(${s})`}><rect x={-150} y={-62} width={230} height={56} rx={28} /><rect x={-95} y={6} width={280} height={56} rx={28} /></g>; })}</>; };

/* ===== balok kuning pembuka dan lima pita ===== */
const S9 = 1.7;
const xBuka = (t: number) => mix(-60, X0, pegas(t + .02, 105, 14.5, 7));
/** potong ke-n dari bawah: balok -> pita -> balok menara */
const potong = (t: number, n: number) => {
  let x = X0, y = 540, w = BW * S9, h = BH * S9, r = BR * S9, miring = 0, sx = 1, sy = 1;
  if (n === 0) { x = xBuka(t); const v = (xBuka(t + .008) - xBuka(t - .008)) / .016; miring = clamp(v * .0075, -16, 24) * (1 - clamp((t - JONGKOK) / .12)); sx = 1 + clamp(Math.abs(v) * .00011, 0, .34);
    const j = kf(t, [[JONGKOK - .04, 0], [PITA - .03, 1, bz(.3, 0, .3, 1)], [PITA + .1, 0, bz(.3, 0, .2, 1)]]); sx *= 1 + .16 * j; sy = 1 - .3 * j; y += 23 * j;
    const p = pegas(t - PITA, 230, 26); x = mix(x, X0, p); y = mix(y, 972, pegas(t - PITA, 260, 27)); w = mix(w, 2400, p); h = mix(h, 224, pegas(t - PITA - .02, 260, 25)); r = mix(r, 40, p); }
  else { const a = PITA + .17 + (n - 1) * .1, e = maju(t, a, .36, KURVA.datang); x = X0 + (n % 2 ? 1 : -1) * 2300 * (1 - e); y = 972 - 216 * n; w = 2400; h = 224; r = 40; }
  const z = t - SUSUT - (4 - n) * .045; if (z > 0) { const p = pegas(z, 190, 23.5); w = mix(w, BW * S0, p); h = mix(h, BH * S0, pegas(z, 260, 24)); r = mix(r, BR * S0, p); y = mix(y, yN(n), pegas(z, 210, 18)); x = mix(x, X0 + gN(n), pegas(z - .1, 190, 11)); }
  return {x, y, w, h, r, miring, sx, sy};
};
const warnaN = (t: number, n: number) => { const j = dariAtas(n) % 5; return warna(GELAP.balok[j], TERANG.balok[j], (t - SUSUT) / .3); };

/* ===== kepala lahir dari balok kuning yang melompat ===== */
/** tiap balok baru berangkat dari balik balok di bawahnya, jadi letaknya dihitung berurutan dari bawah */
const tumpukan = (t: number) => { const Y: number[] = [], X: number[] = [], Q: number[] = []; for (let n = 0; n < N; n++) { const p = n < 5 ? 1 : pegas(t - LAHIR[n], 480, 29); Q.push(p); Y.push(n < 5 ? yN(n) : Y[n - 1] - P * p); X.push(n < 5 ? gN(n) : mix(X[n - 1], gN(n), p)); } return {Y, X, Q}; };
const Menara = () => { const t = useT(), L: React.ReactNode[] = [], z = t - MENDARAT, D = tumpukan(t);
  if (t > LOMPAT) { const u = clamp((t - LOMPAT) / (MENDARAT - LOMPAT)), k = kepalaDunia(t), tinggi = z < 0 ? mix(-BH * S0 - 20, 0, u) + 300 * 4 * u * (1 - u) : 0, q = pegas(z - .03, 150, 12.5), [gx, gy] = gepeng(z, .34);
    /* selama melompat balok berputar pada tengahnya; begitu mendarat titik acuannya sisi bawah */
    L.push(z < 0 ? <Balok key="k" x={k.x} y={k.y - tinggi - BH * S0 / 2} rot={k.rot - 180 * (1 - KURVA.halus(u))} s={S0} sy={1 + .1 * Math.sin(Math.PI * u)} warna={TERANG.kepala} />
      : <Kepala key="k" x={k.x} y={k.y} rot={k.rot} s={S0} sx={gx} sy={gy} q={q} tanduk={[per(z - .15, 'ikon'), per(z - .21, 'ikon')]} telinga={per(z - .24, 'ikon')} kibas={-20 * Math.sin(clamp((t - 4.36) / .3) * Math.PI * 4) * (1 - clamp((t - 4.36) / .3))} mata={per(z - .19, 'ikon')} hidung={per(z - .27, 'ikon')} kedip={kedipan(t, [4.3])} p={TERANG} />); }
  for (let n = N - 1; n >= 0; n--) { if (n >= 5 && t < LAHIR[n]) continue; const j = dariAtas(n);
    if (n < 5) { if (t < SUSUT - .1 || kam(t).y < -900) continue; const b = potong(t, n), l = lentur(t, b.y); L.push(<Balok key={n} x={b.x + l.dx} y={b.y} rot={l.rot} w={b.w} h={b.h} r={b.r} warna={warnaN(t, n)} />); continue; }
    const p = D.Q[n], y = D.Y[n], l = lentur(t, y); if (Math.abs(y - kam(t).y) > 760) continue;
    L.push(<Balok key={n} x={X0 + l.dx + D.X[n]} y={y + tekan(t, j)} rot={l.rot} s={S0} sx={mix(.8, 1, p)} sy={mix(.9, 1, p)} warna={TERANG.balok[j % 5]} />); }
  return <>{L}</>; };

const DuniaKrem = () => { const t = useT(), c = kam(t); return <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
  <rect width={W} height={H} fill={TERANG.bg} />
  <g transform={`translate(${W / 2} ${H / 2}) scale(${c.s}) translate(${-c.x} ${-c.y})`}><Awan />{c.y > -400 && <rect x={-2000} y={TANAH} width={6000} height={1400} fill="#EAE4D6" />}<Menara /></g>
</svg>; };
const Pembuka = () => { const t = useT(); return <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><rect width={W} height={H} fill={GELAP.bg} />{[0, 1, 2, 3, 4].map((n) => { const b = potong(t, n); return n && t < PITA + .17 + (n - 1) * .1 ? null : <Balok key={n} {...b} warna={warnaN(t, n)} />; })}</svg>; };

/* ===== logo: lahir di dalam mata, lalu menunduk mengetuk garis ===== */
const LK = 2.3, SK = 243 / KOTAK.h * LK, KIRI = W / 2 - 554 * LK / 2, LX = KIRI + KOTAK.w * SK / 2, LY = H / 2, rayap = (t: number) => 1 + .024 * KURVA.halus(clamp((t - 7.4) / 2.3));
const tunduk = (t: number) => kf(t, [[GESERKIRI, 0], [GESERKIRI + .24, -17, bz(.3, 0, .3, 1)], [KETUK, 84, bz(.62, 0, .7, .75)], [KETUK + .05, 86], [KETUK + .46, -10, bz(.4, 0, .25, 1)], [KETUK + .74, 3.5], [KETUK + 1, 0]]);
const hentak = (t: number) => { const z = t - KETUK - .02; return z < 0 ? 0 : 13 * Math.exp(-z * 11) * Math.sin(z * 34); };
const BERAT = [.13, .17, .2, .22, .28], MEKAR = 5.0;
const Logo = () => { const t = useT(); if (t < MEKAR) return null;
  const c = Math.exp(mix(Math.log(.13), 0, maju(t, MEKAR, TIBA - MEKAR, bz(.36, 0, .18, 1)))), g = pegas(t - GESERKIRI, 120, 18), s = mix(SL * c * (1 + .03 * clamp((t - TIBA) / .5)), SK, g), cx = mix(W / 2, LX, g), cy = LY + hentak(t);
  const mekar = (i: number) => pegas(t - MEKAR - .12 - i * .028, 170, 13.5), sudut = BERAT.map((b, k) => b * tunduk(t - k * .014)), L = tekuk(sudut), q = pegas(t - MEKAR - .26, 150, 13), zk = t - MEKAR - .26, bulatan = clamp((t - MEKAR) / .1);
  /* goyang sekali dari bawah ke atas */
  const goy = (i: number) => { const z = clamp((t - GOYANG - i * .055) / .62); return Math.sin(z * Math.PI * 2) * Math.sin(z * Math.PI) ** 1.2 * [18, 34, -34, 34, -22, 9][i]; };
  const letak = (i: number) => { const u = mekar(i), o = L[i]; return {x: mix(TENGAH[0], o.x, u) + goy(i), y: mix(TENGAH[1], o.y, u), rot: o.rot}; }, k = letak(5), hop = -16 * Math.sin(Math.PI * clamp((t - GOYANG - .3) / .3));
  return <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-TENGAH[0]} ${-TENGAH[1]})`}>
    {[0, 1, 2, 3, 4].map((i) => <Balok key={i} {...letak(i)} s={bulatan} warna={GELAP.balok[4 - i]} />)}
    <Kepala x={k.x} y={k.y + hop + BH / 2 * (1 - clamp(mekar(5)))} rot={k.rot} s={bulatan} q={q} tanduk={[per(zk - .1, 'ikon'), per(zk - .15, 'ikon')]} telinga={per(zk - .16, 'ikon')} kibas={-24 * Math.sin(clamp((t - 9.02) / .34) * Math.PI * 4) * (1 - clamp((t - 9.02) / .34)) + clamp(tunduk(t) / 86) * -26} mata={per(zk - .12, 'ikon')} hidung={per(zk - .2, 'ikon')} kedip={kedipan(t, [6.02, KETUK - .02, 7.98, 9.0])} p={GELAP} />
  </g></svg>; };

/* ===== nama merek: huruf terlonjak karena ketukan kepala ===== */
const SH = 100 * LK * .969, LS = -.04, TEBAL = 700, BARIS: [string, number, number][] = [['Tsavora', 1343.7, KETUK + .02], ['Studio', 1433.4, KETUK + .15]];
const xHuruf = (k: string, i: number) => lebarTeks(k.slice(0, i + 1), SH, TEBAL, 'Outfit', 0) - lebarTeks(k[i], SH, TEBAL, 'Outfit', 0) + LS * SH * i;
const Nama = () => { const t = useT(); if (t < KETUK) return null; return <>{BARIS.map(([k, dasar, a]) => { const y0 = LY + (dasar - 1336.75) * LK, x0 = KIRI + 226.2 * LK; return <div key={k} data-teks={k} data-a={a} style={{position: 'absolute', fontSize: SH, left: x0 - 40, top: y0 - SH * 1.3, width: 1000, height: SH * 1.3 + 7, clipPath: 'inset(-200px -200px 0 -200px)'}}>{k.split('').map((c, i) => { const z = t - a - i * .034, p = pegas(z, 300, 20); return z <= 0 ? null : <span key={i} data-hias="" style={{position: 'absolute', left: 40 + xHuruf(k, i), top: SH * 1.3 - SH, fontFamily: 'Outfit', fontSize: SH, fontWeight: TEBAL, lineHeight: 1, whiteSpace: 'pre', color: warna(GELAP.balok[(i + (k === 'Studio' ? 2 : 0)) % 5], '#FFFFFF', (z - .12) / .26), transform: `translateY(${((1 - p) * SH * 1.05).toFixed(2)}px) rotate(${((1 - p) * 9).toFixed(2)}deg)`}}>{c}</span>; })}</div>; })}</>; };

/** laju ujung balok yang benar-benar terlihat, supaya jumlah sampel kaburnya pas */
const lajuPita: Laju = (t) => { if (t > 2.05) return 0; let v = 0; for (let n = 0; n < 5; n++) { const a = potong(Math.max(0, t - .5 / FPS), n), b = potong(t + .5 / FPS, n); for (const d of [-1, 1]) { const p = a.x + d * a.w / 2, q = b.x + d * b.w / 2; if (Math.max(p, q) > 0 && Math.min(p, q) < W) v = Math.max(v, Math.abs(q - p)); } } return v * 1.15; };
export const laju: Laju = gabungLaju(lajuPita, lajuRentang([[LOMPAT, MENDARAT, 26], [GESERKIRI + .04, GESERKIRI + .3, 20], [KETUK - .3, KETUK + .4, 34], [KETUK + .4, KETUK + .62, 16]]),
  (t) => { if (t < NAIK || t > TIBA) return 0; const a = kam(t - .5 / FPS), b = kam(t + .5 / FPS); return Math.hypot((b.x - a.x) * b.s, (b.y - a.y) * b.s) * (t < MASUK ? 1 : 0) + Math.abs(Math.log(b.s / a.s)) * W * .35; });

export const Video = () => { const t = useT(), r = rayap(t); return <AbsoluteFill style={{background: GELAP.bg, overflow: 'hidden'}}>
  {t < SUSUT - .02 ? <Pembuka /> : t < TIBA && kam(t).s < 60 ? <DuniaKrem /> : null}
  <div style={{position: 'absolute', inset: 0, transform: r > 1 ? `scale(${r.toFixed(5)})` : undefined}}><Nama /><Logo /></div>
</AbsoluteFill>; };
