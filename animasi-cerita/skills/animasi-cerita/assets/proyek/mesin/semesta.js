// Semesta bawaan "Kontrakan Sembilan Pintu": warga tetap untuk cerita berseri. Watak dan hubungannya di references/semesta.md
// Di cerita.js:  import {WARGA} from './mesin/semesta.js';  export const tokoh = {bayu: WARGA.bayu, guntur: WARGA.guntur, warga1: {...}};
export const WARGA = {
  bayu: {nama: 'BAYU', peran: 'KURIR PAKET', kulit: '#b97a4c', rambut: ['jabrik', '#1f1713'], baju: '#ef7d2b', jenisBaju: 'jaket', celana: '#2f3a52', sepatu: '#efe6d2'},
  tiwi: {nama: 'MBAK TIWI', bulu: 1, peran: 'PERAWAT JAGA MALAM', kulit: '#d39a6a', rambut: ['kuncir', '#2a1b16'], baju: '#7fd0c4', jenisBaju: 'kemeja', celana: '#4f8f8a', sepatu: '#ffffff'},
  guntur: {nama: 'MAS GUNTUR', peran: 'TUKANG SERVIS', kulit: '#a86a40', rambut: ['cepak', '#1d1613'], jenggot: ['kumisTebal', '#1d1613'], baju: '#d9c38a', jenisBaju: 'overall', celana: '#2f4a7a', sepatu: '#3a2a20', gemuk: 0.85, tinggi: 1.1},
  ratmi: {nama: 'BU RATMI', bulu: 1, peran: 'PEMILIK KONTRAKAN', kulit: '#c98a5b', rambut: ['sanggul', '#4a4340'], baju: '#8e3f8f', motif: ['batik', '#f0c24a'], jenisBaju: 'daster', celana: '#5a2f5f', sepatu: 'sandal', gemuk: 0.45, kacamata: 'bulat'},
  fikri: {nama: 'FIKRI', peran: 'SEMESTER TIGA BELAS', kulit: '#c48a5c', rambut: ['kribo', '#1b1512'], baju: '#c8322b', motif: ['kotak', '#f4ead4'], jenisBaju: 'kemeja', celana: '#6a5a44', sepatu: 'sandal', kacamata: 'bulat'},
  cici: {nama: 'CICI', bulu: 1, peran: 'CUCU BU RATMI', kulit: '#d39a6a', rambut: ['bob', '#2a1b16'], baju: '#ffd23f', jenisBaju: 'kaos', celana: '#e4577a', celanaPendek: 1, sepatu: 'sandal', anak: 1},
  salim: {nama: 'PAK SALIM', peran: 'PENSIUNAN PELAUT', kulit: '#8f5a36', rambut: ['samping', '#e6e0d4'], topi: ['pelaut', '#f4f0e4'], jenggot: ['jenggot', '#e6e0d4'], baju: '#f4f0e4', motif: ['garis', '#2f5f9a'], jenisBaju: 'kaos', celana: '#39435c', sepatu: 'sandal'},
  rt: {nama: 'PAK RT', peran: 'KETUA RT 09', kulit: '#b0744a', rambut: ['cepak', '#2a2320'], topi: ['peci', '#1f2530'], jenggot: ['kumis', '#2a2320'], baju: '#3f8f5f', motif: ['batik', '#ffe08a'], jenisBaju: 'kemeja', celana: '#39435c', sepatu: '#2a211c', gemuk: 0.6},
  azam: {nama: 'AZAM', peran: 'PUNYA MOBIL, NEBENG MOTOR', kulit: '#cf9263', rambut: ['cepak', '#201713'], topi: ['topi', '#f2b632'], baju: '#2f6fc0', jenisBaju: 'jaket', celana: '#3a3f4c', sepatu: '#f4f0e4', tinggi: 1.04},
  // boneka uji untuk memperagakan ilmunya di d.tempat('ruangUji')
  boneka: {nama: 'BONEKA UJI', kulit: '#f2c230', rambut: null, baju: '#e0a92a', jenisBaju: 'kaos', lengan: 1, celana: '#2b2d36', sepatu: '#2b2d36'},
};
