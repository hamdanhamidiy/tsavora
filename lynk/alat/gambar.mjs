// Membuat gambar siap unggah untuk Lynk dari gambar SVG di web/index.html.
// Jalankan: NODE_PATH=$(npm root -g) node lynk/alat/gambar.mjs
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import {readFileSync} from 'fs';
import path from 'path';
const {chromium} = createRequire(import.meta.url)('playwright');
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(`${akar}/web/index.html`, 'utf8');
const defs = html.match(/<svg width="0"[\s\S]*?<\/svg>/)[0];
const karya = (id) => html.match(new RegExp(`<svg class="karya" data-karya="${id}"[\\s\\S]*?</svg>`))[0];
const lambang = (badan, surya) => `<svg viewBox="0 0 284 284"><use href="#badan" fill="${badan}"/><use href="#surya" fill="${surya}"/></svg>`;
const produk = (id, nama, ket, sorot) => `<div class="p">${sorot ? karya(id).replace('viewBox="0 0 600 600"', `viewBox="${sorot}"`) : karya(id)}<div class="b"><b>${nama}</b><span>${ket}</span></div></div>`;

const daftar = [
  ['profil', 1080, 1080, `<div class="t" style="background:#F6E9D7"><div style="width:600px">${lambang('#2A170D', '#E9772A')}</div></div>`],
  ['sampul', 1200, 628, `<div class="t" style="background:#E9772A;justify-content:space-between;padding:0 96px">
    <div class="j">Skill Claude<br>untuk video<br>dan web</div><div style="width:356px">${lambang('#FFF1DC', '#2A170D')}</div></div>`],
  ['latar', 1080, 2160, `<svg viewBox="0 0 1080 2160" width="1080" height="2160"><rect width="1080" height="2160" fill="#F6E9D7"/>
    <circle cx="640" cy="1490" r="215" fill="#F3B98A"/>
    <path d="M-60 1560C400 1590 640 1790 640 2160L-60 2160Z" fill="#EBCBA4"/>
    <path d="M1140 1470C700 1510 430 1760 430 2160L1140 2160Z" fill="#E3B887"/>
    <path d="M-60 1900C260 1910 470 2010 500 2160L-60 2160Z" fill="#DBA66E"/></svg>`],
  ['edit-video-pro', 1080, 1080, produk('edit-video-pro', 'Edit Video Pro', 'Skill Claude', '-95 0 790 600')],
  ['motion-grafik', 1080, 1080, produk('motion-grafik', 'Motion Grafik', 'Skill Claude')],
  ['uiux-web', 1080, 1080, produk('uiux-web', 'UI/UX Web', 'Skill Claude')],
  ['proyek-remote', 1080, 1080, `<div class="p"><div class="t" style="background:#E9772A;height:820px"><svg viewBox="0 0 1080 820" width="1080" height="820">
    <g transform="translate(150 118) scale(2.05)"><use href="#badan" fill="#FFF1DC"/></g><g fill="none" stroke="#2A170D" stroke-width="11" stroke-linecap="round" stroke-dasharray="1 27"><circle cx="625" cy="223" r="100"/><path d="M752 208C850 214 896 300 896 422"/></g><circle cx="896" cy="560" r="105" fill="#2A170D"/></svg></div>
    <div class="b"><b>Proyek Remote</b><span>Video, motion, web</span></div></div>`],
];

const b = await chromium.launch();
for (const [nama, w, h, isi] of daftar) {
  const p = await b.newPage({viewport: {width: w, height: h}});
  await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400..800&display=swap"><style>
    *{box-sizing:border-box;margin:0}body{width:${w}px;height:${h}px;overflow:hidden;font-family:Outfit;color:#2A170D}svg{display:block}
    .t{width:100%;height:100%;display:flex;align-items:center;justify-content:center}
    .j{font-size:104px;font-weight:700;line-height:1;letter-spacing:-.03em}
    .p{width:1080px;height:1080px;background:#FFF1DC}.p .karya{width:1080px;height:820px;background:#2A170D}
    .b{height:260px;padding:0 64px;display:flex;flex-direction:column;justify-content:center;gap:8px}
    .b b{font-size:108px;line-height:1;letter-spacing:-.035em;font-weight:700}.b span{font-size:46px;font-weight:500}
  </style>${defs}${isi}`, {waitUntil: 'networkidle'});
  await p.evaluate(() => document.fonts.ready);
  if (!await p.evaluate(() => document.fonts.check('700 40px Outfit') && [...document.fonts].some((f) => f.status === 'loaded')) && !['profil', 'latar'].includes(nama)) throw new Error('Huruf Outfit gagal dimuat');
  await p.screenshot({path: `${akar}/gambar/${nama}.png`});
  await p.close();
}
await b.close();
console.log('Selesai:', daftar.map((d) => d[0]).join(', '));
