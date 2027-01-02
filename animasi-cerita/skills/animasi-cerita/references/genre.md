# Genre: sejarah, ilmu pengetahuan, pendidikan, dan lainnya

Mesin ini punya 72 tempat, 219 benda 3D rinci, 111 tokoh berbaju zamannya, 48 tema orang latar, dan 139 barang genggam. Tugasmu **memilih dan menyusun**, bukan membentuk dari nol.

## Urutan kerja, sebelum menulis satu baris cerita.js
1. `node alat/cari.mjs --naskah` membaca naskah.json dan menyebut tempat, benda, tokoh, orang latar, dan barang genggam yang cocok, lengkap dengan ukuran dan bagian yang bisa bergerak. Atau cari sendiri: `node alat/cari.mjs "kapal rempah voc"`. Seluruh isi: `node alat/cari.mjs --semua`.
2. Lihat bentuknya: `node alat/tempat.mjs stasiunKolonial,kotaTua` dan `node alat/benda3d.mjs lokomotif,meriam`, atau gambar `katalog-tempat-*.jpg`, `katalog-benda3d-*.jpg`, `katalog-pemeran-*.jpg`.
3. Tulis daftar: tiap kalimat naskah → satu tempat + satu benda yang disebut + siapa. Baru tulis bidikannya.

## Aturan yang dijaga pemeriksa
- **Jangan merakit benda dari `kotak`, `silinder`, `bola` kalau modelnya sudah ada.** Kereta dari tabung dan piringan adalah contoh gagal yang nyata: gambarnya terlihat asal-asalan. Bentuk dasar hanya untuk pelengkap (undakan, dinding, alas).
- Benda yang disebut naskah tapi belum ada modelnya: buat menurut `benda3d.md` (dari foto, bandingkan), bukan diganti tabung.
- **Cerita terjadi di tempat dan zamannya.** Warga kontrakan boleh membuka dan menutup cerita sejarah atau ilmu (paling banyak seperlima video), sisanya di tempat kejadian dengan orang zaman itu. Latar yang terus kembali ke kontrakan membuat cerita sejarah terasa palsu.
- Paling sedikit tiga tempat untuk video di atas 40 detik, dan tidak ada satu tempat yang mengisi lebih dari 60% video.
- Orangnya memakai `pemeran` dan `kerumunan` bertema zaman itu. Jangan memberi kaos dan jaket kepada orang tahun 1867, dan periksa benda yang salah zaman (tiang listrik, motor).
- Benda besar diperlihatkan utuh satu kali dengan `ukuran: 'pas'`, sesudah itu baru bagian-bagiannya.
- Benda lebar (kereta, gerobak, kapal) dengan `'pas'` menyisakan tanah kosong di bawahnya: arahkan `sudut` supaya bangunan atau kebun ada di belakangnya, dan taruh barang cerita (karung, peti, dua orang) di depan atau di sampingnya lewat `bangun(d)`.
- Angka, urutan, dan tahun memakai papan belajar (`banding`, `langkah`, `linimasa`), bukan papan kosong di ruang kosong.

## Cara memanggil
```js
export const tokoh = {
  kusno: {pemeran: 'petaniJawa', nama: 'KUSNO', peran: 'PETANI'},   // baju zamannya sudah lengkap; semua isinya boleh ditimpa
  tuan: {pemeran: 'meneer', nama: 'TUAN PEP', jenggot: ['brewok', '#8a5a2c']},
  masinis: 'masinis',                                                // cara paling pendek
};
export const set = {
  stasiun: {tempat: 'stasiunKolonial', opsi: {nama: 'SEMARANG'}},                        // tempat jadi, suasana dan suara latarnya ikut
  sawah: {tempat: 'jalanDesa', opsi: {zaman: 'lama'}, suasana: 'sore', bangun(d) {        // tempat jadi + tambahan cerita
    d.rel(-5.4, 56); d.kereta([-13, 0.33, -5.4], {gerbong: 2}); }},                       // bagian keretanya: keretaLok.asap, .uap, .lampu
  rel: {suasana: 'sore', ambien: 'angin', bangun(d) {                                     // tempat sendiri dari benda jadi
    d.lantai('tanah', '#b98a5a'); d.bukit(['#7f9a5c', '#9ab07a'], -34, 7); d.langitBenda({awan: 4}); d.rel(-1.6, 42);
    d.model('gerbongBarang', [3.4, 0.33, -1.6], {isi: 'kayu', nama: 'gerbong'}); d.kerumunan(5, [-3.4, 1.6, -3.9, -3.1], {tema: 'pribumi'}); d.hias('pohon', [-5, 0, -8], {benih: 3}); }},
};
// di bidikan
{di: 's3', set: 'stasiun', main: [], kamera: {ukuran: 'pas', ke: 'lokomotif', pandang: 9, gerak: 'orbit'}, bagian: {'lokomotif.asap': 1}},
{di: 's9', set: 'ilmu', main: [], teks: [{jenis: 'langkah', judul: 'Cara kerja uap', isi: ['Air mendidih', 'Uap mendorong piston', 'Roda berputar'], saat: ['s9:mendidih', 's9:mendorong', 's9:berputar']}]},
```
- `d.model(nama, p, {nama, rot, skala, …pilihan})` untuk benda yang disorot atau bergerak; `d.hias(nama, p, {rot, skala, …})` untuk hiasan diam (lebih ringan).
- **Arah:** kendaraan, kapal, dan hewan menghadap **+x** (kanan); bangunan, perabot, dan alat menghadap **+z** (kamera). Menghadapkan kendaraan ke kamera: `rot: -Math.PI / 2`.
- Panggung kosong di tiap tempat: x -2 sampai 2, z -0,8 sampai 1,2. Benda sedang di x ±2,5 sampai 4, benda besar di z -5 sampai -14.

## Peta genre
| Topik | Tempat | Benda 3D | Tokoh | Orang latar |
|---|---|---|---|---|
| kereta api tempo dulu | `stasiunKolonial` `pabrikGula` `ruangArsip` | `lokomotif` `gerbong` `gerbongBarang` `relKereta` `stasiunTua` | `masinis` `kondektur` `meneer` `noni` `kuli` | `kolonial` `pribumi` |
| kereta masa kini | `stasiunModern` | `krl` | `sekretaris` `remaja` | `kota` |
| VOC dan rempah | `pelabuhanLama` `dekKapal` `bentengTua` `ruangArsip` | `kapalLayar` `benteng` `meriam` `petiKayu` `karung` `tong` `petiHarta` | `saudagarVoc` `tentaraVoc` `pelautBugis` `pedagangArab` `kuli` | `kompeni` `pelabuhan` |
| zaman Hindia Belanda | `kotaTua` `perkebunan` `kelasKolonial` `stasiunKolonial` | `gedungKolonial` `delman` `mobilTua` `onthel` `cikar` `meriam` `teleponTua` | `meneer` `noni` `gubernur` `serdaduKnil` `priyayi` | `kolonial` `pribumi` `muridLama` |
| perjuangan kemerdekaan | `halamanProklamasi` `medanPerang` `ruangArsip` `kotaTua` | `tiangBendera` `mimbar` `radioTua` `mesinTik` `jip` `tank` `meriam` | `proklamator` `wakilProklamator` `pejuang` `tentaraRakyat` `jenderal` | `pejuang` `tentara` `jepang` |
| Perang Dunia | `medanPerang` `ruangArsip` | `tank` `jip` `pesawat` `meriam` `radioTua` | `tentaraJepang` `tentara` `tentaraRakyat` | `jepang` `tentara` |
| kerajaan Nusantara | `keraton` `halamanCandi` `desaKuno` `medanPerang` | `singgasana` `gong` `candi` `gapura` `arca` `prasasti` `keris` | `rajaJawa` `ratuJawa` `patih` `prajuritJawa` `dayang` | `keraton` `majapahit` `prajuritJawa` |
| candi | `halamanCandi` `desaKuno` `museum` | `candi` `stupa` `arca` `prasasti` `gapura` `gajah` | `pertapa` `biksu` `rajaJawa` `pekerjaMesir` `arkeolog` | `majapahit` |
| Mesir kuno | `mesirKuno` `padangPasir` `museum` | `piramida` `sphinx` `obelisk` `unta` `guci` | `firaun` `ratuMesir` `pekerjaMesir` `arkeolog` | `mesir` |
| Romawi dan Yunani | `romawiKuno` `medanPerang` | `kuilYunani` `keretaPerang` `guci` | `kaisarRomawi` `senator` `legiun` `filsuf` | `romawi` `yunani` |
| Eropa abad pertengahan | `kastilEropa` | `kastil` `tenda` `kuda` `singgasana` `obor` | `ksatria` `rajaEropa` `ratuEropa` `petaniEropa` `viking` | `ksatria` `viking` `eropa` |
| Tiongkok kuno | `kerajaanTiongkok` `pelabuhanLama` `padangPasir` | `kapalLayar` `unta` `guci` `kompas` | `kaisarTiongkok` `pejabatTiongkok` `putriTiongkok` | `tiongkok` |
| Jepang kuno | `medanPerang` | `gong` `rakSenjata` | `samurai` | `samurai` |
| manusia purba | `guaPurba` `hutanHujan` `museum` | `fosil` `tengkorak` `obor` `rusa` | `manusiaPurba` `perempuanPurba` `arkeolog` | `purba` |
| dinosaurus | `zamanDinosaurus` `museum` `irisanTanah` | `dinosaurus` `fosil` `asteroid` `gunungApi` | `arkeolog` `ilmuwan` | `petualang` `ilmuwan` |
| pelayaran | `dekKapal` `pelabuhanLama` `pantai` | `kapalLayar` `petiHarta` `kompas` `jangkar` `mercusuar` `tong` | `bajakLaut` `penjelajahSamudra` `pelautBugis` | `bajak` `pelaut` |
| penemuan abad 18 sampai 20 | `pabrikGula` `ruangArsip` `kotaTua` `panggungIlmu` | `mesinUap` `bohlam` `pabrik` `generator` `teleponTua` `mesinCetak` `gramofon` `radioTua` | `bangsawanWig` `priaViktoria` `ilmuwan` `profesor` | `eropa` |
| Amerika lama | `padangPasir` `tambang` | `kuda` `harta` `lokomotif` | `koboi` `penambang` | `koboi` |
| tata surya | `antariksa` `observatorium` `panggungIlmu` | `planet` `tataSurya` `komet` `asteroid` `lubangHitam` `teleskop` | `astronot` `profesor` `ilmuwati` | `ilmuwan` |
| Bulan | `permukaanBulan` `antariksa` `pusatKendali` | `pendaratBulan` `planet` `roket` | `astronot` `insinyur` | `ilmuwan` |
| Mars | `permukaanMars` `landasanRoket` | `penjelajah` `roket` `planet` | `astronot` `ilmuwati` | `ilmuwan` |
| penerbangan antariksa | `landasanRoket` `pusatKendali` `antariksa` | `roket` `satelit` `stasiunAntariksa` | `astronot` `insinyur` `programmer` | `proyek` `ilmuwan` |
| gunung berapi | `kawahGunung` `irisanTanah` `desaKuno` | `gunungApi` `lapisanBumi` | `ilmuwan` `pendakiHutan` `ibuDesa` | `petualang` `pribumi` |
| bumi | `irisanTanah` `panggungIlmu` `pantai` | `lapisanBumi` `irisanTanah` `tebing` | `ilmuwan` `profesor` | `ilmuwan` |
| tambang | `tambang` `irisanTanah` | `kristal` `harta` `gerbongBarang` | `penambang` `insinyur` | `tambang` |
| laut | `bawahLaut` `pantai` `dekKapal` | `kapalSelam` `ikanBesar` `karang` `kapalUap` `jangkar` | `penyelam` `nelayan` | `pantai` |
| hutan dan satwa | `hutanHujan` `kutub` | `harimau` `gajah` `badak` `rusa` `pohon` `jamur` `airTerjun` | `pendakiHutan` `orangPapua` | `petualang` |
| es dan air | `kutub` `dapur` | `gunungEs` `esBatu` `gelas` `panci` `botol` | `ilmuwan` `ayah` `ibu` | `petualang` |
| dapur dan makanan | `dapur` `warung` `kafe` | `panci` `makanan` `telur` `buah` `botol` `gelas` | `ibu` `ayah` | `kampung` |
| hewan | `taman` `hutanHujan` `jalanDesa` | `kucing` `anjing` `burung` `ular` `buaya` `monyet` `kura` `katak` `tikus` `penguin` `ikan` | `remaja` `pendakiHutan` | `keluarga` |
| serangga | `taman` `kamar` `dapur` | `serangga` (nyamuk, lebah, semut, lalat, kecoak) | `ayah` `ibu` | `keluarga` |
| tumbuhan dan serangga | `dalamSel` `taman` `hutanHujan` | `sel` `pohon` `tanaman` `kupu` `jamur` | `ilmuwati` `anakSd` `ibuGuru` | `sekolah` |
| kutub | `kutub` | - | `ilmuwan` `pendakiHutan` | `petualang` |
| gurun | `padangPasir` `mesirKuno` | `unta` | `pedagangArab` `saudagarAfrika` | `arab` |
| cuaca | `sawah` `irisanTanah` `panggungIlmu` | `awan` `pelangi` `prisma` `termometer` | `ibuGuru` `ilmuwan` `petaniModern` | `petani` |
| virus dan bakteri | `dalamTubuh` `labKimia` `rumahSakit` | `mikroba` `selDarah` `suntikan` `obat` `mikroskop` | `dokter` `ilmuwati` `perawat` | `medis` `ilmuwan` |
| organ tubuh | `dalamTubuh` `rumahSakit` `panggungIlmu` | `jantung` `otak` `paru` `organ` `selDarah` `kerangka` | `dokter` `perawat` | `medis` |
| sel dan DNA | `dalamSel` `labKimia` | `dna` `sel` `mikroskop` | `ilmuwan` `ilmuwati` | `ilmuwan` |
| bagian tubuh | `rumahSakit` `panggungIlmu` | `gigi` `mata` `kerangka` `tengkorak` | `dokter` | `medis` |
| kimia dan atom | `labKimia` `panggungIlmu` `pembangkitListrik` | `atom` `molekul` `labu` `tabungReaksi` `bunsen` `neraca` | `ilmuwan` `ilmuwati` `profesor` | `ilmuwan` |
| listrik dan energi | `pembangkitListrik` `panggungIlmu` `labKimia` | `turbinAngin` `panelSurya` `generator` `baterai` `magnet` `rangkaianListrik` `bohlam` | `insinyur` `guru` | `proyek` |
| fisika | `panggungIlmu` `kelas` `antariksa` | `prisma` `neraca` `bola` `magnet` `planet` `jamPasir` | `profesor` `bangsawanWig` `guru` | `ilmuwan` `sekolah` |
| teknologi | `pusatKendali` `kantor` `panggungIlmu` | `robot` `komputer` `drone` `hp` `satelit` | `programmer` `insinyur` | `kantor` |
| penerbangan | `bandara` `kabinPesawat` `landasanRoket` | `pesawat` `helikopter` `balonUdara` | `insinyur` `turisAsing` | `kota` |
| matematika | `kelas` `perpustakaan` `kelasKolonial` | `papanTulis` `sempoa` `kalkulator` `bangkuSekolah` | `guru` `ibuGuru` `anakSd` `anakSmp` | `sekolah` |
| sekolah | `kelas` `sekolahLuar` `perpustakaan` `aula` | `papanTulis` `bangkuSekolah` `rakBuku` `bukuTumpuk` `globe` `toga` `piala` | `guru` `ibuGuru` `anakSd` `anakSdPerempuan` `anakSmp` | `sekolah` `sma` `wisuda` |
| uang | `bank` `minimarket` `pasarLama` | `atm` `brankas` `harta` `mesinKasir` | `pengusaha` `sekretaris` `ibu` | `kantor` `kota` |
| hukum | `pengadilan` `kantor` | `neraca` `mimbar` | `hakim` `pengusaha` `polisi` | `kantor` |
| kenegaraan | `aula` `halamanProklamasi` `kotaTua` | `kotakSuara` `mimbar` `tiangBendera` `monas` | `proklamator` `pelajarStovia` `pengusaha` | `kota` `pribumi` |
| sejarah Islam | `halamanMasjid` `pelabuhanLama` `padangPasir` `ruangArsip` | `masjid` `unta` `kapalLayar` `bukuTerbuka` | `ustaz` `santri` `santriwati` `pedagangArab` `pangeranDiponegoro` | `santri` `arab` |
| budaya Nusantara | `keraton` `desaKuno` `halamanCandi` `panggungIlmu` | `rumahAdat` `gapura` `gong` `guci` `menaraJam` | `orangBali` `penariBali` `orangPapua` `orangMinang` `petaniJawa` | `bali` `papua` `minang` |
| pertanian | `sawah` `perkebunan` `jalanDesa` `pabrikGula` | `kerbau` `cikar` `gubuk` `kincirAngin` | `petaniModern` `petaniJawa` `ibuDesa` | `petani` `pribumi` |
| kendaraan | `bengkel` `jalanKota` `jalanTol` `halte` | `motor` `mobil` `bajaj` | `montir` `polisi` | `kota` |
| olahraga | `taman` `aula` | `bola` `piala` | `atlet` | `olahraga` |

## Susunan yang enak per genre
- **Sejarah:** kejadian janggal di tempatnya → siapa yang rugi → kenapa dilakukan (peta `d.peta` atau `linimasa`) → cara kerjanya → akibat pada satu orang kecil (petani, kuli, murid) → satu fakta yang masih terlihat hari ini. Selang-seling lebar (bangunan, kerumunan) dan dekat (tangan, benda, muka). Sebut tahun sekali lewat `pil`.
- **Ilmu pengetahuan:** kejadian sehari-hari → `masuk: 'tembus'` ke dalamnya (`dalamTubuh`, `dalamSel`, `irisanTanah`, `antariksa`) → model yang dibelah atau bergerak (`belah`, `bagian`) → `langkah` atau `banding` → kembali ke kejadiannya. `panggungIlmu` untuk memamerkan satu benda yang terlalu besar atau terlalu kecil: taruh di podium `[0, 0.38, -3.9]`.
- **Pendidikan:** di kelas hanya pembuka. Contohnya keluar ke benda nyata (`pasarLama` untuk pecahan, `jalanKota` untuk kecepatan, `bank` untuk bunga). Satu konsep per video, satu salah kaprah yang dipatahkan.
- **Ketelitian:** baju, bendera, kendaraan, dan angka diperiksa lewat WebSearch seperti ilmunya. Yang tidak pasti ditulis "kira-kira". Tokoh sejarah yang nyata digambar hormat dan tidak diberi ucapan karangan yang mengubah fakta.

## Nama lengkap
**Tempat:** gang, kontrakan, posRonda, warung, kantin, kelas, kantor, ruangTamu, dapur, kamar, jalanTol, kabinPesawat, rumahSakit, sawah, sekolahLuar, stasiunKolonial, pelabuhanLama, pasarLama, keraton, halamanCandi, desaKuno, bentengTua, medanPerang, dekKapal, kotaTua, kelasKolonial, halamanProklamasi, pabrikGula, perkebunan, mesirKuno, romawiKuno, kastilEropa, kerajaanTiongkok, guaPurba, zamanDinosaurus, ruangArsip, labKimia, observatorium, antariksa, permukaanBulan, permukaanMars, landasanRoket, pusatKendali, dalamTubuh, dalamSel, tambang, irisanTanah, bawahLaut, hutanHujan, kawahGunung, padangPasir, kutub, pembangkitListrik, museum, panggungIlmu, minimarket, kafe, jalanKota, halte, halamanMasjid, bengkel, taman, pantai, bandara, stasiunModern, jalanDesa, aula, pengadilan, atapGedung, pasarMalam, perpustakaan, bank.

**Benda 3D:** motor, bajaj, gerobak, kipas, galon, ricecooker, gas, planet, tataSurya, roket, satelit, pendaratBulan, penjelajah, komet, asteroid, lubangHitam, stasiunAntariksa, lokomotif, gerbong, gerbongBarang, relKereta, krl, kuda, sapi, kerbau, kambing, gajah, unta, harimau, rusa, badak, dinosaurus, ayam, ikanBesar, kupu, delman, cikar, becak, onthel, meriam, petiHarta, mesinTik, radioTua, teleponTua, gramofon, lampuTeplok, keris, gong, jamPasir, kompas, guci, singgasana, mesinCetak, obor, rakSenjata, kapalLayar, jukung, kapalUap, kapalSelam, jangkar, tong, petiKayu, karung, mobilTua, mobil, jip, tank, pesawat, helikopter, balonUdara, keretaPerang, candi, stupa, arca, gapura, prasasti, rumahAdat, gedungKolonial, stasiunTua, benteng, kastil, piramida, sphinx, obelisk, kuilYunani, monas, menaraJam, mercusuar, kincirAngin, masjid, pabrik, gedung, gubuk, tenda, menara, sumur, mikroskop, teleskop, tabungReaksi, labu, bunsen, neraca, magnet, baterai, bohlam, rangkaianListrik, turbinAngin, panelSurya, generator, robot, dna, atom, molekul, mikroba, sel, termometer, stetoskop, suntikan, obat, prisma, gunungApi, lapisanBumi, fosil, kristal, jantung, otak, paru, kerangka, tengkorak, gigi, mata, selDarah, organ, papanTulis, bangkuSekolah, bola, bukuTumpuk, bukuTerbuka, rakBuku, pensil, alatTulis, kalkulator, sempoa, jamDinding, kalender, piala, proyektor, komputer, globe, tiangBendera, lonceng, mimbar, toga, kotakSuara, kulkas, mesinCuci, televisi, ac, lemari, kursi, meja, ranjangTidur, kompor, tabungGas, hp, rakToko, mesinKasir, atm, tiangListrik, lampuMerah, lampuTaman, tongSampah, bangkuTaman, brankas, harta, koper, cctv, drone, toilet, alatMakan, gerobakJajan, pohon, kelapa, tanaman, karang, jamur, tebing, airTerjun, irisanTanah, awan, pelangi, pulau, gelas, esBatu, gunungEs, botol, panci, telur, buah, makanan, apiUnggun, gembok, kacaPembesar, payung, jungkat, kucing, anjing, burung, ular, buaya, kura, katak, monyet, serangga, tikus, penguin, genset, ikan, mesinUap.

**Pemeran:** petaniJawa, ibuDesa, priyayi, abdiDalem, rajaJawa, ratuJawa, dayang, prajuritJawa, patih, pertapa, biksu, pangeranDiponegoro, orangBali, penariBali, orangPapua, orangMinang, pelautBugis, meneer, noni, gubernur, serdaduKnil, tentaraVoc, saudagarVoc, masinis, kondektur, kuli, pedagangTionghoa, pedagangArab, pelajarStovia, kartini, proklamator, wakilProklamator, pejuang, tentaraRakyat, jenderal, tentaraJepang, penyiarRadio, firaun, ratuMesir, pekerjaMesir, kaisarRomawi, senator, legiun, filsuf, manusiaPurba, perempuanPurba, viking, ksatria, rajaEropa, ratuEropa, petaniEropa, penyihir, kaisarTiongkok, pejabatTiongkok, putriTiongkok, samurai, bajakLaut, penjelajahSamudra, bangsawanWig, priaViktoria, detektif, koboi, saudagarAfrika, ilmuwan, ilmuwati, profesor, astronot, penyelam, penambang, arkeolog, pendakiHutan, dokter, perawat, insinyur, programmer, guru, ibuGuru, anakSd, anakSdPerempuan, anakSmp, anakSma, siswiSma, pramuka, muridKolonial, wisudawan, wisudawati, polisi, tentara, pemadam, koki, hakim, pengusaha, sekretaris, ustaz, santri, santriwati, petaniModern, nelayan, montir, kuliBangunan, atlet, pahlawanSuper, musisi, kakek, nenek, ayah, ibu, remaja, remajaPerempuan, balita, turisAsing.

**Tema orang latar:** kampung, kantor, kuno, kerajaan, eropa, prajurit, samurai, pelaut, pekerja, koboi, sekolah, kolonial, pribumi, pelabuhan, keraton, majapahit, kompeni, prajuritJawa, pejuang, tentara, jepang, muridLama, mesir, romawi, yunani, ksatria, tiongkok, purba, viking, bajak, arab, ilmuwan, medis, petualang, tambang, proyek, petani, pantai, santri, kota, wisuda, sma, pramuka, bali, papua, minang, keluarga, olahraga.

**Barang genggam** (`pegang: '…'`): koin, koinBanyak, uang, uangSegepok, kertas, koran, gulungan, buku, hp, kamera, kotak, peti, tas, karung, tongkat, tombak, pedang, perisai, obor, lentera, gelas, botol, guci, nasi, mangkuk, apel, bunga, sapu, cangkul, sekop, palu, piring, kapak, bibit, cengkeh, kunci, lup, tali, pancing, payung, mikrofon, bendera, bom, amplop, surat, bukuTerbuka, ember, sandal, kalkulator, speaker, tabungGas, wajan, magicCom, kipas, senter, helm, kabel, galon, gorengan, obat, kartuNama, toa, setir, ban, tengkorak, senapan, bambuRuncing, tombakBatu, keris, katana, panah, tameng, tongkatRaja, garpuJerami, beliung, arit, bakul, kipasTangan, wayang, suling, angklung, gitar, lonceng, bendera2, piala, medali, labu, tabungReaksi, mikroskop, teropong, kompas, globe, magnet, bohlam, baterai, suntikan, stetoskop, penggaris, pensil, penaBulu, kapur, kuasKecil, palet, gunting, sabak, papanKlip, laptop, tablet, sempoa, jamSaku, jamWeker, koper, peta, tiket, kunciInggris, obeng, gergaji, gembor, padi, jagung, pisang, roti, telur, semangka, kopi, teko, esKrim, bola, raket, balon, layangan, boneka, gamepad, tasbih, mahkota, permata, daun, kurungan, karangan.
