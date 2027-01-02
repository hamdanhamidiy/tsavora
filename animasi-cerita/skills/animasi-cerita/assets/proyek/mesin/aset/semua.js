// Semua pustaka benda. ARAH: kendaraan dan hewan menghadap +x (arah jalannya); benda lain menghadap +z, yaitu ke kamera.
import {MODEL, PI} from './alat.js';
import './kereta.js';
import './hewan.js';
import './sejarah.js';
import './kapal.js';
import './kendaraan.js';
import './bangunan.js';
import './sains.js';
import './tubuh.js';
import './antariksa.js';
import './sekolah.js';
import './rumah.js';
import './alam.js';
import './umum.js';
for (const n of ['mesinTik', 'radioTua', 'teleponTua', 'gramofon', 'singgasana', 'mesinCetak', 'rakSenjata', 'gong', 'kompas']) { const f = MODEL[n]; MODEL[n] = (r, o) => { let q; r.pindah([0, 0, 0], -PI / 2, () => { q = f(r, o); }); return q; }; }
