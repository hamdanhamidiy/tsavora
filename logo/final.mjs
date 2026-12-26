// Paket final logo Lapis. node final.mjs -> final/
import {createRequire} from 'module'; import fs from 'fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const WARNA = ['#FF7A59', '#6BE3C1', '#7FA8FF', '#FF8FC4', '#FFD04A'];
// k = warna kepala, m = warna mata, w = lima warna leher
export const lapis = (k, m, w) => `<g transform="translate(256 256) scale(1.1) translate(-235 -248.5)"><path d="M200 128V70M240 128V70" stroke="${k}" stroke-width="17" fill="none"/><circle cx="200" cy="66" r="15" fill="${k}"/><circle cx="240" cy="66" r="15" fill="${k}"/><ellipse cx="136" cy="138" rx="38" ry="16" fill="${k}" transform="rotate(18 136 138)"/><rect x="164" y="106" width="212" height="88" rx="40" fill="${k}"/><circle cx="286" cy="142" r="12" fill="${m}"/><circle cx="348" cy="146" r="6" fill="${m}"/>${[164, 150, 170, 154, 164].map((x, i) => `<rect x="${x}" y="${204 + i * 50}" width="112" height="42" rx="14" fill="${w[i]}"/>`).join('')}</g>`;
const V = {
  'utama-gelap': ['#121317', lapis('#FFD04A', '#121317', WARNA)],
  'terang': ['#F6F3EC', lapis('#FFC21F', '#121317', ['#FF6A45', '#2CC9A0', '#5B8CFF', '#FF6FB3', '#FFC21F'])],
  'kuning': ['#FFD04A', lapis('#121317', '#FFD04A', ['#121317', '#121317', '#121317', '#121317', '#121317'])],
  'satu-warna-putih': ['#121317', lapis('#fff', '#121317', Array(5).fill('#fff'))],
};
const svg = (bg, isi, s = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"${s}>${bg ? `<rect width="512" height="512" fill="${bg}"/>` : ''}${isi}</svg>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1080, height: 1080}, deviceScaleFactor: 2});
const foto = async (nama, w, h, html, bening) => { await p.setViewportSize({width: w, height: h}); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.screenshot({path: `final/${nama}.png`, omitBackground: !!bening}); };
const F = `@font-face{font-family:H;src:url(data:font/woff2;base64,${fs.readFileSync('huruf.woff2').toString('base64')});font-weight:100 900}*{margin:0;box-sizing:border-box}svg{display:block}`;
for (const k in V) { fs.writeFileSync(`final/lapis-${k}.svg`, svg(...V[k])); await foto(`lapis-${k}`, 1080, 1080, `<style>${F}</style>${svg(V[k][0], V[k][1])}`); }
const U = lapis('#FFD04A', '#121317', WARNA); fs.writeFileSync('final/lapis-tanpa-latar.svg', svg('', U)); await foto('lapis-tanpa-latar', 1080, 1080, `<style>${F}</style>${svg('', U)}`, 1);
const nama = (c, v) => `<style>${F}body{width:1600px;height:600px;display:flex;align-items:center;justify-content:center;gap:0;font-family:H;color:${c}}h1{font-size:190px;line-height:.92;font-weight:700;letter-spacing:-.025em;margin-left:0}</style><div style="width:560px">${svg('', v)}</div><h1>Tsavora<br>Studio</h1>`;
await foto('nama-untuk-latar-gelap', 1600, 600, nama('#fff', U), 1); await foto('nama-untuk-latar-terang', 1600, 600, nama('#121317', V.terang[1]), 1);
const img = (n) => `data:image/png;base64,${fs.readFileSync(`final/${n}.png`).toString('base64')}`;
await foto('lembar-final', 1080, 1500, `<style>${F}body{width:1080px;height:1500px;background:#fff;padding:60px;font-family:H;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-content:start}.c{border-radius:50%;width:100%}.p{grid-column:1/3;display:flex;align-items:center;gap:44px}.l{border-radius:36px;height:200px;display:flex;align-items:center;justify-content:center}.l img{height:170px}</style><div class=p><img class=c style="width:440px" src="${img('lapis-utama-gelap')}"><img class=c style="width:200px" src="${img('lapis-utama-gelap')}"><img class=c style="width:96px" src="${img('lapis-utama-gelap')}"><img class=c style="width:48px" src="${img('lapis-utama-gelap')}"></div><div style="grid-column:1/3;display:flex;gap:30px">${['terang', 'kuning', 'satu-warna-putih'].map((k) => `<img class=c style="width:300px;box-shadow:0 0 0 2px #eee" src="${img('lapis-' + k)}">`).join('')}</div><div class=l style="background:#121317;grid-column:1/3;height:250px"><img style="height:230px" src="${img('nama-untuk-latar-gelap')}"></div><div class=l style="background:#F6F3EC;grid-column:1/3;height:250px"><img style="height:230px" src="${img('nama-untuk-latar-terang')}"></div>`);
await b.close();
