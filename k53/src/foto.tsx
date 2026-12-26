/** Foto asli yang bergerak: potongan hitam putih, kartu foto, gunungan kertas. Bahan disiapkan scripts/foto.py ke media/gambar. Panduan: references/foto-asli.md */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {hex, HOST, IN, INK, IO, LIN, mix, p, RED, SOFT, spr, useT, VH, VW} from './kit';
const G = (s: string) => `${HOST}/gambar/${s}`;
type Dari = 'bawah' | 'atas' | 'kiri' | 'kanan' | 'pop';
/** Potongan foto (webp tembus). x, y = titik tengah, w = lebar. dari = arah masuk. pukul = detik ia membesar mendadak. pergi = [detik, dx, dy] bergeser menjauh. miring = [detik, derajat] berayun ke derajat itu. */
export const Potongan: React.FC<{src: string; at: number; out?: number; x: number; y: number; w: number; r?: number; dari?: Dari; balik?: boolean; pukul?: number; besar?: number; pergi?: [number, number, number]; miring?: [number, number][]; bayang?: boolean; d?: number; poros?: string}> = ({src, at, out = 1e9, x, y, w, r = 0, dari = 'bawah', balik, pukul, besar = 1.35, pergi, miring = [], bayang = true, d = 0.5, poros = '50% 50%'}) => {
  const t = useT(); if (t < at || t >= out + 0.16) return null;
  const k = dari === 'pop' ? spr(t, at, 2.6, 9) : p(t, at, at + d), q = 1 - k, o = p(t, out, out + 0.16, IN), A = {bawah: [0, 1500], atas: [0, -1500], kiri: [-1300, 0], kanan: [1300, 0], pop: [0, 60]}[dari], g = pergi ? p(t, pergi[0], pergi[0] + 0.6, SOFT) : 0;
  const h = pukul ? p(t, pukul, pukul + 0.22) : 0, m = miring.reduce((a, [s, v], i) => a + (v - (i ? miring[i - 1][1] : 0)) * spr(t, s, 1.5, 4), 0), hidup = Math.min(1, (t - at) / 0.6);
  const s = (dari === 'pop' ? Math.max(0.001, k) : 1) * mix(1, besar, h) * (1 + 0.022 * (t - at)) * (1 - o * 0.3);
  return <Img src={G(src)} style={{position: 'absolute', left: x, top: y, width: w, transformOrigin: poros, transform: `translate(-50%,-50%) translate(${A[0] * q + (pergi?.[1] ?? 0) * g}px,${A[1] * q + (pergi?.[2] ?? 0) * g + Math.sin(t * 1.7 + x) * 5 * hidup}px) rotate(${r + m + q * (dari === 'kiri' ? -14 : 14) + Math.sin(t * 1.3 + y) * 0.7 * hidup}deg) scale(${balik ? -s : s},${s})`, opacity: 1 - o, filter: `${q > 0.03 && dari !== 'pop' ? `blur(${Math.min(16, q * 26)}px) ` : ''}${bayang ? 'drop-shadow(0 22px 22px rgba(0,0,0,.34))' : ''}` || undefined}} />;
};
/** Kartu foto bersudut bulat dengan garis warna dan lapisan gelap supaya teks di atasnya terbaca. putar = detik kartu berbalik dan fotonya jadi tercermin. isi2 = foto di baliknya. */
export const KartuFoto: React.FC<{src: string; at: number; out?: number; x: number; y: number; w: number; h: number; r?: number; warna?: string; redup?: number; putar?: number; src2?: string; fokus?: string; dari?: 1 | -1}> = ({src, at, out = 1e9, x, y, w, h, r = -4, warna = RED, redup = 0.45, putar, src2, fokus = '50% 40%', dari = 1}) => {
  const t = useT(); if (t < at || t >= out + 0.16) return null;
  const k = spr(t, at, 1.5, 6.5), q = 1 - k, o = p(t, out, out + 0.16, IN), a = putar ? 180 * p(t, putar - 0.08, putar + 0.42, IO) : 0, b = a > 90;
  return <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, perspective: 1500, opacity: Math.min(1, k * 2) * (1 - o)}}><div style={{position: 'absolute', inset: 0, borderRadius: 46, overflow: 'hidden', boxShadow: '0 34px 60px rgba(0,0,0,.45)', transform: `translate(${dari * 420 * q}px,${120 * q}px) rotate(${r + q * 16 * dari + Math.sin(t * 1.2 + x) * 0.6}deg) rotateY(${(b ? a - 180 : a) + q * 60 * dari}deg) scale(${1 + 0.1 * Math.sin((a / 180) * Math.PI)})`}}>
    <Img src={G(b && src2 ? src2 : src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: fokus, transform: `scale(${mix(1.18, 1.04, p(t, at, at + 2.4, SOFT))}) scaleX(${b && !src2 ? -1 : 1})`}} />
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hex(INK, redup * 0.45)}, ${hex(INK, redup * 1.5 > 0.92 ? 0.92 : redup * 1.5)})`}} /><div style={{position: 'absolute', inset: 0, background: warna, mixBlendMode: 'soft-light', opacity: 0.2}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 46, boxShadow: `inset 0 0 0 7px ${warna}`}} /></div></div>;
};
/** Gumpalan kertas berjatuhan dan menumpuk dari bawah sampai menutup layar setinggi `tinggi` (0..1). Butuh remas1..7 dari foto.py. */
export const KertasRemas: React.FC<{at: number; len?: number; tinggi?: number; macam?: number}> = ({at, len = 0.5, tinggi = 0.5, macam = 7}) => {
  const t = useT(); if (t < at) return null; const u = 330, kol = Math.ceil(VW / (u * 0.62)) + 1, bar = Math.ceil((VH * tinggi) / (u * 0.55));
  return <AbsoluteFill>{Array.from({length: kol * bar}).map((_, i) => { const b = Math.floor(i / kol), c = i % kol, g = (q: string) => random(`rm${i}${q}`), s = at + (b / bar) * len + g('s') * 0.14, k = p(t, s, s + 0.3, IN); if (t < s) return null; const m = k >= 1 ? Math.exp(-(t - s - 0.3) * 12) * Math.sin((t - s) * 40) * 9 : 0, z = u * (0.86 + g('z') * 0.5);
    return <Img key={i} src={G(`remas${1 + Math.floor(g('m') * macam)}.webp`)} style={{position: 'absolute', width: z, left: c * u * 0.62 - u * 0.4 + (g('x') - 0.5) * 90, top: VH - (b + 1) * u * 0.55 + (g('y') - 0.5) * 80 + m - (1 - k) * (VH * 0.9), transform: `rotate(${g('r') * 360 + (1 - k) * 160}deg)`, filter: `brightness(${1.05 - (1 - b / bar) * 0.22})`}} />; }).reverse()}</AbsoluteFill>;
};
void LIN;
