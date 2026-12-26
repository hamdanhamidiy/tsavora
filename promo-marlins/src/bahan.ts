import {useEffect, useState} from 'react'; import * as THREE from 'three'; import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
export const NAVY = '#0B1F3F', BIRU = '#1554D1', MUDA = '#8FC5FF', PUTIH = '#FFFFFF';
export type Tek = {t: THREE.Texture; w: number; h: number}; export const TX: Record<string, Tek> = {};
const NAMA = ['depan', 'tes-1', 'tes-2', 'tes-3', 'tes-4', 'tes-5', 'tes-1-pilih', 'bahas-tutup', 'bahas-buka', ...Array.from({length: 10}, (_, i) => `paket-${i + 1}`), 'hasil', 'sertifikat', 'cek-isi', 'cek'];
const jadi = (s: HTMLImageElement | HTMLCanvasElement) => { const t = s instanceof HTMLCanvasElement ? new THREE.CanvasTexture(s) : new THREE.Texture(s); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return {t, w: s.width, h: s.height}; };
const gambar = (u: string) => new Promise<HTMLImageElement>((y, n) => { const i = new Image(); i.onload = () => i.decode().then(() => y(i), () => y(i)); i.onerror = () => n(new Error('gagal memuat ' + u)); i.src = staticFile(u); });
const kanvas = (w: number, h: number, f: (c: CanvasRenderingContext2D) => void) => { const k = document.createElement('canvas'); k.width = w; k.height = h; const c = k.getContext('2d')!; f(c); return jadi(k); };
const tulis = (c: CanvasRenderingContext2D, x: string, X: number, Y: number, s: number, w: number, warna: string, rata: CanvasTextAlign = 'left', ls = -.02) => { c.font = `${w} ${s}px Geist`; c.letterSpacing = `${ls * s}px`; c.fillStyle = warna; c.textAlign = rata; c.fillText(x, X, Y); };
const muat = async () => {
  const f = new FontFace('Geist', `url(${staticFile('huruf/geist-latin-wght-normal.woff2')})`, {weight: '100 900'}); await f.load(); (document.fonts as unknown as {add: (f: FontFace) => void}).add(f);
  await Promise.all(NAMA.map(async (n) => { TX[n] = jadi(await gambar(`ui/${n}.jpg`)); })); const logo = await gambar('ui/logo.png');
  /* muka kartu kunci kabin */
  TX.kartu = kanvas(1712, 1072, (c) => { const g = c.createLinearGradient(0, 0, 1712, 1072); g.addColorStop(0, '#1A62E8'); g.addColorStop(.55, BIRU); g.addColorStop(1, '#0D2F78'); c.fillStyle = g; c.fillRect(0, 0, 1712, 1072);
    [[720, 60, .16], [800, 70, .22], [890, 60, .32]].forEach(([y, a, o], i) => { c.beginPath(); c.moveTo(0, 1072); for (let x = 0; x <= 1712; x += 8) c.lineTo(x, y + Math.sin(x / 270 + i * 1.7) * a); c.lineTo(1712, 1072); c.closePath(); c.fillStyle = `rgba(143,197,255,${o})`; c.fill(); });
    c.fillStyle = '#fff'; c.beginPath(); c.arc(210, 205, 118, 0, 7); c.fill(); c.drawImage(logo, 112, 109, 196, 191); tulis(c, 'LTE Cruise', 372, 235, 92, 650, '#fff');
    tulis(c, 'Cabin', 100, 560, 70, 450, MUDA, 'left', 0); tulis(c, '8042', 90, 790, 270, 680, '#fff', 'left', -.03); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 16; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(1430, 210, 45 + i * 48, -.75, .75); c.stroke(); } });
  TX.balon = kanvas(1600, 760, (c) => { tulis(c, 'Tamu', 110, 175, 76, 500, '#5B6B85', 'left', 0); tulis(c, 'Could I have two', 105, 370, 144, 620, NAVY, 'left', -.03); tulis(c, 'extra towels, please?', 105, 550, 144, 620, NAVY, 'left', -.03); });
  TX.nomor = kanvas(640, 280, (c) => { c.fillStyle = NAVY; c.fillRect(0, 0, 640, 280); tulis(c, '8042', 320, 205, 190, 620, '#fff', 'center'); });
  TX.tombol = kanvas(1400, 280, (c) => { c.fillStyle = BIRU; c.fillRect(0, 0, 1400, 280); tulis(c, 'Mulai Test 1 gratis', 640, 176, 112, 600, '#fff', 'center'); c.strokeStyle = '#fff'; c.lineWidth = 11; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(1190, 140); c.lineTo(1270, 140); c.moveTo(1236, 106); c.lineTo(1270, 140); c.lineTo(1236, 174); c.stroke(); });
  TX.putih = kanvas(16, 16, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 16, 16); }); TX.biru = kanvas(16, 16, (c) => { c.fillStyle = BIRU; c.fillRect(0, 0, 16, 16); });
  TX.navy = kanvas(16, 16, (c) => { c.fillStyle = NAVY; c.fillRect(0, 0, 16, 16); });
  /* angka skor memakai huruf, tebal, dan jarak yang sama dengan halaman hasil */
  for (let n = 0; n <= 78; n++) angka[n] = null;
};
const angka: (Tek | null)[] = []; export const skor = (n: number) => angka[n] ??= kanvas(560, 420, (c) => { c.clearRect(0, 0, 560, 420); c.font = '640 403.2px Geist'; c.letterSpacing = '-14.5px'; c.fillStyle = '#fff'; c.textBaseline = 'alphabetic'; c.fillText(String(n), 0, 350); });
let janji: Promise<void> | null = null, sudah = false;
export const useBahan = () => { const [ok, set] = useState(sudah); const [h] = useState(() => sudah ? null : delayRender('bahan 3D', {timeoutInMilliseconds: 110000})); useEffect(() => { if (h === null) return; (janji ??= muat()).then(() => { sudah = true; set(true); continueRender(h); }).catch(cancelRender); }, [h]); return ok; };
