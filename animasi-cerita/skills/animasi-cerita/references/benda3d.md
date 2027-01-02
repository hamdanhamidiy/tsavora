# Benda 3D: memakai yang ada, membuat yang belum ada

Ada 210 lebih benda rinci siap pakai. **Cari dulu:** `node alat/cari.mjs "nama benda"`, lihat bentuknya dengan `node alat/benda3d.mjs lokomotif,candi,mobil/jenis=bus` (pilihan ditulis sesudah garis miring), atau buka `katalog-benda3d-*.jpg`. Daftar ukuran, pilihan, dan bagian bergeraknya: `node alat/daftar.mjs kereta`. Membuat sendiri hanya kalau benar-benar tidak ada.

## Memakai
```js
set.jalan = (d) => { d.lantai('aspal', '#4a4e5e'); d.lantaiBasah(0.7); d.lampuJalan([-2.6, -2.2], true); d.hujan(1100);
  d.model('bajaj', [0, 0, 0], {nama: 'bajaj', warna: '#e8641b', teks: 'SABAR', lusuh: 0.4}); d.motor([3, 0, -2], {nama: 'motor', warna: '#c8102e'}); };
// di bidikan: bagian yang bergerak. Angka tetap, atau [[waktu, nilai, nilaiAwal, lama], ...]
bagian: {'motor.jok': [['s3:jok', 1], ['s4', 0]], 'motor.setang': 0.5, 'motor.lampu': 1, 'bajaj.laju': 5}
```
- **Arah:** kendaraan, kapal, dan hewan menghadap **+x** (kanan layar); bangunan, perabot, alat, dan gerobak menghadap **+z** (kamera). Berputar dengan `rot` (radian); `rot: -Math.PI / 2` menghadapkan kendaraan ke kamera. Kamera `ke: 'motor.jok'` menyorot bagiannya.
- Contoh bagian: `lokomotif.asap`, `.uap`, `.lampu`, `.pintuApi`; `meriam.tembak`; `gunungApi.letus`; `roket.api`; `peti.tutup`. Nama bagian tiap benda ada di `cari.mjs`.
- Nilai 0 sampai 1: `jok`, `tutup`, `standar`, `lampu`, `rem`, `masak`, `hangat`, `tuas`, `wiper`. Nilai -1 sampai 1: `setang`, `kepala` (kipas). `kipas.baling`: kecepatan, 1 = kencang.
- Roda berputar sendiri saat bendanya dipindah lewat `gerak` bidikan: `gerak: (u, b) => { b.bajaj.position.x = -4 + u * 3; }`. Benda diam di layar tapi latarnya lari: pakai `'motor.laju': 6` (meter per detik).
- Naik motor: `{siapa: 'bayu', di: [-0.24, 0.36, 0.19], ikut: 'motor', pose: 'motoran', hadap: 1}`. Ambil dari samping atau serong paling jauh 35 derajat, karena tokohnya tetap gambar datar.
- `d.motor(p, {datar: true})` memberi motor gambar lama. `d.hias(nama, p, {…})` untuk benda diam di latar: digabung jadi satu, lebih ringan, tetapi tidak bisa digerakkan atau disorot namanya.
- Seluruh benda masuk layar: `kamera: {ukuran: 'pas', ke: 'nama'}`. Benda kecil (jantung, atom, kompas) dipajang besar dengan `skala` di `panggungIlmu`.

## Membuat benda baru
Jangan mengarang bentuk dari ingatan. Urutannya:
1. **Foto.** `python3 $S/scripts/cari_foto.py cari "nama benda"` di folder proyek. Ditolak situsnya: WebSearch dengan `allowed_domains: ["pexels.com"]`, lalu `cari_foto.py ambil kulkas=<halaman fotonya>`; atau pakai foto kiriman user. Cari dua sudut: samping dan depan serong.
2. **Lihat fotonya** dan tulis: ukuran asli dalam meter, perbandingan bagian (roda setinggi berapa bagian badan), 8 sampai 15 bagian yang membuat orang langsung kenal, bahan tiap bagian, dan bagian mana yang bergerak serta di mana engselnya.
3. **Bangun** di `benda-saya.js`, satu bagian satu baris, bagian bergerak lewat `r.gerak(nama, engsel, isi, atur)`.
4. **Bandingkan.** `node alat/benda3d.mjs kulkas --berkas benda-saya.js` membuat enam sudut (2 detik), lalu `cari_foto.py banding kulkas out/benda3d-kulkas.jpg`. Lihat dengan mata, perbaiki garis luarnya dulu, baru rincian. Biasanya dua sampai empat putaran.
5. Di `cerita.js`: `import './benda-saya.js'` lalu `d.model('kulkas', …)`.

Patokan rincian: benda sedang 25 sampai 80 bagian, benda besar 80 sampai 300 (bandingkan dengan benda sejenis di `mesin/aset/`). Yang membuatnya tidak terlihat seperti mainan: tepi tumpul, sambungan dan paku keling, tebal dinding yang terlihat, dua sampai empat bahan berbeda, noda atau aus di tempat yang sering dipegang, dan bagian kecil yang jadi cirinya. Kalau garis luarnya dihitamkan pun benda itu harus tetap dikenali.

Foto hanya acuan bentuk dan tidak masuk video. Merek asli tidak ditiru: tulisan dan stikernya dikarang. `riset/foto/sumber.json` mencatat asal fotonya.

Contoh yang sudah diuji:
```js
import {MODEL, nyata, papanPlat} from './mesin/benda3d.js';
MODEL.kulkas = (r, {warna = '#7fb5a8'} = {}) => {
  const C = nyata('cat', warna), K = nyata('krom', '#d8dce0'), D = nyata('plastik', '#d9dcd8');
  for (const [p, u] of [[[-0.3, 0.75, 0], [0.04, 1.4, 0.56]], [[0, 0.75, 0.27], [0.6, 1.4, 0.04]], [[0, 0.75, -0.27], [0.6, 1.4, 0.04]], [[0, 1.43, 0], [0.6, 0.04, 0.58]], [[0, 0.07, 0], [0.6, 0.06, 0.58]]]) r.kotak(u, C, p, null, 0.012);
  for (const y of [0.4, 0.7, 1.0]) r.kotak([0.5, 0.012, 0.5], nyata('kaca', '#dff0f0'), [0, y, 0], null, 0.002);
  r.kotak([0.01, 1.3, 0.5], D, [-0.27, 0.75, 0]);
  r.gerak('pintu', [0.3, 0.75, -0.28], () => { r.kotak([0.06, 1.36, 0.56], C, [0.03, 0, 0.28], null, 0.02); r.pipa([[0.06, -0.1, 0.5], [0.1, -0.05, 0.5], [0.1, 0.25, 0.5], [0.06, 0.3, 0.5]], 0.01, K); }, (g, k) => { g.rotation.y = 1.7 * k; });
};
```

**Alat `r`:** `kotak([w,h,t], bahan, tengah, rot, tumpul)`, `silinder(dari, ke, r, bahan, r2)`, `pipa(titik, r, bahan)`, `bola`, `torus(p, R, r, bahan, rot)`, `putar([[jari, tinggi], …], bahan, p)` untuk benda bundar (galon, panci, gelas), `pelat(titik2D, tebal, bahan, p, {halus})` untuk lempeng, `per(dari, ke, r, putaran, bahan)`, dan `loft([[x, y, setengahTinggi, setengahLebar, miring, persegi], …], bahan, {z, ujung})` untuk badan melengkung. Di `loft`, `miring` mengikuti arah badannya: badan yang turun ke kanan miringnya **negatif**; `persegi` 2 bulat, 7 hampir kotak. `ban(r, R, tebal, {velg: palang|jari|kaleng|kayu})` membuat roda. Tulisan samping: `samping('cat', [x0, x1, y0, y1], warna, (x) => { tulis(x, 'TEKS', …) })`, otomatis tidak terbalik di sisi sebelahnya.

**Bahan `nyata(jenis, warna)`:** cat, catTua, krom, besi, mesin, karet, plastik, kulit, terpal, kayu, kayuTua, papan, bambu, jerami, anyam, batu, candi, batuBata, balok, marmer, tembok, beton, genteng, seng, tanah, rumput, lava, es, pasir, kerikil, bulan, pelat, karat, kuningan, emas, perunggu, goni, kain, batik, permadani, kertas, daging, tulang, bulu, sisik, keramik, lilin, nyala, kaca, bening, mika. Kilaunya memantulkan langit set itu sendiri. Putih murni menjadi silau di siang hari: pakai `#d5dbdf` atau lebih gelap.

## Cahaya sinematik
- Malam hujan paling kuat: `lantaiBasah(0.6` sampai `0.8)`, `hujan(1000)`, satu atau dua `lampuJalan`, dan lampu kendaraan menyala. Berkas lampunya terlihat di udara dan berbintik oleh gerimis.
- Jangan menaruh tokoh atau bukti di dalam berkas lampu kendaraan; warnanya pudar. Arahkan berkasnya ke tempat kosong atau ke hal yang mau ditunjuk.
- Dua warna cukup: hangat dari lampu, dingin dari malam. Benda penting berada di batas keduanya.

Batasnya: hasilnya kartun 3D yang rapi, bukan foto. Permintaan gambar yang persis foto di luar skill ini; katakan terus terang.
