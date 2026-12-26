// IT = grotesk tegas, IS = serif lembut. Ganti 4 file di public/fonts untuk karakter lain (lihat references/gaya.md).
import {continueRender, delayRender, staticFile} from 'remotion';
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all([
    new FontFace('IT', `url(${staticFile('fonts/it.woff2')})`, {weight: '100 900'}).load(),
    new FontFace('IT', `url(${staticFile('fonts/iti.woff2')})`, {weight: '100 900', style: 'italic'}).load(),
    new FontFace('IS', `url(${staticFile('fonts/isi.woff2')})`, {style: 'italic'}).load(),
    new FontFace('IS', `url(${staticFile('fonts/is.woff2')})`, {style: 'normal'}).load(),
  ]).then((fs) => { fs.forEach((x) => (document.fonts as any).add(x)); continueRender(h); });
}
