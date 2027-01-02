/** Alat dasar: waktu, kamera di atas footage, teks, transisi, cahaya, pemeriksa tata letak.
 *  Semua waktu dalam DETIK di garis waktu video jadi. Semua posisi dalam piksel kanvas (VW x VH). */
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, getInputProps, Img, interpolate, useCurrentFrame} from 'remotion';
import P from '../project.json';
import SEGS from '../media/segs.json';
import WORDS from '../words.json';
import './fonts';

/* ---------- proyek ---------- */
type Clip = {id: string; in: number; out: number; at?: number};
type Seg = {fps: number; first: number; n: number; w: number; h: number; wall?: boolean; akhir?: number; wajah?: (number[] | null)[]};
type Kata = {t: number; e?: number; w: string};
export const VW: number = P.w, VH: number = P.h, FPS: number = P.fps;
export const INK = P.tema.gelap, WHITE = P.tema.terang, YEL = P.tema.aksen, RED = P.tema.bahaya, GRN = P.tema.aman;
export const HOST = 'http://127.0.0.1:9200';
const segs = SEGS as Record<string, Seg>; export {segs as SEG};
let _c = 0;
export const CLIPS = (P.clips as Clip[]).map((c) => { const at = c.at ?? _c; _c = at + c.out - c.in; return {...c, at, end: at + c.out - c.in}; });
/** panjang video, sama dengan scripts/waktu.py */
export const DUR: number = Math.max((P as any).dur ?? 0, CLIPS.length ? CLIPS[CLIPS.length - 1].end + (P.tail ?? 0) : 0);
const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** Kata milik klip tempat ia diucapkan. Tepat di sambungan dua klip yang bersebelahan: ikut klip sesudahnya. Klip kait dan bagian aslinya sama-sama punya kata itu. */
const milik = (k: Kata, i: number) => { const c = CLIPS[i], s = CLIPS[i + 1]; return k.t >= c.in - 0.03 && k.t < c.out && !(s && Math.abs(s.in - c.out) < 0.03 && k.t >= s.in - 0.03); };
const KATA = CLIPS.flatMap((c, i) => (WORDS as Kata[]).filter((k) => milik(k, i)).map((k) => ({w: bersih(k.w), t: c.at + k.t - c.in, id: c.id}))).sort((a, b) => a.t - b.t);
/** Waktu sebuah kata diucapkan. T('stres') = pertama, T('stres', 2) = kedua. Dimajukan 0,04 dtk supaya teks terasa pas dengan suara. */
export const T = (kata: string, ke = 1) => { const m = KATA.filter((k) => k.w === bersih(kata)); if (!m[ke - 1]) throw new Error(`Kata "${kata}" ke-${ke} tidak ada di words.json. Yang ada: ${KATA.map((k) => `${k.w}@${k.t.toFixed(2)}`).join(' ')}`); return Math.max(0, m[ke - 1].t - 0.04); };
/** Waktu sebuah kata di dalam satu klip: X('c', 'janji') = kata "janji" di klip c. Lebih aman daripada T kalau katanya berulang atau ada klip kait. */
export const X = (id: string, kata: string, ke = 1) => { const m = KATA.filter((k) => k.id === id && k.w === bersih(kata)); if (!m[ke - 1]) throw new Error(`Kata "${kata}" ke-${ke} tidak ada di klip ${id}. Yang ada: ${KATA.filter((k) => k.id === id).map((k) => k.w).join(' ')}`); return Math.max(0, m[ke - 1].t - 0.04); };

/* ---------- waktu & kurva ---------- */
export const OUT = Easing.bezier(0.16, 1, 0.3, 1), IN = Easing.bezier(0.7, 0, 0.84, 0), IO = Easing.bezier(0.8, 0, 0.18, 1), SOFT = Easing.bezier(0.35, 0, 0.2, 1), LIN = Easing.linear;
export const p = (t: number, a: number, b: number, e: (n: number) => number = OUT) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** pergeseran waktu kecil untuk kabur gerak (mulus.tsx) */
export const GeserWaktu = React.createContext(0);
export const useT = () => useCurrentFrame() / FPS + React.useContext(GeserWaktu);

/* ---------- mesin gerak ---------- */
/** Kurva baku semua benda. LUNCUR: berangkat halus, cepat di tengah, mendarat panjang. LEPAS: pergi makin cepat. SAMBUNG: dua adegan bertukar tempat.
 *  Jangan memakai OUT untuk benda yang menempuh jarak jauh: 80 % jalannya habis di 0,1 dtk pertama dan terlihat meloncat. */
export const LUNCUR = Easing.bezier(0.3, 0, 0.1, 1), LEPAS = Easing.bezier(0.55, 0, 0.9, 0.5), SAMBUNG = Easing.bezier(0.5, 0, 0.15, 1);
/** Kemajuan benda yang DATANG. Gerak mulai sebelum `at` dan di `at` sudah 3/4 jalan: benda mendarat di kata, dan frame pertama sesudah potongan tidak pernah kosong. */
export const DULU = 0.3, LAMA = 0.72;
export const masuk = (t: number, at: number, d = LAMA) => p(t, at - d * (DULU / LAMA), at + d * (1 - DULU / LAMA), LUNCUR);
/** Kemajuan benda yang PERGI. Selesai di out + d. */
export const pergi = (t: number, out: number, d = 0.34) => p(t, out, out + d, LEPAS);
/** Tempat benda utama menurut susunan Kolase. Potongan tanpa x, y, w memakainya. */
export const Tempat = React.createContext<{x: number; y: number; w: number; h?: number}>({x: VW / 2, y: VH * 0.55, w: VW * 0.75});
/** ayunan kecil sesudah mendarat (derajat), supaya benda terasa punya berat */
export const ayun = (t: number, at: number, kuat = 1.4) => { const x = t - at - 0.06; return x <= 0 ? 0 : Math.sin(x * 9) * Math.exp(-x * 5) * kuat; };
/** Kabur searah gerak. vx, vy = kecepatan piksel per detik; sudutnya mengikuti arah. Diam = tajam dan gratis. Ia mengisi kotak w x h dari induknya; `rana` = lama rana terbuka (detik). */
export const Laju: React.FC<{vx: number; vy: number; w?: number; h?: number; rana?: number; maks?: number; children: React.ReactNode}> = ({vx, vy, w = VW, h = VH, rana = 0.018, maks = 30, children}) => {
  const id = 'lj' + React.useId().replace(/\W/g, ''), s = Math.min(maks, Math.hypot(vx, vy) * rana * 0.29), on = s > 0.6, a = on ? (Math.atan2(vy, vx) * 180) / Math.PI : 0, D = Math.hypot(w, h) + s * 6 + 180;
  return <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transform: on ? `rotate(${a}deg)` : undefined, filter: on ? `url(#${id})` : undefined}}>
    {on ? <svg width="0" height="0" style={{position: 'absolute'}}><filter id={id} filterUnits="userSpaceOnUse" x={(w - D) / 2} y={(h - D) / 2} width={D} height={D} colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${s.toFixed(2)} 0.01`} /></filter></svg> : null}
    <div style={{position: 'absolute', inset: 0, transform: on ? `rotate(${-a}deg)` : undefined}}>{children}</div></div>;
};
/** kecepatan (piksel per detik) dari fungsi letak */
export const cepat = (f: (t: number) => {x: number; y: number}, t: number) => { const h = 0.5 / FPS, a = f(t - h), b = f(t + h); return {vx: (b.x - a.x) / (2 * h), vy: (b.y - a.y) / (2 * h)}; };
/** Rentang resmi sebuah adegan di dalam Rangkai. Adegannya tampil sedikit lebih awal dan lebih lama daripada rentang ini, tetapi footage-nya tidak pernah pindah ke klip tetangga. */
export const Rentang0 = React.createContext<{a: number; b: number; maju?: number} | null>(null); // maju = detik adegannya berjalan lebih dulu; footage tetap ikut suara
/** Lapis kedalaman: benda depan bergeser lebih jauh daripada latar saat kamera merayap. z = 0 latar, 1 foto, 2 benda depan. a..b = rentang adegan. */
export const Lapis: React.FC<{z: number; a: number; b: number; arah?: 1 | -1; children: React.ReactNode}> = ({z, a, b, arah = 1, children}) => { const t = useT(), k = p(t, a - 0.3, b + 0.3, LIN); return <div style={{position: 'absolute', inset: 0, transform: `translate(${(mix(-0.5, 0.5, k) * arah * [10, 30, 44][z]).toFixed(2)}px,${(mix(0.5, -0.5, k) * [6, 18, 28][z]).toFixed(2)}px) scale(${mix(1, [1.03, 1.07, 1.02][z], k)})`}}>{children}</div>; };
export const spr = (t: number, a: number, f = 2.6, d = 7) => { const x = t - a; return x <= 0 ? 0 : 1 - Math.exp(-d * x) * Math.cos(f * 6.283 * x * 0.62); };
/** guncangan 9-11 Hz: lebih cepat dari ini terlihat seperti gambar rusak, bukan hentakan */
export const shake = (t: number, a: number, amp: number, len = 0.5) => { const x = t - a; if (x < 0 || x > len) return {x: 0, y: 0, r: 0}; const k = Math.pow(1 - x / len, 2) * amp; return {x: Math.sin(x * 58) * k, y: Math.cos(x * 71 + 1) * k * 0.8, r: Math.sin(x * 64) * k * 0.03}; };
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
export const flicker = (t: number, a: number) => { const x = t - a; if (x < 0) return 0; if (x < 0.05) return 0.9; if (x < 0.1) return 0.12; if (x < 0.15) return 0.75; if (x < 0.22) return 0.2; if (x < 0.26) return 1; if (x < 0.3) return 0.55; return 0.96 + 0.04 * Math.sin(t * 40); };
/** campur dua warna hex; k = porsi warna kedua */
export const campur = (a: string, b: string, k: number) => { const [x, y] = [a, b].map((c) => parseInt(c.slice(1), 16)); return '#' + [16, 8, 0].map((q) => Math.round(mix((x >> q) & 255, (y >> q) & 255, k)).toString(16).padStart(2, '0')).join(''); };
/** tampilkan anak hanya di antara detik a dan b */
export const Ad: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const t = useT(); return t >= a - 1e-6 && t < b - 1e-6 ? <>{children}</> : null; };
export const hex = (c: string, o = 1) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${o})`; };

/* ---------- footage ---------- */
export type Cam = {cx: number; cy?: number; s: number; r?: number; dx?: number; dy?: number};
export const frameOf = (t: number, clip?: string, t0?: number) => {
  const c = clip ? [...CLIPS, ...(P.extra as Clip[]).map((x) => ({...x, at: t0 ?? 0, end: 0}))].find((k) => k.id === clip) : CLIPS.find((k) => t < k.end - 1e-6) ?? CLIPS[CLIPS.length - 1];
  if (!c) throw new Error(`Klip "${clip ?? '-'}" tidak ada di project.json`);
  const g = segs[c.id]; if (!g) throw new Error(`Klip "${c.id}" belum diolah: jalankan scripts/footage.py (atau hapus "gambar": false)`);
  const raw = Math.max(c.in, Math.min(c.out, c.in + t - (t0 ?? c.at))), i = Math.floor(raw * g.fps + 0.001) - g.first + 1;
  return {seg: c.id, g, n: String(Math.max(1, Math.min(g.akhir ?? g.n, i))).padStart(4, '0')};
};
/** waktu footage yang tetap di klip adegannya sendiri */
export const diKlip = (t0: number, r: {a: number; b: number; maju?: number} | null, clip?: string) => { const t = t0 - (r?.maju ?? 0); if (!r || clip) return t; const c = (q: number) => CLIPS.find((k) => q < k.end - 1e-6) ?? CLIPS[CLIPS.length - 1]; return t < r.a ? Math.max(t, c(r.a + 1e-3)?.at ?? t) : t >= r.b ? Math.min(t, (c(r.b - 1e-3)?.end ?? t) - 1e-3) : t; };
/** Kamera di atas footage. cx, cy = titik sumber (piksel video mentah) yang jatuh di tengah kanvas; s = pembesaran.
 *  cy kosong = tepi bawah footage menempel ke tepi bawah kanvas (aman untuk orang yang bicara).
 *  behind = isi di antara dinding dan orang. Dengan "wall": true dinding disambung ke atas, jadi s boleh lebih kecil dari ukuran penuh. */
export const Stage: React.FC<{cam: Cam; clip?: string; t0?: number; t?: number; behind?: React.ReactNode; front?: React.ReactNode; children?: React.ReactNode; blur?: number; filter?: string; floor?: boolean; cut?: boolean; shadow?: number; plate?: boolean; style?: React.CSSProperties}> = ({cam, clip, t0, t: tx, behind, front, children, blur = 0, filter, floor, cut, shadow = 1, plate = true, style}) => {
  const now = diKlip(useT(), React.useContext(Rentang0), clip), {seg, g, n} = frameOf(tx ?? now, clip, t0); const {r = 0, dx = 0, dy = 0} = cam; const FW = g.w, FH = g.h;
  const s = Math.max(cam.s, VW / FW, g.wall ? 0 : VH / FH);
  let cx = cam.cx, cy = cam.cy ?? FH - VH / 2 / s;
  if (plate) cx = Math.max(VW / 2 / s, Math.min(FW - VW / 2 / s, cx)); // tepi kiri-kanan footage tidak pernah masuk kanvas
  if (!g.wall && plate) { cy = Math.max(VH / 2 / s, Math.min(FH - VH / 2 / s, cy)); }
  const muka = (g.wajah ?? [])[Math.floor((+n - 1) / Math.max(1, Math.round(g.fps / 4)))]; // dari mata sampai dagu, hanya untuk cek.mjs
  const src = `${HOST}/${seg}/${n}.jpg`, m = `${HOST}/${seg}m/${n}.webp`, sh = `${HOST}/${seg}s/${n}.webp`, lo = `${HOST}/${seg}l/${n}.jpg`;
  const box: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: FW, height: FH};
  const fg: React.CSSProperties = {...box, WebkitMaskImage: `url(${m})`, WebkitMaskSize: '100% 100%', maskImage: `url(${m})`, maskSize: '100% 100%'};
  const world: React.CSSProperties = {position: 'absolute', left: VW / 2, top: VH / 2, width: 0, height: 0, transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${s}) translate(${-cx}px,${-cy}px)`, transformOrigin: '0 0'};
  return (
    <AbsoluteFill style={{overflow: 'hidden', filter, ...style}}>
      {plate ? <div style={world}>
        <Img src={src} style={box} />
        {blur > 0 ? <Img src={lo} style={{...box, opacity: blur}} /> : null}
        {g.wall ? <Img src={`${HOST}/ext/${seg}.jpg`} style={{position: 'absolute', left: 0, top: -1310, width: FW, height: 1400, WebkitMaskImage: 'linear-gradient(180deg,#000 93.4%,transparent 100%)', maskImage: 'linear-gradient(180deg,#000 93.4%,transparent 100%)'}} /> : null}
        {floor ? <>
          <Img src={lo} style={{...box, top: FH - 16, transform: 'scaleY(-1)', opacity: 0.22}} />
          <div style={{position: 'absolute', left: -40, top: FH - 95, width: FW + 80, height: 1250, background: `linear-gradient(180deg, ${hex(INK, 0)} 0px, ${hex(INK, 0.62)} 60px, ${hex(INK, 0.66)} 120px, ${hex(INK, 0.95)} 360px, ${INK} 560px)`}} />
        </> : null}
      </div> : null}
      {muka && blur < 0.6 ? <div style={{...world, visibility: 'hidden'}}><div data-wajah="1" style={{position: 'absolute', left: muka[0] + muka[2] * 0.1, top: muka[1] + muka[3] * 0.34, width: muka[2] * 0.8, height: muka[3] * 0.58}} /></div> : null}
      {behind ? <div data-belakang="1" style={{position: 'absolute', inset: 0}}>{behind}</div> : null}
      {behind || cut ? <div style={world}>
        {shadow ? <Img src={sh} style={{...box, opacity: shadow}} /> : null}
        <Img src={m} style={{...box, opacity: 0.001}} />
        <Img src={src} style={fg} />
        {blur > 0 ? <Img src={lo} style={{...fg, opacity: blur}} /> : null}
      </div> : null}
      {front}{children}
    </AbsoluteFill>
  );
};
export const Vig: React.FC<{o?: number; b?: number}> = ({o = 0.6, b = 0.7}) => <>
  <AbsoluteFill style={{background: `radial-gradient(120% 86% at 50% 44%, ${hex(INK, 0)} 52%, ${hex(INK, o)} 100%)`}} />
  {b ? <AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0)} 56%, ${hex(INK, b * 0.75)} 82%, ${hex(INK, b)} 100%)`}} /> : null}
</>;

/* ---------- teks ---------- */
type Kind = 'sans' | 'serif' | 'ital';
const rgb = (c: string) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const glowOf = (c: string, k: number) => { const a = rgb(c), b = [a[0], Math.round(a[1] * 0.78), Math.round(a[2] * 0.4)]; const f = (x: number[], o: number) => `rgba(${x.join(',')},${(o * k).toFixed(3)})`; return `0 0 .05em ${f(a, 0.9)}, 0 0 .16em ${f(a, 0.62)}, 0 0 .42em ${f(b, 0.52)}, 0 0 1em ${f(b, 0.34)}`; };
/** jarak huruf (em). Lebih rapat dari ini huruf tebal saling menempel di sebagian pasangan huruf racik.py */
const TR = {sans: -0.042, serif: -0.018, ital: -0.018};
let ctx: CanvasRenderingContext2D | null = null;
/** lebar teks dalam piksel, memakai huruf yang sama dengan yang digambar. tr = jarak huruf kalau berbeda dari bawaan. */
export const lebar = (c: string, z: number, k: Kind = 'sans', w = 760, tr = TR[k]) => {
  if (typeof document === 'undefined') return c.length * z * 0.5;
  ctx ??= document.createElement('canvas').getContext('2d')!;
  ctx.font = `${k === 'ital' ? 'italic ' : ''}${k === 'sans' ? w : 400} ${z}px ${k === 'sans' ? 'IT' : 'IS'}`;
  return ctx.measureText(c).width + (c.length * tr + (k === 'sans' ? 0.075 * (c.split(' ').length - 1) : 0)) * z;
};
export type WP = {c: string; at: number; out?: number; x: number; y: number; z: number; k?: Kind; w?: number; col?: string; glow?: boolean; al?: 'l' | 'c' | 'r'; r?: number; d?: number; style?: React.CSSProperties; order?: boolean; letter?: (i: number) => React.CSSProperties; blur?: number; od?: number; bebas?: boolean};
/** Isi kalimat yang naik dari balik garis dasarnya, kata demi kata dari kiri (huruf = true: huruf demi huruf). Selalu utuh dan terbaca; tidak berkedip, tidak acak.
 *  Keluar: naik melewati garis atas dengan urutan yang sama. */
export const Naik: React.FC<{c: string; at: number; out?: number; d?: number; selang?: number; huruf?: boolean; dOut?: number; gaya?: (i: number, n: number) => React.CSSProperties}> = ({c, at, out = 1e9, d = 0.46, selang, huruf, dOut = 0.26, gaya}) => {
  const t = useT(), H = (huruf ? [...c] : c.split(/( )/)).filter((x) => x !== ''), n = H.filter((x) => x !== ' ').length, g = selang ?? (huruf ? Math.min(0.026, 0.2 / n) : Math.min(0.06, 0.24 / n)); let i = -1;
  return <>{H.map((h, j) => { if (h === ' ') return <span key={j} style={{display: 'inline-block'}}>{'\u00a0'}</span>; i++;
    const k = p(t, at - 0.07 + i * g, at - 0.07 + i * g + d, LUNCUR), o = pergi(t, out + i * g * 0.3, dOut), y = (1 - k) * 1.12 - o * 1.16, r = (1 - k) * (huruf ? 7 : 3);
    const bawah = mix(0.25, 1.2, p(k, 0.8, 1, LIN)), atas = mix(1.2, 0.02, p(o, 0, 0.12, LIN)); // topeng dibuka perlahan supaya bayangan huruf tidak muncul mendadak
    return <span key={j} style={{display: 'inline-block', clipPath: k < 1 || o > 0 ? `inset(${-atas}em -.5em ${-bawah}em -.5em)` : undefined, opacity: k <= 0 || o >= 1 ? 0 : 1}}><span style={{display: 'inline-block', transformOrigin: '0 100%', transform: k < 1 || o > 0 ? `translateY(${y.toFixed(4)}em) rotate(${r.toFixed(2)}deg)` : undefined, ...(gaya ? gaya(i, n) : {})}}>{h}</span></span>; })}</>;
};
/** Satu kata/frasa, naik dari balik garis (Naik). x = tepi kiri/kanan/tengah (menurut al), y = garis dasar huruf, z = ukuran. order = huruf berurutan (kesan mengetik). letter = gerak per huruf buatan sendiri.
 *  bebas = boleh bertumpuk atau keluar kanvas (sengaja), dilewati pemeriksa. */
export const W: React.FC<WP> = ({c, at, out = 1e9, x, y, z, k = 'sans', w = 760, col, glow, al = 'l', r = 0, d = 0.46, style, order, letter, blur = 0, od = 0.26, bebas}) => {
  const t = useT(); if (t < at - 0.07 || t > out + od + 0.16) return null;
  const color = col ?? (glow ? YEL : WHITE), n = c.length, a = p(t, at, at + d * 0.7), o = p(t, out, out + od, LIN), per = order || letter;
  return (
    <div data-w={c} data-z={z} data-bebas={bebas || o > 0.1 || a < 0.5 ? 1 : 0} style={{position: 'absolute', ...(al === 'l' ? {left: x} : al === 'r' ? {right: VW - x} : {left: x - 1500, width: 3000, textAlign: 'center'}), top: y - z * 0.86, fontFamily: k === 'sans' ? 'IT' : 'IS', fontStyle: k === 'ital' ? 'italic' : 'normal', fontWeight: k === 'sans' ? w : 400, fontSize: z, lineHeight: 1.12, letterSpacing: `${TR[k]}em`, wordSpacing: k === 'sans' ? '.075em' : undefined, whiteSpace: 'pre', color, transform: r ? `rotate(${r}deg)` : undefined, transformOrigin: al === 'l' ? '0 60%' : al === 'r' ? '100% 60%' : '50% 60%', filter: blur > 0.5 ? `blur(${blur.toFixed(2)}px)` : undefined, textShadow: glow ? glowOf(color.startsWith('#') ? color : YEL, 0.86 + 0.14 * Math.min(1, Math.max(0, t - at) * 2.2)) : (z < 90 ? '0 2px 22px rgba(0,0,0,.55)' : undefined), ...style}}>
      {per ? [...c].map((ch, i) => { const s0 = at + (i / n) * d; return <span key={i} style={{display: 'inline-block', opacity: p(t, s0, s0 + 0.08, LIN) * (1 - o), ...(letter ? letter(i) : {})}}>{ch === ' ' ? '\u00a0' : ch}</span>; }) : <Naik c={c} at={at} out={out} d={d} dOut={od} />}
    </div>
  );
};
export type TP = {c: string; at: number; out?: number; x: number; y: number; z: number; bg?: string; col?: string; al?: 'l' | 'c' | 'r'; ital?: boolean; round?: number; r?: number; w?: number; d?: number; bebas?: boolean};
/** Label stabilo: kotak dan katanya terbuka bersama dari kiri, jadi tidak pernah ada kotak kosong. Pergi: menutup ke kanan. */
export const Tag: React.FC<TP> = ({c, at, out = 1e9, x, y, z, bg = YEL, col, al = 'l', ital, round = 0.06, r = 0, w = 780, d = 0.46, bebas}) => {
  const t = useT(); if (t < at - 0.07 || t > out + 0.26) return null;
  const a = p(t, at - 0.07, at - 0.07 + d, LUNCUR), o = pergi(t, out, 0.26); const [q1, q2, q3] = rgb(bg), gelap = (q1 * 299 + q2 * 587 + q3 * 114) / 1000 > 150;
  return (
    <div style={{position: 'absolute', ...(al === 'l' ? {left: x} : al === 'r' ? {right: VW - x} : {left: x - 1500, width: 3000, textAlign: 'center'}), top: y - z * 0.94, transform: `rotate(${r}deg)`}}>
      <div data-w={c} data-tag="1" data-z={z} data-bebas={bebas || o > 0.1 || a < 0.9 ? 1 : 0} style={{position: 'relative', display: 'inline-block', padding: `${z * 0.06}px ${z * 0.2}px ${z * 0.1}px ${z * 0.17}px`, fontFamily: 'IT', fontWeight: w, fontStyle: ital ? 'italic' : 'normal', fontSize: z, lineHeight: 1.04, letterSpacing: '-.04em', whiteSpace: 'pre', color: col ?? (gelap ? '#14110A' : '#fff'), clipPath: a < 1 || o > 0 ? `inset(0 ${((1 - a) * 100).toFixed(2)}% 0 ${(o * 100).toFixed(2)}% round ${z * round}px)` : undefined}}>
        <div style={{position: 'absolute', inset: 0, background: bg, borderRadius: z * round}} />
        <span style={{position: 'relative', display: 'inline-block', transform: `translateX(${((1 - a) * -0.35).toFixed(4)}em)`}}>{[...c].map((ch, i) => <span key={i} style={{display: 'inline-block'}}>{ch === ' ' ? '\u00a0' : ch}</span>)}</span>
      </div>
    </div>
  );
};
export type Kata1 = {c: string; at: number; z: number; k?: Kind; w?: number; col?: string; glow?: boolean; tag?: string | true; ital?: boolean; d?: number};
/** Susunan kata otomatis: baris = daftar kata. Jarak, garis dasar, dan lebar dihitung sendiri, jadi kata tidak bertabrakan dan tidak keluar kanvas.
 *  y = garis dasar baris pertama; dasar = garis dasar baris TERAKHIR (pakai salah satu). */
export const Susun: React.FC<{baris: Kata1[][]; x?: number; y?: number; dasar?: number; al?: 'l' | 'c' | 'r'; maks?: number; out?: number; rapat?: number; bebas?: boolean}> = ({baris, x, y, dasar, al = 'l', maks, out, rapat = 0.9, bebas}) => {
  const M = 78, X = x ?? (al === 'l' ? M : al === 'r' ? VW - M : VW / 2), W0 = maks ?? (al === 'c' ? VW - 2 * M : al === 'l' ? VW - M - X : X - M);
  const wd = (q: Kata1, z: number) => q.tag ? lebar(q.c, z, 'sans', q.w ?? 780) + z * 0.42 : lebar(q.c, z, q.k ?? 'sans', q.w ?? 760);
  const rows = baris.map((b) => { const gap = (i: number, f: number) => i ? Math.min(b[i - 1].z, b[i].z) * f * 0.25 : 0; const tot = (f: number) => b.reduce((s, q, i) => s + wd(q, q.z * f) + gap(i, f), 0); const f = Math.min(1, W0 / tot(1)); return {b, f, w: tot(f), gap, z: Math.max(...b.map((q) => q.z * f)), tag: b.some((q) => q.tag), turun: b.some((q) => /[gjpqy,]/.test(q.c) && !q.tag)}; });
  const ys: number[] = []; rows.forEach((r, i) => { const pr = rows[i - 1]; ys.push(i === 0 ? 0 : ys[i - 1] + r.z * (rapat - 0.06) + (r.tag ? r.z * 0.12 : 0) + (pr.tag ? pr.z * 0.24 : 0) + (pr.turun ? pr.z * (r.tag ? 0.31 : 0.1) : pr.z * 0.03)); });
  const off = dasar !== undefined ? dasar - ys[ys.length - 1] : y ?? 300;
  return <>{rows.map((r, i) => { let cx = al === 'l' ? X : al === 'r' ? X - r.w : X - r.w / 2; return r.b.map((q, j) => { cx += r.gap(j, r.f); const z = q.z * r.f, at = cx; cx += wd(q, z); const key = `${i}-${j}`; return q.tag ? <Tag key={key} c={q.c} at={q.at} out={out} x={at} y={off + ys[i]} z={z} bg={q.tag === true ? YEL : q.tag} col={q.col} ital={q.ital} w={q.w} d={q.d} bebas={bebas} /> : <W key={key} c={q.c} at={q.at} out={out} x={at} y={off + ys[i]} z={z} k={q.k} w={q.w} col={q.col} glow={q.glow} d={q.d} bebas={bebas} />; }); })}</>;
};

/* ---------- transisi & cahaya ---------- */
/** Kilatan cahaya di atas sambungan adegan. at = detik sambungan. */
export const Leak: React.FC<{n: 'warm' | 'pink' | 'red' | 'aksen'; at: number; o?: number; len?: number; flip?: boolean}> = ({n, at, o = 1, len = 0.57, flip}) => {
  const t = useT(), i = Math.floor(((t - (at - len / 2)) / len) * 34); if (i < 0 || i > 33) return null;
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: o, transform: flip ? 'scaleX(-1)' : undefined}}><Img src={`${HOST}/fx/${n}/${String(i + 1).padStart(2, '0')}.jpg`} style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
};
/** lapisan cahaya: cone (lampu sorot), smoke (asap), film0..7 (debu & goresan) */
export const Fx: React.FC<{n: string; o: number; style?: React.CSSProperties; blend?: any}> = ({n, o, style, blend = 'screen'}) => o <= 0.002 ? null : <Img src={`${HOST}/fx/${n}.jpg`} style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, mixBlendMode: blend, opacity: o, ...style}} />;
/** blur searah gerak; pakai saat kamera menyapu cepat (bx mendatar, by tegak) */
export const Dir: React.FC<{bx?: number; by?: number; id: string; children: React.ReactNode}> = ({bx = 0, by = 0, id, children}) => { const on = bx > 0.7 || by > 0.7; return <AbsoluteFill>{on ? <svg width="0" height="0" style={{position: 'absolute'}}><filter id={id} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${bx} ${by}`} edgeMode="duplicate" /></filter></svg> : null}<AbsoluteFill style={{filter: on ? `url(#${id})` : undefined}}>{children}</AbsoluteFill></AbsoluteFill>; };
/** Dorong dua adegan bersambungan (cara lama; `Rangkai` di ./sambung mengatur ini sendiri). arah: 'kiri'|'atas'. Bungkus adegan keluar dengan sisi="keluar", adegan masuk dengan sisi="masuk", keduanya aktif selama len. */
export const Dorong: React.FC<{at: number; len?: number; arah?: 'kiri' | 'atas'; sisi: 'keluar' | 'masuk'; id?: string; children: React.ReactNode}> = ({at, len = 0.62, arah = 'kiri', sisi, children}) => { const t = useT(), L = arah === 'kiri' ? VW : VH, f = (s: number) => { const k = p(s, at, at + len, SAMBUNG), v = sisi === 'keluar' ? -k * L : (1 - k) * L; return arah === 'kiri' ? {x: v, y: 0} : {x: 0, y: v}; }, q = f(t), k = p(t, at, at + len, SAMBUNG); return <div data-geser={k > 0.005 && k < 0.995 ? 1 : 0} style={{position: 'absolute', inset: 0}}><Laju {...cepat(f, t)} rana={0.012}><AbsoluteFill style={{transform: `translate(${q.x}px,${q.y}px)`}}>{children}</AbsoluteFill></Laju></div>; };
export const Kilat: React.FC<{at: number; o?: number; d?: number}> = ({at, o = 0.6, d = 0.18}) => { const t = useT(); return t < at || t > at + d ? null : <AbsoluteFill style={{background: '#fff', opacity: (1 - p(t, at, at + d, LIN)) * o}} />; };
export const Cahaya: React.FC<{x?: number; y?: number; r?: number; col?: string; o: number; kuat?: number}> = ({x = 50, y = 40, r = 700, col = YEL, o, kuat = 0.5}) => <AbsoluteFill style={{background: `radial-gradient(${r}px ${r}px at ${x}% ${y}%, ${hex(col, kuat)}, ${hex(col, 0)} 100%)`, opacity: o, mixBlendMode: 'screen'}} />;
export const Neon: React.FC<{x: number; y: number; size: number; on: number}> = ({x, y, size, on}) => <>{[['neon_off', 1], ['neon', on]].map(([n, o]) => <Img key={n} src={`${HOST}/fx/${n}.jpg`} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, mixBlendMode: 'screen', opacity: o as number}} />)}</>;
export const Grid: React.FC<{c?: string; o?: number}> = ({c = '#78C8B4', o = 0.16}) => { const t = useT(); return <div style={{position: 'absolute', left: -700, top: -500, width: VW + 1400, height: VH + 1100, transform: `rotate(-14deg) translate(${(t * 14) % 190}px,${(t * 9) % 190}px)`, backgroundImage: `linear-gradient(${hex(c, o)} 2px, transparent 2px), linear-gradient(90deg, ${hex(c, o)} 2px, transparent 2px)`, backgroundSize: '190px 190px', WebkitMaskImage: 'radial-gradient(900px 1100px at 50% 46%, #000 10%, transparent 76%)', maskImage: 'radial-gradient(900px 1100px at 50% 46%, #000 10%, transparent 76%)'}} />; };

/* ---------- pemeriksa tata letak (dipakai cek.mjs) ---------- */
export const Cek: React.FC = () => {
  const f = useCurrentFrame();
  React.useEffect(() => {
    if (!(getInputProps() as any).cek) return;
    const h = delayRender('cek'); let n = 0, id: any;
    const ukur = () => { // tunggu sampai kanvas benar-benar tampil
      if (!document.querySelector('[data-kanvas]')!.getBoundingClientRect().width && n++ < 200) { id = setTimeout(ukur, 15); return; }
      periksa(f); continueRender(h);
    };
    id = setTimeout(ukur, 20); return () => clearTimeout(id);
  }, [f]);
  return null;
};
const periksa = (f: number) => {
    const S = document.querySelector('[data-kanvas]')!.getBoundingClientRect(), u = S.width / VW;
    const A = [...document.querySelectorAll('[data-w]')].filter((e) => (e as HTMLElement).dataset.bebas !== '1' && !e.closest('[data-geser="1"]')).map((e) => {
      const d = (e as HTMLElement).dataset, z = +d.z! , tag = d.tag === '1'; let l = 1e9, r = -1e9, t = 1e9, b = -1e9;
      (tag ? [e] : [...e.children]).forEach((q) => { const k = q.getBoundingClientRect(); if (k.width < 0.01) return; l = Math.min(l, k.left); r = Math.max(r, k.right); t = Math.min(t, k.top); b = Math.max(b, k.bottom); });
      const ekor = /[gjpqy]/.test(d.w!); l = (l - S.left) / u; r = (r - S.left) / u; t = (t - S.top) / u; b = (b - S.top) / u;
      return {w: d.w!, belakang: !!e.closest('[data-belakang]'), tag, l, r, t: tag ? t : t + z * 0.24, b: tag ? b : b - z * (ekor ? 0.06 : 0.24)};
    });
    const muka = [...document.querySelectorAll('[data-wajah]')].filter((e) => !e.closest('[data-geser="1"]')).map((e) => { const k = e.getBoundingClientRect(); return {l: (k.left - S.left) / u, r: (k.right - S.left) / u, t: (k.top - S.top) / u, b: (k.bottom - S.top) / u}; });
    console.log(`CEK0|${f}`);
    A.forEach((a, i) => {
      if (!a.belakang) muka.forEach((m) => { const luas = Math.max(0, Math.min(a.r, m.r) - Math.max(a.l, m.l)) * Math.max(0, Math.min(a.b, m.b) - Math.max(a.t, m.t)) / ((m.r - m.l) * (m.b - m.t)); const W = (m.r - m.l) / 0.8, masuk = Math.min(a.r, m.r + W * 0.13) - Math.max(a.l, m.l - W * 0.13), tinggi = Math.min(a.b, m.b) - Math.max(a.t, m.t); if (luas > 0.12 || (masuk > W * 0.05 && tinggi > (m.b - m.t) * 0.25)) console.log(`CEK|${(f / FPS).toFixed(2)}|wajah|"${a.w}" menutup wajah x ${(Math.max(luas, (masuk * tinggi) / (W * (m.b - m.t))) * 100).toFixed(0)}%`); });
      if (a.l < 24 || a.r > VW - 24 || a.t < 24 || a.b > VH - 24) console.log(`CEK|${(f / FPS).toFixed(2)}|tepi|"${a.w}" x ${a.l.toFixed(0)}..${a.r.toFixed(0)} y ${a.t.toFixed(0)}..${a.b.toFixed(0)}`);
      A.slice(i + 1).forEach((b) => { const ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t); if (ox > 6 && oy > 6) console.log(`CEK|${(f / FPS).toFixed(2)}|tumpuk|"${a.w}" x "${b.w}" ${ox.toFixed(0)}x${oy.toFixed(0)}px`); });
    });
};
export const Kanvas: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill data-kanvas="1" style={{background: INK, overflow: 'hidden'}}>{children}<Cek /></AbsoluteFill>;
