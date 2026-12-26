// node tiga/run.mjs                 render semua adegan di tiga/daftar.json -> media/3d/<id>/0001.*  (30 fps)
// node tiga/run.mjs timbang tombol  hanya itu.   --cek 0.5,1.2 = beberapa detik saja -> out/3d_<id>_<t>.*
import esbuild from 'esbuild'; import puppeteer from 'puppeteer-core'; import fs from 'fs'; import {execSync} from 'child_process';
const chrome = process.env.CHROME ?? execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome /usr/bin/google-chrome /usr/bin/chromium 2>/dev/null | head -1').toString().trim();
const D = JSON.parse(fs.readFileSync('tiga/daftar.json', 'utf8')), a = process.argv.slice(2), ic = a.indexOf('--cek'), cek = ic < 0 ? null : a[ic + 1].split(',').map(Number), pilih = a.filter((x, i) => !x.startsWith('--') && (ic < 0 || i !== ic + 1));
const f64 = (f) => 'data:font/woff2;base64,' + fs.readFileSync(f).toString('base64'), js = (await esbuild.build({entryPoints: ['tiga/main.js'], bundle: true, write: false, format: 'iife', minify: true, logLevel: 'error'})).outputFiles[0].text;
const b = await puppeteer.launch({executablePath: chrome, protocolTimeout: 300000, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}); fs.mkdirSync('out', {recursive: true});
for (const [id, s] of Object.entries(D.adegan)) {
  if (pilih.length && !pilih.includes(id)) continue;
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log(id, 'ERR', e.message)); await pg.setViewport({width: 1080, height: 1920}); await pg.setContent('<body style="margin:0"></body>');
  await pg.evaluate((q) => { window.Q = q; }, {adegan: s.jenis, E: {...s.E, lama: s.lama}, warna: D.warna, huruf: {IT: f64('public/fonts/it.woff2'), IS: f64('public/fonts/isi.woff2')}}); await pg.addScriptTag({content: js}); await pg.waitForFunction('window.ready||window.gagal', {timeout: 120000}); const g = await pg.evaluate('window.gagal'); if (g) throw new Error(id + ': ' + g);
  const n = Math.ceil(s.lama * 30) + 1, F = `media/3d/${id}`, dp = [], t0 = Date.now(); if (!cek) { fs.rmSync(F, {recursive: true, force: true}); fs.mkdirSync(F, {recursive: true}); }
  for (const t of cek ?? Array.from({length: n}, (_, i) => i / 30)) { const [u, d] = await pg.evaluate((x) => window.draw(x), t), e = u.slice(11, u.indexOf(';')).replace('jpeg', 'jpg'), o = cek ? `out/3d_${id}_${t}.${e}` : `${F}/${String(Math.round(t * 30) + 1).padStart(4, '0')}.${e}`; fs.writeFileSync(o, Buffer.from(u.split(',')[1], 'base64')); dp.push(d ? 1 : 0); }
  if (!cek) fs.writeFileSync(`${F}/info.json`, JSON.stringify({n, jenis: s.jenis, depan: dp})); console.log(id, cek ? 'cek' : n + ' frame', ((Date.now() - t0) / 1000).toFixed(0) + ' dtk'); await pg.close();
}
await b.close();
