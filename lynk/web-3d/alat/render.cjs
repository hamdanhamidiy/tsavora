// node alat/render.cjs [benda ...]  -> aset/*.webp (butuh playwright, ffmpeg, dan server di folder web-3d: python3 -m http.server 8123)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const LUAR = { sinema: 'skill-video', kurva: 'skill-motion', laptop: 'skill-web' }, semua = ['sinema', 'kurva', 'laptop', 'citra', 'tenun', 'sentimen', 'mlstudio', 'umkm', 'palu', 'papan'], KARYA = ['kapal', 'emas', 'lahan', 'layar'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), daftar = process.argv.slice(2).length ? process.argv.slice(2) : semua, T = process.env.THREE_LOKAL;
  const satu = async n => { const p = await b.newPage({ viewport: KARYA.includes(n) ? { width: 1600, height: 1200 } : { width: 1000, height: 1000 } }); p.on('pageerror', e => console.log(n, 'ERR', e.message));
    if (T) await p.route('**/cdn.jsdelivr.net/**', r => r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(path.join(T, r.request().url().split('three@0.180.0/')[1])) }));
    await p.goto(`http://localhost:8123/alat/${KARYA.includes(n) ? 'render-karya' : 'render'}.html?benda=${n}`); await p.waitForFunction(() => document.title.startsWith('siap'), null, { timeout: 90000 });
    const d = await p.evaluate(() => document.querySelector('canvas').toDataURL('image/png')), keluar = path.join(__dirname, '../aset', (LUAR[n] || (KARYA.includes(n) ? 'karya-' : 'arsip-') + n)); fs.writeFileSync(keluar + '.png', Buffer.from(d.split(',')[1], 'base64'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', keluar + '.png', '-vf', KARYA.includes(n) ? 'scale=1400:-1' : 'scale=800:-1', '-c:v', 'libwebp', '-quality', '84', keluar + '.webp']); fs.unlinkSync(keluar + '.png'); await p.close(); };
  for (let i = 0; i < daftar.length; i += 4) await Promise.all(daftar.slice(i, i + 4).map(n => satu(n).catch(e => console.log(n, e.message.slice(0, 200)))));
  await b.close();
})();
