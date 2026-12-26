import React, {createContext, useContext} from 'react'; import {Easing, useCurrentFrame, useVideoConfig} from 'remotion'; import V from '../video.json';
/* ===== waktu ===== */
export const W = V.w, H = V.h, FPS = V.fps, DUR = V.dur;
/** ketukan ke detik: K(4) = ketukan ke-4 */
export const K = (n: number) => (n * 60) / V.bpm;
/** s = true: frame ini sedang diwakili beberapa sampel penuh, jadi kabur per benda dimatikan */
export const Waktu = createContext<{t: number; s: boolean} | null>(null);
/** detik sekarang. Selalu pakai ini, jangan useCurrentFrame(), supaya kabur gerak dan lembar lihat bekerja. */
export const useT = () => { const c = useContext(Waktu), f = useCurrentFrame(), {fps} = useVideoConfig(); return c ? c.t : f / fps; };
/** waktu frame bulat, untuk angka yang menghitung (kalau tidak, dua angka bertumpuk saat kabur) */
export const bulat = (t: number) => Math.round(t * FPS) / FPS;
/* ===== hitungan ===== */
export type E = (n: number) => number; export const bz = Easing.bezier;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** kemajuan 0..1 dari detik a selama d */
export const maju = (t: number, a: number, d: number, e: E = (x) => x) => e(clamp((t - a) / d));
/** acak yang selalu sama untuk benih yang sama */
export const acak = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** pegas 0 -> 1 (stiffness k, damping c, mass 1), t = detik sejak mulai */
export const pegas = (t: number, k: number, c: number, v0 = 0) => {
  if (t <= 0) return 0; const w = Math.sqrt(k), z = c / (2 * w);
  if (z < 1) { const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w - v0) / d) * Math.sin(d * t)); }
  return 1 - Math.exp(-w * t) * (1 + (w - v0) * t);
};
/** pegas hasil ukur dari video referensi: [stiffness, damping] */
export const PEGAS = {wadah: [112, 12.2], kartu: [148, 12], kenyal: [84, 7], tombol: [155, 14], ikon: [300, 16], logo: [447, 26], kecil: [543, 30], huruf: [210, 21], hurufCepat: [330, 25], geser: [380, 38], lebar: [244, 31]} as const;
export type Pegas = keyof typeof PEGAS; export const per = (t: number, p: Pegas) => pegas(t, PEGAS[p][0], PEGAS[p][1]);
/** kurva hasil ukur. masuk: cepat lalu merayap. keluar: makin cepat, dipotong di puncak. */
export const KURVA = {halus: bz(.45, 0, .55, 1), kamera: bz(.66, 0, .14, 1), mundur: bz(0, .59, 0, 1), datang: bz(.07, .25, 0, .97), pergi: bz(.66, 0, .81, .39), tutup: bz(.73, 0, .88, .26), sedot: bz(.72, 0, 1, .5), angka: bz(.49, .08, .41, .99), cincin: bz(.38, .17, .66, .95), mekar: bz(.62, 0, .12, 1)} as const;
export const halus: E = KURVA.halus;
/** nilai per waktu: kf(t, [[0, 10], [.5, 40, kurva], ...]). Kurva milik titik tujuan. */
export const kf = (f: number, P: [number, number, E?][]) => { if (f <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (f <= P[i][0]) { const [a, x] = P[i - 1], [b, y, e = halus] = P[i]; return mix(x, y, e((f - a) / (b - a))); } return P[P.length - 1][1]; };
/** ungkitan jungkat-jungkit: dorongan di detik a, puncak sebesar d derajat, lalu berbalik dan tenang dalam 0,95 dtk */
export const ungkit = (t: number, a: number, d = 12) => kf(t, [[a, 0], [a + .14, d, bz(.1, .6, .4, 1)], [a + .38, -.48 * d, bz(.5, 0, .5, 1)], [a + .57, .24 * d, bz(.45, 0, .5, 1)], [a + .77, -.07 * d], [a + .95, 0]]);
/** gepeng saat mendarat: kembalikan [sx, sy]. z = detik sejak menyentuh, k = kuatnya */
export const gepeng = (z: number, k = .4): [number, number] => { const s = z < 0 ? 0 : k * clamp(z / .028) * Math.exp(-z * 24) * Math.cos(z * 32); return [1 + s, 1 - .8 * s]; };
/** pantulan bola: tinggi di atas lantai (px) sejak z detik setelah menyentuh. h = tinggi pantulan pertama, d = lamanya */
export const pantul = (z: number, h: number, d = .3) => { let q = z, a = h, b = d; for (let i = 0; i < 4 && q >= 0; i++) { if (q < b) return a * 4 * (q / b) * (1 - q / b); q -= b; a *= .24; b *= .55; } return 0; };
/** denyut sekali: 0 -> 1 -> 0 */
export const denyut = (t: number, a: number, naik = .06, turun = .3) => t < a ? 0 : t < a + naik ? (t - a) / naik : Math.exp(-(t - a - naik) / turun * 3);
/* ===== warna ===== */
export const rgb = (h: string) => { const x = h.replace('#', ''), y = x.length === 3 ? x.split('').map((c) => c + c).join('') : x; return [0, 2, 4].map((i) => parseInt(y.slice(i, i + 2), 16)); };
/** campur lurus di sRGB: biru ke putih tetap biru langit, tidak keunguan */
export const warna = (a: string, b: string, p: number) => { const x = rgb(a), y = rgb(b), q = clamp(p); return '#' + x.map((v, i) => Math.round(mix(v, y[i], q)).toString(16).padStart(2, '0')).join(''); };
export const tembus = (a: string, p: number) => `rgba(${rgb(a).join(',')},${clamp(p)})`;
/** warna di sepanjang daftar, p 0..1 */
export const tangga = (L: string[], p: number) => { if (L.length < 2) return L[0]; const q = clamp(p || 0) * (L.length - 1), i = Math.min(L.length - 2, Math.floor(q)); return warna(L[i], L[i + 1], q - i); };
/* ===== kabur gerak ===== */
/** kabur untuk SATU benda kecil yang melesat (bola, kata, ikon). Bentuk yang tumbuh atau berubah jangan dibungkus.
 *  Isi: komponen yang memakai useT(), atau fungsi (t) => ... n 15 atau 17 paling bersih warnanya. */
export const Kabur: React.FC<{on?: boolean; n?: number; rana?: number; children: React.ReactNode | ((t: number) => React.ReactNode)}> = ({on = true, n = 15, rana = .5, children}) => {
  const c = useContext(Waktu), t = useT(), isi = (q: number) => typeof children === 'function' ? children(q) : children;
  if (!on || c?.s) return React.createElement(React.Fragment, null, isi(t));
  return React.createElement('div', {style: {position: 'absolute', inset: 0, isolation: 'isolate'}}, Array.from({length: n}, (_, i) => { const q = t + ((i + .5) / n - .5) * (rana / FPS); return React.createElement('div', {key: i, 'data-salinan': i ? 1 : undefined, style: {position: 'absolute', inset: 0, opacity: 1 / n, mixBlendMode: 'plus-lighter'}}, React.createElement(Waktu.Provider, {value: {t: q, s: true}}, isi(q))); }));
};
/* ===== jadwal sampel: frame yang seluruh layarnya melesat digambar beberapa kali lalu dirata-ratakan di luar peramban ===== */
export type Laju = (t: number) => number;
export const gabungLaju = (...L: Laju[]): Laju => (t) => Math.max(0, ...L.map((f) => f(t)));
/** rentang yang disebut langsung: [mulai, selesai, kira-kira px per frame] */
export const lajuRentang = (R: [number, number, number][]): Laju => (t) => Math.max(0, ...R.map(([a, b, v]) => (t >= a && t <= b ? v : 0)));
export const jadwal = (laju?: Laju) => { const T: number[] = [], N: number[] = [], S: boolean[] = [], F = Math.round(DUR * FPS), sk = 1920 / Math.max(W, H); for (let f = 0; f < F; f++) { const t = f / FPS, l = (laju ? laju(t) : 0) * sk, n = l < 9 ? 1 : Math.round(clamp(l * .5 / 3.2, 5, 22)); N.push(n); for (let k = 0; k < n; k++) { T.push(n === 1 ? t : t + ((k + .5) / n - .5) * (.5 / FPS)); S.push(n > 1); } } return {T, N, S}; };
