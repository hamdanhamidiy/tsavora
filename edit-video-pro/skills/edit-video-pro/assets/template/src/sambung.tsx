/** Sambungan antaradegan. Rangkai mengatur semuanya sendiri: adegan baru sudah bergerak sebelum detik sambungannya, adegan lama tetap tampil sampai tertutup, dan sambungannya dibawa benda (kertas, bidang warna, kamera, kartu), bukan kedipan.
 *  Panduan pilih: references/patokan.md bagian Sambungan. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {campur, cepat, GeserWaktu, Laju, LIN, mix, p, Rentang0, SAMBUNG, useT, VH, VW, WHITE, YEL} from './kit';
import {Raster} from './modern';

/** potong = ganti langsung, hanya untuk ORANG YANG SAMA (ukuran kamera berubah minimal 20 %).
 *  naik / turun = lembar adegan baru menutup dari bawah / atas, didahului selembar kertas warna.  kiri / kanan = kamera bergeser ke adegan sebelah.
 *  sapu = bidang warna melintas dan meninggalkan adegan baru.  buka = kartu di adegan lama membesar jadi adegan baru (isi `kotak` dengan letak kartunya).
 *  raster = terbuka lewat titik-titik cetak yang membesar dari (kotak.x, kotak.y). */
export type Lewat = 'potong' | 'naik' | 'turun' | 'kiri' | 'kanan' | 'sapu' | 'buka' | 'raster';
export type Kotak = {x: number; y: number; w: number; h: number; r?: number; bulat?: number};
/** a = detik mulai adegan. lewat = cara MASUK ke adegan ini dari adegan sebelumnya. */
export type Adegan = {a: number; isi: React.ReactNode; lewat?: Lewat; warna?: string; kotak?: Kotak; len?: number};
/** bagian sambungan yang jatuh SEBELUM detik adegan baru: kata terakhir adegan lama sempat terbaca */
const DEPAN = 0.36;
const LEN: Record<Lewat, number> = {potong: 0, naik: 0.72, turun: 0.72, kiri: 0.66, kanan: 0.66, sapu: 0.84, buka: 0.78, raster: 0.62};
const penuh: React.CSSProperties = {position: 'absolute', inset: 0, overflow: 'hidden'};

/** letak adegan lama dan baru pada kemajuan k */
const letak = (l: Lewat, k: number): {lama: {x: number; y: number}; baru: {x: number; y: number}} =>
  l === 'kiri' ? {lama: {x: -k * VW, y: 0}, baru: {x: (1 - k) * VW, y: 0}} : l === 'kanan' ? {lama: {x: k * VW, y: 0}, baru: {x: (k - 1) * VW, y: 0}}
  : l === 'naik' ? {lama: {x: 0, y: -k * VH * 0.2}, baru: {x: 0, y: (1 - k) * VH}} : l === 'turun' ? {lama: {x: 0, y: k * VH * 0.2}, baru: {x: 0, y: (k - 1) * VH}} : {lama: {x: 0, y: 0}, baru: {x: 0, y: 0}};

/** Semua adegan satu video, berurutan. akhir = detik selesainya adegan terakhir. Ditaruh langsung di dalam Kanvas; benda yang hidup melewati beberapa adegan ditulis sesudahnya. */
export const Rangkai: React.FC<{adegan: Adegan[]; akhir: number}> = ({adegan, akhir}) => {
  const t = useT(), g0 = React.useContext(GeserWaktu);
  return <>{adegan.map((q, i) => {
    const n = adegan[i + 1], b = n ? n.a : akhir, L = (z?: Adegan) => (z && z !== adegan[0] ? z.len ?? LEN[z.lewat ?? 'potong'] : 0), l1 = L(q), l2 = L(n), a0 = q.a - l1 * DEPAN, a1 = a0 + l1, b0 = b - l2 * DEPAN, b1 = b0 + l2;
    if (t < a0 - 1e-6 || t >= b1 - 1e-6) return null;
    const m = l1 && t < a1 ? q.lewat! : null, e = l2 && t >= b0 ? n!.lewat! : null, kM = (s: number) => p(s, a0, a1, SAMBUNG), kE = (s: number) => p(s, b0, b1, SAMBUNG);
    const f = (s: number) => { const x = m ? letak(m, kM(s)).baru : {x: 0, y: 0}, y = e ? letak(e, kE(s)).lama : {x: 0, y: 0}; return {x: x.x + y.x, y: x.y + y.y}; };
    const c = f(t), k = m ? kM(t) : 1, u = e ? kE(t) : 0, warna = q.warna ?? YEL, tegak = m === 'naik' || m === 'turun', kt = q.kotak ?? {x: VW / 2, y: VH * 0.42, w: VW * 0.6, h: VH * 0.36};
    // adegan baru tiba sudah berisi, tidak pernah kosong: selama sambungan ia berjalan lebih dulu, lalu kembali ke waktu sebenarnya. Footage tetap ikut suara (lihat Rentang0).
    const maju = m ? l1 * (DEPAN + 0.08) * (1 - p(t, a0, a1, LIN)) : 0, isi = <Rentang0.Provider value={{a: q.a, b, maju}}><GeserWaktu.Provider value={g0 + maju}>{q.isi}</GeserWaktu.Provider></Rentang0.Provider>;
    if (m === 'raster') return <div key={i} style={penuh}><Raster at={a0} len={l1} id={`ras${i}`} x={q.kotak?.x} y={q.kotak?.y}>{isi}</Raster></div>;
    // adegan lama: mundur dan meredup saat ditutup, atau didekati kamera saat kartunya membuka
    const s2 = e === 'naik' || e === 'turun' ? 1 + 0.05 * u : e === 'buka' ? 1 + 0.16 * u : 1, pusat = e === 'buka' && n?.kotak ? `${n.kotak.x}px ${n.kotak.y}px` : '50% 50%', redup = e === 'naik' || e === 'turun' || e === 'buka' ? 1 - 0.38 * u : 1;
    let klip: string | undefined, dalam: React.CSSProperties = {}, depan: React.ReactNode = null;
    if (m === 'sapu') { const S = 260, B = VW * 0.72, g = (s: number) => ({x: mix(VW + S, -B - S * 2, kM(s)), y: 0}), x = g(t).x, tp = x + B; // tepi belakang bidang = batas adegan baru
      klip = `polygon(${tp + S}px 0, ${VW + 2}px 0, ${VW + 2}px ${VH}px, ${tp}px ${VH}px)`; if (tp + S > VW + 2 && tp > VW + 2) klip = 'inset(0 0 0 100%)';
      depan = <div style={{position: 'absolute', inset: 0, transform: `translateX(${x.toFixed(2)}px)`}}><Laju {...cepat(g, t)} rana={0.011}><div style={{position: 'absolute', left: 0, top: -40, width: B + S + 40, height: VH + 80, clipPath: `polygon(${S}px 0, 100% 0, ${B + 40}px 100%, 0 100%)`, background: `linear-gradient(100deg, ${campur(warna, '#ffffff', 0.12)}, ${warna} 60%, ${campur(warna, '#000000', 0.1)})`}} /><div style={{position: 'absolute', left: -46, top: -40, width: S + 40, height: VH + 80, clipPath: `polygon(${S}px 0, 100% 0, 40px 100%, 0 100%)`, background: WHITE}} /></Laju></div>; }
    if (m === 'buka') { const w = mix(kt.w, VW, k), h = mix(kt.h, VH, k), x = mix(kt.x, VW / 2, k), y = mix(kt.y, VH / 2, k), z = Math.max(w / VW, h / VH); dalam = {left: x - w / 2, top: y - h / 2, width: w, height: h, right: 'auto', bottom: 'auto', borderRadius: mix(kt.bulat ?? 46, 0, k), transform: `rotate(${mix(kt.r ?? 0, 0, k)}deg)`, boxShadow: `0 40px 90px rgba(0,0,0,${0.45 * (1 - k)})`, opacity: p(t, a0, a0 + 0.14, LIN)};
      return <div key={i} data-geser={k > 0.005 && k < 0.995 ? 1 : 0} style={{...penuh, ...dalam}}><div style={{position: 'absolute', left: w / 2 - VW / 2, top: h / 2 - VH / 2, width: VW, height: VH, transform: `scale(${z})`}}>{isi}</div></div>; }
    return <div key={i} data-geser={(m && k > 0.005 && k < 0.995) || (e && u > 0.005) ? 1 : 0} style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, transform: c.x || c.y || s2 !== 1 ? `translate(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px) scale(${s2.toFixed(5)})` : undefined, transformOrigin: pusat}}><Laju {...cepat(f, t)} rana={0.011}>
        {tegak && k < 1 ? <div style={{position: 'absolute', left: -20, right: -20, top: m === 'naik' ? -120 * Math.sin(k * Math.PI) - 2 : undefined, bottom: m === 'turun' ? -120 * Math.sin(k * Math.PI) - 2 : undefined, height: 320, background: warna, boxShadow: '0 0 70px rgba(0,0,0,.45)'}} /> : null}
        <AbsoluteFill style={{overflow: 'hidden', clipPath: klip, filter: redup < 1 ? `brightness(${redup.toFixed(3)})` : undefined, boxShadow: tegak && k < 1 ? '0 0 60px rgba(0,0,0,.4)' : undefined}}>{isi}</AbsoluteFill></Laju></div>{depan}</div>;
  })}</>;
};
