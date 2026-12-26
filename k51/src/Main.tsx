/** K51 "Pencuri mimpi". Malam ungu + kertas sobek + selotip kuning bulan.
 *  Adegan khusus: tangan mencuri bulan dari belakang kepala, balon mimpi yang ditusuk jarum, anak astronot berdiri di atas bulan. */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {c, di, G, Penuh} from './bantu';
import {Ad, Cahaya, Dorong, DUR, hex, HOST, IN, INK, IO, Kanvas, Kilat, Leak, LIN, mix, p, RED, shake, SOFT, Susun, useT, VH, Vig, VW, W, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {AlasKertas, Bidang, Blok, Coret, Frasa, Kedip, Nama, Raster, Selotip, Timbul} from './modern';

const A1 = {cx: 700, s: 1.5};
const Bulan: React.FC<{x: number; y: number; w: number; r?: number; terang?: number}> = ({x, y, w, r = 0, terang = 1}) => <><div style={{position: 'absolute', left: x - w, top: y - w, width: w * 2, height: w * 2, borderRadius: w, background: `radial-gradient(circle, ${hex(YEL, 0.5 * terang)} 22%, ${hex(RED, 0.4 * terang)} 42%, ${hex(RED, 0)} 70%)`}} /><Img src={G('bulan.webp')} style={{position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, transform: `rotate(${r}deg)`, filter: 'sepia(.55) saturate(1.5) brightness(1.12)'}} /></>;
const Bintang: React.FC<{n?: number; o?: number}> = ({n = 70, o = 1}) => { const t = useT(); return <svg width={VW} height={VH} style={{position: 'absolute', inset: 0, opacity: o}}>{Array.from({length: n}).map((_, i) => <circle key={i} cx={random(`bx${i}`) * VW} cy={random(`by${i}`) * VH * 0.75} r={1.5 + random(`br${i}`) * 3.4} fill={WHITE} opacity={0.35 + 0.6 * Math.abs(Math.sin(t * (1 + random(`bl${i}`) * 2) + i))} />)}</svg>; };

/* ---- bulan dicuri ---- */
const Curi: React.FC<{raih: number; tarik: number}> = ({raih, tarik}) => {
  const t = useT(), k = p(t, raih, raih + 0.42), z = p(t, tarik, tarik + 0.5, IN), g = shake(t, raih + 0.38, 12), X = z * 1100, Y = -z * 260;
  return <><AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0.86)}, ${hex(INK, 0.5)} 60%, ${hex(INK, 0)})`}} /><Bintang n={46} />
    <div style={{position: 'absolute', inset: 0, transform: `translate(${g.x + X}px,${g.y + Y}px) rotate(${z * 14}deg)`}}><Bulan x={540} y={500} w={640} r={t * 5} /></div>
    <Img src={G('tangan.webp')} style={{position: 'absolute', left: 560, top: 180, width: 760, transformOrigin: '80% 90%', transform: `translate(${(1 - k) * 900 + g.x + X}px,${(1 - k) * 380 + g.y + Y}px) rotate(${mix(16, -14, k)}deg)`, filter: 'drop-shadow(-18px 24px 24px rgba(0,0,0,.6)) brightness(1.1)'}} /></>;
};
/* ---- balon ditusuk ---- */
const Tusuk: React.FC<{a: number; pecah: number}> = ({a, pecah}) => {
  const t = useT(), k = p(t, a, a + 0.5), m = p(t, a + 0.15, pecah, SOFT), x = t - pecah, h = shake(t, pecah, 16);
  return <AbsoluteFill><AlasKertas /><div style={{position: 'absolute', left: 120, top: 520, width: 840, height: 880, transform: 'rotate(-3deg)'}}><Bidang /></div>
    <div style={{position: 'absolute', inset: 0, transform: `translate(${h.x}px,${h.y}px)`}}>
      {x < 0 ? <Img src={G('jarum1.webp')} style={{position: 'absolute', left: 90, top: 560 + (1 - k) * 1200 + Math.sin(t * 3) * 10, width: 640, filter: 'hue-rotate(52deg) saturate(1.2) brightness(1.15) drop-shadow(0 24px 24px rgba(0,0,0,.4))', transform: `scale(${1 + 0.05 * m}) rotate(${Math.sin(t * 2.4) * 2}deg)`}} />
        : Array.from({length: 26}).map((_, i) => { const q = (s: string) => random(`pc${i}${s}`), u = q('a') * 6.28, v = 500 + q('v') * 1100, w = 40 + q('w') * 110; return <div key={i} style={{position: 'absolute', left: 410 + Math.cos(u) * v * Math.min(x, 0.9) * (1 - x * 0.3) - w / 2, top: 900 + Math.sin(u) * v * x * (1 - x * 0.3) + 900 * x * x, width: w, height: w * 0.7, background: i % 3 ? '#C98A12' : YEL, clipPath: 'polygon(0 20%, 60% 0, 100% 45%, 70% 100%, 20% 80%)', transform: `rotate(${q('r') * 360 + x * 500}deg)`}} />; })}
      {x >= 0 ? <Coret j="percik" at={pecah} x={410} y={880} s={760} col={YEL} tebal={16} d={0.16} out={pecah + 0.3} /> : null}
      <Img src={G('jarum2.webp')} style={{position: 'absolute', left: mix(900, 590, m) + (1 - k) * 700, top: 690, width: 740, filter: 'grayscale(1) contrast(1.2) drop-shadow(0 20px 20px rgba(0,0,0,.4))'}} />
    </div></AbsoluteFill>;
};
/* ---- anak astronot di puncak bulan raksasa ---- */
const Puncak: React.FC<{a: number; b: number; mendarat: number}> = ({a, b, mendarat}) => {
  const t = useT(), k = p(t, a, a + 0.8), z = p(t, a, b, SOFT), h = shake(t, mendarat, 7);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${INK} 0%, #2B1466 58%, #6C37DE 100%)`, overflow: 'hidden'}}><Bintang n={110} />
    <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 60%', transform: `translate(${h.x}px,${h.y}px) scale(${mix(1.12, 1, z)})`}}><Bulan x={540} y={2010 + (1 - k) * 900} w={1700} r={-t * 3} terang={0.8} />
      <Potongan src="astro2.webp" at={mendarat - 0.4} x={540} y={1010} w={262} dari="atas" d={0.42} /></div></AbsoluteFill>;
};
const Melayang: React.FC<{at: number; x: number; y: number; w: number}> = ({at, x, y, w}) => { const t = useT(), k = p(t, at, at + 1.1); return t < at ? null : <Img src={G('balon.webp')} style={{position: 'absolute', left: x - w / 2 + Math.sin(t * 1.4) * 14, top: y - w / 2 + (1 - k) * 1100 - (t - at) * 22, width: w, transform: `rotate(${Math.sin(t * 1.1) * 3}deg)`, filter: 'sepia(1) hue-rotate(215deg) saturate(2.2) brightness(1.05) drop-shadow(0 24px 24px rgba(0,0,0,.45))'}} />; };

const TAPI = di('d', 'tapi'), ANGGAP = di('g', 'menganggap') - 0.05, PECAH = di('h', 'bisa') + 0.12, AKHIR = c.o.end + 0.35;
export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={c.q.end}><Bicara a={0} b={c.q.end} masuk="diam" cam={A1} cam2={{s: 1.6}} behind={<Curi raih={di('q', 'terhebat') - 0.3} tarik={di('q', 'terdekat') - 0.1} />}>
      <Kedip c="pencuri mimpi" at={0} out={di('q', 'itu') - 0.04} x={VW / 2} y={1290} z={168} k="ital" /><Kedip c="terhebat" at={di('q', 'terhebat')} out={di('q', 'itu') - 0.04} y={1480} z={200} w={820} />
      <Kedip c="itu orang" at={di('q', 'itu')} y={1235} z={130} w={640} /><Selotip c="terdekat." at={di('q', 'terdekat')} x={180} y={1500} z={190} r={-3} /></Bicara></Ad>

    <Ad a={c.a1.at} b={c.a2.at}><Bicara a={c.a1.at} b={c.a1.end} cam={{cx: 700, s: 1.8}} cam2={{s: 1.9}}><Frasa y={1440} atas={{c: 'bagi', at: di('a1', 'bagi')}} utama={{c: 'Tuhan,', at: di('a1', 'tuhan'), k: 'ital'}} z={230} />
      <Nama nama="Ahmad Fuadi" jabatan="Penulis Negeri 5 Menara" at={c.a1.at + 0.05} y={1560} x={84} /></Bicara></Ad>
    <Ad a={c.a2.at} b={c.a3.end}><Mimpi /><Kedip c="bagi Allah," at={di('a2', 'bagi')} y={300} z={120} k="ital" /><Kedip c="gak ada mimpi" at={di('a3', 'gak')} y={440} z={140} w={760} />
      <Selotip c="yang terlalu besar." at={di('a3', 'yang')} x={80} y={1530} z={120} r={-2} /></Ad>

    <Ad a={c.b0.at} b={c.b.end}><Ad a={c.b0.at} b={c.b.at}><Bicara a={c.b0.at} b={c.b0.end} cam={A1} cam2={{s: 1.52}}><W c="jadi" at={di('b0', 'jadi')} x={VW / 2} al="c" y={430} z={240} k="ital" d={0.16} /></Bicara></Ad>
      <Ad a={c.b.at} b={c.b.end}><Bicara a={c.b.at} b={c.b.end} masuk="diam" cam={{cx: 700, s: 1.32}} cam2={{s: 1.4}} behind={<Melayang at={di('b', 'impian') - 0.5} x={890} y={690} w={400} />}>
        <Susun x={84} y={210} out={di('b', 'kadang-kadang') - 0.1} baris={[[{c: 'kita gak boleh', at: di('b', 'kita'), z: 100, w: 600}], [{c: 'remehin', at: di('b', 'remehin'), z: 136, w: 860, tag: true}], [{c: 'impian kita', at: di('b', 'impian'), z: 120, k: 'ital'}], [{c: 'sendiri ya', at: di('b', 'sendiri'), z: 100, w: 600}]]} />
        <W c="kadang-kadang kan" at={di('b', 'kadang-kadang')} x={84} y={330} z={110} k="ital" /></Bicara></Ad></Ad>

    <Ad a={c.d.at} b={TAPI + 0.42}><Bicara a={c.d.at} b={TAPI + 0.42} clip="d" t0={c.d.at} cam={{cx: 700, s: 1.55}} cam2={{s: 1.5}} behind={<Potongan src="astro.webp" at={di('d', 'mimpi') - 0.2} x={800} y={560} w={640} dari="kanan" r={6} />}>
      <Frasa y={1450} atas={{c: 'kita punya', at: di('d', 'kita')}} utama={{c: 'mimpi besar', at: di('d', 'mimpi')}} /></Bicara></Ad>
    <Ad a={TAPI} b={c.d.end}><Raster at={TAPI} len={0.3} id="r1" y={700}><Penuh src="cermin.jpg" a={TAPI} b={c.d.end} fokus="22% 50%" s={[1.05, 1.22]} redup={0.45} filter="saturate(.75)" />
      <Kedip c="tapi kita" at={TAPI} y={1350} z={110} w={640} /><Kedip c="self doubt kan" at={di('d', 'self')} y={1520} z={180} k="ital" /></Raster></Ad>
    <Ad a={c.e.at} b={c.e.end}><Bicara a={c.e.at} b={c.e.end} cam={{cx: 700, s: 2.0}} cam2={{s: 2.12}}><Frasa y={1440} utama={{c: 'bisa gak ya', at: di('e', 'bisa'), k: 'ital'}} bawah={{c: 'gitu', at: di('e', 'gitu')}} /></Bicara></Ad>

    <Ad a={c.f.at} b={c.f.end}><Bicara a={c.f.at} b={c.f.end} cam={{cx: 700, s: 1.42}} cam2={{s: 1.5}} behind={<Potongan src="bisik.webp" at={di("f", "orang") - 0.2} x={820} y={690} w={640} dari="kanan" r={4} />}>
      <Susun x={84} y={250} baris={[[{c: 'belum lagi nanti', at: di('f', 'belum'), z: 92, w: 600}], [{c: 'kalau orang terdekat', at: di('f', 'kalau'), z: 124, k: 'ital'}]]} />
      <Kedip c="yang" at={di('f', 'yang')} y={1330} z={90} w={600} /><Kedip c="meragukan." at={di('f', 'meragukan')} y={1500} z={190} w={840} /></Bicara></Ad>

    <Ad a={c.g.at} b={ANGGAP}><AlasKertas /><KartuFoto src="tunjukf.jpg" at={c.g.at - 0.1} x={540} y={980} w={990} h={960} r={-2} redup={0.05} fokus="52% 50%" />
      <Kedip c="yang kemudian" at={di('g', 'yang')} y={360} z={150} k="ital" /></Ad>
    <Ad a={ANGGAP} b={c.h.end}><Tusuk a={ANGGAP} pecah={PECAH} /><Kedip c="menganggap," at={ANGGAP + 0.02} y={330} z={150} k="ital" />
      <Selotip c="ah kamu" at={di('h', 'ah')} x={90} y={1400} z={110} r={-2} bg={RED} col={WHITE} /><Selotip c="gak bisa." at={di('h', 'gak')} x={250} y={1590} z={180} r={-3} /></Ad>
    <Kilat at={PECAH} o={0.5} d={0.12} />

    <Ad a={c.i.at} b={c.k.end}><Ad a={c.i.at} b={c.j.at}><Bicara a={c.i.at} b={c.i.end} cam={A1} cam2={{s: 1.56}}><Frasa y={1450} atas={{c: 'didengarkan', at: di('i', 'didengarkan')}} utama={{c: 'boleh,', at: di('i', 'boleh')}} z={220} /></Bicara></Ad>
      <Ad a={c.j.at} b={c.k.at}><Bicara a={c.j.at} b={c.j.end} masuk="diam" cam={{cx: 700, s: 1.7}} cam2={{s: 1.76}}><Frasa y={1450} atas={{c: 'tapi', at: di('j', 'tapi')}} utama={{c: 'lebih baik', at: di('j', 'lebih'), k: 'ital'}} z={190} /></Bicara></Ad>
      <Ad a={c.k.at} b={c.k.end}><Bicara a={c.k.at} b={c.k.end} masuk="diam" cam={{cx: 700, s: 1.9}} cam2={{s: 2.0}}><Frasa y={1450} utama={{c: 'percaya', at: di('k', 'percaya')}} bawah={{c: 'bahwa', at: di('k', 'bahwa'), k: 'ital'}} z={230} /></Bicara></Ad></Ad>

    <Ad a={c.l.at} b={c.l.end + 0.4}><Dorong at={c.m.at} arah="atas" sisi="keluar" id="d1"><Bicara a={c.l.at} b={c.l.end + 0.4} clip="l" t0={c.l.at} cam={A1} cam2={{s: 1.6}}>
      <Susun al="c" y={210} baris={[[{c: 'jangan', at: di('l', 'jangan'), z: 110, w: 600}, {c: 'remehkan', at: di('l', 'remehkan'), z: 170, w: 860}], [{c: 'impian kita sendiri', at: di('l', 'impian'), z: 130, k: 'ital'}], [{c: 'karena', at: di('l', 'karena'), z: 96, w: 600}]]} /></Bicara></Dorong></Ad>
    <Ad a={c.m.at} b={c.m.end}><Dorong at={c.m.at} arah="atas" sisi="masuk" id="d2"><Puncak a={c.m.at} b={c.m.end} mendarat={di('m', 'gak')} />
      <Kedip c="bagi Allah itu" at={di('m', 'bagi')} y={270} z={130} k="ital" /><Timbul c="gak ada" at={di('m', 'gak')} y={455} z={210} /><Selotip c="yang terlalu besar." at={di('m', 'yang')} x={80} y={1540} z={122} r={-2} /></Dorong></Ad>

    <Ad a={c.n.at} b={c.n.end}><Bicara a={c.n.at} b={c.n.end} cam={{cx: 700, s: 1.4}} cam2={{s: 1.32}}><Susun al="c" y={215} baris={[[{c: 'jangan', at: di('n', 'jangan'), z: 120, k: 'ital'}], [{c: 'remehkan', at: di('n', 'remehkan'), z: 190, w: 860}], [{c: 'impian kita', at: di('n', 'impian'), z: 130, k: 'ital'}]]} /></Bicara></Ad>
    <Ad a={c.o.at} b={AKHIR + 0.42}><Bicara a={c.o.at} b={AKHIR + 0.42} clip="o" t0={c.o.at} masuk="diam" cam={{cx: 700, s: 1.5}} cam2={{s: 1.66}} behind={<><AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0.9)}, ${hex(INK, 0.4)} 60%, ${hex(INK, 0)})`}} /><Bintang n={60} /><Cahaya x={50} y={14} r={1000} col={RED} kuat={0.8} o={0.9} /></>}>
      <Kedip c="karena Allah" at={di('o', 'karena')} y={230} z={118} w={640} /><Selotip c="Maha mendengar." at={di('o', 'maha')} x={90} y={385} z={128} r={-2} /></Bicara></Ad>

    <Ad a={AKHIR} b={DUR + 1}><Raster at={AKHIR} id="r2" y={700}><Tamat a={AKHIR} />
      <W c="pencuri" at={AKHIR + 0.3} x={84} y={320} z={150} k="ital" col={YEL} /><W c="mimpi." at={AKHIR + 0.42} x={82} y={520} z={250} w={860} />
      <Selotip c="Suara Berkelas #261" at={AKHIR + 0.7} x={84} y={1500} z={78} r={-1.5} /><W c="bareng Ahmad Fuadi" at={AKHIR + 0.9} x={90} y={1600} z={60} w={620} /></Raster></Ad>
    <Leak n="pink" at={c.a1.at} /><Leak n="pink" at={c.i.at} flip o={0.9} /><Blok at={c.f.at} seed="a" />
  </Kanvas>
);
const Mimpi: React.FC = () => { const t = useT(), a = c.a2.at, k = p(t, a, a + 0.5), z = p(t, di('a3', 'gak') - 0.1, c.a3.end, IO); return <AbsoluteFill style={{overflow: 'hidden', background: INK}}><Penuh src="bintang.jpg" a={a} b={c.a3.end} fokus="50% 100%" s={[1.02, 1.12]} redup={0.05} />
  <div style={{position: 'absolute', inset: 0, opacity: k}}><Bulan x={540} y={mix(1060, 960, z)} w={mix(230, 900, z)} r={t * 4} /></div>
  <Img src={G('bintang.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 100%', transform: `scale(${mix(1.02, 1.12, p(t, a, c.a3.end, SOFT))})`, WebkitMaskImage: `url(${G('depan.webp')})`, WebkitMaskSize: 'cover', WebkitMaskPosition: '50% 100%', maskImage: `url(${G('depan.webp')})`, maskSize: 'cover', maskPosition: '50% 100%'}} /><Vig o={0.5} b={0.5} /></AbsoluteFill>; };
const Tamat: React.FC<{a: number}> = ({a}) => { const t = useT(), k = p(t, a, a + 0.9); return <AbsoluteFill style={{background: `linear-gradient(180deg, ${INK}, #2B1466 70%, #5A2BC4)`}}><Bintang n={90} /><Bulan x={620} y={1010 + (1 - k) * 500} w={760} r={t * 4} /><Potongan src="astro.webp" at={a + 0.25} x={560} y={1130} w={620} dari="bawah" d={0.6} /></AbsoluteFill>; };
void LIN; void HOST; void IN;
