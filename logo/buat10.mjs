// Enam penyederhanaan 67 dan 77 (80-85). node buat10.mjs -> svg/, png/, lembar10.png
import {createRequire} from 'module'; import fs from 'fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const K = '#FFF1DC', B = '#A8683A', T = '#2A170D', M = '#F0B377', A = '#D98A45';
const bul = (x, y, r, c = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, isi = (d, c = K, x = '') => `<path d="${d}" fill="${c}"${x}/>`;
const grs = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const grad = (id, x1, y1, x2, y2, ...S) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${S.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const TAU = Math.PI * 2, f = (v) => v.toFixed(1);
// potongan lingkaran: poligon cembung dipotong garis, sudutnya dibulatkan garis tepi setebal 2q
const bundar = (R, x = 256, y = 256) => Array.from({length: 180}, (_, k) => [x + R * Math.cos(k / 180 * TAU), y + R * Math.sin(k / 180 * TAU)]);
const iris = (P, ...G) => { for (const [x, y, sudut] of G) { const nx = Math.cos(sudut * TAU / 360), ny = Math.sin(sudut * TAU / 360), g = (p) => (p[0] - x) * nx + (p[1] - y) * ny, Q = []; P.forEach((p, k) => { const n = P[(k + 1) % P.length], u = g(p), v = g(n); if (u <= 0) Q.push(p); if (u * v < 0) { const t = u / (u - v); Q.push([p[0] + (n[0] - p[0]) * t, p[1] + (n[1] - p[1]) * t]); } }); P = Q; } return P; };
const keping = (P, c, q = 12) => `<path d="M${P.map((p) => p.map(f).join(' ')).join('L')}Z" fill="${c}" stroke="${c}" stroke-width="${2 * q}" stroke-linejoin="round"/>`;
const q = 12, R = 164 - q; // tiap garis iris digeser q supaya pas setelah dibulatkan
const KIRI = 180, KANAN = 0, ATAS = 270, BAWAH = 90; // sisi yang dibuang
const sudut = (r, a) => `${f(256 + r * Math.sin(a * TAU / 360))} ${f(284 - r * Math.cos(a * TAU / 360))}`;
const senja = (id, x1 = 130, y1 = 100, x2 = 370, y2 = 420) => grad(id, x1, y1, x2, y2, [0, '#FFD9A8'], [.5, '#DB8B47'], [1, '#8A4722']);
const pil = (x1, x2, y, h, c) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
// tiga keping dengan celah huruf T: bar y1-y2, tiang x1-x2
const celah = (P, y1, y2, x1, x2, c, d = c) => keping(iris(P, [0, y1 - q, BAWAH]), c) + keping(iris(P, [0, y2 + q, ATAS], [x1 - q, 0, KANAN]), d) + keping(iris(P, [0, y2 + q, ATAS], [x2 + q, 0, KIRI]), d);
const kotak = Array.from({length: 240}, (_, k) => { const a = k / 240 * TAU, c = Math.cos(a), n = Math.sin(a), p = (v) => Math.sign(v) * Math.abs(v) ** (2 / 4.6) * (150 - q); return [256 + p(c), 256 + p(n)]; });
const O = '#E9772A', maska = (id, x) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><rect width="512" height="512" fill="#fff"/>${x}</mask>`;
// [berkas, nama, keterangan, latar, gambar, warna nama, latar nama]
const L = [
  ['80-t-celah', 'Celah', 'Dari 77: tiga keping, celah tipis, tanpa bola', '#F6E9D7', celah(kotak, 196, 218, 245, 267, T), T],
  ['81-t-gigit', 'Gigit', '77 + 67: pojoknya digigit, diisi bola', '#F6E9D7', `<defs>${maska('ga', bul(352, 160, 74, '#000'))}</defs><g mask="url(#ga)">${celah(kotak, 214, 234, 246, 266, T)}</g>${bul(352, 160, 54, O)}`, T],
  ['82-t-inti', 'Inti T', 'Dari 67: totol samping dibuang, tinggal T', '#2A170D', `${isi('M124 134H314A54 54 0 0 0 314 242H124Q92 242 92 210V166Q92 134 124 134Z', K)}${isi('M200 260H308V362Q308 394 276 394H232Q200 394 200 362Z', K)}${bul(366, 188, 54, O)}`, K],
  ['83-t-penuh', 'Penuh', 'Seluruh foto profil jadi logonya', '#B9703D', `${isi('M0 168H512V256H300V512H212V256H0Z', T)}${bul(396, 212, 27, K)}`, K],
  ['84-t-garis', 'Garis', 'Satu ketebalan garis, bentuk 77', '#FFFAF3', `<path d="M${kotak.map(([x, y]) => [256 + (x - 256) * 1.06, 256 + (y - 256) * 1.06].map(f).join(' ')).join('L')}Z" fill="none" stroke="${T}" stroke-width="24"/>${grs('M116 212H396M256 212V400', T, 24, ' style="stroke-linecap:butt"')}`, T],
  ['85-t-cahaya', 'Cahaya', '77 yang bergradasi, bolanya menyala', '#1B0E08', `<defs>${senja('ca', 110, 100, 400, 410)}</defs>${celah(kotak, 184, 238, 229, 283, 'url(#ca)')}${bul(379, 211, 21, '#FFF6E8')}`, K],
];
const svg = (l, bg = true) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${bg ? `<rect width="512" height="512" fill="${l[3]}"/>` : ''}${l[4]}</svg>`;
const b = await chromium.launch(), pg = await b.newPage({viewport: {width: 1080, height: 1080}});
for (const l of L) { fs.writeFileSync(`svg/${l[0]}.svg`, svg(l)); fs.writeFileSync(`svg/${l[0]}-tanpa-latar.svg`, svg(l, false)); await pg.setContent(`<style>*{margin:0}svg{display:block;width:1080px;height:1080px}</style>${svg(l)}`); await pg.screenshot({path: `png/${l[0]}.png`}); }
const uri = (f, m) => `data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
await pg.setViewportSize({width: 1080, height: 2130});
const polos = (l) => svg(l, false).replace('<svg ', '<svg style="width:190px;height:190px;flex:none" ');
await pg.setContent(`<style>@font-face{font-family:H;src:url(${uri('huruf.woff2', 'font/woff2')});font-weight:100 900}*{margin:0;box-sizing:border-box}body{width:1080px;background:#fff;font-family:H;color:#111;padding:56px 56px}.r{height:336px;display:flex;gap:26px}.a{width:470px}.b{display:flex;align-items:flex-end;gap:18px}.b img{border-radius:50%;display:block}h2{font-size:40px;font-weight:700;letter-spacing:-.03em;line-height:1;margin-top:18px}p{font-size:26px;line-height:1.25;color:#555;margin-top:8px;white-space:nowrap}.n{flex:1;height:200px;border-radius:32px;display:flex;align-items:center;justify-content:center;gap:0;font-weight:700;font-size:62px;line-height:.95;letter-spacing:-.025em;padding-right:26px}</style>${L.map((l) => { const u = uri(`png/${l[0]}.png`, 'image/png'); return `<div class=r><div class=a><div class=b><img src="${u}" width=200 height=200><img src="${u}" width=76 height=76><img src="${u}" width=40 height=40></div><h2>${l[0].split('-')[0]}. ${l[1]}</h2><p>${l[2]}</p></div><div class=n style="background:${l[0][1] === '3' ? '#F6E9D7' : l[3]};color:${l[0][1] === '3' ? T : l[5]}">${l[0][1] === '3' ? `<img src="${u}" style="width:130px;border-radius:50%;margin:0 26px 0 34px">` : polos(l).replace(/"(ga|ca)"|#(ga|ca)\)/g, (m) => m.replace(/(ga|ca)/, '$1x'))}<div>Tsavora<br>Studio</div></div></div>`; }).join('')}`);
await pg.evaluate(() => document.fonts.ready); await pg.screenshot({path: 'lembar10.png'}); await b.close();
