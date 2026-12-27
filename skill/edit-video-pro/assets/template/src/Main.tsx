/** CONTOH tanpa footage. Ganti seluruh isi file ini untuk video baru. */
import React from 'react';
import {Ad, Cahaya, Dorong, Kanvas, Leak, Susun, VH, Vig, W, YEL} from './kit';
import {Angka, Chat, Daftar, Kartu, Latar, Penutup} from './adegan';

export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={2.4}><Latar warna={['#167A70', '#1F5C8C']}><Vig />
      <Susun al="c" y={VH * 0.42} baris={[[{c: 'satu kalimat', at: 0.2, z: 150, k: 'ital'}], [{c: 'jadi', at: 0.6, z: 190}, {c: 'video', at: 0.85, z: 190, glow: true}]]} /></Latar></Ad>
    <Ad a={2.4} b={5.2}><Dorong at={4.82} sisi="keluar" id="k1"><Kartu a={2.4} kiri={{judul: 'manual', sub: 'berjam-jam', at: 3.1}} kanan={{judul: 'skill', sub: 'tinggal minta', at: 4.0, ok: true}} /></Dorong></Ad>
    <Ad a={4.82} b={7.4}><Dorong at={4.82} sisi="masuk" id="k2"><Latar warna={['#8A5A14', '#A8362B']}><Cahaya o={0.4} /><Daftar y={VH * 0.4} isi={[{c: 'rapi', at: 5.2}, {c: 'tajam', at: 5.8}, {c: 'pas suara', at: 6.4}]} /></Latar></Dorong></Ad>
    <Ad a={7.4} b={9.4}><Chat a={7.4} b={9.4} ketik={{t: 'Buatkan video, ya', mulai: 7.8, kirim: 8.4}} pesan={[{k: 'dia', t: 'Siap!', h: '09.42', at: 8.8}]}><W c="cukup chat." at={8.0} out={9.1} x={78} y={300} z={170} k="ital" /></Chat></Ad>
    <Ad a={9.4} b={11.1}><Penutup a={9.4} miring="contoh" tebal="template" sub="ganti isi Main.tsx" /></Ad>
    <Leak n="warm" at={2.4} /><Leak n="pink" at={7.4} />
  </Kanvas>
);
void Angka; void YEL;
