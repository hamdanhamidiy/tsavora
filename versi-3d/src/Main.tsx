/** Klip #264 versi 2: tiap benda 3D mewakili kalimatnya (lihat tiga/daftar.json). */
import React from 'react';
import {Ad, Cahaya, CLIPS, Dorong, INK, Kanvas, Kilat, RED, VH, Vig, VW, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {Batang, Blok, Coret, Frasa, Kedip, Kolase, Nama, Panggung, Raster, Tiga, Timbul} from './modern';
import {AbsoluteFill} from 'remotion';
import DAFTAR from '../tiga/daftar.json';

const c = Object.fromEntries(CLIPS.map((k) => [k.id, k]));
const K = (raw: number) => { const q = CLIPS.find((k) => raw >= k.in - 0.03 && raw < k.out); if (!q) throw new Error(`${raw} di luar potongan`); return Math.max(0, q.at + raw - q.in - 0.04); };
const END = CLIPS[CLIPS.length - 1].end, D = DAFTAR.adegan as Record<string, {mulai: number; lama: number}>, TUA = '#3A1230', PINK = '#E0438C';
const Benda: React.FC<{id: string; e?: 'jpg' | 'webp'}> = ({id, e}) => <Tiga id={id} a={D[id].mulai} lama={D[id].lama} e={e} />;
const POV = K(66.2);

export const Main: React.FC = () => (
  <Kanvas>
    {/* kait */}
    <Ad a={0} b={c.h3.at}>
      <Bicara a={0} b={c.h3.at} strobo={0.05} masuk="diam" cam={{cx: 330, s: 2.0}} cam2={{s: 1.72}}>
        <Timbul c="enggak" at={0} y={440} z={260} /><Kedip c="semua orang" at={K(36.75)} y={600} z={150} /><Kedip c="punya" at={K(38.27)} y={768} z={170} k="ital" />
        <Nama nama="Freya JKT48" jabatan="Suara Berkelas #264" at={0.3} y={1560} />
      </Bicara>
    </Ad>
    <Ad a={c.h3.at} b={c.b1.at + 0.42}>
      <Benda id="berpaling" e="jpg" /><Vig o={0.5} b={0.3} />
      <Kedip c="keinginan" at={K(39.79)} out={c.b1.at + 0.1} y={330} z={200} k="ital" /><Kedip c="untuk membantu" at={K(40.51)} out={c.b1.at + 0.1} y={462} z={112} /><Timbul c="kamu." at={K(41.13)} out={c.b1.at + 0.05} y={680} z={250} />
    </Ad>

    {/* semua diiyakan */}
    <Ad a={c.b1.at} b={c.b1.end}><Raster at={c.b1.at} id="r1" y={1100}>
      <Bicara a={c.b1.at} b={c.b1.end} masuk="diam" cam={{cx: 830, s: 1.5}} behind={<Benda id="iya" />}>
        <Kedip c="dari kecil" at={K(17.17)} y={255} z={92} w={580} /><Kedip c="semua hal aku" at={K(17.87)} y={375} z={132} /><Timbul c="iyain" at={K(18.95)} y={610} z={270} />
      </Bicara></Raster>
    </Ad>

    {/* harapan = bumerang */}
    <Ad a={c.b2.at} b={c.b2.end}>
      <Bicara a={c.b2.at} b={c.b2.end} masuk="diam" cam={{cx: 830, s: 1.5}} gelap={0.95} behind={<Benda id="lempar" />}><Frasa y={1500} atas={{c: 'dengan', at: K(20.11)}} utama={{c: 'harapan', at: K(20.39), k: 'ital'}} z={230} /></Bicara>
    </Ad>
    <Ad a={c.b3.at} b={c.b3.end}>
      <Bicara a={c.b3.at} b={c.b3.end} masuk="diam" cam={{cx: 850, s: 2.0}} gelap={0.95}><Frasa y={1450} atas={{c: 'suatu saat', at: K(22.05)}} utama={{c: 'nanti', at: K(22.51), k: 'ital'}} z={250} /></Bicara>
    </Ad>
    <Ad a={c.b4.at} b={c.b4.end}>
      <Bicara a={c.b4.at} b={c.b4.end} masuk="diam" cam={{cx: 830, s: 1.5}} behind={<Ad a={0} b={BALIK()}><Benda id="pulang" /></Ad>}>
        <Ad a={BALIK()} b={99}><Benda id="pulang" /></Ad><Frasa y={440} atas={{c: 'itu akan', at: K(23.57)}} utama={{c: 'berbalik', at: K(23.91)}} bawah={{c: 'ke aku', at: K(24.28), k: 'ital'}} z={230} />
      </Bicara>
    </Ad>

    {/* tolong-menolong = kado */}
    <Ad a={c.c.at} b={c.c.end}>
      <Bicara a={c.c.at} b={c.c.end} masuk="diam" cam={{cx: 830, s: 1.5}}><Benda id="kado" />
        <Frasa y={440} out={K(26.8)} atas={{c: 'aku mau', at: K(25.64)}} utama={{c: 'nolong', at: K(26.0), k: 'ital'}} bawah={{c: 'orang lain,', at: K(26.28)}} z={230} />
        <Frasa y={440} atas={{c: 'orang lain', at: K(26.92)}} utama={{c: 'akan nolong', at: K(27.16), k: 'ital'}} bawah={{c: 'aku.', at: K(27.64)}} z={230} />
      </Bicara>
    </Ad>

    {/* timbangan */}
    <Ad a={c.d.at} b={c.e1.end}>
      <Benda id="timbang" e="jpg" />
      <Kedip c="aku" at={K(30.13)} x={235} y={1450} z={62} akhir={TUA} warna={PINK} /><Kedip c="balasan" at={K(31.5)} x={850} y={1450} z={62} akhir={TUA} warna={PINK} />
      <Kedip c="aku berusaha" at={K(29.5)} out={K(30.92)} y={330} z={150} k="ital" akhir={TUA} warna={PINK} /><Timbul c="100%" at={K(30.13)} out={K(30.8)} y={570} z={270} warna={PINK} akhir={TUA} />
      <Kedip c="kembalinya juga akan" at={K(31.02)} out={K(32.44)} y={330} z={150} k="ital" akhir={TUA} warna={PINK} /><Timbul c="100%" at={K(31.7)} out={K(32.36)} y={570} z={270} warna={PINK} akhir={TUA} />
      <Timbul c="enggak bisa." at={K(32.58)} y={470} z={200} warna={RED} akhir={RED} />
    </Ad>
    <Ad a={c.e2.at} b={c.e2.end}>
      <Bicara a={c.e2.at} b={c.e2.end} masuk="diam" cam={{cx: 335, s: 1.8}} filter="grayscale(1) contrast(1.08)"><Kedip c="enggak semua orang" at={K(34.05)} y={390} z={104} w={620} /><Frasa y={600} utama={{c: 'berpikir', at: K(34.68), k: 'ital'}} bawah={{c: 'seperti itu.', at: K(35.06)}} z={260} /></Bicara>
    </Ad>

    {/* tombol enggak */}
    <Ad a={c.f.at} b={D.tombol.mulai}>
      <Bicara a={c.f.at} b={D.tombol.mulai} masuk="diam" cam={{cx: 830, s: 1.5}} cam2={{s: 1.64}}><Kedip c="seiring berjalannya waktu" at={K(45.08)} y={250} z={84} w={560} /><Frasa y={550} atas={{c: 'aku jadi', at: K(46.08)}} utama={{c: 'belajar', at: K(46.4), k: 'ital'}} z={230} /></Bicara>
    </Ad>
    <Ad a={D.tombol.mulai} b={c.j.at + 0.38}><Dorong at={c.j.at} sisi="keluar" id="d1"><Benda id="tombol" e="jpg" /><Kedip c="untuk bilang" at={K(46.8)} y={430} z={170} k="ital" /></Dorong></Ad>

    {/* pembawa acara */}
    <Ad a={c.j.at} b={K(66.63)}><Dorong at={c.j.at} sisi="masuk" id="d2">
      <Kolase a={c.j.at + 0.1} b={K(66.63)} warna={YEL} atas={{c: 'jangan pakai', at: K(65.81)}} judul={{c: 'POV', at: POV}} orang={{cam: {cx: 1110, s: 1.3}, clip: 'j', t0: c.j.at}}><Coret j="silang" at={POV + 0.12} x={VW / 2} y={650} s={430} h={300} col={RED} tebal={26} d={0.2} /></Kolase>
    </Dorong></Ad>
    <Ad a={K(66.63)} b={c.j.end}>
      <Bicara a={K(66.63)} b={c.j.end} masuk="diam" cam={{cx: 1110, s: 1.5}}>
        <Frasa y={480} out={K(67.56)} atas={{c: 'kalau kita', at: K(66.63)}} utama={{c: 'baik', at: K(67.03), k: 'ital'}} bawah={{c: 'ke orang,', at: K(67.2)}} z={260} />
        <Frasa y={480} atas={{c: 'orang itu', at: K(67.6)}} utama={{c: 'baik', at: K(68.03), k: 'ital'}} bawah={{c: 'ke kita,', at: K(68.17)}} z={260} />
      </Bicara>
    </Ad>
    <Ad a={c.k.at} b={c.k.end + 0.62}>
      <Bicara a={c.k.at} b={c.k.end} masuk="diam" floor cam={{cx: 960, cy: 470, s: 0.6}} cam2={{s: 0.66}} gelap={0.2}><Cahaya x={50} y={48} r={620} col={YEL} kuat={0.5} o={K(70.43) < 0 ? 0 : 0.55} /><Benda id="hati" />
        <Kedip c="tapi kita baik ke orang" at={K(69.0)} out={c.k.end + 0.1} y={320} z={96} /><Kedip c="karena kita emang" at={K(69.87)} out={c.k.end + 0.1} y={450} z={130} k="ital" /><Timbul c="orang baik." at={K(70.43)} out={c.k.end + 0.1} y={650} z={210} />
      </Bicara>
    </Ad>

    {/* kalau enggak nyaman, bilang */}
    <Ad a={c.g1.at} b={c.g1.end}><Batang at={c.g1.at}>
      <Bicara a={c.g1.at} b={c.g1.end} masuk="diam" cam={{cx: 330, s: 1.7}} cam2={{s: 1.85}}>
        <Kedip c="kalau ternyata" at={K(73.1)} out={K(74.6)} y={400} z={92} w={580} /><Kedip c="kamu merasa" at={K(73.78)} out={K(74.6)} y={530} z={140} /><Kedip c="enggak nyaman," at={K(74.28)} out={K(74.6)} y={690} z={176} k="ital" />
        <Kedip c="ya udah," at={K(74.65)} y={430} z={150} k="ital" /><Timbul c="bilang." at={K(74.92)} y={680} z={280} />
      </Bicara></Batang>
    </Ad>
    <Ad a={c.g2.at} b={K(77.27)}>
      <Bicara a={c.g2.at} b={K(77.27)} masuk="diam" cam={{cx: 820, s: 1.55}}><Kedip c="jangan kayak" at={K(75.48)} y={330} z={130} /><Kedip c="“aduh, enggak nyaman" at={K(76.24)} y={500} z={160} k="ital" /></Bicara>
    </Ad>
    <Ad a={K(77.27)} b={K(79.45) + 0.42}>
      <Benda id="pikul" e="jpg" />
      <Kedip c="tapi ya udah," at={K(77.3)} out={K(78.2)} y={270} z={104} w={620} akhir={TUA} warna={PINK} /><Kedip c="tolongin aja," at={K(77.74)} out={K(78.2)} y={420} z={176} k="ital" akhir={TUA} warna={PINK} />
      <Kedip c="siapa tahu nanti" at={K(78.32)} out={K(79.45) + 0.1} y={270} z={104} w={620} akhir={TUA} warna={PINK} /><Kedip c="dia nolongin aku.”" at={K(78.82)} out={K(79.45) + 0.1} y={420} z={170} k="ital" akhir={TUA} warna={PINK} />
    </Ad>
    <Ad a={K(79.45)} b={K(80.98)}><Raster at={K(79.45)} id="r2" y={1000}>
      <Bicara a={K(79.45)} b={K(80.98)} masuk="diam" cam={{cx: 830, s: 1.5}} cam2={{s: 1.6}} behind={<Panggung a={K(79.45) - 0.3} warna="#C2336F" seed="t" />}><Timbul c="enggak bisa," at={K(79.85)} y={350} z={200} maks={800} warna="#FFD3E6" /><Kedip c="guys." at={K(80.3)} y={510} z={170} k="ital" /></Bicara>
    </Raster></Ad>
    <Ad a={K(80.98)} b={END}>
      <Bicara a={K(80.98)} b={END} masuk="diam" cam={{cx: 840, s: 2.05}} cam2={{s: 2.2}} gelap={0.95}><Kedip c="enggak akan" at={K(81.02)} y={1330} z={140} /><Timbul c="bisa." at={K(81.4)} y={1590} z={300} /></Bicara>
    </Ad>

    {/* penutup */}
    <Ad a={END} b={END + 9}><AbsoluteFill style={{background: INK}} /><Cahaya y={52} r={950} col="#B02A63" kuat={0.75} o={1} /><Benda id="tutup" /><Vig o={0.5} b={0.2} />
      <Kedip c="berani bilang" at={END + 0.12} y={400} z={210} k="ital" /><Kedip c="Suara Berkelas #264 · Freya JKT48" at={END + 0.5} y={1500} z={58} w={520} warna={YEL} akhir={WHITE} /></Ad>

    <Kilat at={K(32.6) + 0.04} o={0.25} /><Kilat at={END} o={0.35} />
    <Blok at={c.h3.at} /><Blok at={D.tombol.mulai} seed="q" /><Blok at={K(66.63)} seed="b" />
  </Kanvas>
);
/** detik bumerang keluar dari belakang kepala ke depan */
function BALIK() { return D.pulang.mulai + (DAFTAR as any).depan; }
void VH;
