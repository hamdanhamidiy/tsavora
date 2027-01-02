/** CONTOH UTUH kode salah satu video patokan (37 dtk, podcast 9:16). Pelajari susunan, waktu, dan cara foto bergerak sesuai arti kalimat. JANGAN disalin: foto, warna, huruf, dan adegan khas harus baru.
 *  K(detik) = detik video mentah menjadi detik video jadi; di video baru pakai T(kata). */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {Ad, CLIPS, HOST, Kanvas, Kilat, RED, VH, VW, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {Batang, Blok, Coret, Frasa, Kedip, Kolase, Meja, Nama, Panggung, Raster, Selotip, Timbul} from './modern';
import {KartuFoto, KertasRemas, Potongan} from './foto';

const c = Object.fromEntries(CLIPS.map((k) => [k.id, k]));
const K = (raw: number) => { const q = CLIPS.find((k) => raw >= k.in - 0.03 && raw < k.out); if (!q) throw new Error(`${raw} di luar potongan`); return Math.max(0, q.at + raw - q.in - 0.04); };
const END = CLIPS[CLIPS.length - 1].end, HITAM = '#141014', NOLONG2 = K(26.9), STOP = K(46.8);

export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={c.h3.at}>
      <Bicara a={0} b={c.h3.at} strobo={0.05} masuk="diam" cam={{cx: 330, s: 2.0}} cam2={{s: 1.72}}>
        <Timbul c="enggak" at={0} y={440} z={260} /><Kedip c="semua orang" at={K(36.75)} y={600} z={150} /><Kedip c="punya" at={K(38.27)} y={768} z={170} k="ital" />
        <Nama nama="Nama Tamu" jabatan="Nama Acara #1" at={0.3} y={1560} />
      </Bicara>
    </Ad>
    {/* dua tangan nyaris bersentuhan, lalu yang satu menjauh */}
    <Ad a={c.h3.at} b={c.b1.at + 0.42}>
      <Kolase a={c.h3.at} b={c.b1.at + 0.4} atas={{c: 'keinginan untuk', at: K(39.79)}} judul={{c: 'MEMBANTU', at: K(40.69)}}
        tengah={<><Potongan src="tangan1.webp" at={c.h3.at + 0.05} dari="kiri" x={290} y={980} w={660} pergi={[K(41.0), -260, -170]} /><Potongan src="tangan2.webp" at={c.h3.at + 0.16} dari="kanan" x={800} y={1290} w={640} /></>}>
        <Selotip c="KAMU." at={K(41.13)} x={300} y={1610} z={190} r={-3} />
      </Kolase>
    </Ad>

    {/* semua diiyakan: jempol di mana-mana */}
    <Ad a={c.b1.at} b={c.b1.end}><Raster at={c.b1.at} id="r1" y={1100}>
      <Bicara a={c.b1.at} b={c.b1.end} masuk="diam" cam={{cx: 830, s: 1.5}} behind={<>
        <Potongan src="jempol.webp" at={K(17.87)} dari="kiri" x={0} y={960} w={560} r={-4} /><Potongan src="jempol2.webp" at={K(18.1)} dari="kanan" x={1050} y={900} w={520} r={4} />
        <Potongan src="jempol.webp" at={K(18.4)} dari="kanan" balik x={1075} y={1400} w={430} r={10} /><Potongan src="jempol2.webp" at={K(18.6)} dari="kiri" balik x={10} y={1370} w={440} r={-6} />
        <Potongan src="jempol.webp" at={K(18.95)} dari="kiri" x={35} y={600} w={430} r={-10} /><Potongan src="jempol2.webp" at={K(19.03)} dari="kanan" x={1050} y={540} w={420} r={10} /></>}>
        <Kedip c="dari kecil" at={K(17.17)} y={255} z={92} w={580} /><Kedip c="semua hal aku" at={K(17.87)} y={375} z={132} /><Timbul c="iyain" at={K(18.95)} y={600} z={270} />
      </Bicara></Raster>
    </Ad>

    {/* harapan: patung yang menoleh, menunggu */}
    <Ad a={c.b2.at} b={c.b3.end}>
      <Kolase a={c.b2.at} b={c.b3.end} atas={{c: 'dengan', at: K(20.11)}} judul={{c: 'HARAPAN', at: K(20.39)}} tengah={<Potongan src="patung.webp" at={c.b2.at + 0.04} x={560} y={1420} w={900} bayang />}>
        <Selotip c="SUATU SAAT" at={K(22.05)} x={60} y={1400} z={150} r={-3} /><Selotip c="NANTI" at={K(22.51)} x={420} y={1625} z={190} r={2} bg={HITAM} col="#FFF9F2" />
      </Kolase>
    </Ad>
    <Ad a={c.b4.at} b={c.b4.end}>
      <Bicara a={c.b4.at} b={c.b4.end} masuk="diam" cam={{cx: 830, s: 1.45}} behind={<><Coret j="lingkar" at={c.b4.at + 0.1} x={560} y={520} s={960} h={860} tebal={6} />
        <KartuFoto src="genggam.jpg" at={c.b4.at + 0.12} x={215} y={640} w={400} h={400} r={-7} dari={-1} /><KartuFoto src="kadofoto.jpg" at={c.b4.at} x={625} y={480} w={690} h={700} r={4} fokus="50% 82%" putar={K(23.95)} /></>}>
        <Kedip c="itu akan" at={K(23.57)} y={330} z={92} w={600} /><Timbul c="berbalik" at={K(23.91)} y={530} z={250} /><Selotip c="ke aku" at={K(24.28)} x={610} y={650} z={92} r={-2} bg={RED} col={WHITE} />
      </Bicara>
    </Ad>

    {/* tolong-menolong */}
    <Ad a={c.c.at} b={NOLONG2}>
      <Kolase a={c.c.at} b={NOLONG2} atas={{c: 'aku mau', at: K(25.64)}} judul={{c: 'NOLONG', at: K(26.0)}} tengah={<Potongan src="tolong2.webp" at={c.c.at + 0.04} dari="kanan" x={545} y={1290} w={1110} />}>
        <Selotip c="ORANG LAIN," at={K(26.28)} x={60} y={1720} z={150} r={-2.5} />
      </Kolase>
    </Ad>
    <Ad a={NOLONG2} b={c.c.end}>
      <Bicara a={NOLONG2} b={c.c.end} clip="c" t0={c.c.at} masuk="diam" cam={{cx: 830, s: 1.45}} behind={<><Coret j="lingkar" at={NOLONG2} x={540} y={520} s={980} h={860} tebal={6} /><KartuFoto src="tolongfoto.jpg" at={NOLONG2} x={540} y={480} w={860} h={690} r={-3} putar={K(27.34)} fokus="55% 50%" redup={0.5} /></>}>
        <Kedip c="orang lain" at={K(26.92)} y={340} z={100} w={600} /><Timbul c="akan nolong" at={K(27.16)} y={510} z={190} /><Selotip c="aku." at={K(27.64)} x={690} y={690} z={120} r={-2} bg={RED} col={WHITE} />
      </Bicara>
    </Ad>

    {/* timbangan, lalu semuanya jadi kertas remas */}
    <Ad a={c.d.at} b={c.e1.end + 0.42}>
      <Kolase a={c.d.at} b={c.e1.end} judul={{c: '100%', at: K(30.13)}} tengah={<><Potongan src="timbang.webp" at={c.d.at + 0.05} x={540} y={1110} w={900} miring={[[K(30.2), -13], [K(31.7), 0], [K(32.55), -26]]} poros="50% 78%" />
        </>}>
        <Kedip c="aku berusaha" at={K(29.5)} out={K(30.95)} y={310} z={120} k="serif" warna={RED} akhir={HITAM} />
        <Selotip c="KEMBALINYA" at={K(31.02)} x={60} y={1530} z={140} r={-2.5} /><Selotip c="JUGA AKAN 100%" at={K(31.38)} x={110} y={1700} z={140} r={1.5} />
        <KertasRemas at={K(32.57)} len={0.42} tinggi={0.6} />
        <Selotip c="ENGGAK" at={K(32.6)} x={150} y={940} z={230} r={-4} bg={HITAM} col="#FFF9F2" /><Selotip c="BISA." at={K(32.8)} x={420} y={1200} z={230} r={2} bg={RED} col={WHITE} />
      </Kolase>
    </Ad>
    <Ad a={c.e2.at} b={c.e2.end}><Raster at={c.e2.at} id="r3" y={1000}>
      <Kolase a={c.e2.at} b={c.e2.end} atas={{c: 'enggak semua orang', at: K(34.05)}} judul={{c: 'BERPIKIR', at: K(34.68)}} orang={{cam: {cx: 355, s: 2.15}, clip: 'e2', t0: c.e2.at}}>
        <Coret j="oval" at={K(34.75)} x={560} y={1010} s={580} h={440} col={YEL} tebal={13} /><Selotip c="SEPERTI ITU." at={K(35.06)} x={130} y={1660} z={150} r={-2.5} />
      </Kolase></Raster>
    </Ad>

    {/* belajar bilang enggak */}
    <Ad a={c.f.at} b={STOP}>
      <Bicara a={c.f.at} b={STOP} masuk="diam" cam={{cx: 830, s: 1.5}} cam2={{s: 1.64}}><Kedip c="seiring berjalannya waktu" at={K(45.08)} y={250} z={84} w={560} /><Frasa y={550} atas={{c: 'aku jadi', at: K(46.08)}} utama={{c: 'belajar', at: K(46.4), k: 'ital'}} z={230} /></Bicara>
    </Ad>
    <Ad a={STOP} b={c.j.at + 0.14}>
      <Kolase a={STOP} b={c.j.at + 0.4} atas={{c: 'untuk bilang', at: STOP}} tengah={<Potongan src="stop.webp" at={STOP} x={540} y={1340} w={540} pukul={K(47.36)} besar={1.28} d={0.36} />}>
        <Selotip c="ENGGAK" at={K(47.36)} x={70} y={1500} z={250} r={-4} />
      </Kolase>
    </Ad>

    {/* pembawa acara */}
    <Ad a={c.j.at} b={c.j.end}>
      <Bicara a={c.j.at} b={c.j.end} cam={{cx: 1110, s: 1.5}}>
        <Kedip c="jangan pakai" at={K(65.81)} out={K(66.55)} y={330} z={130} k="ital" /><Timbul c="POV" at={K(66.2)} out={K(66.5)} y={570} z={290} /><Ad a={0} b={K(66.6)}><Coret j="silang" at={K(66.3)} x={VW / 2} y={470} s={430} h={300} col={RED} tebal={24} d={0.18} /></Ad>
        <Frasa y={480} out={K(67.56)} atas={{c: 'kalau kita', at: K(66.63)}} utama={{c: 'baik', at: K(67.03), k: 'ital'}} bawah={{c: 'ke orang,', at: K(67.2)}} z={260} />
        <Frasa y={480} atas={{c: 'orang itu', at: K(67.6)}} utama={{c: 'baik', at: K(68.03), k: 'ital'}} bawah={{c: 'ke kita,', at: K(68.17)}} z={260} />
      </Bicara>
    </Ad>
    <Ad a={c.k.at} b={c.k.end + 0.62}>
      <Bicara a={c.k.at} b={c.k.end} masuk="diam" floor cam={{cx: 960, cy: 470, s: 0.6}} cam2={{s: 0.66}} gelap={0.2} behind={<Coret j="hati" at={K(69.95)} x={540} y={960} s={360} col={RED} tebal={15} d={0.6} />}>
        <Coret j="percik" at={K(70.45)} x={300} y={840} s={80} col={YEL} /><Coret j="percik" at={K(70.55)} x={800} y={810} s={60} col={YEL} />
        <Kedip c="tapi kita baik ke orang" at={K(69.0)} out={c.k.end + 0.1} y={320} z={96} /><Kedip c="karena kita emang" at={K(69.87)} out={c.k.end + 0.1} y={450} z={130} k="ital" /><Timbul c="orang baik." at={K(70.43)} out={c.k.end + 0.1} y={650} z={210} />
      </Bicara>
    </Ad>

    {/* kalau enggak nyaman, bilang */}
    <Ad a={c.g1.at} b={c.g1.end}><Batang at={c.g1.at} warna={RED}>
      <Bicara a={c.g1.at} b={c.g1.end} masuk="diam" cam={{cx: 330, s: 1.7}} cam2={{s: 1.85}} behind={<>
        <KartuFoto src="kotak.jpg" at={K(73.72)} out={K(74.6)} x={230} y={740} w={420} h={480} r={-8} dari={-1} fokus="50% 30%" /><KartuFoto src="pusing.jpg" at={K(73.46)} out={K(74.6)} x={640} y={600} w={700} h={860} r={4} fokus="50% 20%" redup={0.5} /></>}>
        <Kedip c="kalau ternyata" at={K(73.1)} out={K(74.6)} y={270} z={92} w={580} /><Kedip c="kamu merasa" at={K(73.78)} out={K(74.6)} y={800} z={140} /><Selotip c="enggak nyaman," at={K(74.28)} x={170} y={960} z={130} r={-2} bg={RED} col={WHITE} out={K(74.6)} />
        <Kedip c="ya udah," at={K(74.65)} y={430} z={150} k="ital" /><Timbul c="bilang." at={K(74.92)} y={680} z={280} />
      </Bicara></Batang>
    </Ad>
    <Ad a={c.g2.at} b={K(77.27)}>
      <Bicara a={c.g2.at} b={K(77.27)} masuk="diam" cam={{cx: 820, s: 1.55}}><Kedip c="jangan kayak" at={K(75.48)} y={330} z={130} /><Kedip c="“aduh, enggak nyaman" at={K(76.24)} y={500} z={160} k="ital" /></Bicara>
    </Ad>
    {/* akhirnya semua dipikul sendiri */}
    <Ad a={K(77.27)} b={K(79.45) + 0.42}>
      <Meja a={K(77.27)} b={K(79.45) + 0.42} sebar={K(77.74)} judul="ya-udah.mp4" geser={140} isi={<Img src={`${HOST}/gambar/map.jpg`} style={{width: VW, height: VH, objectFit: 'cover'}} />} benda={[{j: 'polaroid', foto: 'malam.jpg', teks: 'masih bales chat'}, {j: 'pesan', teks: 'Teman', sub: 'bisa bantuin lagi?'}, {j: 'polaroid', foto: 'laptop.jpg', teks: 'lembur'}, {j: 'polaroid', foto: 'kasur.jpg', teks: 'capek'}, {j: 'folder', teks: 'titipan'}, {j: 'polaroid', foto: 'kantor.jpg', teks: 'pusing'}, {j: 'pesan', teks: 'Grup', sub: 'kamu aja ya?'}, {j: 'polaroid', foto: 'lelah.jpg', teks: 'ketiduran'}]}>
        <Kedip c="tapi ya udah," at={K(77.3)} out={K(78.2)} y={210} z={92} w={620} /><Kedip c="tolongin aja," at={K(77.74)} out={K(78.2)} y={335} z={140} k="ital" />
        <Kedip c="siapa tahu nanti" at={K(78.32)} out={K(79.45) + 0.1} y={210} z={92} w={620} /><Kedip c="dia nolongin aku.”" at={K(78.82)} out={K(79.45) + 0.1} y={335} z={130} k="ital" />
      </Meja>
    </Ad>
    <Ad a={K(79.45)} b={K(80.98)}><Raster at={K(79.45)} id="r2" y={1000}>
      <Bicara a={K(79.45)} b={K(80.98)} masuk="diam" cam={{cx: 830, s: 1.5}} cam2={{s: 1.6}} behind={<Panggung a={K(79.45) - 0.3} warna="#D02A6E" seed="t" />}><Timbul c="enggak bisa," at={K(79.85)} y={350} z={200} maks={800} /><Kedip c="guys." at={K(80.3)} y={510} z={170} k="ital" /></Bicara>
    </Raster></Ad>
    <Ad a={K(80.98)} b={END}>
      <Bicara a={K(80.98)} b={END} masuk="diam" cam={{cx: 840, s: 2.05}} cam2={{s: 2.2}} gelap={0.95}><Kedip c="enggak akan" at={K(81.02)} y={1330} z={140} /><Timbul c="bisa." at={K(81.4)} y={1590} z={300} /></Bicara>
    </Ad>

    {/* penutup */}
    <Ad a={END} b={END + 9}>
      <Kolase a={END} b={END + 2.4} atas={{c: 'berani bilang', at: END + 0.1}} tengah={<Potongan src="stop.webp" at={END} x={540} y={1360} w={560} pukul={END + 0.32} besar={1.14} d={0.4} />}>
        <Selotip c="ENGGAK." at={END + 0.32} x={90} y={1420} z={230} r={-4} /><Selotip c="Nama Acara #1 · Nama Tamu" at={END + 0.6} x={90} y={1640} z={64} r={-1.5} bg={HITAM} col="#FFF9F2" maks={860} />
      </Kolase></Ad>

    <Kilat at={K(32.6)} o={0.3} /><Kilat at={END} o={0.35} />
    <Blok at={c.h3.at} /><Blok at={c.b2.at} seed="q" /><Blok at={NOLONG2} seed="b" /><Blok at={STOP} seed="z" />
  </Kanvas>
);
