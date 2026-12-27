import React from 'react'; import {bz, clamp, KURVA, maju, mix, pegas, tangga, useT, W, warna} from './gerak';
/* ===== ukur huruf ===== */
export const HURUF = {utama: 'Plus Jakarta Sans'};
/** ganti huruf utama seluruh video, panggil sekali di Video.tsx: pakaiHuruf('Archivo') */
export const pakaiHuruf = (n: string) => { HURUF.utama = n; };
let G: CanvasRenderingContext2D | null = null; const kon = (s: number, w: number, f: string) => { G = G ?? document.createElement('canvas').getContext('2d')!; G.font = `${w} ${s}px "${f}"`; return G; };
export const lebarTeks = (x: string, s: number, w = 700, f = HURUF.utama, ls = -.03) => kon(s, w, f).measureText(x).width + ls * s * x.length;
const atas = (s: number, w: number, f: string) => { const m = kon(s, w, f).measureText('x'); return (s - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent; };
const kapital = (s: number, w: number, f: string) => kon(s, w, f).measureText('H').actualBoundingBoxAscent;
/** tinggi satu huruf dari garis dasar (px), misalnya untuk menaruh benda sebagai titik huruf i */
export const tinggiGlif = (c: string, s: number, w = 700, f = HURUF.utama) => kon(s, w, f).measureText(c).actualBoundingBoxAscent;
/** ukuran huruf terbesar yang masih muat */
export const muat = (x: string, maks: number, sMaks: number, w = 700, f = HURUF.utama, ls = -.03) => Math.min(sMaks, sMaks * maks / Math.max(1, ...x.split('\n').map((b) => lebarTeks(b, sMaks, w, f, ls))));
export type Glif = {c: string; x: number; y: number; w: number; kata: number; i: number; aks: boolean};
/** posisi tiap huruf. x,y = titik acuan; rata mendatar; y = tengah blok (tinggi huruf besar) */
export const susun = (teks: string, x: number, y: number, s: number, o: {w?: number; font?: string; ls?: number; rata?: 'kiri' | 'tengah' | 'kanan'; baris?: number; aksen?: string} = {}) => {
  const {w = 700, font = HURUF.utama, ls = -.03, rata = 'tengah', baris = 1.12, aksen} = o, B = teks.split('\n'), cap = kapital(s, w, font), sp = .06 * s, L: Glif[] = []; let kata = 0, i = 0;
  const y0 = y + cap / 2 - ((B.length - 1) * baris * s) / 2, bersih = (z: string) => z.toLowerCase().replace(/[^\p{L}\p{N}%+]/gu, ''), A = (aksen ?? '').split(' ').map(bersih).filter(Boolean);
  B.forEach((b, n) => { const P = b.split(' '), wb = lebarTeks(b, s, w, font, ls) + sp * (P.length - 1) - ls * s, x0 = rata === 'kiri' ? x : rata === 'kanan' ? x - wb : x - wb / 2; let k = 0; const KT = P.map(bersih);
    for (let j = 0; j < b.length; j++) { const c = b[j]; if (c === ' ') { k++; kata++; continue; } L.push({c, x: x0 + lebarTeks(b.slice(0, j + 1), s, w, font, ls) - lebarTeks(c, s, w, font, ls) + sp * k, y: y0 + n * baris * s, w: lebarTeks(c, s, w, font, ls) - ls * s, kata, i: i++, aks: A.includes(KT[k])}); } kata++; });
  return L;
};
/* ===== cara masuk dan keluar ===== */
type G1 = {dx?: number; dy?: number; sc?: number; rot?: number; op?: number; bl?: number; w?: number; col?: string; tutup?: boolean};
/** z = detik sejak giliran huruf/kata ini, s = ukuran huruf */
const MASUK: Record<string, (z: number, s: number, g: Glif, c: {cx: number; w: number; pita: string[]; warna: string}) => G1> = {
  naik: (z, s) => { const p = pegas(z, 210, 21); return {dy: (1 - p) * .58 * s, sc: mix(.94, 1, p), op: clamp(p * 2.4), bl: (1 - clamp(p)) * .075 * s, rot: (1 - p) * 4}; },
  balik: (z, s) => { const p = pegas(z, 240, 26); return {dy: (1 - p) * 1.25 * s, tutup: p < .995, op: z > 0 ? 1 : 0}; },
  miring: (z, s) => { const p = pegas(z, 330, 25); return {dy: (1 - p) * 1.1 * s, rot: (1 - p) * 22, op: clamp(z / .05), bl: (1 - clamp(z / .1)) * .05 * s}; },
  tajam: (z, s) => { const p = clamp(z / .24); return {op: p, bl: (1 - p) * .16 * s, sc: mix(1.05, 1, KURVA.datang(p))}; },
  rapat: (z, s, g, c) => { const p = KURVA.datang(clamp(z / .7)); return {dx: (g.x + g.w / 2 - c.cx) * .55 * (1 - p), op: clamp(z / .18), bl: (1 - p) * .12 * s}; },
  tumbuh: (z, s, _g, c) => { const p = pegas(z, 90, 13.5); return {sc: mix(.3, 1, p), dy: (1 - p) * .1 * s, op: clamp(z / .07), w: mix(200, c.w, clamp(p))}; },
  besar: (z, s) => { const p = pegas(z, 330, 29); return {sc: mix(2.1, 1, p), op: clamp((p - .06) / .3), bl: (1 - clamp(p)) * .045 * s}; },
  pop: (z) => { const p = pegas(z, 300, 16); return {sc: p, op: z > 0 ? 1 : 0}; },
  jatuh: (z, s) => { const p = pegas(z, 190, 18); return {dx: (1 - p) * .5 * s, dy: -(1 - p) * 1.1 * s, rot: (1 - p) * 26, op: clamp(z / .08), bl: (1 - clamp(p)) * .06 * s}; },
  gradasi: (z, s, _g, c) => { const p = pegas(z, 230, 24); return {dy: (1 - p) * .3 * s, op: clamp(z / .06), bl: (1 - clamp(z / .16)) * .08 * s, col: tangga([...c.pita, c.warna], clamp(z / .42))}; },
  ketik: (z) => ({op: z >= 0 ? 1 : 0}),
  diam: () => ({op: 1}),
};
const KELUAR: Record<string, (z: number, s: number, g: Glif, c: {cx: number; cy: number; ke: [number, number]}) => G1> = {
  naik: (z, s) => { const p = maju(z, 0, .24, KURVA.pergi); return {dy: -p * .7 * s, op: 1 - p, bl: p * .1 * s}; },
  balik: (z, s) => { const p = maju(z, 0, .28, KURVA.pergi); return {dy: -p * 1.25 * s, tutup: true, op: p >= 1 ? 0 : 1}; },
  kabur: (z, s) => { const p = maju(z, 0, .18); return {op: 1 - p, bl: p * .14 * s}; },
  lesat: (z, s) => { const p = maju(z, 0, .26, KURVA.pergi); return {dx: -p * 3.2 * s, op: 1 - clamp((p - .5) / .5), bl: p * .1 * s}; },
  jatuh: (z, s, g) => ({dy: 2600 * z * z * 1.4, rot: (g.i % 2 ? 1 : -1) * z * 90, op: z > .9 ? 0 : 1}),
  sedot: (z, s, g, c) => { const gx = g.x + g.w / 2, gy = g.y - s * .35, d = Math.hypot(c.ke[0] - gx, c.ke[1] - gy), p = maju(z, d / 1300 * .17, .27, bz(.75, 0, 1, .55)); return {dx: (c.ke[0] - gx) * p, dy: (c.ke[1] - gy) * p, sc: 1 - .93 * p, rot: (g.i % 2 ? 1 : -1) * 38 * p, op: 1 - clamp((p - .86) / .14)}; },
  potong: () => ({op: 0}),
};
export type Masuk = keyof typeof MASUK; export type Keluar = keyof typeof KELUAR;
const JEDA: Record<string, [number, number]> = {naik: [.09, .03], balik: [.08, .032], miring: [.09, .021], tajam: [0, 0], rapat: [0, 0], tumbuh: [.08, .05], besar: [.14, 0], pop: [.07, .035], jatuh: [.08, .035], gradasi: [.08, .028], ketik: [.12, .045], diam: [0, 0]};
export type PTeks = {
  teks: string; x?: number; y: number; s: number; w?: number; font?: string; ls?: number; baris?: number; rata?: 'kiri' | 'tengah' | 'kanan'; warna?: string;
  /** kata yang diberi warna atau huruf lain, dipisah spasi */ aksen?: string; warnaAksen?: string; fontAksen?: string;
  /** detik muncul */ a: number; masuk?: Masuk; per?: 'kata' | 'huruf'; jeda?: number; /** urutan muncul per kata, misal [0,2,1] */ urut?: number[];
  /** detik pergi */ b?: number; keluar?: Keluar; jedaKeluar?: number; /** tujuan untuk keluar="sedot" */ ke?: [number, number];
  /** lebar terbanyak (px). Huruf mengecil sendiri supaya muat. */ maks?: number;
  /** warna saat lahir lalu meredup ke warna akhir 0,2 dtk kemudian */ nyala?: string; pita?: string[];
  /** gerak tambahan per huruf */ ubah?: (g: Glif, t: number) => G1; style?: React.CSSProperties;
};
/** tulisan yang bergerak per kata atau per huruf, dengan jarak huruf yang benar */
export const Teks: React.FC<PTeks> = (p) => {
  const {teks, x = W / 2, y, w = 700, font = HURUF.utama, ls = -.03, baris = 1.12, rata = 'tengah', warna: col = '#101114', aksen, warnaAksen, fontAksen, a, masuk = 'naik', per, jeda, urut, b, keluar = 'naik', jedaKeluar = 0, ke = [x, y], maks = W * .88, nyala, pita = ['#F4763F', '#E7409B', '#7998EF'], ubah, style} = p;
  const t = useT(), hr = per === 'huruf' || (!per && ['balik', 'miring', 'tumbuh', 'gradasi', 'ketik', 'rapat', 'jatuh'].includes(masuk as string)), jd = jeda ?? JEDA[masuk][hr ? 1 : 0];
  if (t < a - .02 || (b !== undefined && t > b + 1.2)) return null;
  const s = muat(teks, maks, p.s, w, font, ls), L = susun(teks, x, y, s, {w, font, ls, rata, baris, aksen}), at = atas(s, w, font), cx = L.length ? (Math.min(...L.map((g) => g.x)) + Math.max(...L.map((g) => g.x + g.w))) / 2 : x;
  /* kata yang masuk sekaligus berskala dari satu poros (tengah kata, atau tengah kalimat kalau jeda 0), bukan tiap huruf dari pusatnya sendiri */
  const poros: Record<number, number> = {}; if (!hr) for (const g of L) if (poros[g.kata] === undefined) { const q = jd === 0 ? L : L.filter((v) => v.kata === g.kata); poros[g.kata] = (Math.min(...q.map((v) => v.x)) + Math.max(...q.map((v) => v.x + v.w))) / 2; }
  return <div data-teks={teks.replace(/\n/g, ' ')} data-a={a} style={{position: 'absolute', left: 0, top: 0, ...style}}>{L.map((g) => {
    const uk = urut ? (urut[g.kata] ?? g.kata) : g.kata, z = t - a - (hr ? g.i : uk) * jd, warnaG = g.aks && warnaAksen ? warnaAksen : col, m = MASUK[masuk](z, s, g, {cx, w, pita, warna: warnaG}); let q: G1 = {...m}; if (!hr && m.sc !== undefined) q.dx = (q.dx ?? 0) + (g.x + g.w / 2 - poros[g.kata]) * (m.sc - 1);
    if (z < 0 && masuk !== 'diam') q.op = 0;
    if (b !== undefined && t >= b) { const k = KELUAR[keluar](t - b - (hr ? g.i : g.kata) * jedaKeluar, s, g, {cx, cy: y, ke}); if (t - b - (hr ? g.i : g.kata) * jedaKeluar >= 0) q = {dx: (q.dx ?? 0) + (k.dx ?? 0), dy: (q.dy ?? 0) + (k.dy ?? 0), sc: (q.sc ?? 1) * (k.sc ?? 1), rot: (q.rot ?? 0) + (k.rot ?? 0), op: (q.op ?? 1) * (k.op ?? 1), bl: (q.bl ?? 0) + (k.bl ?? 0), w: q.w, col: q.col, tutup: q.tutup || k.tutup}; }
    if (ubah) { const u = ubah(g, t); q = {...q, dx: (q.dx ?? 0) + (u.dx ?? 0), dy: (q.dy ?? 0) + (u.dy ?? 0), sc: (q.sc ?? 1) * (u.sc ?? 1), rot: (q.rot ?? 0) + (u.rot ?? 0), op: (q.op ?? 1) * (u.op ?? 1), bl: (q.bl ?? 0) + (u.bl ?? 0), col: u.col ?? q.col}; }
    if ((q.op ?? 1) <= .003) return null;
    const c = q.col ?? (nyala ? warna(nyala, warnaG, (z - .2) / .2) : warnaG), f = g.aks && fontAksen ? fontAksen : font;
    const sp = <span key={g.i} data-h="" style={{position: 'absolute', left: q.tutup ? s * .5 : g.x, top: q.tutup ? s * .35 : g.y - at, fontFamily: `"${f}"`, fontSize: s, fontWeight: q.w ?? w, fontStyle: g.aks && fontAksen?.includes('Serif') ? 'italic' : undefined, lineHeight: 1, whiteSpace: 'pre', color: c, transform: `translate(${(q.dx ?? 0).toFixed(2)}px, ${(q.dy ?? 0).toFixed(2)}px) rotate(${(q.rot ?? 0).toFixed(2)}deg) scale(${(q.sc ?? 1).toFixed(4)})`, transformOrigin: `${g.w / 2}px ${s * .6}px`, opacity: q.op, filter: (q.bl ?? 0) > .4 ? `blur(${q.bl!.toFixed(1)}px)` : undefined}}>{g.c}</span>;
    /* tutup = muncul dari balik garis. Ruang bawah 0,35 huruf supaya kaki y, p, g tidak terpotong */
    return q.tutup ? <div key={g.i} style={{position: 'absolute', left: g.x - s * .5, top: g.y - at - s * .35, width: g.w + s, height: s * 1.62, overflow: 'hidden'}}>{sp}</div> : sp;
  })}</div>;
};
/** kata pengganti di tempat yang sama: yang lama naik, yang baru datang dari bawah. kata = [[detik, 'teks'], ...] */
export const Ganti: React.FC<Omit<PTeks, 'teks' | 'a' | 'b'> & {kata: [number, string, string?][]; b?: number}> = ({kata, b, ...p}) => { const t = useT(); return <>{kata.map(([a, k, c], i) => { const n = kata[i + 1]?.[0]; if (t < a - .05 || (n !== undefined && t > n + .5)) return null; return <Teks key={i} {...p} warna={c ?? p.warna} teks={k} a={a} b={n ?? b} masuk={p.masuk ?? 'balik'} keluar={p.keluar ?? (n !== undefined ? 'balik' : 'naik')} jeda={p.jeda ?? .018} />; })}</>; };
/** teks terketik dengan garis kursor. Mengembalikan jumlah huruf lewat ketikan() kalau perlu menggeser kamera. */
export const ketikan = (t: number, a: number, teks: string, jeda = .05) => { let n = 0, q = a; for (let i = 0; i < teks.length; i++) { q += jeda * (.7 + .6 * Math.abs(Math.sin(i * 7.3))) + (teks[i] === ' ' ? jeda * .6 : 0); if (q <= t) n++; } return n; };
export const Ketik: React.FC<{teks: string; a: number; x: number; y: number; s: number; w?: number; warna?: string; kursor?: string; jeda?: number; font?: string; rata?: 'kiri' | 'tengah'; b?: number}> = ({teks, a, x, y, s, w = 500, warna: c = '#101114', kursor = '#2B4BFF', jeda = .05, font = HURUF.utama, rata = 'kiri', b}) => {
  const t = useT(); if (t < a - .3 || (b !== undefined && t >= b)) return null; const n = ketikan(t, a, teks, jeda), L = susun(teks, x, y, s, {w, font, ls: -.02, rata}), at = atas(s, w, font), tampil = L.filter((g) => g.i < teks.slice(0, n).replace(/\s/g, '').length), u = tampil[tampil.length - 1], kx = (u ? u.x + u.w + s * .06 : (L[0]?.x ?? x)) + (teks[n - 1] === ' ' ? s * .25 : 0), selesai = n >= teks.length, kedip = selesai ? (Math.floor((t - a) * 2) % 2 ? 0 : 1) : 1;
  return <div data-teks={teks} data-a={a} style={{position: 'absolute', left: 0, top: 0}}>{tampil.map((g) => <span key={g.i} data-h="" style={{position: 'absolute', left: g.x, top: g.y - at, fontFamily: `"${font}"`, fontSize: s, fontWeight: w, lineHeight: 1, color: c}}>{g.c}</span>)}<div style={{position: 'absolute', left: kx, top: y - s * .58, width: Math.max(2, s * .055), height: s * 1.16, borderRadius: s, background: kursor, opacity: kedip}} /></div>;
};
export const lamaBaca = (teks: string) => .35 + .24 * teks.split(/\s+/).length;

