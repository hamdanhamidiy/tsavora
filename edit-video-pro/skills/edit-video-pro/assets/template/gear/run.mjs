// Render urutan roda gigi 3D ke media/gir/0001.webp (40 frame = satu langkah gigi, bisa diulang mulus).
// Sekali jalan: npm i three esbuild puppeteer-core && node gear/run.mjs
import esbuild from 'esbuild'; import puppeteer from 'puppeteer-core'; import fs from 'fs'; import {execFileSync} from 'child_process'; import {chrome} from '../browser.mjs';
await esbuild.build({entryPoints: ['gear/main.js'], bundle: true, outfile: 'gear/out.js', format: 'iife', logLevel: 'error'});
fs.writeFileSync('gear/i.html', '<body style="margin:0"><script src="out.js"></script>'); fs.mkdirSync('gear/f', {recursive: true}); fs.mkdirSync('media/gir', {recursive: true});
const b = await puppeteer.launch({executablePath: chrome(), args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message)); await pg.setViewport({width: 1080, height: 1500}); await pg.goto('file://' + process.cwd() + '/gear/i.html'); await pg.waitForFunction('window.ready');
for (let i = 0; i < 40; i++) { const o = `media/gir/${String(i + 1).padStart(4, '0')}.webp`; if (fs.existsSync(o)) continue; const u = await pg.evaluate((x) => window.draw(x), i / 40), f = `gear/f/${i}.png`; fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64')); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-c:v', 'libwebp', '-quality', '90', o]); fs.rmSync(f); if (i % 10 === 0) console.log('gir', i + 1, '/ 40'); }
await b.close(); console.log('selesai');
