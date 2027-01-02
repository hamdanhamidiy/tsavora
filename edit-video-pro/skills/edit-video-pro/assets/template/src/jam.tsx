/** Jam dinding dan perjalanan sehari: jarum terus berputar, warna langit mengikuti pukulnya, foto bergeser seperti album. Semua digambar dari kode. */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {campur, cepat, FPS, hex, HOST, INK, Laju, LIN, LUNCUR, masuk, mix, p, RED, SAMBUNG, useT, VH, VW, WHITE, YEL} from './kit';
import {Selotip} from './modern';

/** '17.30' atau '17:30' atau 17.5 -> 17.5 */
export const pukul = (x: string | number) => { if (typeof x === 'number') return x; const [j, m = '0'] = x.split(/[.:]/); return +j + +m / 60; };
/** pukul pada detik t dari daftar [detik, pukul]. Selalu maju, tiba tepat di detiknya, dan merayap di antaranya supaya jarum tidak pernah berhenti. */
export const jalanJam = (t: number, isi: [number, string | number][]) => {
  let h = pukul(isi[0][1]), v = h + (t - isi[0][0]) * 0.03;
  for (let i = 1; i < isi.length; i++) { let n = pukul(isi[i][1]); while (n <= h) n += 24; const D = Math.max(0.5, Math.min(1.6, (isi[i][0] - isi[i - 1][0]) * 0.85)), k = p(t, isi[i][0] - D * 0.74, isi[i][0] + D * 0.26, SAMBUNG); v = mix(v, n + (t - isi[i][0]) * 0.03, k); h = n; }
  return v;
};
/** Jam dinding. jam = pukul (pakai jalanJam untuk memutarnya). x, y = tengah, w = garis tengah. */
export const Jam: React.FC<{jam: number; x?: number; y?: number; w?: number; warna?: string; r?: number; rana?: number}> = ({jam, x = VW / 2, y = VH * 0.45, w = Math.min(VW, VH) * 0.8, warna = RED, r = 0, rana = 0}) => {
  const t = useT(), j = ((jam % 12) / 12) * 360, m = (jam % 1) * 360, d = (t * 6) % 360;
  const jarum = (sudut: number, p0: number, p1: number, tebal: number, col: string, naik: number) => <><rect x={-tebal / 2 + naik} y={-p1 + naik * 1.6} width={tebal} height={p1 + p0} rx={tebal / 2} fill="rgba(40,30,15,.24)" transform={`rotate(${sudut})`} style={{filter: `blur(${naik * 0.35}px)`}} /><rect x={-tebal / 2} y={-p1} width={tebal} height={p1 + p0} rx={tebal / 2} fill={col} transform={`rotate(${sudut})`} /></>;
  // jarum menit yang melesat lebih dari 8 derajat per frame melebur jadi sapuan rata. Jarum tegas yang melompat-lompat terlihat sebagai kedipan.
  const maju = (rana * 360) / FPS, lebur = p(maju, 8, 34, LIN), sapu = Math.min(360, mix(maju * 1.6, 360, lebur));
  return <div style={{position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `rotate(${r}deg)`, borderRadius: '50%', background: 'linear-gradient(150deg,#FFFEFA,#DAD3C3 78%,#C4BBA6)', boxShadow: '0 54px 80px rgba(0,0,0,.34), 0 10px 20px rgba(0,0,0,.22)'}}>
    <div style={{position: 'absolute', inset: w * 0.035, borderRadius: '50%', background: 'radial-gradient(circle at 36% 26%, #FFFDF7, #F3EDDF 58%, #E5DDCB)', boxShadow: 'inset 0 14px 30px rgba(60,45,20,.28), inset 0 -6px 14px rgba(255,255,255,.9)'}} />
    <svg viewBox="-500 -500 1000 1000" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {Array.from({length: 60}).map((_, i) => <rect key={i} x={i % 5 ? -2.5 : -6} y={-438} width={i % 5 ? 5 : 12} height={i % 5 ? 18 : 34} rx={2.5} fill={i % 5 ? 'rgba(60,48,28,.4)' : INK} transform={`rotate(${i * 6})`} />)}
      {Array.from({length: 12}).map((_, i) => { const a = ((i + 1) * Math.PI) / 6, X = Math.sin(a) * 338, Y = -Math.cos(a) * 338; return <text key={i} x={X} y={Y + 31} textAnchor="middle" fontFamily="IT" fontWeight={640} fontSize={88} letterSpacing={-3} fill={INK}>{i + 1}</text>; })}
      {sapu > 4 ? <g transform={`rotate(${m - sapu})`}>{Array.from({length: 14}).map((_, i) => <path key={i} d={`M0 0L${(Math.sin(((i / 14) * sapu * Math.PI) / 180) * 400).toFixed(1)} ${(-Math.cos(((i / 14) * sapu * Math.PI) / 180) * 400).toFixed(1)}A400 400 0 0 1 ${(Math.sin((((i + 1) / 14) * sapu * Math.PI) / 180) * 400).toFixed(1)} ${(-Math.cos((((i + 1) / 14) * sapu * Math.PI) / 180) * 400).toFixed(1)}Z`} fill={warna} opacity={mix(0.02 + (i / 14) * 0.2, 0.13, lebur)} />)}</g> : null}
      {jarum(j, 54, 236, 32, INK, 8)}<g opacity={1 - 0.94 * lebur}>{jarum(m, 70, 372, 20, warna, 12)}</g>{jarum(d, 96, 396, 6, YEL, 14)}<circle r={27} fill={INK} /><circle r={10} fill={YEL} /></svg></div>;
};
const LANGIT: [number, string, string][] = [[0, '#14183A', '#2A2D5E'], [4.3, '#1F2450', '#4A4378'], [5.6, '#5E5C97', '#F0A98A'], [6.8, '#8CBFE6', '#FBD9B4'], [9, '#7DBBEA', '#CDE7F6'], [14.5, '#86C0EA', '#D9ECF5'], [16.8, '#F0B27C', '#FBDDB0'], [18, '#D9745A', '#F4B070'], [19.2, '#3A3670', '#8A5A86'], [21, '#1A1E48', '#33356B'], [24, '#14183A', '#2A2D5E']];
/** dua warna langit (atas, bawah) untuk sebuah pukul */
export const langit = (jam: number): [string, string] => { const h = ((jam % 24) + 24) % 24, i = Math.max(1, LANGIT.findIndex((q) => q[0] > h)), A = LANGIT[i - 1], B = LANGIT[i], k = (h - A[0]) / (B[0] - A[0]); return [campur(A[1], B[1], k), campur(A[2], B[2], k)]; };
/** Seharian: satu jam yang tidak pernah hilang, sementara foto, langit, dan labelnya berganti. Untuk jadwal, lembur, "dari pagi sampai malam", lama menunggu.
 *  isi = [{at, jam: '05.00', foto?, atas? (kata kecil), c? (kata besar)}]. Tanpa foto satu pun: jamnya besar di tengah. */
export const Seharian: React.FC<{a: number; b: number; isi: {at: number; jam: string | number; foto?: string; fokus?: string; atas?: string; c?: string}[]; warna?: string; children?: React.ReactNode}> = ({a, b, isi, warna = RED, children}) => {
  const t = useT(), K = isi.map((q) => [q.at, q.jam] as [number, string | number]), jam = jalanJam(t, K), laju = Math.abs(jalanJam(t + 0.01, K) - jalanJam(t - 0.01, K)) / 0.02, album = isi.some((q) => q.foto), [L1, L2] = langit(jam), U = Math.min(VW, VH * 0.6), tegak = VH >= VW;
  const jx = tegak || !album ? VW / 2 : VW * 0.27, jy = album ? (tegak ? VH * 0.235 : VH * 0.44) : VH * 0.46, jw = album ? U * 0.66 : U * 0.88, cx = tegak ? VW / 2 : VW * 0.68, cy = tegak ? VH * 0.645 : VH * 0.44, cw = U * 0.8, ch = tegak ? U * 0.82 : U * 0.92, LG = tegak ? VW * 0.86 : VW * 0.44;
  const letak = (s: number) => isi.reduce((q, x, i) => (i ? q + p(s, x.at - 0.45, x.at + 0.3, SAMBUNG) : q), 0), q = letak(t), f = (s: number) => ({x: -letak(s) * LG, y: 0}), m = masuk(t, a), malam = jam % 24 < 6 || jam % 24 > 18, u = (((jam - 6) % 12) + 12) % 12 / 12, R = U * 0.62;
  return <AbsoluteFill style={{overflow: 'hidden', background: `linear-gradient(180deg, ${L1}, ${L2})`}}>
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><circle cx={jx} cy={jy} r={R} fill="none" stroke={hex('#ffffff', 0.5)} strokeWidth={4} strokeDasharray="6 16" strokeLinecap="round" />
      <circle cx={jx - Math.cos(u * Math.PI) * R} cy={jy - Math.sin(u * Math.PI) * R} r={malam ? 24 : 32} fill={malam ? '#F2EEDC' : '#FFD46A'} style={{filter: `drop-shadow(0 0 ${malam ? 16 : 34}px ${malam ? '#F2EEDC' : '#FFD46A'})`}} /></svg>
    <div style={{position: 'absolute', inset: 0, zIndex: tegak ? undefined : 20, transform: `translateY(${((1 - m) * -VH * 0.6).toFixed(1)}px) scale(${mix(1, 1.05, p(t, a, b, LIN))})`, transformOrigin: `${jx}px ${jy}px`}}><Laju {...cepat((s) => ({x: 0, y: (1 - masuk(s, a)) * -VH * 0.6}), t)}><Jam jam={jam} x={jx} y={jy} w={jw} warna={warna} rana={laju} /></Laju></div>
    {album ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${((1 - masuk(t, a + 0.08)) * VH * 0.55).toFixed(1)}px)`}}><Laju {...cepat(f, t)}>{isi.map((x, i) => { const e = i - q; if (Math.abs(e) > 1.7 || !x.foto) return null; return <div key={i} style={{position: 'absolute', left: cx - cw / 2, top: cy - ch / 2, width: cw, height: ch, boxSizing: 'border-box', padding: 16, background: '#FBF9F3', zIndex: 10 - Math.round(Math.abs(e) * 4), boxShadow: '0 34px 60px rgba(0,0,0,.34)', transform: `translate(${(e * LG).toFixed(1)}px,${(Math.abs(e) * -34).toFixed(1)}px) rotate(${(-2.2 + e * 13 + Math.sin(t * 1.1 + i) * 0.4).toFixed(2)}deg)`}}>
      <div style={{width: '100%', height: '100%', overflow: 'hidden'}}><Img src={`${HOST}/gambar/${x.foto}`} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: x.fokus ?? '50% 40%', transform: `scale(${mix(1.14, 1.03, p(t, x.at - 0.4, x.at + 2.6, LUNCUR))})`}} /></div></div>; })}</Laju></div> : null}
    {isi.map((x, i) => { const out = i + 1 < isi.length ? Math.max(x.at + 0.3, isi[i + 1].at - 0.42) : 1e9, y = album ? (tegak ? VH * 0.81 : VH * 0.82) : VH * 0.84, lx = tegak ? 70 : VW * 0.5; return <React.Fragment key={i}>{x.atas ? <Selotip c={x.atas} at={x.at - 0.2} out={out} x={lx} y={y - 172} z={66} r={-2} bg={INK} col={WHITE} /> : null}{x.c ? <Selotip c={x.c} at={x.at} out={out} x={lx} y={y} z={128} r={-2} /> : null}</React.Fragment>; })}
    {children}</AbsoluteFill>;
};
