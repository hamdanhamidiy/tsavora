/** Foto asli yang bergerak: potongan hitam putih, kartu foto, gunungan kertas. Bahan disiapkan scripts/foto.py ke media/gambar. Panduan: references/foto-asli.md */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {hex, HOST, IN, INK, IO, LIN, mix, p, RED, SOFT, spr, useT, VH, VW} from './kit';
import {Gerak, PerWaktu, Pose} from './mulus';
const G = (s: string) => `${HOST}/gambar/${s}`;
type Dari = 'bawah' | 'atas' | 'kiri' | 'kanan' | 'pop';
/** keluar = arah pergi saat `out`: makin cepat sampai lewat tepi, tidak memudar. 'dekat' = tepi terdekat, 'pudar' = hilang di tempat. */
type Keluar = 'dekat' | 'kiri' | 'kanan' | 'atas' | 'bawah' | 'pudar';
const PERGI = 0.34;
const lempar = (ke: Keluar, x: number, y: number, w: number, h: number): [number, number] => { const a = ke === 'dekat' ? ([['kiri', x], ['kanan', VW - x], ['bawah', VH - y]] as [Keluar, number][]).sort((q, r) => q[1] - r[1])[0][0] : ke; return a === 'kiri' ? [-(x + w), 60] : a === 'kanan' ? [VW - x + w, 60] : a === 'atas' ? [0, -(y + h)] : a === 'bawah' ? [0, VH - y + h] : [0, 0]; };
/** Potongan foto (webp tembus). x, y = titik tengah, w = lebar. dari = arah masuk. pukul = detik ia membesar mendadak. pergi = [detik, dx, dy] bergeser menjauh. miring = [detik, derajat] berayun ke derajat itu. */
export const Potongan: React.FC<{src: string; at: number; out?: number; keluar?: Keluar; x: number; y: number; w: number; r?: number; dari?: Dari; balik?: boolean; pukul?: number; besar?: number; pergi?: [number, number, number]; miring?: [number, number][]; bayang?: boolean; d?: number; poros?: string}> = ({src, at, out = 1e9, keluar = 'dekat', x, y, w, r = 0, dari = 'bawah', balik, pukul, besar = 1.35, pergi, miring = [], bayang = true, d = 0.6, poros = '50% 50%'}) => {
  const now = useT(); if (now < at || now >= out + PERGI) return null;
  const A = {bawah: [0, 1500], atas: [0, -1500], kiri: [-1300, 0], kanan: [1300, 0], pop: [0, 60]}[dari], L = lempar(keluar, x, y, w, w * 1.3);
  const f = (t: number): Pose => { const k = dari === 'pop' ? spr(t, at, 2.2, 9) : p(t, at, at + d), q = 1 - k, o = p(t, out, out + PERGI, IN), g = pergi ? p(t, pergi[0], pergi[0] + 0.6, SOFT) : 0, h = pukul ? p(t, pukul, pukul + 0.3) : 0, m = miring.reduce((a, [s, v], i) => a + (v - (i ? miring[i - 1][1] : 0)) * spr(t, s, 1.5, 4), 0), hidup = Math.max(0, Math.min(1, (t - at) / 0.6));
    const s = (dari === 'pop' ? Math.max(0.001, k) : 1) * mix(1, besar, h) * (1 + 0.022 * Math.max(0, t - at)) * (keluar === 'pudar' ? 1 - o * 0.3 : 1);
    return {x: x + A[0] * q + (pergi?.[1] ?? 0) * g + L[0] * o, y: y + A[1] * q + (pergi?.[2] ?? 0) * g + Math.sin(t * 1.7 + x) * 5 * hidup + L[1] * o, r: r + m + q * (dari === 'kiri' ? -14 : 14) + Math.sin(t * 1.3 + y) * 0.7 * hidup + o * 18 * Math.sign(L[0]), s, o: keluar === 'pudar' ? 1 - o : 1}; };
  return <Gerak f={f} w={w} h={w} poros={poros} oto><Img src={G(src)} style={{display: 'block', width: w, transform: balik ? 'scaleX(-1)' : undefined, filter: bayang ? 'drop-shadow(0 22px 22px rgba(0,0,0,.34))' : undefined}} /></Gerak>;
};
/** Kartu foto bersudut bulat dengan garis warna dan lapisan gelap supaya teks di atasnya terbaca. putar = detik kartu berbalik dan fotonya jadi tercermin. src2 = foto di baliknya. */
export const KartuFoto: React.FC<{src: string; at: number; out?: number; keluar?: Keluar; x: number; y: number; w: number; h: number; r?: number; warna?: string; redup?: number; putar?: number; src2?: string; fokus?: string; dari?: 1 | -1}> = ({src, at, out = 1e9, keluar = 'dekat', x, y, w, h, r = -4, warna = RED, redup = 0.45, putar, src2, fokus = '50% 40%', dari = 1}) => {
  const now = useT(); if (now < at || now >= out + PERGI) return null;
  const L = lempar(keluar, x, y, w, h), sudut = (t: number) => (putar ? 180 * p(t, putar - 0.08, putar + 0.42, IO) : 0);
  const f = (t: number): Pose => { const k = spr(t, at, 1.3, 7), q = 1 - k, o = p(t, out, out + PERGI, IN), a = sudut(t); return {x: x + dari * (VW * 0.5 + w * 0.6) * q + L[0] * o, y: y + 160 * q + L[1] * o + Math.sin(t * 1.5 + y) * 4, r: r + q * 16 * dari + Math.sin(t * 1.2 + x) * 0.6 + o * 14 * Math.sign(L[0]), ry: (a > 90 ? a - 180 : a) + q * 50 * dari, s: 1 + 0.1 * Math.sin((a / 180) * Math.PI), o: keluar === 'pudar' ? 1 - o : 1}; };
  const muka = (t: number) => { const b = sudut(t) > 90; return <div style={{position: 'absolute', inset: 0, borderRadius: 46, overflow: 'hidden', boxShadow: '0 34px 60px rgba(0,0,0,.45)'}}>
    <Img src={G(b && src2 ? src2 : src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: fokus, transform: `scale(${mix(1.18, 1.04, p(t, at, at + 2.4, SOFT))}) scaleX(${b && !src2 ? -1 : 1})`}} />
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hex(INK, redup * 0.45)}, ${hex(INK, redup * 1.5 > 0.92 ? 0.92 : redup * 1.5)})`}} /><div style={{position: 'absolute', inset: 0, background: warna, mixBlendMode: 'soft-light', opacity: 0.2}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 46, boxShadow: `inset 0 0 0 7px ${warna}`}} /></div>; };
  return <Gerak f={f} w={w} h={h}><PerWaktu g={muka} /></Gerak>;
};
/** Gumpalan kertas berjatuhan dan menumpuk dari bawah sampai menutup layar setinggi `tinggi` (0..1). Butuh remas1..7 dari foto.py. */
export const KertasRemas: React.FC<{at: number; len?: number; tinggi?: number; macam?: number}> = ({at, len = 0.5, tinggi = 0.5, macam = 7}) => {
  const t = useT(); if (t < at) return null; const u = 330, kol = Math.ceil(VW / (u * 0.62)) + 1, bar = Math.ceil((VH * tinggi) / (u * 0.55));
  return <AbsoluteFill>{Array.from({length: kol * bar}).map((_, i) => { const b = Math.floor(i / kol), c = i % kol, g = (q: string) => random(`rm${i}${q}`), s = at + (b / bar) * len + g('s') * 0.14, k = p(t, s, s + 0.3, IN); if (t < s) return null; const m = k >= 1 ? Math.exp(-(t - s - 0.3) * 12) * Math.sin((t - s) * 40) * 9 : 0, z = u * (0.86 + g('z') * 0.5);
    return <Img key={i} src={G(`remas${1 + Math.floor(g('m') * macam)}.webp`)} style={{position: 'absolute', width: z, left: c * u * 0.62 - u * 0.4 + (g('x') - 0.5) * 90, top: VH - (b + 1) * u * 0.55 + (g('y') - 0.5) * 80 + m - (1 - k) * (VH * 0.9), transform: `rotate(${g('r') * 360 + (1 - k) * 160}deg)`, filter: `brightness(${1.05 - (1 - b / bar) * 0.22})`}} />; }).reverse()}</AbsoluteFill>;
};
void LIN;
