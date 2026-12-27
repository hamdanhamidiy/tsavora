// Foto profil Akasia berlatar lega. node akasia-profil.mjs -> akasia/profil-*.png
import {createRequire} from 'module'; import fs from 'fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const bulat = (x, y, r, c) => `<path d="M${Array.from({length: 1440}, (_, i) => `${(x + r * Math.cos(i * Math.PI / 720)).toFixed(3)} ${(y + r * Math.sin(i * Math.PI / 720)).toFixed(3)}`).join('L')}Z" fill="${c}"/>`; // titik rapat: lingkaran bawaan Chrome terlihat bersegi di ukuran besar
const B = JSON.parse(fs.readFileSync('akasia/bentuk.json')), [x, y, r] = B.matahari, S = .72;
const svg = (c, bg = '#F6E9D7') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${bg}"/><g transform="translate(256 256) scale(${S}) translate(-257.5 -254.5)"><path d="${B.keping.join('')}" fill="${c}"/>${bulat(x, y, r, '#E9772A')}</g></svg>`;
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 2160, height: 2160}}), V = {'cokelat-tua': '#2A170D', 'cokelat': '#7A4322', 'putih': '#2A170D'}, L = {putih: '#FFFFFF'};
for (const k in V) { fs.writeFileSync(`akasia/profil-${k}.svg`, svg(V[k], L[k])); await p.setContent(`<style>*{margin:0}svg{display:block}</style>${svg(V[k], L[k])}`); await p.screenshot({path: `akasia/profil-${k}.png`}); }
await p.setViewportSize({width: 1100, height: 520});
await p.setContent(`<style>*{margin:0}body{background:#fff;display:flex;gap:30px;align-items:center;padding:40px}i{display:block;border-radius:50%;overflow:hidden}</style>${Object.values(V).map((c) => [320, 96, 44].map((w) => `<i style="width:${w}px;height:${w}px;flex:none">${svg(c)}</i>`).join('')).join('')}`);
await p.screenshot({path: process.argv[2]}); await b.close();
