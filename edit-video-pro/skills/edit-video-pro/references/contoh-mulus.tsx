/** Contoh utuh 9,4 dtk yang lolos irama.py --estafet: piksel, orbit, kertas jadi latar, latar jadi kartu berbalik, kisi ke wajah. Butuh media/gambar/orang.webp (potongan) dan a-d.jpg; "dur": 9.4. Pelajari sambungannya, jangan disalin tampilannya. */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {Ad, HOST, INK, Kanvas, useT, VH, VW, WHITE, YEL} from './kit';
import {Estafet, Huruf, Kisi, Kotak, Orbit, PENUH, Piksel} from './mulus';
const F = ({s}: {s: string}) => <Img src={`${HOST}/gambar/${s}.jpg`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />;
const Gelap = () => <AbsoluteFill style={{background: `radial-gradient(900px 1100px at 50% 45%, #3a2418, ${INK})`}} />;
const Terang = () => <AbsoluteFill style={{background: 'radial-gradient(1100px 1300px at 50% 35%, #F2793F, #D9531E)'}} />;
const Orang = () => { const t = useT(); return <Img src={`${HOST}/gambar/orang.webp`} style={{position: 'absolute', left: -60, bottom: -60, width: 1200, transform: `scale(${1.02 + 0.012 * Math.sin(t * 0.8)}) rotate(${Math.sin(t * 0.7) * 0.4}deg)`, transformOrigin: '50% 100%'}} />; };
const Kertas = () => <AbsoluteFill style={{background: '#F6F0DF'}}>{Array.from({length: 15}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 180 + i * 120, height: 3, background: i ? 'rgba(90,110,140,.28)' : 'rgba(220,90,60,.6)'}} />)}</AbsoluteFill>;
const kartu: Kotak = {x: 540, y: 420, w: 230, h: 409, r: -6, bulat: 26}, kecil: Kotak = {x: 540, y: 1120, w: 480, h: 853, r: 4, bulat: 40};
const isi = ['a', 'b', 'c', 'd'].map((s) => <F key={s} s={s} />);
const Akhir = () => <><Gelap /><Orang /></>;
export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={3.7}><Gelap />
      <Piksel at={1.75}><Terang /></Piksel>
      <Orbit isi={[...isi, ...isi]} at={0.5} out={1.75} sisi="belakang" y={1050} />
      <Huruf c="semua" at={0.1} out={1.7} x={540} y={170} z={110} k="ital" al="c" />
      <Huruf c="ASET" at={0.35} out={1.8} x={540} y={470} z={400} al="c" dari="tarik" />
      <Huruf c="berganti" at={1.95} out={2.9} x={540} y={300} z={130} k="ital" al="c" col="#2A130A" />
      <Orang />
      <Orbit isi={[...isi, ...isi]} at={0.5} out={1.75} sisi="depan" y={1050} />
      <Huruf c="DUNIA" at={2.2} out={3.1} x={540} y={1560} z={330} al="c" dari="bawah" ke="bawah" />
      <Estafet at={2.6} len={0.55} b={3.15} dari={{...kartu, y: -300, r: 20}} ke={kartu} isi={<Kertas />} kurva={(n) => 1 - Math.pow(1 - n, 4)} />
      <Estafet at={3.15} len={0.5} dari={kartu} ke={PENUH} isi={<Kertas />} /></Ad>
    <Ad a={3.65} b={4.75}><Kertas /></Ad>
    <Ad a={4.75} b={5.75}><AbsoluteFill style={{background: '#1B2A28'}} /></Ad>
    <Estafet at={4.75} b={5.75} dari={PENUH} ke={kecil} isi={<Kertas />} isi2={<F s="a" />} putar={180} lengkung={[60, -120]} />
    <Huruf c="tetap" at={3.6} out={4.5} x={90} y={760} z={150} k="ital" col="#2B2119" />
    <Huruf c="NYAMBUNG" at={3.8} out={4.6} x={540} y={960} z={190} al="c" col="#E8602C" />
    <Huruf c="satu" at={4.9} out={5.75} x={540} y={420} z={260} al="c" />
    <Kisi at={5.75} awal={kecil} bg="#1B2A28" masuk={7.0} isi={isi}><Akhir /></Kisi>
    <Huruf c="dari" at={5.95} out={6.5} x={540} y={1020} z={300} al="c" dari="tarik" />
    <Huruf c="banyak" at={6.45} out={7.0} x={540} y={1040} z={290} al="c" col={YEL} />
    <Ad a={7.75} b={9.4}><Gelap /><Huruf c="MULUS." at={7.7} out={8.85} x={540} y={400} z={330} al="c" dari="tarik" /><Orang /></Ad>
  </Kanvas>
);
void VH; void VW; void WHITE;
