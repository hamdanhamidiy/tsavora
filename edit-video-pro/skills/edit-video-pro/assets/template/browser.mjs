import fs from 'fs'; import http from 'http'; import path from 'path'; import {createHash} from 'crypto'; import {execFileSync, execSync} from 'child_process';
/** cari Chrome yang sudah ada; kalau tidak ada biarkan Remotion mengunduh sendiri */
export const chrome = () => { for (const c of [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe']) if (c && fs.existsSync(c)) return c; try { return execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome 2>/dev/null | head -1').toString().trim() || undefined; } catch { return undefined; } };
export const opt = () => { const c = chrome(); return c ? {browserExecutable: c, chromeMode: 'chrome-for-testing'} : {}; };
/** server media lokal, hidup selama perintah ini berjalan (frame footage terlalu besar untuk dibundel) */
export const media = () => new Promise((ok) => {
  const R = path.resolve('media'), T = {'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg'};
  const s = http.createServer((q, r) => { const f = path.join(R, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404, {'Access-Control-Allow-Origin': '*'}); return r.end(); } r.writeHead(200, {'Access-Control-Allow-Origin': '*', 'Content-Type': T[path.extname(f).toLowerCase()] ?? 'application/octet-stream', 'Cache-Control': 'max-age=3600'}); fs.createReadStream(f).pipe(r); });
  s.on('error', (e) => { if (e.code === 'EADDRINUSE') { console.log('port 9200 dipakai proses lain: hentikan render lain dulu'); process.exit(1); } throw e; });
  s.listen(9200, '127.0.0.1', () => ok(s));
});
export const proyek = () => JSON.parse(fs.readFileSync('project.json', 'utf8'));
/** sidik semua yang memengaruhi gambar: kode, waktu kata, potongan klip, foto, huruf. Suara dan judul tidak dihitung. */
export const sidik = () => {
  const h = createHash('sha1'), P = proyek(); for (const k of ['audio', 'judul', 'buang', 'bahasa']) delete P[k]; h.update(JSON.stringify(P));
  const berkas = (d) => !fs.existsSync(d) ? [] : fs.statSync(d).isDirectory() ? fs.readdirSync(d).sort().flatMap((x) => berkas(path.join(d, x))) : [d];
  for (const f of ['src', 'words.json', 'media/segs.json', 'media/gambar', 'public'].flatMap(berkas)) if (!f.endsWith('SUMBER.txt')) { h.update(f); h.update(fs.readFileSync(f)); }
  return h.digest('hex').slice(0, 16);
};
export const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[i + 1]; };
/** nomor frame yang jatuh jadi gelap sesaat (Chrome kadang gagal menggambar satu frame): gelap sendirian di antara dua frame yang mirip */
export const rusak = (file) => {
  const W = 54, H = 96, N = W * H, a = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `scale=${W}:${H}:flags=area,format=gray`, '-f', 'rawvideo', '-'], {maxBuffer: 2 ** 30}), n = a.length / N, m = [], out = [];
  const beda = (i, j) => { let s = 0; for (let k = 0; k < N; k++) s += Math.abs(a[i * N + k] - a[j * N + k]); return s / N; };
  for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < N; k++) s += a[i * N + k]; m.push(s / N); }
  for (let i = 1; i < n - 1; i++) if (m[i] < 0.6 * Math.min(m[i - 1], m[i + 1]) && Math.min(beda(i, i - 1), beda(i, i + 1)) > 3 * beda(i - 1, i + 1) + 1.5) out.push(i);
  return out;
};
