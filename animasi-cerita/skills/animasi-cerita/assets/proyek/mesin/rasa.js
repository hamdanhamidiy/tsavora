// Rasa adegan: warna suasana hati, bentuk mulut menurut huruf, dan bingkai pandangan orang pertama.
import {campur, derau, halus, jepit} from './util.js';
/**
 * nada adegan, dipasang di bidikan: nada: 'tegang'. Warna filmnya bergeser, set dan cahayanya tetap.
 * nadaDi: 's12:kata' = bergeser pelan mulai kata itu (saat kabar buruk diucapkan).
 */
export const NADA = {
  hangat: {warna: 1.1, paparan: 1.04, sudut: 0.3, bayang: '#5a2a3a', sorot: '#ffcf8a', kuat: 0.6},
  dingin: {warna: 0.84, paparan: 0.96, sudut: 0.42, bayang: '#12305e', sorot: '#cfe2ff', kuat: 0.7},
  tegang: {warna: 0.9, paparan: 0.9, sudut: 0.56, bayang: '#0e2a3a', sorot: '#ffc27a', kuat: 0.8},
  sepi: {warna: 0.66, paparan: 0.95, sudut: 0.46, bayang: '#26345a', sorot: '#dfe4ee', kuat: 0.75},
  marah: {warna: 1.08, paparan: 0.94, sudut: 0.52, bayang: '#3a0f22', sorot: '#ff9f6a', kuat: 0.75},
  lega: {warna: 1.14, paparan: 1.1, sudut: 0.22, bayang: '#3f4a7a', sorot: '#ffe9b8', kuat: 0.6},
  konyol: {warna: 1.18, paparan: 1.06, sudut: 0.2, bayang: '#3a3a8a', sorot: '#fff0b0', kuat: 0.5},
};
// bentuk mulut tiap vokal: b = bukaan, l = lebar
const V = {a: [0.95, 1.04], i: [0.36, 1.26], u: [0.46, 0.5], e: [0.58, 1.14], o: [0.76, 0.66]}, TUTUP = [0, 0.86], SELA = [0.24, 0.98], urai = new Map();
/** suku kata sebuah kata menjadi deret [bagian waktu, bukaan, lebar] */
const suku = (w) => {
  let r = urai.get(w); if (r) return r; const s = w.toLowerCase().replace(/[^a-z]/g, ''), K = []; let kons = '';
  for (const h of s) { if (V[h]) { K.push([kons, h]); kons = ''; } else kons += h; }
  if (!K.length) K.push(['', 'e'], ['', 'a']); r = []; const n = K.length;
  K.forEach(([k, v], i) => { r.push([i / n, .../[mbp]/.test(k) ? TUTUP : i || k ? SELA : [V[v][0] * 0.6, V[v][1]]]); r.push([(i + 0.42) / n, ...V[v]]); });
  r.push([1, ...(/[mbp]$/.test(kons) ? TUTUP : [0.1, 0.95])]); urai.set(w, r); return r;
};
/** bentuk mulut pada detik t untuk kalimat id; null bila di antara kata (mulut menutup) */
export const hurufMulut = (kata, id, t) => {
  let w = null, n = null; for (const q of kata) { if (q.k !== id) continue; if (q.t - 0.04 <= t) w = q; else { n = q; break; } } if (!w) return {b: 0, l: 0.95};
  const e = Math.min(w.e, n ? n.t : w.e), p = (t + 0.03 - w.t) / Math.max(0.08, e - w.t); if (p >= 1) { const s = jepit((t + 0.03 - e) / 0.09); return {b: 0.1 * (1 - s), l: 0.95}; }
  const r = suku(w.w); let i = 0; while (i + 1 < r.length && r[i + 1][0] <= p) i++; const a = r[i], z = r[Math.min(r.length - 1, i + 1)], k = halus((p - a[0]) / Math.max(1e-3, z[0] - a[0])); return {b: campur(a[1], z[1], k), l: campur(a[2], z[2], k)};
};
/** bingkai: 'teropong' | 'lubang' (lubang kunci) | 'celah' (pintu sedikit terbuka). Penonton melihat lewat mata tokohnya */
export const lukisBingkai = (x, W, H, u, t, jenis) => {
  const gx = derau(t * 0.7, 51) * W * 0.018, gy = derau(t * 0.6, 52) * H * 0.008, cx = W / 2 + gx, cy = H * 0.42 + gy, b = halus(u / 0.3), lubang = (c, k) => {
    if (jenis === 'teropong') { const r = W * 0.31 * k; for (const s of [-1, 1]) { c.moveTo(cx + s * W * 0.16 + r, cy); c.arc(cx + s * W * 0.16, cy, r, 0, Math.PI * 2); } }
    else if (jenis === 'lubang') { const r = W * 0.27 * k; c.moveTo(cx + r * 0.5, cy + r * 0.86); c.arc(cx, cy, r, Math.PI / 3, Math.PI * 2 + Math.PI * 2 / 3 - Math.PI * 2 + Math.PI * 2, true); c.lineTo(cx - r * 0.95, cy + r * 2.7); c.lineTo(cx + r * 0.95, cy + r * 2.7); c.closePath(); }
    else if (jenis === 'celah') { const l = W * 0.3 * k; c.rect(cx - l, -10, l * 2, H + 20); }
    else throw new Error(`bingkai "${jenis}" tidak ada. Pilihan: teropong, lubang, celah`);
  };
  const L = (lukisBingkai.c ??= document.createElement('canvas')); if (L.width !== W) { L.width = W; L.height = H; } const y = L.getContext('2d'); y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, W, H); y.fillStyle = '#07060a'; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'destination-out';
  y.filter = `blur(${W * 0.012}px)`; y.fillStyle = '#000'; y.beginPath(); lubang(y, campur(0.9, 1, b)); y.fill('nonzero'); y.filter = 'none'; x.save(); x.globalAlpha = 0.97; x.drawImage(L, 0, 0); x.restore();
};
