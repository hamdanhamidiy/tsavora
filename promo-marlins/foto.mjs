// node foto.mjs "1,2-3/0.5" [ke] [skala] [kolom]  lembar gambar untuk adegan 3D: satu kanvas per gambar
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer'; import fs from 'fs'; import {execFileSync} from 'child_process'; import {bundel, opt} from './browser.mjs';
const [, , spec, ke = 'out/foto.jpg', sk = '.3', kol = '4'] = process.argv, T0 = Date.now();
const ts = spec.split(',').flatMap((q) => { if (!q.includes('-')) return [+q]; const [r, s = .1] = q.split('/'), [a, b] = r.split('-').map(Number), L = []; for (let x = a; x <= b + 1e-6; x += +s) L.push(+x.toFixed(3)); return L; });
const serveUrl = await bundel(), br = await openBrowser('chrome', {logLevel: 'error', ...opt()}), c = await selectComposition({serveUrl, id: 'Video', puppeteerInstance: br, logLevel: 'error', ...opt()}); const D = ke.replace(/\.jpg$/, '_f'); fs.rmSync(D, {recursive: true, force: true}); fs.mkdirSync(D, {recursive: true}); let n = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (n < ts.length) { const i = n++; await renderStill({serveUrl, composition: c, frame: Math.min(c.durationInFrames - 1, Math.round(ts[i] * c.fps)), output: `${D}/${String(i).padStart(3, '0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 92, scale: +sk, puppeteerInstance: br, logLevel: 'error', overwrite: true, timeoutInMilliseconds: 120000, ...opt(), onBrowserLog: (l) => l.type === 'error' && console.log('GALAT', l.text.slice(0, 500))}); } }));
execFileSync('python3', ['-c', `
import sys,glob
from PIL import Image,ImageDraw,ImageFont
f=sorted(glob.glob('${D}/*.jpg'));t='${ts.join(',')}'.split(',');k=min(${kol},len(f));I=[Image.open(x) for x in f];w,h=I[0].size
c=Image.new('RGB',(k*(w+6),-(-len(f)//k)*(h+6)))
F=ImageFont.load_default(18)
for i,m in enumerate(I):
    ImageDraw.Draw(m).text((6,h-24),t[i],fill='red',font=F);c.paste(m,(i%k*(w+6),i//k*(h+6)))
c.save('${ke}',quality=88)`]); fs.rmSync(D, {recursive: true}); console.log(ke, ts.length, ((Date.now() - T0) / 1000).toFixed(0) + ' dtk'); process.exit(0);
