// Membuat latar profil TikTok (1080 x 1920): gerhana dan bukit dari potongan logo.
// Jalankan: NODE_PATH=$(npm root -g) node lynk/alat/latar-tiktok.mjs
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import path from 'path';
const {chromium} = createRequire(import.meta.url)('playwright');
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DAUN = 'M0 128.1C0 125.1 2.2 122.9 5.2 123.1C84.9 129.1 128.8 164.7 128.8 222.8L128.8 420L0 420Z';
const [X, Y, R] = [648, 905, 366];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
<defs>
<radialGradient id="langit" gradientUnits="userSpaceOnUse" cx="${X}" cy="${Y + 160}" r="1250"><stop offset="0" stop-color="#5A2710"/><stop offset=".38" stop-color="#351809"/><stop offset=".75" stop-color="#1E0E06"/><stop offset="1" stop-color="#150A04"/></radialGradient>
<linearGradient id="cakram" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#1A0C05"/><stop offset=".6" stop-color="#241107"/><stop offset="1" stop-color="#4A1F0B"/></linearGradient>
<linearGradient id="tepi" x1=".12" y1=".1" x2=".78" y2=".95"><stop offset="0" stop-color="#E9772A" stop-opacity=".1"/><stop offset=".42" stop-color="#E9772A" stop-opacity=".75"/><stop offset=".72" stop-color="#FF9A3E"/><stop offset="1" stop-color="#FFC27A"/></linearGradient>
<linearGradient id="b1" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#6E2F10"/><stop offset=".28" stop-color="#3A1A0A"/><stop offset="1" stop-color="#170A04"/></linearGradient>
<linearGradient id="b2" x1="1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#B8521A"/><stop offset=".16" stop-color="#7A3512"/><stop offset=".5" stop-color="#33160A"/><stop offset="1" stop-color="#140904"/></linearGradient>
<linearGradient id="g1" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#E9772A" stop-opacity=".15"/><stop offset=".6" stop-color="#FF9A4A"/><stop offset="1" stop-color="#FF9A4A" stop-opacity="0"/></linearGradient>
<linearGradient id="g2" x1="1" y1="0" x2="0" y2=".6"><stop offset="0" stop-color="#FFB468"/><stop offset=".5" stop-color="#FF8A36"/><stop offset="1" stop-color="#E9772A" stop-opacity="0"/></linearGradient>
<filter id="k140" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="120"/></filter>
<filter id="k40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="34"/></filter>
<filter id="k10" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="butir2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/></filter>
<clipPath id="cR"><path transform="matrix(-5.1 0 0 5.1 1190 570)" d="${DAUN}"/></clipPath>
<clipPath id="cL"><path transform="translate(-130 730) scale(4.7)" d="${DAUN}"/></clipPath>
</defs>
<rect width="1080" height="1920" fill="url(#langit)"/>
<circle cx="${X + 70}" cy="${Y + 110}" r="${R + 10}" fill="#E9772A" opacity=".62" filter="url(#k140)"/>
<circle cx="${X + 10}" cy="${Y + 16}" r="${R + 6}" fill="#FF8A36" opacity=".8" filter="url(#k40)"/>
<circle cx="${X}" cy="${Y}" r="${R}" fill="url(#cakram)"/>
<circle cx="${X}" cy="${Y}" r="${R - 4}" fill="none" stroke="url(#tepi)" stroke-width="24" filter="url(#k10)" opacity=".8" style="mix-blend-mode:screen"/>
<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="url(#tepi)" stroke-width="5"/>
<g><path transform="translate(-130 730) scale(4.7)" d="${DAUN}" fill="url(#b1)"/>
<g clip-path="url(#cL)"><path transform="translate(-130 730) scale(4.7)" d="${DAUN}" fill="none" stroke="url(#g1)" stroke-width="7" filter="url(#k10)"/><path transform="translate(-130 730) scale(4.7)" d="${DAUN}" fill="none" stroke="url(#g1)" stroke-width="1.1"/></g></g>
<path transform="matrix(-5.1 0 0 5.1 1190 570)" d="${DAUN}" fill="#0D0502" opacity=".55" filter="url(#k40)"/>
<g><path transform="matrix(-5.1 0 0 5.1 1190 570)" d="${DAUN}" fill="url(#b2)"/>
<g clip-path="url(#cR)"><path transform="matrix(-5.1 0 0 5.1 1190 570)" d="${DAUN}" fill="none" stroke="url(#g2)" stroke-width="8" filter="url(#k10)" opacity=".75" style="mix-blend-mode:screen"/><path transform="matrix(-5.1 0 0 5.1 1190 570)" d="${DAUN}" fill="none" stroke="url(#g2)" stroke-width="1.3"/></g></g>
<rect width="1080" height="1920" filter="url(#butir2)" opacity=".22" style="mix-blend-mode:soft-light"/>
</svg>`;
const b = await chromium.launch();
const p = await b.newPage({viewport: {width: 1080, height: 1920}});
await p.setContent(`<style>*{margin:0}svg{display:block}</style>${svg}`);
await p.screenshot({path: `${akar}/gambar/latar-tiktok.png`});
await b.close();
console.log('Selesai: latar-tiktok');
