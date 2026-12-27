// Latar 1500 x 500 bergaya sampul Edit Video Pro: bingkai matahari terbit dan garis waktu.
// Jalankan: NODE_PATH=$(npm root -g) node lynk/alat/latar-datar.mjs
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import path from 'path';
const {chromium} = createRequire(import.meta.url)('playwright');
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const L = 'M0 128.1C0 125 2 123 5 123C85 129 129 165 129 223L129 400L0 400Z';
const malam = ['#4A3121', '#E9772A', '#3B2518', '#33200F'], subuh = ['#6B4F3D', '#E9772A', '#4A3121', '#3B2518'];
const pagi = ['#E9772A', '#FFF1DC', '#C4581B', '#A34512'], siang = ['#F6E9D7', '#E9772A', '#D3B495', '#A98566'], sore = ['#C4581B', '#FFF1DC', '#8A3A10', '#6E2C0B'];
// x, y, lebar, tinggi, tinggi matahari (0-1), jari-jari, warna
const bingkai = ([x, y, w, h, m, r, [bg, sun, a, b]], i) => {
  const s = w / 202, t = y + h * .54 - 123 * s;
  return `<clipPath id="c${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * .14}"/></clipPath><g clip-path="url(#c${i})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/><circle cx="${x + w / 2}" cy="${y + h * m}" r="${r}" fill="${sun}"/><path transform="translate(${x - 8 * s} ${t}) scale(${s})" d="${L}" fill="${a}"/><path transform="matrix(${-s} 0 0 ${s} ${x + w + 8 * s} ${t})" d="${L}" fill="${b}"/></g>`;
};
const blok = (y, h, rx, isi) => isi.map(([x, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`).join('');
const C = '#6B4F3D', O = '#E9772A', K = '#FFF1DC';
const jarum = (x) => `<path d="M${x} 398V482" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="396" r="11" fill="${K}"/>`;
const daftar = {
  'latar-datar': [[60, 88, 190, 270, .56, 36, malam], [290, 68, 210, 300, .5, 42, subuh], [540, 26, 420, 350, .33, 82, pagi], [1000, 68, 210, 300, .28, 42, siang], [1250, 88, 190, 270, .44, 36, sore]].map(bingkai).join('')
    + blok(414, 32, 10, [[-20, 260, C], [250, 210, K], [470, 420, O], [900, 170, K], [1080, 240, C], [1330, 200, O]]) + blok(456, 18, 8, [[110, 300, K], [420, 150, C], [580, 380, K], [970, 130, C], [1110, 290, K]]) + jarum(750),
  'latar-datar-tulisan': [[800, 72, 170, 290, .54, 36, subuh], [1000, 26, 230, 350, .33, 62, pagi], [1260, 72, 170, 290, .26, 36, siang]].map(bingkai).join('')
    + blok(414, 32, 10, [[800, 190, C], [1000, 170, O], [1180, 110, K], [1300, 130, C]]) + blok(456, 18, 8, [[860, 210, K], [1080, 90, C], [1180, 190, K]]) + jarum(1115)
    + `<g fill="${K}" font-family="Outfit" font-weight="700" font-size="112" letter-spacing="-3"><text x="90" y="178">Skill Claude</text><text x="90" y="290">untuk video</text><text x="90" y="402">dan web</text></g>`,
};
const b = await chromium.launch();
for (const [nama, isi] of Object.entries(daftar)) {
  const p = await b.newPage({viewport: {width: 1500, height: 500}});
  await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@700&display=swap"><style>*{margin:0}svg{display:block}</style><svg viewBox="0 0 1500 500" width="1500" height="500"><rect width="1500" height="500" fill="#2A170D"/>${isi}</svg>`, {waitUntil: 'networkidle'});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({path: `${akar}/gambar/${nama}.png`});
}
await b.close();
