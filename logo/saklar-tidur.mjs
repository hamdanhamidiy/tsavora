// Paket logo Saklar tidur (nomor 49 yang asli). node saklar-tidur.mjs -> saklar-tidur/
import {createRequire} from 'module'; import fs from 'fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
// b = badan, t = totol, k = kepala, m = mata
const kot = (x, y, w, h, r, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
export const jerapah = (b, t, k, m, g = '') => `<g>${kot(77, 201, 359, 156, 78, b)}${[[136, 258, 17], [214, 248, 14], [186, 310, 20]].map(([x, y, r]) => kot(x - r, y - r, 2 * r, 2 * r, r * .5, t)).join('')}<path d="M334 230L329 152M381 230L387 152" stroke="${k}" stroke-width="20" stroke-linecap="round"/><circle cx="329" cy="152" r="18.5" fill="${k}"/><circle cx="387" cy="152" r="18.5" fill="${k}"/><circle cx="358" cy="279" r="62" fill="${k}"${g}/><circle cx="340" cy="275" r="11.5" fill="${m}"/><circle cx="379" cy="275" r="11.5" fill="${m}"/></g>`;
const V = {
  'utama': ['#2A170D', jerapah('#A8683A', '#6B3B1C', '#FFF1DC', '#2A170D')],
  'terang': ['#F6E9D7', jerapah('#A8683A', '#D79A63', '#3A2012', '#F6E9D7')],
  'karamel': ['#C98A4F', jerapah('#5A3018', '#8A5128', '#FFF4E3', '#3A2012')],
  'satu-warna': ['#5A3018', jerapah('#FFF1DC', '#5A3018', '#FFF1DC', '#5A3018', ' stroke="#5A3018" stroke-width="10"')],
  'hijau-asli': ['#1C1A2E', jerapah('#35DB82', '#1FA95F', '#FFFFFF', '#1C1A2E')],
};
const svg = (bg, isi, s = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"${s}>${bg ? `<rect width="512" height="512" fill="${bg}"/>` : ''}${isi}</svg>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1080, height: 1080}, deviceScaleFactor: 2});
const foto = async (nama, w, h, html, bening) => { await p.setViewportSize({width: w, height: h}); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.screenshot({path: `saklar-tidur/${nama}.png`, omitBackground: !!bening}); };
const F = `@font-face{font-family:H;src:url(data:font/woff2;base64,${fs.readFileSync('huruf.woff2').toString('base64')});font-weight:100 900}*{margin:0;box-sizing:border-box}svg{display:block}`;
for (const k in V) { fs.writeFileSync(`saklar-tidur/saklar-${k}.svg`, svg(...V[k])); await foto(`saklar-${k}`, 1080, 1080, `<style>${F}</style>${svg(V[k][0], V[k][1])}`); }
const U = V.utama[1]; fs.writeFileSync('saklar-tidur/saklar-tanpa-latar.svg', svg('', U)); await foto('saklar-tanpa-latar', 1080, 1080, `<style>${F}</style>${svg('', U)}`, 1);
const nama = (c, v) => `<style>${F}body{width:1600px;height:600px;display:flex;align-items:center;justify-content:center;gap:0;font-family:H;color:${c}}h1{font-size:190px;line-height:.92;font-weight:700;letter-spacing:-.025em;margin-left:0}</style><div style="width:560px">${svg('', v)}</div><h1>Tsavora<br>Studio</h1>`;
await foto('nama-untuk-latar-gelap', 1600, 600, nama('#FFF1DC', U), 1); await foto('nama-untuk-latar-terang', 1600, 600, nama('#3A2012', V.terang[1]), 1);
const img = (n) => `data:image/png;base64,${fs.readFileSync(`saklar-tidur/${n}.png`).toString('base64')}`;
await foto('lembar-final', 1080, 1500, `<style>${F}body{width:1080px;height:1500px;background:#fff;padding:60px;font-family:H;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-content:start}.c{border-radius:50%;width:100%}.p{grid-column:1/3;display:flex;align-items:center;gap:44px}.l{border-radius:36px;height:200px;display:flex;align-items:center;justify-content:center}.l img{height:170px}</style><div class=p><img class=c style="width:440px" src="${img('saklar-utama')}"><img class=c style="width:200px" src="${img('saklar-utama')}"><img class=c style="width:96px" src="${img('saklar-utama')}"><img class=c style="width:48px" src="${img('saklar-utama')}"></div><div style="grid-column:1/3;display:flex;gap:30px">${['terang', 'karamel', 'hijau-asli'].map((k) => `<img class=c style="width:300px;box-shadow:0 0 0 2px #eee" src="${img('saklar-' + k)}">`).join('')}</div><div class=l style="background:#2A170D;grid-column:1/3;height:250px"><img style="height:230px" src="${img('nama-untuk-latar-gelap')}"></div><div class=l style="background:#F6E9D7;grid-column:1/3;height:250px"><img style="height:230px" src="${img('nama-untuk-latar-terang')}"></div>`);
await b.close();
