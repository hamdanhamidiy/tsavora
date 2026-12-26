/** Bantuan kecil bersama: waktu kata di dalam klip, foto satu layar penuh, gaya huruf di atas kertas. */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {CLIPS, hex, HOST, INK, mix, p, SOFT, T, useT} from './kit';
export const c = Object.fromEntries(CLIPS.map((k) => [k.id, k]));
/** saat sebuah kata diucapkan DI DALAM klip tertentu */
export const di = (id: string, kata: string, ke = 1): number => { for (let n = 1, m = 0; ; n++) { const w = T(kata, n); if (w >= c[id].at - 0.06 && ++m === ke) { if (w > c[id].end) throw new Error(`"${kata}" tidak ada di klip ${id}`); return Math.max(w, c[id].at); } } };
export const DATAR = {textShadow: 'none'} as React.CSSProperties;
export const G = (s: string) => `${HOST}/gambar/${s}`;
/** foto memenuhi layar dengan kamera pelan */
export const Penuh: React.FC<{src: string; a: number; b: number; fokus?: string; s?: [number, number]; geser?: [number, number]; redup?: number; atas?: number; filter?: string}> = ({src, a, b, fokus = '50% 50%', s = [1.16, 1.03], geser = [0, 0], redup = 0.35, atas = 0, filter}) => {
  const t = useT(), k = p(t, a, b, SOFT);
  return <AbsoluteFill style={{overflow: 'hidden', background: INK}}><Img src={G(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: fokus, filter, transform: `translate(${geser[0] * k}px,${geser[1] * k}px) scale(${mix(s[0], s[1], k)})`}} />
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, Math.min(0.95, redup * 0.6 + atas))} 0%, ${hex(INK, redup * 0.35)} 42%, ${hex(INK, Math.min(0.92, redup * 1.7))} 100%)`}} /></AbsoluteFill>;
};
