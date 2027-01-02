/** CONTOH tanpa footage. Ganti seluruh isi file ini untuk video baru. */
import React from 'react';
import {Cahaya, Kanvas, Susun, VH, Vig, W, YEL} from './kit';
import {Chat, Daftar, Kartu, Latar, Penutup} from './adegan';
import {Rangkai} from './sambung';

export const Main: React.FC = () => (
  <Kanvas>
    <Rangkai akhir={11} adegan={[
      {a: 0, isi: <Latar warna={['#167A70', '#1F5C8C']}><Vig />
        <Susun al="c" y={VH * 0.42} baris={[[{c: 'satu kalimat', at: -0.5, z: 150, k: 'ital'}], [{c: 'jadi', at: 0.2, z: 190}, {c: 'video', at: 0.4, z: 190, glow: true}]]} /></Latar>},
      {a: 2.4, lewat: 'naik', warna: YEL, isi: <Kartu a={2.4} kiri={{judul: 'manual', sub: 'berjam-jam', at: 3.1}} kanan={{judul: 'skill', sub: 'tinggal minta', at: 4.0, ok: true}} />},
      {a: 5.0, lewat: 'kiri', isi: <Latar warna={['#8A5A14', '#A8362B']}><Cahaya o={0.4} /><Daftar y={VH * 0.4} isi={[{c: 'rapi', at: 5.2}, {c: 'tajam', at: 5.8}, {c: 'pas suara', at: 6.4}]} /></Latar>},
      {a: 7.4, lewat: 'sapu', warna: YEL, isi: <Chat a={7.4} b={9.4} ketik={{t: 'Buatkan video, ya', mulai: 7.8, kirim: 8.4}} pesan={[{k: 'dia', t: 'Siap!', h: '09.42', at: 8.8}]}><W c="cukup chat." at={8.0} out={9.0} x={78} y={300} z={170} k="ital" /></Chat>},
      {a: 9.4, lewat: 'naik', warna: YEL, isi: <Penutup a={9.4} miring="contoh" tebal="template" sub="ganti isi Main.tsx" />},
    ]} />
  </Kanvas>
);
