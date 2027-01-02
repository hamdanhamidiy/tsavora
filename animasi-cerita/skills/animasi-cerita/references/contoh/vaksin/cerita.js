// Contoh gambar untuk ILMU PENGETAHUAN: cara kerja vaksin. Semua tempat, benda, dan orang memakai yang sudah jadi (node alat/cari.mjs --naskah).
// Yang ditiru: kejadian sehari-hari -> tembus ke dalam tubuh -> benda 3D utuh ('pas') lalu dekat -> papan langkah -> kembali ke orangnya. Naskahnya sengaja pendek, bukan acuan alur.
export const tokoh = {dokter: {pemeran: 'dokter', nama: 'DOKTER RANI'}, anak: {pemeran: 'anakSd', nama: 'DIMAS'}, peneliti: 'ilmuwati'};
export const set = {
  klinik: {tempat: 'rumahSakit', opsi: {nama: 'KLINIK'}},
  darah: {tempat: 'dalamTubuh', bangun(d) { d.model('mikroba', [1.0, 1.1, -1.6], {nama: 'virus', skala: 1.1}); }},
  lab: {tempat: 'labKimia'},
  panggung: {tempat: 'panggungIlmu', bangun(d) { d.model('jantung', [0, 0.38, -3.9], {nama: 'jantungBesar', skala: 1.6}); }},
};
export const bidikan = [
  {di: 's1', set: 'klinik', main: [{siapa: 'anak', di: [0.4, 0.2], muka: 'sakit', pose: 'pegangKepala'}, {siapa: 'dokter', di: [-0.7, -0.3], pegang: 'suntikan', muka: 'senyum', akting: [['+0.6', {muka: 'kaget'}]]}], kamera: {ukuran: 'penuh', ke: ['anak', 'dokter'], sudut: 20, gerak: 'dorong'}, teks: [{jenis: 'besar', isi: 'HABIS VAKSIN', di: '+0.1'}]},
  {di: 's1:malah', set: 'klinik', masuk: 'zoom', main: [{siapa: 'anak', di: [0.4, 0.2], muka: 'sakit', pose: 'pegangKepala'}], kamera: {ukuran: 'muka', sudut: -14}, teks: [{jenis: 'angka', dari: 36.5, ke: 38, desimal: 1, akhiran: '°C', lama: 0.8, di: '+0.1'}]},
  {di: 's2', set: 'darah', masuk: 'tembus', main: [], kamera: {ukuran: 'sedang', ke: [0, 1.3, -1.5], sudut: -18, pandang: 6, gerak: 'orbit'}, teks: [{jenis: 'cap', isi: 'DI DALAM DARAH'}]},
  {di: 's2:musuh', set: 'darah', main: [], kamera: {ukuran: 'dekat', ke: 'virus', sudut: 24, gerak: 'dorong'}, teks: [{jenis: 'tanda', isi: '!', pada: 'virus', di: '+0.1'}], guncang: [['+0.1', 0.6]]},
  {di: 's3', set: 'darah', main: [], kamera: {ukuran: 'pas', ke: 'virus', sudut: 6, gerak: 'orbit'}, teks: [{jenis: 'label', isi: 'CONTOH VIRUS', pada: 'virus', di: 's3:membawa'}]},
  {di: 's4', set: 'lab', main: [{siapa: 'peneliti', di: [-0.3, 0], pose: 'jelas', bicara: false}], kamera: {ukuran: 'sedang', sudut: 20, jalur: [['s4:antibodi', {ukuran: 'dekat', sudut: 6, lama: 0.9}]]}, teks: [{jenis: 'langkah', judul: 'Cara kerja vaksin', isi: ['Contoh virus masuk', 'Sel darah putih mengenali', 'Antibodi dibuat'], saat: ['+0.1', 's4:mengenali', 's4:antibodi']}]},
  {di: 's5', set: 'panggung', main: [], kamera: {ukuran: 'pas', ke: 'jantungBesar', sudut: -14, gerak: 'orbit'}, teks: [{jenis: 'pil', isi: 'MERIANG SEBENTAR ITU WAJAR', warna: 'merah', di: '+0.2'}]},
  {di: 's6', set: 'klinik', masuk: 'larut', main: [{siapa: 'anak', di: [0, 0.2], muka: 'netral', akting: [['s6:sudah', {muka: 'bangga', pose: 'pinggang'}]]}], kamera: {ukuran: 'penuh', sudut: 18, jalur: [['s6:tubuh', {ukuran: 'dekat', sudut: -16, lama: 1}]]}, teks: [{jenis: 'pil', isi: 'BESOKNYA', di: '+0.1', lama: 1.4}]},
];
