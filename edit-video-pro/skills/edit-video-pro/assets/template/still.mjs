// Gambar diam untuk dicek mata. node still.mjs 0.5 2.1 7.25 [--skala 0.4]  -> out/lihat.jpg (lembar kontak) + out/f_2.10.jpg
import {bundle} from '@remotion/bundler'; import {openBrowser, renderStill, selectComposition} from '@remotion/renderer'; import {execFileSync} from 'child_process'; import {arg, media, opt, proyek} from './browser.mjs';
const P = proyek(), skala = +arg('skala', 0.4), ts = []; for (const a of process.argv.slice(2)) { if (a.startsWith('--')) break; ts.push(+a); }
await media(); const serveUrl = await bundle({entryPoint: './src/index.ts', onProgress: () => {}}), b = await openBrowser('chrome', {logLevel: 'error', ...opt()}), c = await selectComposition({serveUrl, id: 'Main', puppeteerInstance: b, logLevel: 'error', ...opt()}), out = [];
for (const t of ts) { const f = Math.min(c.durationInFrames - 1, Math.round(t * P.fps)), o = `out/f_${t.toFixed(2)}.jpg`; try { await renderStill({serveUrl, composition: c, frame: f, output: o, imageFormat: 'jpeg', jpegQuality: 90, scale: skala, puppeteerInstance: b, logLevel: 'error', ...opt(), overwrite: true, timeoutInMilliseconds: 60000, onBrowserLog: (l) => l.type === 'error' && console.log(t, l.text.slice(0, 300))}); } catch (e) { console.log(`GAGAL di ${t} dtk: ${String(e.message).split('\n')[0].slice(0, 400)}`); process.exit(1); } out.push(o); }
execFileSync('python3', ['-c', `import cv2,numpy as np,sys,json
F,T,k=json.loads(sys.argv[1]);B=[]
for f,t in zip(F,T):
    a=cv2.imread(f);z=max(.5,a.shape[1]/520);b=np.full((int(a.shape[0]+46*z),a.shape[1]+8,3),255,'u1');b[4:4+a.shape[0],4:-4]=a;cv2.putText(b,t,(10,int(b.shape[0]-12*z)),0,z*.9,(40,40,40),max(1,round(z*1.6)),cv2.LINE_AA);B.append(b)
while len(B)%k:B.append(np.full_like(B[0],255))
cv2.imwrite('out/lihat.jpg',np.vstack([np.hstack(B[i:i+k]) for i in range(0,len(B),k)]),[1,90])`, JSON.stringify([out, ts.map((t, i) => `${i + 1}:  ${t}`), Math.min(out.length, P.w > P.h ? 4 : 7)])]); console.log(`durasi ${(c.durationInFrames / P.fps).toFixed(2)} dtk -> out/lihat.jpg`); process.exit(0);
