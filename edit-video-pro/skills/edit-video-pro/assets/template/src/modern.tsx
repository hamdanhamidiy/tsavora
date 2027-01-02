/** Gerak modern: teks yang naik dari garis, selotip, raster, batang sapu, panggung, kolase, meja digital, kerumunan 3D, grafik.
 *  Semua digambar dari kode dan memakai warna tema, jadi tidak butuh aset dari luar. Waktu = detik video jadi. Panduan pilih: references/gaya-modern.md */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import P from '../project.json';
import {ayun, Cam, campur, cepat, DULU, GRN, hex, HOST, INK, IO, Laju, Lapis, lebar, LIN, LUNCUR, masuk, mix, Naik, p, pergi, RED, SOFT, Stage, Tempat, useT, VH, Vig, VW, WHITE, YEL} from './kit';

type Kind = 'sans' | 'serif' | 'ital';
const foto = (s: string) => (/^https?:/.test(s) ? s : `${HOST}/${s.includes('/') ? s : 'gambar/' + s}`);
const terang = (c: string) => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * 3 + ((n >> 8) & 255) * 6 + (n & 255)) / 10 > 110; };
const gelap = (c: string, k: number) => campur(c, '#000000', k);

/* ---------- teks ---------- */
/** Satu frasa yang naik dari balik garis dasarnya, kata demi kata, sambil berubah dari warna aksen ke putih. Tidak pernah berkedip. pita = bidang tembus di belakang teks. maks = lebar terbesar (mengecil sendiri). huruf = true: huruf demi huruf. */
export const Kata: React.FC<{c: string; at: number; out?: number; x?: number; y: number; z: number; k?: Kind; w?: number; al?: 'l' | 'c' | 'r'; warna?: string; akhir?: string; pita?: boolean; maks?: number; bebas?: boolean; huruf?: boolean}> = ({c, at, out = 1e9, x = VW / 2, y, z: z0, k = 'sans', w = 700, al = 'c', warna = YEL, akhir = WHITE, pita, maks = VW - 156, bebas, huruf}) => {
  const t = useT(); if (t < at - 0.07 || t > out + 0.44) return null;
  const z = Math.min(z0, (z0 * maks) / lebar(c, z0, k, w)), L = lebar(c, z, k, w), kiri = al === 'l' ? x : al === 'r' ? x - L : x - L / 2, a = p(t, at - 0.12, at + 0.36, LUNCUR), o = pergi(t, out, 0.3), n = c.split(' ').length;
  return <>
    {pita ? <div style={{position: 'absolute', left: kiri - z * 0.55, top: y - z * 0.42, width: L + z * 0.9, height: z * 0.62, background: hex(warna, 0.17), clipPath: `inset(0 ${((1 - a) * 100).toFixed(2)}% 0 ${(o * 100).toFixed(2)}%)`}} /> : null}
    <div data-w={c} data-z={z} data-bebas={bebas || t < at + 0.2 || t > out ? 1 : 0} style={{position: 'absolute', left: kiri, top: y - z * 0.86, fontFamily: k === 'sans' ? 'IT' : 'IS', fontStyle: k === 'ital' ? 'italic' : 'normal', fontWeight: k === 'sans' ? w : 400, fontSize: z, lineHeight: 1.12, letterSpacing: k === 'sans' ? '-.058em' : '-.022em', wordSpacing: k === 'sans' ? '.075em' : undefined, whiteSpace: 'pre', textShadow: terang(akhir) ? '0 4px 36px rgba(0,0,0,.45)' : undefined}}>
      <Naik c={c} at={at} out={out} huruf={huruf} gaya={(i) => ({color: campur(warna, akhir, p(t, at + 0.1 + i * Math.min(0.06, 0.24 / n), at + 0.5 + i * Math.min(0.06, 0.24 / n), LIN))})} /></div>
  </>;
};
/** nama lama dari Kata, supaya proyek lama tetap jalan */
export const Kedip = Kata;
/** Label pil kecil, terbuka dari kiri bersama tulisannya. x = tepi kanan. */
export const PilKecil: React.FC<{c: string; at: number; out?: number; x: number; y: number; z?: number; bg?: string; col?: string}> = ({c, at, out = 1e9, x, y, z = 46, bg = WHITE, col = INK}) => {
  const t = useT(); if (t < at - 0.07 || t > out + 0.26) return null; const L = lebar(c, z, 'sans', 640) + z * 0.9, k = p(t, at - 0.07, at + 0.37, LUNCUR), o = pergi(t, out, 0.26);
  return <div data-w={c} data-tag="1" data-z={z} data-bebas={k < 0.9 || o > 0 ? 1 : 0} style={{position: 'absolute', left: x - L, top: y - z * 0.98, width: L, height: z * 1.34, background: bg, color: col, display: 'grid', placeItems: 'center', fontFamily: 'IT', fontWeight: 640, fontSize: z, letterSpacing: '-.04em', whiteSpace: 'pre', clipPath: `inset(0 ${((1 - k) * 100).toFixed(2)}% 0 ${(o * 100).toFixed(2)}% round ${z}px)`}}><span style={{transform: `translateX(${((1 - k) * -0.4).toFixed(3)}em)`}}>{c}</span></div>;
};
type Bag = {c: string; at: number};
/** Susunan editorial tiga tingkat: kata kecil di kiri atas, kata utama besar, ekor kecil di kanan bawah. y = garis dasar kata utama. */
export const Frasa: React.FC<{atas?: Bag; utama: Bag & {k?: Kind; w?: number; warna?: string}; bawah?: Bag & {pil?: boolean; k?: Kind}; y: number; x?: number; z?: number; out?: number; pita?: boolean; akhir?: string}> = ({atas, utama, bawah, y, x = VW / 2, z: z0 = 170, out, pita = true, akhir}) => {
  const k = utama.k ?? 'sans', w = utama.w ?? 700, mk = VW - 156, z = Math.min(z0, (z0 * mk) / lebar(utama.c, z0, k, w)), L = lebar(utama.c, z, k, w), s = Math.max(46, z * 0.34);
  const yb = y + z * (/[gjpqy,]/.test(utama.c) ? 0.24 : 0.12) + s * 0.76;
  return <>
    {atas ? <Kata c={atas.c} at={atas.at} out={out} x={x - L / 2 + z * 0.06} y={y - z * 0.86} z={s} w={580} al="l" akhir={akhir} /> : null}
    <Kata c={utama.c} at={utama.at} out={out} x={x} y={y} z={z} k={k} w={w} warna={utama.warna} pita={pita} akhir={akhir} />
    {bawah ? bawah.pil ? <PilKecil c={bawah.c} at={bawah.at} out={out} x={x + L / 2} y={yb + s * 0.22} z={s * 0.92} /> : <Kata c={bawah.c} at={bawah.at} out={out} x={x + L / 2} y={yb} z={bawah.k === 'ital' ? s * 1.25 : s} k={bawah.k} w={580} al="r" akhir={akhir} /> : null}
  </>;
};
/** satu angka yang bergulir ke tempatnya seperti meteran. q = kemajuan 0..1 */
const Gulir: React.FC<{h: string; q: number}> = ({h, q}) => { if (!/\d/.test(h)) return <span style={{opacity: q > 0 ? 1 : 0}}>{h}</span>; const v = +h + 10 - 7 * (1 - q), b = Math.floor(v), s = v - b; return <span style={{display: 'inline-block', position: 'relative', clipPath: 'inset(0 -.1em)', opacity: q > 0 ? 1 : 0}}><span style={{display: 'inline-block', transform: `translateY(${(-s * 1.12).toFixed(4)}em)`}}>{b % 10}</span><span style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${((1 - s) * 1.12).toFixed(4)}em)`}}>{(b + 1) % 10}</span></span>; };
/** Rentang angka "20 -- 25": angkanya bergulir seperti meteran lalu berhenti. */
export const Rentang: React.FC<{dari: string; ke: string; at: number; ke_at?: number; out?: number; y: number; z?: number; x?: number}> = ({dari, ke, at, ke_at = at + 0.35, out = 1e9, y, z = 120, x = VW / 2}) => {
  const t = useT(); if (t < at - 0.1 || t > out + 0.3) return null; const g = z * 1.15, o = pergi(t, out, 0.3);
  const D = (s: string, a: number, kanan: boolean) => t < a - 0.1 ? null : <div data-w={s} data-z={z} data-bebas={t < a + 0.5 || o > 0 ? 1 : 0} style={{position: 'absolute', left: kanan ? x + g * 0.72 : x - g * 0.72 - lebar(s, z, 'sans', 700), top: y - z * 0.86, fontFamily: 'IT', fontWeight: 700, fontSize: z, lineHeight: 1.12, letterSpacing: '-.042em', whiteSpace: 'pre', color: WHITE, textShadow: '0 4px 36px rgba(0,0,0,.45)'}}>{[...s].map((h, i) => <Gulir key={i} h={h} q={p(t, a - 0.1 + i * 0.07, a + 0.55 + i * 0.07, LUNCUR)} />)}</div>;
  return <div style={{position: 'absolute', inset: 0, clipPath: o > 0 ? `inset(0 0 ${VH - y - z * 0.3 + o * z * 1.3}px 0)` : undefined, transform: `translateY(${-o * z * 0.5}px)`}}>{D(dari, at, false)}<div style={{position: 'absolute', left: x - g * 0.5, top: y - z * 0.36, width: g * p(t, at, at + 0.45, LUNCUR), height: Math.max(4, z * 0.04), background: WHITE}} />{D(ke, ke_at, true)}</div>;
};
/** Kata timbul: huruf naik berurutan dari balik garis, tebal seperti dicetak, warnanya bergradasi aksen ke putih. Untuk satu kata kunci. */
export const Timbul: React.FC<{c: string; at: number; out?: number; x?: number; y: number; z: number; w?: number; balik?: boolean; maks?: number; warna?: string; akhir?: string; bebas?: boolean}> = ({c, at, out = 1e9, x = VW / 2, y, z: z0, w = 760, balik, maks = VW - 156, warna = YEL, akhir = WHITE, bebas}) => {
  const t = useT(); if (t < at - 0.07 || t > out + 0.44) return null;
  const z = Math.min(z0, (z0 * maks) / lebar(c, z0, 'sans', w)), L = lebar(c, z, 'sans', w);
  return <div data-w={c} data-z={z} data-bebas={bebas || t < at + 0.5 || t > out ? 1 : 0} style={{position: 'absolute', left: x - L / 2, top: y - z * 0.86, fontFamily: 'IT', fontWeight: w, fontSize: z, lineHeight: 1.12, letterSpacing: '-.042em', wordSpacing: '.075em', whiteSpace: 'pre', transform: `scale(${mix(1.06, 1, p(t, at - 0.07, at + 0.8, LUNCUR)).toFixed(4)})`, transformOrigin: '50% 80%'}}>
    <Naik c={c} at={at} out={out} huruf d={0.52} gaya={(i, n) => { const m = balik ? 1 - i / Math.max(1, n - 1) : i / Math.max(1, n - 1), col = campur(warna, akhir, Math.min(1, m * 1.25)), d = campur(col, INK, 0.62); return {color: col, textShadow: `0 1px 0 ${d}, 0 2px 0 ${d}, 0 4px 0 ${d}, 0 6px 0 ${d}, 0 14px 22px rgba(0,0,0,.5)`}; }} />
  </div>;
};
/** Judul serif + penjelasan yang muncul kata demi kata. isi harus benar: jangan mengarang definisi. */
export const Definisi: React.FC<{judul: string; isi: string; at: number; out?: number; x?: number; y?: number; lebarTeks?: number; laju?: number}> = ({judul, isi, at, out = 1e9, x = 90, y = VH * 0.42, lebarTeks = VW - 180, laju = 0.055}) => {
  const t = useT(); if (t < at - 0.07 || t > out + 0.44) return null; const o = pergi(t, out, 0.3);
  return <><Kata c={judul} at={at} out={out} x={x} y={y} z={104} k="serif" al="l" maks={lebarTeks} />
    <div style={{position: 'absolute', left: x + 4, top: y + 44, width: lebarTeks, fontFamily: 'IT', fontWeight: 480, fontSize: 46, lineHeight: 1.3, letterSpacing: '-.03em', color: hex(WHITE, 0.86), opacity: 1 - o, transform: `translateY(${-o * 40}px)`}}>{isi.split(' ').map((q, i) => { const k = p(t, at + 0.15 + i * laju, at + 0.5 + i * laju, LUNCUR); return <React.Fragment key={i}><span style={{display: 'inline-block', opacity: k, transform: `translateY(${((1 - k) * 0.5).toFixed(3)}em)`}}>{q}</span> </React.Fragment>; })}</div></>;
};
/** Nama + jabatan pembicara, muncul sekali di awal. */
export const Nama: React.FC<{nama: string; jabatan?: string; at: number; out?: number; x?: number; y?: number}> = ({nama, jabatan, at, out, x = 84, y = VH * 0.77}) => <><Kata c={nama} at={at} out={out} x={x} y={y} z={58} w={640} al="l" />{jabatan ? <Kata c={jabatan} at={at + 0.1} out={out} x={x} y={y + 58} z={44} w={440} al="l" /> : null}</>;
/** Label selotip untuk kolase: huruf tebal di pita warna. Pita dan tulisannya ditarik bersama dari kiri dengan ujung sobek, mendarat dengan ayunan kecil; pergi = tergulung ke kanan. */
export const Selotip: React.FC<{c: string; at: number; x: number; y: number; z?: number; r?: number; bg?: string; col?: string; maks?: number; out?: number}> = ({c, at, x, y, z: z0 = 84, r = -2, bg = YEL, col = '#111111', maks = VW - 60 - x, out = 1e9}) => {
  const t = useT(); if (t < at - 0.1 || t > out + 0.3) return null; const z = Math.min(z0, (z0 * maks) / (lebar(c, z0, 'sans', 860, -0.032) + z0 * 0.6)), k = p(t, at - 0.1, at + 0.38, LUNCUR), o = pergi(t, out, 0.3), A = k * 101.2, B = o * 101.2;
  const sb = (n: number) => random(`st${c}${n}`) * 1.1, kanan = [0, 0.22, 0.45, 0.7, 1].map((f, i) => `${(A - sb(i) - (i % 2 ? 0.9 : 0)).toFixed(2)}% ${f * 100}%`), kiri = [1, 0.74, 0.5, 0.25, 0].map((f, i) => `${(B + sb(i + 9) * (i % 2 ? 1 : 0.2)).toFixed(2)}% ${f * 100}%`);
  return <div data-w={c} data-tag="1" data-z={z} data-bebas={k < 0.9 || o > 0 ? 1 : 0} style={{position: 'absolute', left: x, top: y - z, transform: `rotate(${(r + (1 - k) * 3 * (r < 0 ? 1 : -1) + ayun(t, at + 0.12, 0.7)).toFixed(3)}deg)`, transformOrigin: '0 50%', filter: 'drop-shadow(0 7px 7px rgba(0,0,0,.22))'}}><div style={{background: bg, color: col, padding: `${z * 0.02}px ${z * 0.3}px ${z * 0.08}px`, fontFamily: 'IT', fontWeight: 860, fontSize: z, lineHeight: 1.12, letterSpacing: '-.032em', wordSpacing: '.05em', whiteSpace: 'pre', clipPath: `polygon(${[...kanan, ...kiri].join(',')})`}}><span style={{display: 'inline-block', transform: `translateX(${((1 - k) * -0.5).toFixed(3)}em)`}}>{c}</span></div></div>;
};

/* ---------- coretan tangan ---------- */
/** Coretan yang tergambar sendiri dan bergetar pelan seperti gambar tangan. x, y = tengah (panah: ekor). */
export const Coret: React.FC<{j: 'hati' | 'lingkar' | 'oval' | 'ombak' | 'garis' | 'panah' | 'percik' | 'gelembung' | 'silang'; at: number; out?: number; x: number; y: number; s?: number; h?: number; r?: number; col?: string; tebal?: number; d?: number}> = ({j, at, out = 1e9, x, y, s = 200, h, r = 0, col = WHITE, tebal = 11, d = 0.45}) => {
  const t = useT(); if (t < at || t >= out + 0.3) return null;
  const f = Math.floor(t * 8) % 4, hps = pergi(t, out, 0.3), g = (i: number) => (random(`${j}${x}${i}${f}`) - 0.5) * s * 0.022, k = p(t, at, at + d, SOFT), H = h ?? s * (j === 'oval' ? 0.5 : 1);
  const ring = (cx: number, cy: number, a: number, b: number, q = 0) => Array.from({length: 19}).map((_, i) => { const u = (i / 18) * 6.6 - 1.7; return [cx + Math.cos(u) * (a + g(i + q)) + (i > 16 ? a * 0.03 : 0), cy + Math.sin(u) * (b + g(i + q + 30))]; }).reduce((d, m, i, L) => { if (!i) return `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; const n = L[i + 1]; return d + (n ? `Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${((m[0] + n[0]) / 2).toFixed(1)} ${((m[1] + n[1]) / 2).toFixed(1)}` : `L${m[0].toFixed(1)} ${m[1].toFixed(1)}`); }, '');
  const D: Record<string, string[]> = {
    hati: [`M0 ${s * 0.42} C${-s * 0.2 + g(1)} ${s * 0.2} ${-s * 0.56 + g(2)} ${-s * 0.02} ${-s * 0.48} ${-s * 0.26 + g(3)} C${-s * 0.4} ${-s * 0.5} ${-s * 0.1} ${-s * 0.48 + g(4)} 0 ${-s * 0.2} C${s * 0.1} ${-s * 0.48 + g(5)} ${s * 0.4} ${-s * 0.5} ${s * 0.48 + g(6)} ${-s * 0.26} C${s * 0.56 + g(7)} ${-s * 0.02} ${s * 0.2} ${s * 0.2 + g(8)} 0 ${s * 0.42}`],
    lingkar: [ring(0, 0, s / 2, H / 2)], oval: [ring(0, 0, s / 2, H / 2), ring(0, 0, s / 2.08, H / 1.9, 60)],
    ombak: ['M' + Array.from({length: 25}).map((_, i) => `${(-s / 2 + (i / 24) * s).toFixed(1)} ${(Math.sin(i * 1.05) * s * 0.025 + g(i)).toFixed(1)}`).join('L')],
    garis: [`M${-s / 2} ${g(1)} Q0 ${-s * 0.035 + g(2)} ${s / 2} ${g(3)}`],
    panah: [`M0 0 C${s * 0.1} ${-s * 0.45} ${s * 0.6} ${-s * 0.6} ${s} ${-s * 0.2}`, `M${s * 0.8} ${-s * 0.37} L${s} ${-s * 0.2} L${s * 0.95} ${-s * 0.46}`],
    percik: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const u = (i * Math.PI) / 4; return `M${Math.cos(u) * s * 0.12} ${Math.sin(u) * s * 0.12}L${Math.cos(u) * s * 0.5} ${Math.sin(u) * s * 0.5}`; }),
    gelembung: [ring(0, 0, s * 0.24, s * 0.24), ring(s * 0.42, -s * 0.24, s * 0.15, s * 0.15, 9), ring(s * 0.64, -s * 0.44, s * 0.07, s * 0.07, 20)],
    silang: [`M${-s / 2} ${-s / 2}L${s / 2} ${s / 2}`, `M${s / 2} ${-s / 2}L${-s / 2} ${s / 2}`],
  };
  return <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', width: 1, height: 1}}><g transform={`rotate(${r})`} fill="none" stroke={col} strokeWidth={tebal} strokeLinecap="round" strokeLinejoin="round">{D[j].flatMap((q, i) => [0, 1].map((n) => <path key={`${i}${n}`} d={q} pathLength={1} strokeWidth={n ? tebal * 0.5 : tebal} transform={n ? `translate(${tebal * 0.3} ${tebal * 0.24}) rotate(.5)` : undefined} strokeDasharray="1 1" strokeDashoffset={1 - p(k, (i / D[j].length) * 0.5, (i / D[j].length) * 0.5 + 0.5, LIN) - hps} opacity={k > 0.01 ? 1 : 0} />))}</g></svg>;
};

/* ---------- transisi ---------- */
/** BUKAN gaya baku; pakai hanya kalau diminta. Blok glitch: beberapa persegi menegatifkan gambar di sekitar sambungan. Taruh paling akhir di Kanvas. seed mengubah susunannya. */
export const Blok: React.FC<{at: number; len?: number; seed?: string}> = ({at, len = 0.34, seed = ''}) => {
  const t = useT(); if (t < at - 0.07 || t > at + len) return null; const g = (i: number, a: number) => (seed ? (random(`${seed}${at}${i}`) - 0.5) * a : 0), balik = seed && random(`${seed}${at}`) > 0.5;
  const B = [[0, 0, 0.25, 0.12, -0.07, len * 0.8], [0.36, 0.21, 0.64, 0.115, -0.034, len], [0, 0.435, 0.36, 0.115, 0, len * 0.9], [0, 0.75, 0.96, 0.05, 0.1, len], [0.64, 0.962, 0.36, 0.028, 0.067, len * 0.85]];
  return <>{B.map(([x, y, w, h, a, z], i) => t < at + a || t > at + z ? null : <div key={i} style={{position: 'absolute', left: (balik ? 1 - x - w : x) * VW, top: (y + (i ? g(i, 0.1) : 0)) * VH, width: w * VW, height: h * VH, backdropFilter: 'invert(1) hue-rotate(150deg) brightness(1.25)', WebkitBackdropFilter: 'invert(1) hue-rotate(150deg) brightness(1.25)'}} />)}</>;
};
/** Adegan baru terbuka lewat titik-titik cetak (halftone) yang membesar dari (x, y). Bungkus adegan MASUK; adegan lama harus masih tampil di bawahnya sampai at + len. */
export const Raster: React.FC<{at: number; len?: number; x?: number; y?: number; sel?: number; id: string; children: React.ReactNode}> = ({at, len = 0.42, x = VW / 2, y = VH * 0.62, sel = 34, id, children}) => {
  const t = useT(), k = p(t, at, at + len, SOFT); if (t < at) return null; if (k >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const M = Math.hypot(Math.max(x, VW - x), Math.max(y, VH - y)), band = 420, R = k * (M + band); let d = '';
  for (let j = 0; j * sel < VH + sel; j++) for (let i = 0; i * sel < VW + sel; i++) { const px = (i + (j % 2) * 0.5) * sel, py = j * sel, q = Math.min(1, (R - Math.hypot(px - x, py - y)) / band); if (q <= 0.03) continue; const r = q * sel * 0.8; d += `M${(px - r).toFixed(1)} ${py}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(r * 2).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-r * 2).toFixed(1)} 0`; }
  return <div data-geser="1" style={{position: 'absolute', inset: 0}}><svg width="0" height="0" style={{position: 'absolute'}}><clipPath id={id}><path d={d || 'M0 0'} /></clipPath></svg><AbsoluteFill style={{clipPath: `url(#${id})`}}>{children}</AbsoluteFill></div>;
};
/** Batang mengilap menyapu miring dan meninggalkan adegan baru. Bungkus adegan MASUK; adegan lama tampil di bawahnya sampai at + len. */
export const Batang: React.FC<{at: number; len?: number; warna?: string; tebal?: number; children: React.ReactNode}> = ({at, len = 0.62, warna = YEL, tebal = 62, children}) => {
  const t = useT(); if (t < at) return null; if (t >= at + len) return <AbsoluteFill>{children}</AbsoluteFill>;
  const u = 0.52, n = [Math.cos(u), Math.sin(u)], D = mix(-tebal, VW * n[0] + VH * n[1] + tebal, p(t, at, at + len, SOFT)), B = [n[0] * D, n[1] * D], q = (a: number, b: number) => `${B[0] - n[1] * a - n[0] * b}px ${B[1] + n[0] * a - n[1] * b}px`;
  return <div data-geser="1" style={{position: 'absolute', inset: 0}}><AbsoluteFill style={{clipPath: `polygon(${q(-4000, 0)}, ${q(4000, 0)}, ${q(4000, 5000)}, ${q(-4000, 5000)})`}}>{children}</AbsoluteFill>
    <div style={{position: 'absolute', left: B[0] - 2500, top: B[1] - tebal / 2, width: 5000, height: tebal, transform: `rotate(${(u * 180) / Math.PI + 90}deg)`, borderRadius: tebal, background: `linear-gradient(180deg, ${gelap(warna, 0.72)} 0%, ${warna} 22%, ${campur(warna, '#ffffff', 0.7)} 34%, ${warna} 50%, ${gelap(warna, 0.55)} 74%, ${campur(warna, '#ffffff', 0.25)} 90%, ${gelap(warna, 0.8)} 100%)`, boxShadow: '0 0 60px rgba(0,0,0,.6)'}} /></div>;
};

/* ---------- latar ---------- */
/** Panggung berlampu sorot dengan coretan dan titik sudut. Pakai sebagai latar grafis penuh, atau sebagai `behind` di Bicara untuk MENGGANTI latar orangnya. tutup = seberapa cepat ia menutup latar asli. */
export const Panggung: React.FC<{a: number; warna?: string; hias?: boolean; bola?: boolean; seed?: string; children?: React.ReactNode}> = ({a, warna = RED, hias = true, bola, seed = 'p', children}) => {
  const t = useT(), o = p(t, a - 0.05, a + 0.22), g = (i: number) => random(`${seed}${i}`);
  return <AbsoluteFill style={{opacity: o}}>
    <AbsoluteFill style={{background: `radial-gradient(90% 70% at ${mix(20, 80, g(1))}% ${mix(70, 95, g(2))}%, ${gelap(warna, 0.18)}, ${gelap(warna, 0.6)} 55%, ${gelap(warna, 0.86)} 100%)`}} />
    <div style={{position: 'absolute', left: VW / 2 - 620, top: -60, width: 1240, height: VH * 0.86, filter: 'blur(30px)', opacity: 0.8 + 0.06 * Math.sin(t * 2)}}><div style={{width: '100%', height: '100%', clipPath: 'polygon(44% 0, 56% 0, 96% 100%, 4% 100%)', background: `linear-gradient(180deg, ${hex(campur(warna, '#ffffff', 0.62), 0.85)}, ${hex(warna, 0.32)} 45%, ${hex(warna, 0)} 100%)`}} /></div>
    {bola ? <Bola x={VW / 2} y={VH * 0.4} r={VW * 0.44} warna={warna} /> : null}
    {hias ? <>
      <Coret j="percik" at={a + 0.1} x={VW * 0.09} y={VH * (0.12 + g(3) * 0.06)} s={62} r={t * 14} tebal={6} /><Coret j="percik" at={a + 0.16} x={VW * 0.9} y={VH * (0.1 + g(4) * 0.05)} s={84} r={-t * 11} tebal={8} />
      <Coret j="gelembung" at={a + 0.22} x={VW * (g(5) > 0.5 ? 0.82 : 0.1)} y={VH * 0.47} s={150} r={(g(6) - 0.5) * 90} />
      {[[0.06, 0.16], [0.94, 0.16], [0.06, 0.44], [0.94, 0.44]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: VW * x - 8, top: VH * y - 8, width: 16, height: 16, background: WHITE, opacity: p(t, a + 0.1 + i * 0.03, a + 0.3 + i * 0.03)}} />)}
    </> : null}{children}</AbsoluteFill>;
};
const BOLA = Array.from({length: 1500}).map((_, i) => { const y = 1 - (i / 1499) * 2, q = Math.sqrt(1 - y * y), f = i * 2.39996, X = Math.cos(f) * q, Z = Math.sin(f) * q; return [X, y, Z, Math.sin(X * 3.1 + 1) + Math.sin(y * 4.2 + Z * 2.3) + Math.sin(Z * 3.7 - X * 2)]; });
/** Bola dunia titik-titik yang berputar (peta khayalan). x, y = tengah. */
export const Bola: React.FC<{x: number; y: number; r: number; warna?: string; titik?: string; laju?: number}> = ({x, y, r, warna = '#2A3A66', titik = WHITE, laju = 0.4}) => {
  const t = useT(), c = Math.cos(t * laju), s = Math.sin(t * laju), lap = ['', '', '', ''];
  BOLA.forEach(([X, Y, Z, n]) => { const a = X * c + Z * s, b = Z * c - X * s, v = Y * 0.94 - b * 0.34, d = b * 0.94 + Y * 0.34; if (d < 0.02) return; const q = r * (n > 0.35 ? 0.0135 : 0.0048) * (0.45 + 0.55 * d), px = a * r, py = v * r; lap[Math.min(3, Math.floor(d * 4))] += `M${(px - q).toFixed(1)} ${py.toFixed(1)}a${q.toFixed(1)} ${q.toFixed(1)} 0 1 0 ${(q * 2).toFixed(1)} 0a${q.toFixed(1)} ${q.toFixed(1)} 0 1 0 ${(-q * 2).toFixed(1)} 0`; });
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2}}><div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle at 34% 26%, ${campur(warna, '#ffffff', 0.22)}, ${gelap(warna, 0.55)} 48%, ${gelap(warna, 0.9)} 100%)`, boxShadow: `0 0 90px ${hex(warna, 0.7)}, inset 0 0 70px ${hex(campur(warna, '#ffffff', 0.5), 0.5)}`}} />
    <svg viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{position: 'absolute', inset: 0}} fill={titik}>{lap.map((d, i) => <path key={i} d={d || 'M0 0'} opacity={0.22 + i * 0.22} />)}</svg></div>;
};

/* ---------- adegan ---------- */
export type Kertas = 'krem' | 'gelap' | 'kraft' | 'kotak' | 'koran' | 'warna' | 'titik';
export type Bentuk = 'kotak' | 'lingkaran' | 'sobek' | 'lengkung' | 'belah' | 'garis' | 'kuas';
export const GAYA = {kertas: ((P as any).gaya?.kertas ?? 'krem') as Kertas, bentuk: ((P as any).gaya?.bentuk ?? 'kotak') as Bentuk};
export const KERTAS: Record<Kertas, {bg: string; teks: string}> = {krem: {bg: '#EDEAE4', teks: '#141210'}, gelap: {bg: '#16151A', teks: '#FFFAF2'}, kraft: {bg: '#C9A67A', teks: '#1E140A'}, kotak: {bg: '#F3F5F7', teks: '#12151C'}, koran: {bg: '#DEDACF', teks: '#141210'}, warna: {bg: '', teks: '#141210'}, titik: {bg: '', teks: '#141210'}};
/** Alas kolase. Pilihan bawaan diambil dari "gaya" di project.json supaya satu video konsisten dan tiap video berbeda. */
export const AlasKertas: React.FC<{jenis?: Kertas; warna?: string}> = ({jenis = GAYA.kertas, warna = RED}) => {
  const bg = jenis === 'warna' || jenis === 'titik' ? campur(warna, '#FFFFFF', 0.72) : KERTAS[jenis].bg, g = jenis === 'gelap' ? '255,250,240' : '90,80,60';
  return <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: jenis === 'gelap' ? `radial-gradient(90% 60% at 50% 30%, ${hex(warna, 0.28)}, rgba(0,0,0,0) 70%)` : 'radial-gradient(120% 90% at 30% 10%, rgba(255,255,255,.75), rgba(255,255,255,0) 60%), radial-gradient(90% 60% at 90% 100%, rgba(70,60,45,.25), rgba(0,0,0,0))'}} />
    {jenis === 'titik' ? <AbsoluteFill style={{backgroundImage: `radial-gradient(circle, ${hex(warna, 0.3)} 6px, transparent 7px)`, backgroundSize: '56px 56px'}} /> : null}
    {jenis === 'kotak' ? <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(60,90,150,.16) 2px, transparent 2px), linear-gradient(90deg, rgba(60,90,150,.16) 2px, transparent 2px)', backgroundSize: '72px 72px'}} /> : null}
    {jenis === 'koran' ? <AbsoluteFill style={{columnCount: 4, columnGap: 26, padding: 34, fontFamily: 'IS', fontSize: 21, lineHeight: 1.25, color: 'rgba(30,26,20,.15)'}}>{Array.from({length: 190}).map((_, i) => <div key={i} style={{height: 13, marginBottom: 13, width: `${72 + random(`kr${i}`) * 28}%`, background: 'rgba(30,26,20,.10)'}} />)}</AbsoluteFill> : null}
    <AbsoluteFill style={{backgroundImage: `repeating-linear-gradient(91deg, rgba(${g},.03) 0 2px, transparent 2px 7px), repeating-linear-gradient(2deg, rgba(${g},.024) 0 1px, transparent 1px 5px)`}} />
  </AbsoluteFill>;
};
const sobek = (id: string) => { const n = 26, a: string[] = []; for (let i = 0; i <= n; i++) a.push(`${(i / n) * 100}% ${random(`${id}a${i}`) * 3.4}%`); for (let i = 0; i <= n; i++) a.push(`${100 - random(`${id}b${i}`) * 2.6}% ${(i / n) * 100}%`); for (let i = n; i >= 0; i--) a.push(`${(i / n) * 100}% ${100 - random(`${id}c${i}`) * 3.4}%`); for (let i = n; i >= 0; i--) a.push(`${random(`${id}d${i}`) * 2.6}% ${(i / n) * 100}%`); return `polygon(${a.join(',')})`; };
/** Bidang warna di belakang potongan foto, mengisi kotak induknya. */
export const Bidang: React.FC<{bentuk?: Bentuk; warna?: string}> = ({bentuk = GAYA.bentuk, warna = RED}) => {
  const isi = `linear-gradient(170deg, ${campur(warna, '#ffffff', 0.08)}, ${gelap(warna, 0.14)})`, b: React.CSSProperties = {position: 'absolute', inset: 0, background: isi};
  return <div style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 24px 24px rgba(0,0,0,.2))'}}>{
    bentuk === 'lingkaran' ? <div style={{...b, inset: 'auto', left: '50%', top: '50%', width: '118%', aspectRatio: '1', transform: 'translate(-50%,-50%)', borderRadius: '50%'}} />
    : bentuk === 'sobek' ? <><div style={{...b, inset: -14, background: '#FBFAF6', clipPath: sobek('luar')}} /><div style={{...b, clipPath: sobek('dalam')}} /></>
    : bentuk === 'lengkung' ? <div style={{...b, borderRadius: '500px 500px 0 0'}} />
    : bentuk === 'belah' ? <div style={{...b, inset: '-12% -40%', clipPath: 'polygon(0 24%, 100% 0, 100% 78%, 0 100%)'}} />
    : bentuk === 'garis' ? <div style={{...b, background: `repeating-linear-gradient(115deg, ${warna} 0 54px, ${campur(warna, '#ffffff', 0.24)} 54px 108px)`}} />
    : bentuk === 'kuas' ? <>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{...b, inset: 'auto', left: `${-9 + random(`ks${i}`) * 9}%`, top: `${i * 19.5}%`, width: `${104 + random(`kw${i}`) * 12}%`, height: '25%', borderRadius: '30px 90px 40px 110px / 60px 40px 80px 50px', transform: `rotate(${(random(`kr${i}`) - 0.5) * 3}deg)`, background: warna}} />)}</>
    : <div style={b} />}</div>;
};
/** warna tulisan yang terbaca di atas bidang warna */
export const tinta = (bg: string) => { const L = (c: string) => { const n = parseInt(c.slice(1), 16), f = (v: number) => (v /= 255) <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); }; const d = gelap(bg, 0.86), k = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); return k(L(bg), L(d)) >= k(L(bg), 0.96) * 1.08 ? d : '#FFFAF2'; };
/** Lima susunan kolase. Angka = porsi kanvas. bidang = bidang warna, benda = tempat potongan foto utama, label = pojok kiri tiap Selotip (garis dasar).
 *  poster: bidang di tengah, judul di dalamnya. sudut: bidang keluar dari pojok kanan atas, judul besar di kiri bawah. belah: paruh bawah berwarna bertepi sobek, benda di garis batasnya.
 *  tumpuk: tiga lembar kertas bertumpuk, judul di bawahnya. penuh: seluruh layar berwarna, judul raksasa di belakang benda (untuk puncak). */
export type Susunan = 'poster' | 'sudut' | 'belah' | 'tumpuk' | 'penuh';
type Kotak4 = [number, number, number, number];
type Tata = Record<Susunan, {bidang: Kotak4; r: number; dari: [number, number]; atas: [number, number, 'l' | 'c']; judul: [number, number, number, number, 'l' | 'c']; benda: Kotak4; label: [number, number][]}>;
const TEGAK: Tata = {
  poster: {bidang: [0.13, 0.2, 0.74, 0.52], r: -2.5, dari: [0, 1], atas: [0.5, 0.155, 'c'], judul: [0.5, 0.335, 0.66, 290, 'c'], benda: [0.5, 0.57, 0.86, 0.44], label: [[0.055, 0.8], [0.14, 0.88]]},
  sudut: {bidang: [0.3, -0.06, 0.82, 0.62], r: -5, dari: [1, -0.3], atas: [0.07, 0.655, 'l'], judul: [0.07, 0.75, 0.86, 270, 'l'], benda: [0.54, 0.318, 0.84, 0.44], label: [[0.07, 0.835], [0.13, 0.905]]},
  belah: {bidang: [-0.06, 0.47, 1.12, 0.62], r: -2, dari: [0, 1], atas: [0.07, 0.13, 'l'], judul: [0.07, 0.235, 0.86, 280, 'l'], benda: [0.5, 0.52, 0.9, 0.5], label: [[0.055, 0.83], [0.14, 0.905]]},
  tumpuk: {bidang: [0.13, 0.08, 0.74, 0.5], r: -4, dari: [-1, 0.2], atas: [0.5, 0.655, 'c'], judul: [0.5, 0.755, 0.86, 280, 'c'], benda: [0.5, 0.33, 0.82, 0.5], label: [[0.09, 0.84], [0.2, 0.91]]},
  penuh: {bidang: [0, 0, 1, 1], r: 0, dari: [0, 0], atas: [0.07, 0.1, 'l'], judul: [0.5, 0.275, 0.9, 400, 'c'], benda: [0.5, 0.63, 1, 0.62], label: [[0.055, 0.82], [0.14, 0.9]]},
};
/** kanvas mendatar: benda di satu sisi, tulisan di sisi lain */
const DATAR: Tata = {
  poster: {bidang: [0.5, 0.1, 0.42, 0.8], r: -2.5, dari: [0, 1], atas: [0.06, 0.28, 'l'], judul: [0.06, 0.5, 0.42, 250, 'l'], benda: [0.71, 0.5, 0.46, 0.84], label: [[0.06, 0.7], [0.1, 0.85]]},
  sudut: {bidang: [-0.06, -0.12, 0.52, 0.94], r: -5, dari: [-1, -0.3], atas: [0.52, 0.34, 'l'], judul: [0.52, 0.56, 0.42, 250, 'l'], benda: [0.26, 0.45, 0.46, 0.8], label: [[0.52, 0.76], [0.57, 0.9]]},
  belah: {bidang: [-0.05, 0.5, 1.1, 0.7], r: -1.5, dari: [0, 1], atas: [0.06, 0.18, 'l'], judul: [0.06, 0.4, 0.44, 250, 'l'], benda: [0.74, 0.52, 0.44, 0.88], label: [[0.06, 0.72], [0.1, 0.87]]},
  tumpuk: {bidang: [0.56, 0.1, 0.34, 0.78], r: -4, dari: [1, 0.2], atas: [0.07, 0.34, 'l'], judul: [0.07, 0.57, 0.44, 250, 'l'], benda: [0.73, 0.49, 0.38, 0.84], label: [[0.07, 0.77], [0.11, 0.9]]},
  penuh: {bidang: [0, 0, 1, 1], r: 0, dari: [0, 0], atas: [0.06, 0.13, 'l'], judul: [0.5, 0.56, 0.92, 440, 'c'], benda: [0.5, 0.56, 0.6, 0.88], label: [[0.06, 0.84], [0.6, 0.93]]},
};
const MENDATAR = VW > VH, TATA = MENDATAR ? DATAR : TEGAK;
/** Kolase kertas berlapis: bidang, judul, orang, dan label bergeser dengan kecepatan berbeda saat kamera merayap. Ganti `susunan` tiap kolase.
 *  orang = potongan dari footage sendiri; gambar = file PNG tembus di media/gambar; tengah = <Potongan> (tanpa x, y, w ia duduk di tempat benda utama). */
export const Kolase: React.FC<{a: number; b: number; susunan?: Susunan; judul?: Bag; atas?: Bag; label?: (Bag & {x?: number; y?: number; r?: number; bg?: string; col?: string; z?: number})[]; orang?: {cam: Cam; clip?: string; t0?: number}; gambar?: string; warna?: string; tengah?: React.ReactNode; kertas?: Kertas; bentuk?: Bentuk; children?: React.ReactNode}> = ({a, b, susunan = 'poster', judul, atas, label = [], orang, gambar, warna = RED, tengah, kertas = GAYA.kertas, bentuk = GAYA.bentuk, children}) => {
  const t = useT(), S = TATA[susunan], U = MENDATAR ? VW : Math.min(VW, VH * 0.72), penuh = susunan === 'penuh', belah = susunan === 'belah', arah = random(`ar${a}`) > 0.5 ? 1 : -1, i = masuk(t, a);
  const [bx, by, bw, bh] = [S.bidang[0] * VW, S.bidang[1] * VH, S.bidang[2] * VW, S.bidang[3] * VH], jauh = (s: number, at: number, dx: number, dy: number) => ({x: (1 - masuk(s, at)) * dx * (VW + 80), y: (1 - masuk(s, at)) * dy * (VH - Math.max(0, by) + 120)});
  const fb = (s: number) => jauh(s, a, S.dari[0], S.dari[1]), fo = (s: number) => ({x: 0, y: (1 - masuk(s, a + 0.05)) * VH * 0.82}), lembar = (n: number) => (s: number) => jauh(s, a + n * 0.07, n % 2 ? 1 : -1, 0.35);
  const teks = penuh ? tinta(warna) : KERTAS[kertas].teks, [jx, jy, jw, jm, ja] = S.judul, zj = judul ? Math.min(jm, (300 * jw * VW) / lebar(judul.c, 300, 'sans', 900, -0.036)) : 0, diBidang = susunan === 'poster' && !MENDATAR;
  const tulis = (o: number, y: number, at = judul?.at ?? 0) => judul && t > at - 0.1 ? <div style={{position: 'absolute', ...(ja === 'c' ? {left: jx * VW - 1500, width: 3000, textAlign: 'center'} : {left: jx * VW}), top: y - zj * 0.86, fontFamily: 'IT', fontWeight: 900, fontSize: zj, lineHeight: 1, letterSpacing: '-.036em', whiteSpace: 'pre', color: diBidang ? tinta(warna) : teks, opacity: o}}><Naik c={judul.c} at={at} huruf d={0.5} /></div> : null;
  const kertasLagi = (n: number, r: number, bg: string) => { const f = lembar(n), q = f(t); return <div style={{position: 'absolute', inset: 0, transform: `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`}}><Laju {...cepat(f, t)}><div style={{position: 'absolute', left: bx, top: by, width: bw, height: bh, background: `linear-gradient(160deg, ${bg}, ${campur(bg, '#6B5F49', 0.12)})`, clipPath: sobek(`lb${a}${n}`), transform: `rotate(${(r + ayun(t, a + 0.1 + n * 0.07, 1)).toFixed(3)}deg)`}} /></Laju></div>; };
  return <AbsoluteFill style={{overflow: 'hidden'}}>{penuh ? <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 38%, ${campur(warna, '#ffffff', 0.16)}, ${warna} 60%, ${gelap(warna, 0.22)})`}} /> : <AlasKertas jenis={kertas} warna={warna} />}
    {penuh ? null : <Lapis z={0} a={a} b={b} arah={arah}>{susunan === 'tumpuk' ? <>{kertasLagi(1, 6.5, '#FBFAF6')}{kertasLagi(2, 1.5, campur(warna, '#ffffff', 0.72))}</> : null}
      <div style={{position: 'absolute', inset: 0, transform: `translate(${fb(t).x.toFixed(2)}px,${fb(t).y.toFixed(2)}px)`}}><Laju {...cepat(fb, t)}>
        <div style={{position: 'absolute', left: bx, top: by, width: bw, height: bh, transform: `rotate(${(mix(S.r + 9, S.r, i) + ayun(t, a + 0.1, 0.8)).toFixed(3)}deg)`}}><Bidang bentuk={belah ? 'sobek' : susunan === 'sudut' && bentuk === 'belah' ? 'kotak' : bentuk} warna={warna} /></div></Laju></div></Lapis>}
    {judul ? <Lapis z={penuh ? 0 : 1} a={a} b={b} arah={arah}><div style={{position: 'absolute', inset: 0, transform: diBidang ? `rotate(${S.r}deg)` : undefined, transformOrigin: `${jx * VW}px ${jy * VH}px`}}>{penuh ? [3, 2, 1].map((n) => <React.Fragment key={n}>{tulis([0, 0.16, 0.1, 0.06][n], jy * VH + n * zj * 0.9, judul.at + n * 0.06)}</React.Fragment>) : null}{tulis(1, jy * VH)}</div></Lapis> : null}
    {orang || gambar ? <Lapis z={1} a={a} b={b} arah={arah}><div style={{position: 'absolute', inset: 0, transform: `translateY(${fo(t).y.toFixed(2)}px)`}}><Laju {...cepat(fo, t)}><div style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 0 1px #fff) drop-shadow(0 22px 26px rgba(0,0,0,.38))'}}>
      {orang ? <Stage cam={orang.cam} clip={orang.clip} t0={orang.t0} plate={false} cut shadow={0} filter="grayscale(1) contrast(1.12) brightness(1.14)" /> : null}
      {gambar ? <Img src={foto(gambar)} style={{position: 'absolute', left: VW * 0.1, bottom: 0, width: VW * 0.8, height: VH * 0.62, objectFit: 'contain', objectPosition: '50% 100%', filter: 'grayscale(1)'}} /> : null}
    </div></Laju></div></Lapis> : null}
    {tengah ? <Lapis z={1} a={a} b={b} arah={arah}><Tempat.Provider value={{x: S.benda[0] * VW, y: S.benda[1] * VH, w: S.benda[2] * U, h: S.benda[3] * VH}}>{tengah}</Tempat.Provider></Lapis> : null}
    <Lapis z={2} a={a} b={b} arah={arah}>
      {atas ? <Kata c={atas.c} at={atas.at} x={S.atas[0] * VW} y={diBidang || !judul ? S.atas[1] * VH : Math.min(S.atas[1] * VH, jy * VH - zj * 0.8 - 34)} al={S.atas[2]} maks={VW * (MENDATAR ? 0.42 : 0.86)} z={MENDATAR ? 76 : 96} k="serif" warna={penuh ? teks : warna} akhir={teks} /> : null}
      {label.map((q, j) => <Selotip key={j} c={q.c} at={q.at} x={q.x ?? (S.label[j]?.[0] ?? 0.08) * VW} y={q.y ?? (S.label[j]?.[1] ?? 0.9) * VH} r={q.r ?? (j % 2 ? 1.5 : -2.5)} z={q.z ?? (MENDATAR ? 96 : 128)} bg={q.bg} col={q.col} />)}
      {children}</Lapis>
  </AbsoluteFill>;
};
/** Gambar/footage satu layar penuh yang mengecil menjadi bingkai di atas kertas putih. isi = gambar latarnya, children = teks di atasnya. */
export const Bingkai: React.FC<{a: number; b: number; mulai?: number; isi: React.ReactNode; bg?: string; akhir?: number; children?: React.ReactNode}> = ({a, b, mulai = a + 0.15, isi, bg = '#F4F3F1', akhir = 0.78, children}) => {
  const t = useT(), s = mix(1, akhir, p(t, mulai, mulai + 0.75, IO)) - 0.03 * p(t, mulai + 0.6, b, LIN);
  return <AbsoluteFill style={{background: bg}}><div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, overflow: 'hidden', boxShadow: '0 60px 130px rgba(0,0,0,.5), 0 8px 24px rgba(0,0,0,.35)'}}><div style={{position: 'absolute', inset: 0, transform: `scale(${mix(1.16, 1, p(t, a, b, SOFT))})`}}>{isi}</div><Vig o={0.45} b={0.3} /></div>{children}</AbsoluteFill>;
};
/** Meja gelap dilihat dari atas: cahaya jendela dan bayangan daun. Latar untuk definisi, kartu, dan jendela. */
export const LatarMeja: React.FC<{warna?: string; seed?: string}> = ({warna = '#24322F', seed = 'm'}) => {
  const t = useT(); return <AbsoluteFill style={{background: `linear-gradient(100deg, ${gelap(warna, 0.45)}, ${warna} 30%, ${campur(warna, '#ffffff', 0.13)} 42%, ${warna} 55%, ${gelap(warna, 0.5)} 100%)`, overflow: 'hidden'}}>
    {Array.from({length: 16}).map((_, i) => { const g = (q: string) => random(`${seed}${i}${q}`); return <div key={i} style={{position: 'absolute', left: -90 + g('x') * 190, top: VH * (0.36 + g('y') * 0.4), width: 170, height: 60, filter: `blur(${10 + g('b') * 8}px)`, opacity: 0.3 + g('o') * 0.25, transform: `rotate(${g('r') * 80 - 50 + Math.sin(t * 0.9 + i) * 4}deg)`}}><svg width="170" height="60"><path d="M0 30Q80 -22 170 30Q80 82 0 30Z" fill="#6B7F4C" /></svg></div>; })}
    <div style={{position: 'absolute', right: -120, top: -80, width: 330, height: 300, background: hex(campur(warna, '#ffffff', 0.7), 0.5), filter: 'blur(14px)', transform: `rotate(${8 + Math.sin(t * 0.4)}deg)`}} /><Vig o={0.75} b={0.25} /></AbsoluteFill>;
};
/** Kartu lebar bertumpuk miring dalam perspektif, muncul satu per satu (daftar generasi, pilihan, produk). */
export const KartuMiring: React.FC<{a: number; b: number; isi: {judul: string; sub?: string; at: number; foto?: string; warna?: string}[]; children?: React.ReactNode}> = ({a, b, isi, children}) => {
  const t = useT(), k = p(t, a, b, LIN), n = isi.length, h = Math.min(330, (VH * 0.74 - (n - 1) * 34) / n), top = (VH - n * h - (n - 1) * 34) / 2, W0 = Math.min(VW * 0.86, 1100), P0 = [YEL, '#2D7C95', RED, GRN, '#8A8F98'];
  return <AbsoluteFill><LatarMeja /><div style={{position: 'absolute', inset: 0, perspective: 1500}}><div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${mix(7, 3, k)}deg) rotateY(${mix(-17, -9, k)}deg) rotateZ(${mix(-4.5, -2.5, k)}deg) scale(${mix(1.03, 0.97, k)})`}}>
    {isi.map((q, i) => { if (t < q.at - DULU) return null; const s = masuk(t, q.at), f = (u: number) => ({x: (masuk(u, q.at) - 1) * (VW + 260), y: 0}), c = q.warna ?? P0[i % 5]; return <div key={i} style={{position: 'absolute', left: (VW - W0) / 2, top: top + i * (h + 34), width: W0, height: h, transform: `translate3d(${f(t).x.toFixed(1)}px,0,${((1 - s) * 200).toFixed(1)}px) rotate(${((1 - s) * -5).toFixed(2)}deg)`}}><Laju {...cepat(f, t)} w={W0} h={h}><div data-w={q.judul} data-tag="1" data-z={80} data-bebas="1" style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 14, background: `linear-gradient(105deg, ${gelap(c, 0.5)}, ${gelap(c, 0.12)} 62%, ${campur(c, '#ffffff', 0.2)})`, boxShadow: '0 40px 70px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.3)'}}>
      {q.foto ? <Img src={foto(q.foto)} style={{position: 'absolute', right: 0, top: 0, width: '58%', height: '100%', objectFit: 'cover', WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 34%)', maskImage: 'linear-gradient(90deg,transparent,#000 34%)', transform: `scale(${mix(1.15, 1, s)})`}} /> : <div style={{position: 'absolute', right: 30, bottom: -h * 0.24, fontFamily: 'IS', fontStyle: 'italic', fontSize: h * 1.25, lineHeight: 1, color: hex(WHITE, 0.16)}}>{i + 1}</div>}
      <div style={{position: 'absolute', left: 44, top: 0, bottom: 0, width: q.foto ? '52%' : '80%', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: WHITE, fontFamily: 'IT'}}><div style={{fontWeight: 760, fontSize: Math.min(86, h * 0.29), lineHeight: 1.02, letterSpacing: '-.04em'}}>{q.judul}</div>{q.sub ? <div style={{marginTop: 12, fontWeight: 480, fontSize: 40, letterSpacing: '-.03em', opacity: 0.78}}>{q.sub}</div> : null}</div></div></Laju></div>; })}
  </div></div>{children}</AbsoluteFill>;
};
/** Jendela aplikasi di tengah meja; kamera mundur dan benda-benda berdatangan mengelilinginya. sebar = detik kamera mundur. */
export const Meja: React.FC<{a: number; b: number; sebar: number; judul?: string; geser?: number; isi: React.ReactNode; benda: {j: 'polaroid' | 'folder' | 'catatan' | 'pesan' | 'benda'; teks?: string; sub?: string; foto?: string}[]; children?: React.ReactNode}> = ({a, b, sebar, judul = '', geser = 0, isi, benda, children}) => {
  const t = useT(), fj = (u: number) => ({x: 0, y: (1 - masuk(u, a)) * (VH * 0.5 + 420)}), i = masuk(t, a), k = p(t, sebar - 0.15, sebar + 0.85, IO), s = mix(1.42, 0.98, k) + 0.05 * p(t, a, b, LIN), tegak = VH > VW, [w, h] = tegak ? [500, 640] : [620, 400];
  const L = !tegak ? [[-455, -215], [440, -265], [465, 40], [-470, 120], [-215, 325], [250, 320], [70, -345], [-210, -345], [480, 320]] : [[-385, -520], [300, -560], [365, -330], [-375, -250], [-365, 180], [365, 60], [-300, 520], [330, 480], [20, 610], [-20, -640]];
  const benda1 = (q: (typeof benda)[0]) => q.j === 'benda' ? <Img src={foto(q.foto!)} style={{width: 270, height: 270, objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 24px 22px rgba(0,0,0,.45))'}} /> : q.j === 'folder' ? <div style={{width: 250, height: 190, position: 'relative', filter: 'drop-shadow(0 22px 26px rgba(0,0,0,.42))'}}><div style={{position: 'absolute', left: 10, top: 0, width: 104, height: 50, borderRadius: '10px 16px 0 0', background: '#B98F58'}} /><div style={{position: 'absolute', left: 4, right: 4, top: 20, bottom: 6, borderRadius: 6, background: '#BE945C'}} />{[0, 1].map((m) => <div key={m} style={{position: 'absolute', left: 16 + m * 8, right: 20 - m * 6, top: 12 + m * 8, height: 70, background: m ? '#FBF8F0' : '#EFEADD', transform: `rotate(${m ? 1.2 : -1.6}deg)`}} />)}<div style={{position: 'absolute', left: 0, right: 0, top: 40, bottom: 0, borderRadius: 7, background: 'linear-gradient(172deg,#E3C08A,#CFA56B 70%,#C1965B)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,.4)'}} />{q.teks ? <div style={{position: 'absolute', left: 24, right: 24, top: 78, padding: '10px 8px', background: '#FBF8F0', textAlign: 'center', fontFamily: 'IS', fontStyle: 'italic', fontSize: 34, lineHeight: 1, color: '#2A2320', whiteSpace: 'nowrap', overflow: 'hidden'}}>{q.teks}</div> : null}</div>
    : q.j === 'polaroid' ? <div style={{position: 'relative', width: 190, padding: '12px 12px 44px', background: '#F6F3EC', boxSizing: 'border-box'}}>{q.foto ? <Img src={foto(q.foto)} style={{width: 166, height: 180, objectFit: 'cover', display: 'block'}} /> : <div style={{width: 166, height: 180, background: `linear-gradient(150deg, ${campur(YEL, INK, 0.35)}, ${INK})`, display: 'grid', placeItems: 'center', fontFamily: 'IS', fontStyle: 'italic', fontSize: 100, color: hex(WHITE, 0.6)}}>{(q.teks ?? '?')[0]}</div>}{q.foto && q.teks ? <div style={{position: 'absolute', left: 8, right: 8, bottom: 9, textAlign: 'center', fontFamily: 'IS', fontStyle: 'italic', fontSize: 27, lineHeight: 1, color: '#2A2320'}}>{q.teks}</div> : null}</div>
    : q.j === 'pesan' ? <div style={{width: 340, padding: '18px 24px', borderRadius: 26, background: 'rgba(250,250,248,.95)', color: '#16181A', fontFamily: 'IT', boxSizing: 'border-box'}}><div style={{fontWeight: 700, fontSize: 32, letterSpacing: '-.04em'}}>{q.teks}</div><div style={{fontWeight: 460, fontSize: 27, letterSpacing: '-.03em', opacity: 0.66}}>{q.sub}</div></div>
    : <div style={{width: 220, minHeight: 190, padding: '30px 22px 22px', background: `linear-gradient(178deg, ${gelap(YEL, 0.1)} 0 20px, ${YEL} 26px, ${campur(YEL, '#ffffff', 0.16)})`, borderRadius: '2px 2px 30px 2px / 2px 2px 10px 2px', color: '#1B1712', fontFamily: 'IS', fontStyle: 'italic', fontSize: 46, lineHeight: 1.05, boxSizing: 'border-box'}}>{q.teks}</div>;
  return <AbsoluteFill><LatarMeja /><div style={{position: 'absolute', inset: 0, perspective: 1600}}><div style={{position: 'absolute', left: tegak ? VW / 2 : VW * 0.66, top: VH / 2 + geser, transformStyle: 'preserve-3d', transform: `rotateX(${mix(10, 4, k)}deg) rotateZ(${mix(-3, 1.2, p(t, a, b, SOFT))}deg) scale(${s})`}}>
    {benda.slice(0, L.length).map((q, n) => { const at = sebar + 0.3 + n * 0.06, [x, y] = L[n], jr = 900 / Math.hypot(x, y); if (t < at - DULU) return null; const e = masuk(t, at, 0.8), fm = (u: number) => { const z = (1 - masuk(u, at, 0.8)) * jr; return {x: x * z, y: y * z}; }; return <div key={n} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translate3d(${fm(t).x.toFixed(1)}px,${fm(t).y.toFixed(1)}px,${60 + (n % 3) * 50}px) rotate(${((random(`bd${n}`) - 0.5) * 22 + (1 - e) * 30 + ayun(t, at + 0.15, 1.5)).toFixed(2)}deg)`, boxShadow: q.j === 'folder' || q.j === 'benda' ? undefined : '0 26px 44px rgba(0,0,0,.42)', borderRadius: q.j === 'pesan' ? 26 : 2}}>{benda1(q)}</div>; })}
    <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: 16, overflow: 'hidden', background: '#111', transform: `translateY(${fj(t).y.toFixed(1)}px) rotate(${((1 - i) * 9).toFixed(2)}deg) translateZ(${((1 - i) * 120).toFixed(1)}px)`, boxShadow: '0 50px 90px rgba(0,0,0,.6)'}}><div style={{height: 46, background: '#EDECEA', display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 16, fontFamily: 'IT', fontWeight: 560, fontSize: 22, color: '#555', letterSpacing: '-.02em'}}>{['#F2564B', '#F5BD3E', '#4FC14F'].map((c) => <div key={c} style={{width: 13, height: 13, borderRadius: 7, background: c}} />)}<span style={{marginLeft: 12}}>{judul}</span></div><div style={{position: 'absolute', left: 0, right: 0, top: 46, bottom: 0, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: (h - 46 - (VH * w) / VW) / 2, width: VW, height: VH, transform: `scale(${w / VW})`, transformOrigin: '0 0'}}>{isi}</div></div></div>
  </div></div>{children}</AbsoluteFill>;
};
// siluet orang berdiri, tinggi 180, kaki di y = 0
const ORANG = [
  'M0 -180C8 -180 13 -174 13 -165C13 -158 10 -152 6 -149L7 -143C16 -140 23 -137 25 -128C28 -112 29 -96 30 -80C31 -75 25 -74 24 -79L19 -110L18 -88C19 -60 17 -30 16 -4L20 1L6 1L5 -5L1 -74L-3 -5L-3 1L-18 1L-14 -4C-16 -30 -19 -60 -18 -88L-19 -110L-24 -79C-25 -74 -31 -75 -30 -80C-29 -96 -28 -112 -25 -128C-23 -137 -16 -140 -7 -143L-6 -149C-10 -152 -13 -158 -13 -165C-13 -174 -8 -180 0 -180Z',
  'M1 -180C10 -180 14 -173 14 -164C15 -154 16 -146 13 -141C20 -138 24 -132 24 -124L22 -98L8 -90L18 -94C22 -72 26 -52 27 -38L13 -36L12 -4L17 1L5 1L3 -34L-3 -34L-5 1L-17 1L-12 -4L-13 -36L-26 -38C-25 -56 -20 -76 -17 -94L-24 -82C-28 -92 -29 -110 -26 -124C-25 -133 -20 -138 -12 -141C-15 -147 -13 -156 -12 -164C-12 -174 -7 -180 1 -180Z',
];
/** Kerumunan siluet dalam ruang 3D, satu orang berwarna beda (minoritas, perbandingan, pembeda). Kamera bergeser menyusuri mereka. */
export const Kerumunan: React.FC<{a: number; b: number; warna?: string; langit?: [string, string]; jumlah?: number; children?: React.ReactNode}> = ({a, b, warna = RED, langit = ['#3F5E70', '#C3D3DA'], jumlah = 70, children}) => {
  const t = useT(), k = p(t, a, b, SOFT), kx = mix(-1.4, 1.1, k), kz = mix(0, 1.5, k), hor = VH * 0.46, f = VH * 0.5;
  const O = [{x: 0.55, z: 5.2, u: true}, ...Array.from({length: jumlah}).map((_, i) => ({x: (random(`kx${i}`) - 0.5) * 17, z: 3 + Math.pow(random(`kz${i}`), 0.75) * 19, u: false}))].filter((q) => q.u || Math.abs(q.x - 0.55) > 0.75 || q.z > 6.4).sort((m, n) => n.z - m.z);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${langit[0]} 0%, ${langit[1]} 46%, ${campur(langit[1], '#ffffff', 0.25)} 47%, ${campur(langit[0], langit[1], 0.55)} 100%)`}}>
    {O.map((q, i) => { const z = q.z - kz; if (z < 1.1) return null; const s = f / z / 100, x = VW / 2 + ((q.x - kx) * f) / z / 1.05, y = hor + f / z, kab = q.u ? 0 : Math.min(0.82, Math.max(0, (z - 3) / 17)); if (x < -300 || x > VW + 300) return null; const col = q.u ? warna : campur('#0B0E11', langit[1], kab);
      return <svg key={i} style={{position: 'absolute', left: x, top: y, width: 1, height: 1, overflow: 'visible', filter: z < 2.6 ? `blur(${(2.6 - z) * 9}px)` : undefined}}><path d={ORANG[Math.floor(random(`j${q.x}`) * 2)]} transform={`scale(${s} ${-s * 0.8})`} fill={col} opacity={0.13} /><path d={ORANG[Math.floor(random(`j${q.x}`) * 2)]} transform={`scale(${s * (random(`f${q.x}`) > 0.5 ? 1 : -1)} ${s * (0.94 + random(`h${q.x}`) * 0.1)})`} fill={col} /></svg>; })}
    <Vig o={0.35} b={0.45} />{children}</AbsoluteFill>;
};
/** Grafik garis bercahaya atau lilin yang tergambar sendiri. data = angka apa pun; kalau bukan data nyata, sebut ilustrasi. bisa dipakai sebagai `behind`. */
export const Grafik: React.FC<{data: number[]; at: number; len?: number; x?: number; y?: number; w?: number; h?: number; lilin?: boolean; naik?: string; turun?: string}> = ({data, at, len = 1.2, x = 0, y = VH * 0.2, w = VW, h = VH * 0.3, lilin, naik = GRN, turun = RED}) => {
  const t = useT(), k = p(t, at, at + len, SOFT); if (t < at) return null; const lo = Math.min(...data), hi = Math.max(...data), n = data.length - 1, X = (i: number) => (i / n) * w, Y = (v: number) => h - ((v - lo) / (hi - lo || 1)) * h;
  return <svg style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'visible'}}>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={w * k} y1={(h * i) / 4} y2={(h * i) / 4} stroke={WHITE} strokeWidth={2} opacity={0.09} />)}
    {data.slice(1).map((v, i) => { const q = Math.min(1, Math.max(0, k * n - i)); if (q <= 0) return null; const u = data[i], c = v >= u ? naik : turun, y1 = Y(u), y2 = mix(Y(u), Y(v), q); if (lilin) { const l = (w / n) * 0.62, g = Math.max(4, Math.abs(y2 - y1)), s = 10 + random(`l${i}`) * h * 0.06; return <g key={i} fill={c}><rect x={X(i + 0.5) - 1.5} y={Math.min(y1, y2) - s} width={3} height={g + s * 2} /><rect x={X(i + 0.5) - l / 2} y={Math.min(y1, y2)} width={l} height={g} rx={2} /></g>; }
      return <g key={i} stroke={c} strokeLinecap="round"><line x1={X(i)} y1={y1} x2={mix(X(i), X(i + 1), q)} y2={y2} strokeWidth={26} opacity={0.16} /><line x1={X(i)} y1={y1} x2={mix(X(i), X(i + 1), q)} y2={y2} strokeWidth={9} /></g>; })}</svg>;
};
/** Putar urutan 3D hasil tiga/run.mjs. a = detik mulainya (kolom "mulai" di tiga/daftar.json), lama = kolom "lama". e = 'jpg' untuk adegan berlatar penuh, 'webp' untuk benda tembus. */
export const Tiga: React.FC<{id: string; a: number; lama: number; e?: 'jpg' | 'webp'; style?: React.CSSProperties}> = ({id, a, lama, e = 'webp', style}) => {
  const t = useT(), n = Math.min(Math.ceil(lama * 30) + 1, Math.max(1, Math.floor((t - a) * 30 + 0.01) + 1)); if (t < a - 0.02) return null;
  return <Img src={`${HOST}/3d/${id}/${String(n).padStart(4, '0')}.${e}`} style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, objectFit: 'cover', ...style}} />;
};
