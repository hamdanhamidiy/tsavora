/* Logo Tsavora digambar ulang dari berkas aslinya (kanvas 1080 x 1080). Semua angka di sini hasil ukur, jangan diubah untuk gaya. */
import React from 'react'; import {clamp, mix} from './gerak';

export type Palet = {bg: string; kepala: string; /** atas ke bawah */ balok: string[]; mata: string};
export const GELAP: Palet = {bg: '#121317', kepala: '#FFD04A', balok: ['#FF7A59', '#6BE3C1', '#7FA8FF', '#FF8FC4', '#FFD04A'], mata: '#121317'};
export const TERANG: Palet = {bg: '#F6F3EC', kepala: '#FFC21F', balok: ['#FF6A45', '#2CC9A0', '#5B8CFF', '#FF6FB3', '#FFC21F'], mata: '#121317'};

/** poros leher, lebar, tinggi, sudut, dan jarak balok */
export const SUMBU = 476.7, BW = 236, BH = 88.5, BR = 30, JARAK = 105.4, SELA_KEPALA = 21.3;
/** geseran tiap balok dari poros, atas ke bawah */
export const GESER = [0, -29.6, 12.6, -21, 0];
/** tengah balok ke-j (0 = paling atas) dan sisi bawah kepala */
export const yBalok = (j: number) => 487.3 + j * JARAK, Y_KEPALA = 421.8, DASAR = 953.2;
/** kotak luar logo dan tengahnya */
export const KOTAK = {x: 222.4, y: 120.3, w: 583.2, h: 833}, TENGAH = [514, 536.8] as const;
/** mata terhadap titik sambung kepala (tengah leher, sisi bawah kepala) */
export const MATA = [139.3, -109.4, 25.3] as const;

export const Balok: React.FC<{x: number; y: number; rot?: number; w?: number; h?: number; r?: number; sx?: number; sy?: number; miring?: number; warna: string; s?: number}> = ({x, y, rot = 0, w = BW, h = BH, r = BR, sx = 1, sy = 1, miring = 0, warna, s = 1}) =>
  <rect x={-w / 2} y={-h / 2} width={Math.max(0, w)} height={Math.max(0, h)} rx={Math.min(r, w / 2, h / 2)} fill={warna} transform={`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${rot.toFixed(3)}) skewX(${miring.toFixed(3)}) scale(${(s * sx).toFixed(5)} ${(s * sy).toFixed(5)})`} />;

/** Kepala. Titik nol = tengah leher di sisi bawah kepala. q 0 = masih balok, 1 = kepala. tanduk, telinga, mata, hidung = 0..1 (boleh lewat sedikit). */
export const Kepala: React.FC<{x: number; y: number; rot?: number; s?: number; sx?: number; sy?: number; q?: number; tanduk?: [number, number]; telinga?: number; kibas?: number; mata?: number; kedip?: number; hidung?: number; p: Palet}> = ({x, y, rot = 0, s = 1, sx = 1, sy = 1, q = 1, tanduk = [1, 1], telinga = 1, kibas = 0, mata = 1, kedip = 1, hidung = 1, p}) => {
  const w = mix(BW, 446.8, q), h = mix(BH, 185.6, q), r = mix(BR, 84.4, clamp(q));
  return <g transform={`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${rot.toFixed(3)}) scale(${(s * sx).toFixed(5)} ${(s * sy).toFixed(5)})`}>
    {telinga > .001 && <g transform={`translate(-104 -100) rotate(${((1 - telinga) * 70 + kibas).toFixed(3)}) scale(${Math.max(0, telinga).toFixed(4)})`}><ellipse cx={-72.7} cy={-18.1} rx={81.2} ry={33.4} transform="rotate(18 -72.7 -18.1)" fill={p.kepala} /></g>}
    {tanduk.map((k, i) => { const X = i ? 42.2 : -42.2, y1 = mix(-h + 40, -269.8, k); return k <= .001 ? null : <g key={i} fill={p.kepala}><rect x={X - 18} y={y1} width={36} height={Math.max(0, -h + 60 - y1)} /><circle cx={X} cy={y1} r={31.7 * clamp(k * 1.6)} /></g>; })}
    <rect x={-BW / 2} y={-h} width={w} height={h} rx={Math.min(r, h / 2)} fill={p.kepala} />
    {mata > .001 && <ellipse cx={MATA[0]} cy={MATA[1]} rx={MATA[2] * mata * mix(1.16, 1, kedip)} ry={MATA[2] * mata * kedip} fill={p.mata} />}
    {hidung > .001 && <circle cx={270.2} cy={-101} r={12.7 * hidung} fill={p.mata} />}
  </g>;
};

/** Leher yang bisa ditekuk: sudut[k] = tekukan di sendi ke-k dari bawah (0 = antara alas dan balok di atasnya, 4 = antara balok teratas dan kepala).
 *  Mengembalikan letak tiap potong dari bawah ke atas di kanvas logo; potong ke-5 = kepala. Sela melebar sedikit saat ditekuk supaya sudut balok tidak bertumpuk. */
export const tekuk = (sudut: number[], buka: (i: number) => number = () => 1) => {
  const L: {x: number; y: number; rot: number}[] = []; let ox = SUMBU, oy = DASAR, a = 0;
  const maju = (d: number) => { const q = a * Math.PI / 180; ox += Math.sin(q) * d; oy -= Math.cos(q) * d; };
  for (let i = 0; i < 6; i++) { if (i) { const sela = (i === 5 ? SELA_KEPALA : JARAK - BH) * buka(i), d = sudut[i - 1] ?? 0; maju(sela / 2); a += d; maju(sela / 2 + Math.sin(Math.abs(d) * Math.PI / 180) * BW * .3); }
    if (i === 5) { L.push({x: ox, y: oy, rot: a}); break; } const g = GESER[4 - i], q = a * Math.PI / 180, h2 = BH / 2 * buka(i); maju(h2); L.push({x: ox + Math.cos(q) * g, y: oy + Math.sin(q) * g, rot: a}); maju(h2); }
  return L;
};
/** kelopak mata: 1 terbuka, 0,07 tertutup, pada detik-detik yang disebut */
export const kedipan = (t: number, D: number[], d = .17) => { let v = 1; for (const a of D) if (t > a && t < a + d) v = Math.min(v, Math.max(.07, Math.abs(1 - 2 * ((t - a) / d)) ** .8)); return v; };
