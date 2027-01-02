// Render bertahap, bisa dilanjutkan kalau terputus.
//   node render.mjs                      semua potongan yang belum ada ATAU dibuat sebelum kode, foto, atau potongan klip berubah (skala 2 = 4K dari kanvas 1080)
//   node render.mjs --skala 1            1080p
//   node render.mjs --ulang 12.4-13.1    sesudah mengubah SATU bagian: hanya potongan di detik itu yang dirender ulang, sisanya dianggap tetap benar (boleh dipisah koma)
//   --menit 9                            berhenti rapi sebelum batas waktu perintah; jalankan lagi untuk melanjutkan
import {bundle} from '@remotion/bundler'; import {openBrowser, renderMedia, selectComposition} from '@remotion/renderer'; import fs from 'fs'; import os from 'os'; import {arg, media, opt, proyek, rusak, sidik} from './browser.mjs';
const P = proyek(), skala = +arg('skala', 2), batas = +arg('menit', 1e6) * 6e4, T0 = Date.now(), D = `out/potongan_${skala}`; fs.mkdirSync(D, {recursive: true});
await media(); const serveUrl = await bundle({entryPoint: './src/index.ts', onProgress: () => {}}), b = await openBrowser('chrome', {logLevel: 'error', ...opt()}), c = await selectComposition({serveUrl, id: 'Main', puppeteerInstance: b, logLevel: 'error', ...opt()});
const N = c.durationInFrames, S = P.fps * 4, n = Math.ceil(N / S), nama = (i) => `${D}/${String(i).padStart(3, '0')}.mp4`;
if (arg('ulang')) for (const r of String(arg('ulang')).split(',')) { const [a, z = a] = r.split('-').map(Number); for (let i = Math.floor(a * P.fps / S); i <= Math.floor(z * P.fps / S); i++) fs.rmSync(nama(i), {force: true}); }
for (let i = n; fs.existsSync(nama(i)); i++) fs.rmSync(nama(i));
// tiap potongan diberi cap sidik sumbernya; cap lama = gambar lama, tidak boleh dipakai diam-diam
const CAP = `${D}/cap.json`, cap = fs.existsSync(CAP) ? JSON.parse(fs.readFileSync(CAP, 'utf8')) : {}, S0 = sidik(), simpan = () => fs.writeFileSync(CAP, JSON.stringify(cap)), basi = [];
for (let i = 0; i < n; i++) if (fs.existsSync(nama(i)) && cap[i] !== S0) { if (arg('ulang')) cap[i] = S0; else { basi.push(i); fs.rmSync(nama(i)); delete cap[i]; } }
if (basi.length) console.log(`Kode, foto, atau potongan klip berubah sejak render terakhir: ${basi.length} potongan dirender ulang. Kalau yang berubah hanya satu bagian, lain kali pakai --ulang detik-detik`);
simpan();
let lama = 0;
for (let i = 0; i < n; i++) {
  if (fs.existsSync(nama(i))) continue;
  if (Date.now() - T0 + lama * 1.15 > batas) { console.log(`BERHENTI SEMENTARA di potongan ${i}/${n}; jalankan perintah yang sama lagi`); process.exit(0); }
  const t = Date.now(), tmp = nama(i).replace('.mp4', '.tmp.mp4');
  for (let coba = 0; ; coba++) {
    await renderMedia({serveUrl, composition: c, codec: 'h264', frameRange: [i * S, Math.min(N, (i + 1) * S) - 1], outputLocation: tmp, scale: skala, concurrency: Math.max(1, Math.min(8, os.cpus().length)), imageFormat: 'jpeg', jpegQuality: 93, crf: 17, x264Preset: 'veryfast', pixelFormat: 'yuv420p', colorSpace: 'bt709', muted: true, overwrite: true, timeoutInMilliseconds: 120000, puppeteerInstance: b, logLevel: 'error', ...opt()});
    const r = rusak(tmp); if (!r.length) break;
    console.log(`frame jatuh di ${r.map((q) => ((i * S + q) / P.fps).toFixed(2)).join(', ')} dtk${coba < 2 ? ': potongan ini diulang' : ' TETAP ada setelah 3 kali, periksa adegannya'}`); if (coba >= 2) break;
  }
  if (sidik() !== S0) { fs.rmSync(tmp, {force: true}); console.log('BERHENTI: kode atau foto diubah selagi merender. Jalankan perintah yang sama lagi'); process.exit(1); }
  fs.renameSync(tmp, nama(i)); cap[i] = S0; simpan(); lama = Date.now() - t; console.log(`${i + 1}/${n}  ${(lama / 1000).toFixed(0)} dtk`);
}
console.log('SELESAI RENDER'); process.exit(0);
