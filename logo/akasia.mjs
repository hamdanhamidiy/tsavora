// Paket logo Akasia. python3 akasia.py && node akasia.mjs -> akasia/
import {createRequire} from 'module'; import fs from 'fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const B = JSON.parse(fs.readFileSync('akasia/bentuk.json')), [mx, my, mr] = B.matahari;
const T = '#2A170D', K = '#FFF1DC', C = '#F6E9D7', O = '#E9772A';
const tanda = (k, m) => `<path d="${B.keping.join('')}" fill="${k}"/><circle cx="${mx}" cy="${my}" r="${mr}" fill="${m}"/>`;
const svg = (bg, isi, vb = '0 0 512 512', s = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${s}>${bg ? `<rect width="512" height="512" fill="${bg}"/>` : ''}${isi}</svg>`;
const V = {'utama': [C, T, O], 'gelap': [T, K, O], 'oranye': [O, K, T], 'hitam-putih': ['#FFFFFF', '#000000', '#000000'], 'tanpa-latar-gelap': ['', T, O], 'tanpa-latar-terang': ['', K, O], 'tanpa-latar-putih': ['', '#FFFFFF', '#FFFFFF']};
const b = await chromium.launch(), p = await b.newPage();
const F = `@font-face{font-family:H;src:url(data:font/woff2;base64,${fs.readFileSync('huruf.woff2').toString('base64')});font-weight:100 900}*{margin:0;box-sizing:border-box}svg{display:block}`;
const foto = async (n, w, h, html, bening) => { await p.setViewportSize({width: w, height: h}); await p.setContent(`<style>${F}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.screenshot({path: `akasia/${n}.png`, omitBackground: !!bening}); };
for (const k in V) { const [bg, a, m] = V[k]; fs.writeFileSync(`akasia/logo-${k}.svg`, svg(bg, tanda(a, m))); await foto(`logo-${k}`, 2160, 2160, svg(bg, tanda(a, m)), !bg); }
const mendatar = (c, m) => `<style>body{width:2000px;height:700px;display:flex;align-items:center;justify-content:center;gap:76px;font-family:H;color:${c}}h1{font-size:262px;line-height:.93;font-weight:700;letter-spacing:-.025em}</style>${svg('', tanda(c, m), '104 101 307 307', ' style="width:462px"')}<h1>Tsavora<br>Studio</h1>`;
const tegak = (c, m) => `<style>body{width:1400px;height:1400px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:88px;font-family:H;color:${c}}h1{font-size:158px;line-height:1;font-weight:700;letter-spacing:-.025em}</style>${svg('', tanda(c, m), '104 101 307 307', ' style="width:620px"')}<h1>Tsavora Studio</h1>`;
for (const [n, c] of [['gelap', T], ['terang', K]]) { await foto(`nama-mendatar-${n}`, 2000, 700, mendatar(c, O), 1); await foto(`nama-tegak-${n}`, 1400, 1400, tegak(c, O), 1); }
const u = (n) => `data:image/png;base64,${fs.readFileSync(`akasia/${n}.png`).toString('base64')}`, bul = (n, w, x = '') => `<img src="${u(n)}" style="width:${w}px;border-radius:50%;${x}">`;
await foto('lembar-final', 1080, 1604, `<style>body{width:1080px;padding:60px;background:#fff;display:flex;flex-direction:column;gap:36px}.b{display:flex;gap:36px;align-items:flex-end}.k{height:300px;border-radius:36px;display:flex;align-items:center;justify-content:center;flex:1}</style><div class=b style="gap:40px">${bul('logo-utama', 480)}${bul('logo-utama', 200)}${bul('logo-utama', 100)}${bul('logo-utama', 48)}</div><div class=b>${['gelap', 'oranye', 'hitam-putih'].map((n) => bul('logo-' + n, 296, 'box-shadow:0 0 0 2px #eee')).join('')}</div><div class=k style="background:${C};flex:none"><img src="${u('nama-mendatar-gelap')}" style="height:290px"></div><div class=b><div class=k style="background:${T}"><img src="${u('nama-mendatar-terang')}" style="width:450px"></div><div class=k style="background:${C}"><img src="${u('nama-tegak-gelap')}" style="height:290px"></div></div>`);
await b.close();
