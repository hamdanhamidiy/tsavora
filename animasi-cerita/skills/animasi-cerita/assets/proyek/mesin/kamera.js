// Jalur kamera, resep gerak, sambungan halus, dan benda buram di depan lensa.
import {acak, campur, halus, jepit, keluar, masukKeluar} from './util.js';
const ANGKA = ['x', 'y', 'z', 'vh', 'yaw', 'pit', 'f', 'gx', 'gy', 'fov', 'rol', 'buka'];
/** campuran dua keadaan kamera; tinggi bingkai dicampur secara perbandingan supaya laju mendekatnya terasa rata */
export const sulam = (a, b, k) => { const o = {}; for (const n of ANGKA) o[n] = n === 'vh' ? Math.exp(campur(Math.log(a.vh), Math.log(b.vh), k)) : campur(a[n], b[n], k); return o; };
/**
 * titik-titik jalur: [[waktu, {ukuran, ke, sudut, pandang, geser, ..., lama}], ...]. Waktu = saat kamera TIBA.
 * lama = lama perjalanannya; sebelum itu kamera menunggu di titik sebelumnya. Tanpa lama, kamera melaju terus tanpa berhenti.
 */
export const susunJalur = (b, T) => {
  const {jalur, resep, gerak, ...dasar} = b.kam, isi = jalur.map(([w, o]) => [T(w, b.a), o]).sort((m, n) => m[0] - n[0]), H = []; let lalu = dasar;
  if (!isi.length) throw new Error(`kamera.jalur bidikan ${b.i + 1} kosong`); if (isi[0][0] > b.a + 0.05) H.push([b.a, dasar]);
  for (const [w, o] of isi) { const {lama, ...c} = {...lalu, ...o}; if (o.lama !== undefined && H.length) { const m = Math.max(H.at(-1)[0] + 0.02, w - o.lama); if (m > H.at(-1)[0] + 0.03) H.push([m, lalu]); } H.push([w, c]); lalu = c; }
  return H;
};
/** lengkung tanpa loncatan dan tanpa kelewatan (Hermite monoton) pada tiap angka kamera */
export const antara = (J, t) => {
  if (J.length === 1 || t <= J[0][0]) return {...J[0][1]}; const n = J.length; if (t >= J[n - 1][0]) return {...J[n - 1][1]}; let i = 0; while (i + 2 < n && J[i + 1][0] <= t) i++;
  const o = {}, h = J[i + 1][0] - J[i][0], u = (t - J[i][0]) / h, nilai = (k, a) => (a === 'vh' ? Math.log(J[k][1].vh) : J[k][1][a]), lereng = (k, a) => (nilai(k + 1, a) - nilai(k, a)) / (J[k + 1][0] - J[k][0]), garis = (k, a) => { if (k === 0 || k === n - 1) return 0; const p = lereng(k - 1, a), q = lereng(k, a); if (p * q <= 0) return 0; const h0 = J[k][0] - J[k - 1][0], h1 = J[k + 1][0] - J[k][0], w0 = 2 * h1 + h0, w1 = h1 + 2 * h0; return (w0 + w1) / (w0 / p + w1 / q); };
  for (const a of ANGKA) { const p = nilai(i, a), q = nilai(i + 1, a), m = garis(i, a) * h, l = garis(i + 1, a) * h, u2 = u * u, u3 = u2 * u, v = (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * m + (-2 * u3 + 3 * u2) * q + (u3 - u2) * l; o[a] = a === 'vh' ? Math.exp(v) : v; }
  return o;
};
/** resep gerak siap pakai: kamera: {resep: 'ungkap', dari: 'meteran', ke: 'bayu'}. Waktu di dalamnya sejak awal bidikan (detik), boleh ditimpa lewat "tiba". */
export const RESEP = {
  // mulai dari benda bukti, mundur sampai orangnya kelihatan
  ungkap: (c) => ({ukuran: 'detail', ke: c.dari ?? c.ke, sudut: c.sudutAwal ?? 0, jalur: [[c.tiba ?? '+1.7', {ukuran: c.ukuran ?? 'sedang', ke: c.ke, sudut: c.sudut ?? 22, pandang: c.pandang ?? 6, lama: c.lama ?? 1.05}]]}),
  // dari jauh dan tinggi, meluncur turun sampai ke muka
  hampiri: (c) => ({ukuran: 'jauh', sudut: (c.sudut ?? 0) + 34, pandang: 30, jalur: [[c.tiba ?? '+1.5', {ukuran: c.ukuran ?? 'dekat', sudut: c.sudut ?? 0, pandang: c.pandang ?? 3}]]}),
  // mengelilingi orang yang berhadapan
  keliling: (c, b) => ({ukuran: c.ukuran ?? 'penuh', sudut: -34, pandang: c.pandang ?? 8, jalur: [[c.tiba ?? '+3', {sudut: 34}]]}),
  // menyusur beberapa sasaran dalam satu napas: lewat: ['dompet', 'cici', 'salim']
  susur: (c) => { const L = c.lewat ?? [c.ke], A = Array.isArray(c.tiba), tiba = A ? 0 : parseFloat(c.tiba ?? 1.1 * (L.length - 1)); if (A ? c.tiba.length !== L.length - 1 : Number.isNaN(tiba)) throw new Error('resep susur: tiba berisi lama seluruh jalannya ("+2.4") atau satu waktu untuk tiap sasaran sesudah yang pertama (["s5:dompet", "s5:cici"])'); return {ukuran: c.ukuran ?? 'dekat', ke: L[0], sudut: -14, jalur: L.slice(1).map((k, i) => [A ? c.tiba[i] : `+${((tiba * (i + 1)) / (L.length - 1)).toFixed(2)}`, {ke: k, sudut: i % 2 ? -14 : 14}])}; },
  // naik menjauh: orangnya jadi kecil di tempat yang luas
  tinggal: (c) => ({ukuran: c.ukuran ?? 'sedang', sudut: c.sudut ?? 0, pandang: 2, jalur: [[c.tiba ?? '+3', {ukuran: 'jauh', sudut: (c.sudut ?? 0) + 18, pandang: 34}]]}),
  // turun dari langit ke tempat kejadian, pembuka tempat baru
  mendarat: (c) => ({ukuran: 'lanskap', sudut: (c.sudut ?? 0) - 20, pandang: 46, jalur: [[c.tiba ?? '+1.6', {ukuran: c.ukuran ?? 'penuh', sudut: c.sudut ?? 0, pandang: c.pandang ?? 5}]]}),
  // muncul dari balik benda
  intip: (c) => ({ukuran: c.ukuran ?? 'sedang', sudut: (c.sudut ?? 0) + 30, geser: [-0.9, 0], jalur: [[c.tiba ?? '+1.2', {sudut: c.sudut ?? 8, geser: [0, 0]}]]}),
  // mengikuti benda jatuh atau tetesan: dari "dari" ke "ke" dengan cepat
  jatuh: (c) => ({ukuran: c.ukuran ?? 'dekat', ke: c.dari, pandang: 12, jalur: [[c.tiba ?? '+0.9', {ke: c.ke, pandang: 24, lama: c.lama ?? 0.45}]]}),
};
// ---- sambungan dua gambar. x = layar berisi gambar baru, L = gambar lama
const maju = {kiri: [-1, 0], kanan: [1, 0], atas: [0, -1], bawah: [0, 1]};
export const gambarSulam = (x, xl, L, W, H, k, jenis, arah, [px, py]) => {
  x.save(); const e = halus(k);
  if (jenis === 'larut') { x.globalAlpha = 1 - e; x.drawImage(L, 0, 0); }
  else if (jenis === 'tembus') { const s = 1 + 1.5 * k * k; x.globalAlpha = 1 - halus((k - 0.15) / 0.6); x.translate(px, py); x.scale(s, s); x.drawImage(L, -px, -py); }
  else if (jenis === 'usap') { const [a, b] = maju[arah], p = masukKeluar(k), tebal = 0.34, g = a ? xl.createLinearGradient(a < 0 ? W : 0, 0, a < 0 ? 0 : W, 0) : xl.createLinearGradient(0, b < 0 ? H : 0, 0, b < 0 ? 0 : H), m = -tebal + p * (1 + tebal); g.addColorStop(jepit(m), 'rgba(0,0,0,0)'); g.addColorStop(jepit(m + tebal), 'rgba(0,0,0,1)'); if (m + tebal < 1) g.addColorStop(1, 'rgba(0,0,0,1)'); xl.globalCompositeOperation = 'destination-in'; xl.fillStyle = m + tebal <= 0 ? '#000' : g; xl.fillRect(0, 0, W, H); xl.globalCompositeOperation = 'source-over'; x.drawImage(L, a * W * 0.1 * p, b * H * 0.06 * p); }
  else if (jenis === 'lingkar') { const R = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)) * 1.04, r = R * masukKeluar(k), g = xl.createRadialGradient(px, py, Math.max(0, r * 0.9), px, py, r + 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); xl.globalCompositeOperation = 'destination-in'; xl.fillStyle = g; xl.fillRect(0, 0, W, H); xl.globalCompositeOperation = 'source-over'; x.drawImage(L, 0, 0); x.strokeStyle = 'rgba(255,240,210,.5)'; x.lineWidth = 7 * (1 - k); x.beginPath(); x.arc(px, py, r, 0, 7); x.stroke(); }
  x.restore();
};
/** tiang buram bercahaya tepi lewat tepat di depan lensa dan menyembunyikan potongan; k 0..1, tengahnya menutup penuh */
export const gambarLewat = (x, W, H, k, arah, su) => {
  const s = arah === 'kanan' ? -1 : 1, w = W * 1.75, c = campur(W + w * 0.62, -w * 0.62, k), X = s > 0 ? c : W - c, g = x.createLinearGradient(X - w / 2, 0, X + w / 2, 0), n = parseInt((su.bayang ?? '#2a3a66').slice(1), 16), dasar = [(n >> 16) & 255, (n >> 8) & 255, n & 255], hangat = [150, 92, 58], gelap = su.malam || su.dalam, q = gelap ? 0.62 : 0.85;
  const isi = (t, a) => `rgba(${dasar.map((v, i) => Math.round((v * 0.45 + hangat[i] * 0.55) * q * t))},${a})`; g.addColorStop(0, isi(0.6, 0)); g.addColorStop(0.22, isi(0.62, 0.97)); g.addColorStop(0.42, isi(1.05, 1)); g.addColorStop(0.56, isi(0.8, 1)); g.addColorStop(0.78, isi(1.35, 0.97)); g.addColorStop(1, isi(1.2, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const v = x.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(0,0,0,.28)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.36)'); x.globalAlpha = Math.max(0, 1 - Math.abs(k - 0.5) * 2.4); x.fillStyle = v; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
};
// ---- benda buram di depan lensa: memberi kedalaman tanpa menutupi cerita
const stok = new Map();
const warnaRata = (c, k) => { const n = parseInt((c ?? '#2a3a66').slice(1), 16), v = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((a) => Math.round(a * k)); return `rgb(${v})`; };
const BENTUK = {
  daun: (x, r, c, c2) => { for (const [k, w] of [[0, c], [1, c2]]) { x.strokeStyle = c; x.lineWidth = 9; x.beginPath(); x.moveTo(-10, 250 + k * 420); x.quadraticCurveTo(120, 230 + k * 420, 230, 330 + k * 400); x.stroke(); for (let i = 0; i < 8; i++) { const u = i / 7, X = -10 + 225 * u, Y = 250 + k * 420 + u * u * 80 - u * 30, a = (i % 2 ? 1 : -1) * (0.75 + r() * 0.35) + 0.35, l = 105 + r() * 60; x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = i % 3 ? w : c2; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * 0.4, -30 - r() * 12, l, 0); x.quadraticCurveTo(l * 0.4, 30 + r() * 12, 0, 0); x.fill(); x.restore(); } } },
  kusen: (x, r, c, c2) => { x.fillStyle = c; x.fillRect(0, -40, 190, 1120); x.fillStyle = c2; x.fillRect(150, -40, 34, 1120); },
  tiang: (x, r, c, c2) => { x.fillStyle = c; x.fillRect(0, -40, 150, 1120); x.fillStyle = c2; x.fillRect(104, -40, 22, 1120); },
  kain: (x, r, c, c2) => { for (let i = 0; i < 3; i++) { const X = i * 96, h = 560 + r() * 260; x.fillStyle = i % 2 ? c2 : c; x.beginPath(); x.moveTo(X, -40); x.lineTo(X + 118, -40); x.quadraticCurveTo(X + 92, h * 0.6, X + 112, h); x.quadraticCurveTo(X + 50, h + 34, X + 4, h - 6); x.closePath(); x.fill(); } },
  pagar: (x, r, c, c2) => { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? c2 : c; x.beginPath(); x.roundRect(8 + i * 92, 330 + r() * 30, 62, 760, 20); x.fill(); } x.fillStyle = c; x.fillRect(0, 520, 380, 46); },
  orang: (x, r, c, c2) => { x.fillStyle = c; x.beginPath(); x.ellipse(130, 420, 150, 172, 0, 0, 7); x.fill(); x.beginPath(); x.roundRect(-90, 590, 420, 520, 130); x.fill(); x.fillStyle = c2; x.beginPath(); x.ellipse(210, 400, 46, 120, 0.2, 0, 7); x.fill(); },
};
export const gambarDepan = (x, W, H, X, Y, sk, e, su, t) => {
  if (!BENTUK[e.jenis]) throw new Error(`depan "${e.jenis}" tidak ada. Pilihan: ${Object.keys(BENTUK).join(', ')}`); const gl = su.malam || su.dalam, hijau = e.jenis === 'daun', c = e.warna ?? (hijau ? (gl ? '#0e1f1c' : '#1f4a2a') : warnaRata(su.bayang, gl ? 0.42 : 0.62)), c2 = e.warna2 ?? (hijau ? (gl ? '#17332a' : '#3a7a38') : warnaRata(su.bayang, gl ? 0.7 : 0.95)), kc = e.jenis + c + c2; if (!stok.has(kc)) { const k = document.createElement('canvas'); k.width = 460; k.height = 1160; const y = k.getContext('2d'); y.filter = 'blur(13px)'; y.translate(40, 40); BENTUK[e.jenis](y, acak(3.3), c, c2); stok.set(kc, k); }
  const g = stok.get(kc), s = ((H * (e.besar ?? 1)) / 1080) * Math.min(2.4, sk), ay = Math.sin(t * 0.9) * (e.jenis === 'daun' || e.jenis === 'kain' ? 0.012 : 0); x.save(); x.globalAlpha = (e.kuat ?? 0.94) * jepit((2.5 - sk) / 0.5); x.translate(X, Y); x.rotate(ay + (e.sisi === 'atas' ? Math.PI / 2 : e.sisi === 'bawah' ? -Math.PI / 2 : 0)); if (e.sisi === 'kanan') x.scale(-1, 1); const masukL = { daun: 0.42, kusen: 0.5, tiang: 0.5, kain: 0.45, pagar: 0.5, orang: 0.5 }[e.jenis]; x.drawImage(g, -460 * s * (1 - masukL) * 0.86, -580 * s, 460 * s, 1160 * s); x.restore();
};
