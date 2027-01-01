// Membungkus cerita.js + naskah.json + waktu.json + merk.json + mesin menjadi satu halaman.
import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
const AKAR = path.resolve(import.meta.dirname, '..');
export const baca = (f, d) => (fs.existsSync(path.join(AKAR, f)) ? JSON.parse(fs.readFileSync(path.join(AKAR, f), 'utf8')) : d);
const cariHuruf = (s, baku) => { const [n, w = '800'] = (s ?? baku).split('/'), d = path.join(AKAR, 'node_modules/@fontsource', n, 'files'); if (!fs.existsSync(d)) throw new Error(`huruf "${n}" belum terpasang. Jalankan: npm i @fontsource/${n}`); const a = fs.readdirSync(d).filter((f) => f.endsWith('-normal.woff2') && f.startsWith(`${n}-latin-`) && !f.includes('latin-ext')), b = a.map((f) => [f, +f.match(/-(\d+)-normal/)[1]]).sort((p, q) => Math.abs(p[1] - w) - Math.abs(q[1] - w))[0]; return path.join(d, b[0]); };
/** hasil: folder berisi halaman siap pakai. Tiap panggilan memakai folder sendiri supaya render dan lihat tidak saling menimpa. */
export const bangun = async ({cerita = 'cerita.js', skala = 1, tujuan}) => {
  const merk = baca('merk.json', {}), out = path.join(AKAR, tujuan); fs.mkdirSync(out, {recursive: true});
  for (const f of ['naskah.json', 'waktu.json']) if (!fs.existsSync(path.join(AKAR, f))) throw new Error(`${f} belum ada`);
  fs.writeFileSync(path.join(out, 'masuk.js'), `import * as cerita from ${JSON.stringify(path.join(AKAR, cerita))};
import naskah from ${JSON.stringify(path.join(AKAR, 'naskah.json'))}; import waktu from ${JSON.stringify(path.join(AKAR, 'waktu.json'))};
import cap from ${JSON.stringify(cariHuruf(merk.huruf?.teks, 'montserrat/800'))}; import besar from ${JSON.stringify(cariHuruf(merk.huruf?.besar, 'lilita-one/400'))};
import {mulai} from ${JSON.stringify(path.join(AKAR, 'mesin/utama.js'))};
window.siap = (async () => { for (const [n, u] of [['Cap', cap], ['Besar', besar]]) { const f = new FontFace(n, 'url(' + u + ')'); await f.load(); document.fonts.add(f); } window.A = mulai({cerita, naskah, waktu, merk: ${JSON.stringify(merk)}, skala: ${skala}}); document.body.append(window.A.kanvas); return {dur: window.A.DUR, fps: window.A.fps}; })();
window.foto = async (t, m = .94, op) => { const l = window.A.gambar(t, op); const b = await window.A.jpeg(m), u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return [btoa(s), l]; };`);
  await build({entryPoints: [path.join(out, 'masuk.js')], outfile: path.join(out, 'main.js'), bundle: true, format: 'iife', loader: {'.woff2': 'dataurl', '.png': 'dataurl', '.jpg': 'dataurl', '.svg': 'dataurl'}, logLevel: 'error', nodePaths: [path.join(AKAR, 'node_modules')], absWorkingDir: AKAR});
  fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#000"><script src="main.js"></script>'); return path.join(out, 'index.html');
};
export const chrome = () => { if (process.env.CHROME) return process.env.CHROME; for (const d of ['/opt/pw-browsers', path.join(process.env.HOME ?? '', '.cache/ms-playwright')]) if (fs.existsSync(d)) for (const n of fs.readdirSync(d).filter((f) => /^chromium-\d+$/.test(f)).sort().reverse()) for (const s of ['chrome-linux64', 'chrome-linux']) { const p = path.join(d, n, s, 'chrome'); if (fs.existsSync(p)) return p; } for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']) if (fs.existsSync(p)) return p; throw new Error('Chrome tidak ditemukan. Setel CHROME=/jalur/ke/chrome'); };
export const buka = async (html) => {
  const b = await puppeteer.launch({executablePath: chrome(), headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--disable-dev-shm-usage']});
  const p = await b.newPage(); await p.setViewport({width: 540, height: 960}); const galat = []; p.on('pageerror', (e) => galat.push(String(e?.stack ?? e))); p.on('console', (m) => { if (m.type() === 'error' || /THREE|WebGL/.test(m.text())) galat.push(m.text()); });
  await p.goto('file://' + html); let info; try { info = await p.evaluate(() => window.siap); } catch (e) { await b.close(); throw new Error(galat.concat(String(e.message)).slice(0, 3).join('\n')); } if (!info) { await b.close(); throw new Error(galat.join('\n') || 'halaman gagal dimuat'); }
  return {b, p, info, galat, foto: async (t, m, op) => { const [s, l] = await p.evaluate((...a) => window.foto(...a), t, m, op); return {gambar: Buffer.from(s, 'base64'), lapor: l}; }};
};
export {AKAR};
