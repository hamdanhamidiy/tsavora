/** Mesin teks: satu bait (sepotong kalimat) ditata sendiri di dalam zona. Ukuran, baris, dan jaraknya diukur dari huruf yang sebenarnya, jadi tidak pernah keluar zona atau bertumpuk.
 *  Dipakai sutradara.tsx; boleh juga dipakai langsung: <Bait b={{kata: [{c: 'kalau', at: 1}, {c: 'takut', at: 1.4, k: 1}], gaya: 'selotip'}} zona={[80, 1200, 920, 400]} /> */
import React from 'react';
import {campur, lebar, RED, Tag, useT, VH, VW, W, WHITE, YEL} from './kit';
import {Coret, GAYA, Kata, KERTAS, Selotip, Timbul, tinta} from './modern';

/** k = 1: kata kunci (besar) */
export type K1 = {c: string; at: number; k?: number};
export type GayaTeks = 'editorial' | 'serif' | 'stabilo' | 'selotip' | 'timbul' | 'tumpuk' | 'lingkar' | 'garis' | 'neon' | 'pita';
export type Bait1 = {kata: K1[]; gaya: GayaTeks; out?: number};
/** gelap = di atas footage atau latar gelap, kertas = di atas kertas, warna = di atas bidang warna utama */
export type Nada = 'gelap' | 'kertas' | 'warna';
export type Zona = [number, number, number, number];
type Kind = 'sans' | 'serif' | 'ital';
export const U = Math.min(VW, VH), M = Math.round(VW * 0.072);
const cat = (n: Nada) => n === 'gelap' ? {teks: WHITE, kunci: YEL, pita: YEL, hias: YEL} : n === 'warna' ? {teks: tinta(RED), kunci: tinta(RED), pita: YEL, hias: YEL}
  : GAYA.kertas === 'gelap' ? {teks: '#FFFAF2', kunci: YEL, pita: RED, hias: RED} : {teks: KERTAS[GAYA.kertas].teks, kunci: campur(RED, '#000000', 0.08), pita: RED, hias: RED};
/** bentuk kata kunci tiap gaya: k, w = huruf; maks = ukuran terbesar (porsi sisi pendek kanvas); naik, turun = ruang di atas dan bawah garis dasar; pad = lebar tambahan; kecil = huruf kata pengiring */
const G: Record<Exclude<GayaTeks, 'tumpuk'>, {k: Kind; w: number; maks: number; naik: number; turun: number; pad: number; kecil: Kind; al: 'l' | 'c'}> = {
  editorial: {k: 'sans', w: 760, maks: 0.215, naik: 0.76, turun: 0.06, pad: 0, kecil: 'ital', al: 'l'},
  pita: {k: 'sans', w: 740, maks: 0.2, naik: 0.76, turun: 0.1, pad: 0.5, kecil: 'sans', al: 'c'},
  serif: {k: 'ital', w: 400, maks: 0.25, naik: 0.72, turun: 0.06, pad: 0.06, kecil: 'sans', al: 'c'},
  neon: {k: 'ital', w: 400, maks: 0.25, naik: 0.74, turun: 0.08, pad: 0.1, kecil: 'sans', al: 'c'},
  stabilo: {k: 'sans', w: 780, maks: 0.18, naik: 0.95, turun: 0.28, pad: 0.4, kecil: 'sans', al: 'l'},
  selotip: {k: 'sans', w: 860, maks: 0.165, naik: 1.04, turun: 0.3, pad: 0.66, kecil: 'ital', al: 'c'},
  timbul: {k: 'sans', w: 800, maks: 0.215, naik: 0.78, turun: 0.1, pad: 0.06, kecil: 'ital', al: 'c'},
  lingkar: {k: 'sans', w: 760, maks: 0.165, naik: 1.06, turun: 0.42, pad: 0.7, kecil: 'sans', al: 'c'},
  garis: {k: 'sans', w: 760, maks: 0.2, naik: 0.76, turun: 0.3, pad: 0, kecil: 'sans', al: 'l'},
};
const ekor = (c: string) => (/[gjpqy,;]/.test(c) ? 0.2 : 0.03);
type Petak = {c: string; at: number; x: number; y: number; z: number; L: number; kunci: boolean};
type Baris = {kata: K1[]; kunci: boolean};
/** bagi kata menjadi n baris yang lebarnya serata mungkin */
const bagi = (q: K1[], n: number, L: (c: string) => number): K1[][] => {
  if (n <= 1 || q.length <= 1) return [q]; const w = q.map((x) => L(x.c)), N = q.length; n = Math.min(n, N); const pre = [0]; w.forEach((x) => pre.push(pre[pre.length - 1] + x));
  const B = Array.from({length: n + 1}, () => new Array(N + 1).fill(1e9)), D = Array.from({length: n + 1}, () => new Array(N + 1).fill(0)); B[0][0] = 0;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= N; j++) for (let k = i - 1; k < j; k++) { const v = Math.max(B[i - 1][k], pre[j] - pre[k]); if (v < B[i][j]) { B[i][j] = v; D[i][j] = k; } }
  const R: K1[][] = []; let j = N; for (let i = n; i > 0; i--) { const k = D[i][j]; R.unshift(q.slice(k, j)); j = k; } return R;
};
const SP = 0.3; // spasi antarkata (em)
/** Tata satu bait: hasilnya petak kata dengan letak, garis dasar, dan ukuran jadi. */
const tata = (b: Bait1, zona: Zona, al: 'l' | 'c', jangkar: 'atas' | 'tengah' | 'bawah', besar: number): {petak: Petak[]; kecil: Kind} => {
  const [X, Y, w, h] = zona, ada = b.kata.some((q) => q.k);
  if (b.gaya === 'tumpuk' || !ada) { // semua kata tebal, tiap baris ditarik selebar zona
    const k: Kind = 'sans', wt = ada || b.gaya === 'tumpuk' ? 860 : 740, zM = U * (b.gaya === 'tumpuk' ? 0.27 : 0.125) * besar, L1 = (c: string) => lebar(c, 100, k, wt) / 100 + SP; let R: {r: K1[]; z: number}[] = [], baik = -1;
    for (let n = 1; n <= Math.min(6, b.kata.length); n++) { const r = bagi(b.kata, n, L1).map((q) => ({r: q, z: Math.min(zM, w / (q.reduce((s, x) => s + L1(x.c), 0) - SP))})); let H = r.reduce((s, q) => s + q.z * 0.94, 0); const f = Math.min(1, h / H); r.forEach((q) => { q.z *= f; }); H *= f; const nilai = Math.min(...r.map((q) => q.z)) + 0.25 * Math.max(...r.map((q) => q.z)); if (nilai > baik * 1.04) { baik = nilai; R = r; } }
    const H = R.reduce((s, q) => s + q.z * 0.94, 0); let y = jangkar === 'atas' ? Y : jangkar === 'bawah' ? Y + h - H : Y + (h - H) / 2; const O: Petak[] = [];
    R.forEach(({r, z}) => { y += z * 0.94; const W0 = (r.reduce((s, x) => s + L1(x.c), 0) - SP) * z; let x = al === 'l' ? X : X + (w - W0) / 2; r.forEach((q) => { const L = (L1(q.c) - SP) * z; O.push({c: q.c, at: q.at, x, y: y - z * 0.2, z, L, kunci: !!q.k}); x += L + SP * z; }); });
    return {petak: O, kecil: 'sans'};
  }
  const g = G[b.gaya], i0 = b.kata.findIndex((q) => q.k), i1 = b.kata.length - 1 - [...b.kata].reverse().findIndex((q) => q.k), inti = b.kata.slice(i0, i1 + 1), zM = U * g.maks * besar;
  const Lk = (c: string, z: number) => lebar(c, z, g.k, g.w) + g.pad * z, frasa = (q: K1[]) => q.map((x) => x.c).join(' ');
  const pecah = inti.length > 1 && Lk(frasa(inti), zM) > w * 1.3 ? bagi(inti, 2, (c) => Lk(c, 100)) : [inti];
  let zk = Math.min(zM, ...pecah.map((r) => (w * zM) / Lk(frasa(r), zM)));
  for (let coba = 0; ; coba++) {
    const zs = Math.max(U * 0.05, Math.min(U * 0.086, zk * 0.4)) * (coba ? Math.max(0.6, 1 - coba * 0.07) : 1), ls = (c: string) => lebar(c, zs, g.kecil, 620) + SP * zs;
    const rapi = (q: K1[]) => { if (!q.length) return []; const T = q.reduce((s, x) => s + ls(x.c), 0); return bagi(q, Math.ceil(T / (w * 0.94)), ls); };
    const rows: Baris[] = [...rapi(b.kata.slice(0, i0)).map((kata) => ({kata, kunci: false})), ...pecah.map((kata) => ({kata, kunci: true})), ...rapi(b.kata.slice(i1 + 1)).map((kata) => ({kata, kunci: false}))];
    const naik = (r: Baris) => (r.kunci ? g.naik * zk : 0.72 * zs), turun = (r: Baris) => (r.kunci ? Math.max(g.turun, ekor(frasa(r.kata)) + (g.pad ? g.turun * 0.6 : 0)) * zk : ekor(frasa(r.kata)) * zs);
    let H = naik(rows[0]); const ys = [H]; rows.slice(1).forEach((r, i) => { H += turun(rows[i]) + naik(r) + (r.kunci || rows[i].kunci ? 0.3 : 0.34) * zs; ys.push(H); }); H += turun(rows[rows.length - 1]);
    if (H > h && coba < 14) { zk *= Math.max(0.8, Math.min(0.96, h / H)); continue; }
    const y0 = jangkar === 'atas' ? Y : jangkar === 'bawah' ? Y + h - H : Y + (h - H) / 2, LB = rows.map((r) => (r.kunci ? Lk(frasa(r.kata), zk) : r.kata.reduce((s, x) => s + ls(x.c), 0) - SP * zs)), BW = Math.max(...LB), bx = al === 'l' ? X : X + (w - BW) / 2, ik = rows.findIndex((r) => r.kunci), O: Petak[] = [];
    rows.forEach((r, i) => {
      // editorial: pengiring menempel di kiri atas dan kanan bawah kata kunci
      let x = b.gaya === 'editorial' ? (i > ik ? bx + BW - LB[i] : bx) : g.al === 'l' && al === 'l' ? X : bx + (BW - LB[i]) / 2;
      if (r.kunci) O.push({c: frasa(r.kata), at: r.kata[0].at, x, y: y0 + ys[i], z: zk, L: LB[i], kunci: true});
      else r.kata.forEach((q) => { const L = ls(q.c); O.push({c: q.c, at: q.at, x, y: y0 + ys[i], z: zs, L: L - SP * zs, kunci: false}); x += L; });
    });
    return {petak: O, kecil: g.kecil};
  }
};
/** Satu bait di dalam zona [x, y, lebar, tinggi] piksel. */
export const Bait: React.FC<{b: Bait1; zona: Zona; nada?: Nada; al?: 'l' | 'c'; jangkar?: 'atas' | 'tengah' | 'bawah'; besar?: number}> = ({b: b0, zona, nada = 'gelap', al, jangkar = 'tengah', besar = 1}) => {
  const t = useT(), b = nada !== 'gelap' && b0.gaya === 'neon' ? {...b0, gaya: 'serif' as GayaTeks} : b0; if (!b.kata.length || t < Math.min(...b.kata.map((q) => q.at)) - 0.15 || t > (b.out ?? 1e9) + 0.6) return null;
  const c = cat(nada), a0 = al ?? (b.gaya === 'tumpuk' ? 'c' : G[b.gaya as 'serif'].al), {petak, kecil} = tata(b, zona, a0, jangkar, besar), out = b.out ?? 1e9, semua = b.gaya === 'tumpuk' || !b.kata.some((q) => q.k);
  return <>{petak.map((q, i) => {
    const key = `${i}${q.c}`, xc = q.x + q.L / 2;
    if (semua) return <Kata key={key} c={q.c} at={q.at} out={out} x={q.x} y={q.y} z={q.z} w={b.gaya === 'tumpuk' ? 860 : 740} al="l" maks={1e5} warna={c.kunci} akhir={q.kunci ? c.kunci : c.teks} />;
    if (!q.kunci) return <Kata key={key} c={q.c} at={q.at} out={out} x={q.x} y={q.y} z={q.z} k={kecil} w={620} al="l" maks={1e5} warna={c.kunci} akhir={c.teks} />;
    if (b.gaya === 'stabilo') return <Tag key={key} c={q.c} at={q.at} out={out} x={q.x} y={q.y} z={q.z} bg={c.pita} col={c.pita === RED ? tinta(RED) : undefined} />;
    if (b.gaya === 'selotip') return <Selotip key={key} c={q.c} at={q.at} out={out} x={q.x} y={q.y} z={q.z} r={i % 2 ? 1.6 : -2.2} bg={c.pita} col={c.pita === RED ? tinta(RED) : '#111111'} maks={1e5} />;
    if (b.gaya === 'timbul') return <Timbul key={key} c={q.c} at={q.at} out={out} x={xc} y={q.y} z={q.z} w={800} maks={1e5} warna={nada === 'gelap' ? YEL : c.kunci} akhir={nada === 'gelap' ? WHITE : campur(c.kunci, c.teks, 0.3)} />;
    if (b.gaya === 'neon') return <W key={key} c={q.c} at={q.at} out={out} x={xc} y={q.y} z={q.z} k="ital" al="c" glow />;
    const k = G[b.gaya as 'serif'], isi = <Kata key={key} c={q.c} at={q.at} out={out} x={xc} y={q.y} z={q.z} k={k.k} w={k.w} maks={1e5} warna={c.kunci} akhir={b.gaya === 'garis' || b.gaya === 'lingkar' ? c.teks : c.kunci} pita={b.gaya === 'pita'} />;
    if (b.gaya === 'garis') return <React.Fragment key={key}>{isi}<Coret j="ombak" at={q.at + 0.22} out={out} x={xc} y={q.y + q.z * 0.2} s={q.L * 0.98} col={c.hias} tebal={Math.max(7, q.z * 0.06)} /></React.Fragment>;
    if (b.gaya === 'lingkar') return <React.Fragment key={key}>{isi}<Coret j="oval" at={q.at + 0.22} out={out} x={xc} y={q.y - q.z * 0.32} s={q.L} h={q.z * 1.34} r={-2} col={c.hias} tebal={Math.max(6, q.z * 0.05)} /></React.Fragment>;
    return isi;
  })}</>;
};
/** Semua bait satu adegan, bergantian di zona yang sama. */
export const Syair: React.FC<{bait: Bait1[]; zona: Zona; nada?: Nada; al?: 'l' | 'c'; jangkar?: 'atas' | 'tengah' | 'bawah'; besar?: number}> = ({bait, ...s}) => <>{bait.map((b, i) => <Bait key={i} b={b} {...s} />)}</>;
