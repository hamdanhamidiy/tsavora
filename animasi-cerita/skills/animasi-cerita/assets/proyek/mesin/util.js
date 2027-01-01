// Kurva, acak tetap, waktu. Semua gerak murni fungsi waktu: frame ke-n selalu sama walau dirender terpisah.
export const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const campur = (a, b, k) => a + (b - a) * k;
export const halus = (x) => { x = jepit(x); return x * x * (3 - 2 * x); };
export const keluar = (x) => 1 - Math.pow(1 - jepit(x), 3);
export const masuk = (x) => Math.pow(jepit(x), 3);
export const masukKeluar = (x) => { x = jepit(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
/** pegas 0 -> 1, lewat sedikit lalu duduk. f = kencang, d = redam */
export const pegas = (t, f = 13, d = 8) => (t <= 0 ? 0 : 1 - Math.exp(-d * t) * (Math.cos(f * t) + (d / f) * Math.sin(f * t)));
export const acak = (benih) => { let s = (Math.abs(Math.floor(benih * 7919)) % 2147483646) + 1; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
/** derau halus -1..1 tanpa loncatan */
export const derau = (t, b = 0) => { const h = (n) => { const x = Math.sin(n * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }, i = Math.floor(t), f = t - i, u = f * f * f * (f * (f * 6 - 15) + 10); return campur(h(i), h(i + 1), u) * 2 - 1; };
export const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const warnaCampur = (a, b, k) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(campur(v, q[i], k)).toString(16).padStart(2, '0')).join(''); };
export const gelapkan = (c, k = 0.2) => warnaCampur(c, '#000000', k);
export const terangkan = (c, k = 0.2) => warnaCampur(c, '#ffffff', k);
/** nilai pada daftar [[t, nilai], ...] yang berganti mendadak; mengembalikan [sebelum, sekarang, detik sejak ganti] */
export const tahap = (daftar, t) => { let i = 0; while (i + 1 < daftar.length && daftar[i + 1][0] <= t) i++; return [daftar[Math.max(0, i - 1)][1], daftar[i][1], i === 0 ? 99 : t - daftar[i][0]]; };
