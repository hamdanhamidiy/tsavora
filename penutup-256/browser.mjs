import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import {execSync} from 'child_process'; import {bundle} from '@remotion/bundler';
/** cari Chrome yang sudah ada; kalau tidak ada Remotion mengunduh sendiri. Paksa jalur lain lewat variabel CHROME. */
export const chrome = () => { for (const c of [process.env.CHROME, '/opt/pw-browsers/chromium', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe']) if (c && fs.existsSync(c) && fs.statSync(c).isFile()) return c; try { return execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome 2>/dev/null | head -1').toString().trim() || undefined; } catch { return undefined; } };
export const opt = () => { const c = chrome(); return c ? {browserExecutable: c, chromeMode: /headless.shell/.test(c) ? 'headless-shell' : 'chrome-for-testing'} : {}; };
export const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1] === undefined || process.argv[i + 1].startsWith('--') ? true : process.argv[i + 1]; };
const isi = (d) => fs.readdirSync(d, {withFileTypes: true}).flatMap((f) => f.isDirectory() ? isi(path.join(d, f.name)) : [path.join(d, f.name)]).sort();
/** sidik isi gambar: berubah kalau kode, bahan, atau ukuran video berubah. Musik dan efek suara tidak ikut. */
export const sidik = () => { const h = crypto.createHash('md5'); for (const f of [...isi('src'), ...isi('public')]) h.update(f).update(fs.readFileSync(f)); const {w, h: t, fps, dur, bpm} = JSON.parse(fs.readFileSync('video.json', 'utf8')); return h.update(JSON.stringify([w, t, fps, dur, bpm])).digest('hex'); };
/** bundel kode, dilewati kalau tidak ada yang berubah */
export const bundel = async () => { const s = sidik(), o = path.resolve('out/bundel'), c = path.join(o, 'sidik.txt'); if (fs.existsSync(c) && fs.readFileSync(c, 'utf8') === s) return o; await bundle({entryPoint: path.resolve('src/index.ts'), outDir: o, onProgress: () => {}}); fs.writeFileSync(c, s); return o; };
/** galat dari peramban panjangnya bisa ratusan baris; cukup pesan dan beberapa baris pertama */
const ringkas = (e) => { const L = String(e?.stack ?? e).split('\n').filter((x) => !/recursivelyTraverse|commitLayout|commitHook|commitMutation/.test(x)).slice(0, 6); console.log('GALAT ' + L.join('\n').slice(0, 900)); process.exit(1); };
process.on('uncaughtException', ringkas); process.on('unhandledRejection', ringkas);
