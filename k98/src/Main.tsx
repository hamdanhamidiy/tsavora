/** K98 "Latihan dengan 8 orang". Gelap berkisi + hijau limau, foto hitam putih, nomor besar.
 *  Adegan khusus: satu orang yang sama berulang, delapan orang berbeda muncul dengan hitungan, istilah berat yang luruh jadi mudah. */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {c, di, G, Label, Muka, Penuh} from './bantu';
import {Ad, Cahaya, Dorong, DUR, hex, IO, Kanvas, Kilat, LIN, mix, p, shake, SOFT, spr, Susun, useT, VH, VW, W, WHITE} from './kit';
import {KartuFoto, Potongan} from './foto';
import {Blok, Coret, Kedip, Nama, Raster, Timbul} from './modern';

const LIMAU = '#C6FF2E', GELAP = '#0D110A';
const Kisi: React.FC<{o?: number}> = ({o = 0.13}) => { const t = useT(); return <AbsoluteFill style={{background: GELAP}}><AbsoluteFill style={{backgroundImage: `linear-gradient(${hex(LIMAU, o)} 2px, transparent 2px), linear-gradient(90deg, ${hex(LIMAU, o)} 2px, transparent 2px)`, backgroundSize: '135px 135px', backgroundPosition: `0px ${(t * 18) % 135}px`}} /><AbsoluteFill style={{background: `radial-gradient(900px 1100px at 50% 45%, transparent 30%, ${GELAP} 110%)`}} /></AbsoluteFill>; };
/* ---- delapan orang ---- */
const OR = [1, 2, 3, 4, 5, 6, 7, 8], S8 = di('e', '8'), S0 = di('e', 'aku'), MASUK = OR.map((_, i) => mix(S0, S8, i / 7)), BEDA = di('e2', 'expertise');
const PAS: Record<number, [number, number, number]> = {1: [400, 8, 0], 2: [470, -60, 0], 3: [310, -20, 4], 4: [400, 20, 0], 5: [560, -110, 10], 6: [440, -30, 0], 7: [470, -70, 0], 8: [400, 10, 0]};
const Delapan: React.FC<{a: number; b: number; diam?: boolean}> = ({a, b, diam}) => { const t = useT(), n = diam ? 8 : MASUK.filter((s) => t >= s).length, h = shake(t, S8, 14), z = p(t, a, b, SOFT); return <AbsoluteFill style={{overflow: 'hidden'}}><Kisi /><div style={{position: 'absolute', inset: 0, transform: `translate(${diam ? 0 : h.x}px,${diam ? 0 : h.y}px) scale(${mix(1, 1.05, z)})`}}>
  {OR.map((o, i) => { const s = diam ? a + i * 0.05 : MASUK[i], k = spr(t, s, 2.2, 8), kol = i % 2, br = Math.floor(i / 2), g = !diam && t > BEDA - 0.1 ? p(t, BEDA - 0.1 + i * 0.09, BEDA + 0.15 + i * 0.09) : 0, [w, x, y] = PAS[o], ny = i === n - 1 && !diam && t < c.e.end; return t < s ? null : <div key={o} style={{position: 'absolute', left: 60 + kol * 490, top: 440 + br * 292, width: 470, height: 272, overflow: 'hidden', borderRadius: 18, background: ny || g > 0 ? campurL(g || 1) : '#232B1C', border: `5px solid ${hex(LIMAU, 0.7)}`, boxSizing: 'border-box', transform: `scale(${k})`}}><Img src={G(`o${o}.webp`)} style={{position: 'absolute', left: 215 - w / 2 + 110 + x * 0.4, top: 14 + y, width: w * 0.86}} /><div style={{position: 'absolute', left: 20, bottom: -8, fontFamily: 'IT', fontWeight: 900, fontSize: 150, letterSpacing: '-.06em', color: ny || g > 0.5 ? GELAP : LIMAU}}>{o}</div></div>; })}</div></AbsoluteFill>; };
const campurL = (k: number) => `rgba(${mix(35, 198, k)},${mix(43, 255, k)},${mix(28, 46, k)},1)`;
/* ---- orang yang sama ---- */
const Sama: React.FC<{at: number}> = ({at}) => <>{[0, 1, 2, 3].map((i) => <Potongan key={i} src="o1.webp" at={at + i * 0.17} x={140 + i * 265} y={1000 + (i % 2) * 50} w={560} dari="bawah" d={0.35} />)}</>;
/* ---- istilah luruh ---- */
const AWAM = di('g4', 'awam'), PAHAM = di('g4', 'dipahami');
const Luruh: React.FC<{a: number; b: number}> = ({a, b}) => { const t = useT(), kata = ['hubungan internasional', 'hak asasi manusia']; return <AbsoluteFill style={{overflow: 'hidden'}}><Kisi /><Cahaya o={p(t, PAHAM, AWAM)} kuat={0.35} y={60} />
  {kata.map((s, j) => <div key={s} style={{position: 'absolute', left: 0, right: 0, top: 700 + j * 150, textAlign: 'center', fontFamily: 'IS', fontSize: 100, whiteSpace: 'pre', color: WHITE}}>{[...s].map((h, i) => { const s0 = a + 0.25 + random(`${j}${i}`) * 0.55, x = Math.max(0, t - s0); return <span key={i} style={{display: 'inline-block', transform: `translate(${(random(`x${j}${i}`) - 0.5) * 300 * x}px,${x * x * 2600}px) rotate(${(random(`r${j}${i}`) - 0.5) * 500 * x}deg)`, opacity: 1 - p(x, 0.4, 0.7, LIN)}}>{h === ' ' ? '\u00a0' : h}</span>; })}</div>)}
  <Potongan src="o2.webp" at={a} x={250} y={1500} w={780} dari="kiri" d={0.4} /><Potongan src="o5.webp" at={a + 0.12} x={830} y={1560} w={860} dari="kanan" d={0.4} />
  <W c="supaya dipahami" at={di('g4', 'supaya')} x={VW / 2} al="c" y={330} z={130} k="ital" /><Timbul c="orang awam" at={di('g4', 'orang')} y={540} z={190} warna={LIMAU} akhir={LIMAU} /></AbsoluteFill>; };

const S = 780, D = 480, AKHIR = c.j.end + 0.25;
export const Main: React.FC = () => (
  <Kanvas>
    <Muka id="a" cx={D} s={1.62} s2={1.5} pukul={di('a', 'shot')} behind={<KartuFoto src="dart.jpg" at={di('a', 'one') - 0.15} x={620} y={560} w={860} h={820} r={5} redup={0.05} warna={LIMAU} fokus="75% 30%" />}><Label j="kotak" c="Alhamdulillah" at={0.02} out={di('a', 'langsung') - 0.1} y={310} z={150} bg={WHITE} /><Label j="kotak" c="langsung lolos LPDP," at={di('a', 'langsung')} out={di('a', 'one') - 0.12} y={310} z={120} bg={LIMAU} /><Timbul c="one shot." at={di('a', 'one')} y={1510} z={230} warna={LIMAU} akhir={LIMAU} /></Muka>
    <Muka id="b" cx={S} s={1.6} s2={1.68} zoom><Nama nama="Fathia Fairuza" jabatan="Penerima beasiswa LPDP" at={c.b.at + 0.1} y={1500} /><Susun x={84} y={270} baris={[[{c: 'waktu aku', at: di('b', 'waktu'), z: 110, k: 'ital'}], [{c: 'wawancara LPDP', at: di('b', 'wawancara'), z: 140, w: 860}]]} /></Muka>
    <Muka id="b2" cx={S} s={1.45} s2={1.52} behind={<Sama at={di('b2', 'satu')} />}><Label j="kotak" c="jangan latihan" at={di('b2', 'jangan')} y={300} z={150} bg={LIMAU} /><Label j="kotak" c="sama satu orang yang sama" at={di('b2', 'sama')} y={1540} z={96} bg={WHITE} /></Muka>
    <Muka id="c" cx={S} s={1.8} s2={1.86}><Kedip c="dia udah ngerti aku" at={di('c', 'dia')} y={1530} z={128} /></Muka>
    <Muka id="c2" cx={S} s={1.55} s2={1.62}><W c="misalnya aku mau latihan" at={di('c2', 'misalnya')} x={84} y={270} z={92} w={640} /><Label j="kotak" c="sama Kak Bilal," at={di('c2', 'sama')} y={1530} z={140} bg={WHITE} /></Muka>
    <Muka id="c3" cx={S} s={1.72} s2={1.8}><Susun x={84} y={270} baris={[[{c: 'Kak Bilal udah ngerti', at: di('c3', 'kak'), z: 110, w: 720}], [{c: 'tentang aku.', at: di('c3', 'tentang'), z: 150, k: 'ital'}]]} /></Muka>
    <Muka id="d" cx={S} s={1.42} s2={1.5} pukul={di('d', 'lain')} behind={<Potongan src="o7.webp" at={di('d', 'orang') - 0.15} x={850} y={1060} w={900} dari="kanan" d={0.35} />}><W c="aku harus latihan" at={di('d', 'aku')} x={84} y={270} z={110} w={680} /><Label j="kotak" c="sama orang lain." at={di('d', 'sama')} y={1540} z={136} bg={LIMAU} /></Muka>
    <Muka id="d2" cx={S} s={1.75} s2={1.85} ext={0.42}><Kedip c="karena orang lain itu" at={di('d2', 'karena')} out={di('d2', 'gak') - 0.03} y={1520} z={120} k="ital" /><Kedip c="gak ngerti aku siapa." at={di('d2', 'gak')} y={1530} z={126} /></Muka>
    <Ad a={c.e.at} b={c.e2.end}><Raster at={c.e.at} id="q1" y={900}><Delapan a={c.e.at} b={c.e2.end} /><Judul8 /></Raster></Ad>
    <Muka id="f" cx={S} s={1.5} s2={1.6} zoom behind={<KartuFoto src="pbb.jpg" at={di('f', 'hubungan') - 0.15} x={620} y={600} w={820} h={640} r={4} redup={0.05} warna={LIMAU} />}><W c="mereka gak paham" at={di('f', 'mereka')} x={84} y={250} z={110} w={720} /><Label j="kotak" c="hubungan internasional" at={di('f', 'hubungan')} y={1530} z={108} bg={WHITE} /></Muka>
    <Muka id="f2" cx={S} s={1.72} s2={1.78}><Kedip c="ataupun" at={di('f2', 'ataupun')} y={300} z={120} k="ital" /><Label j="kotak" c="hak asasi manusia" at={di('f2', 'hak')} y={1530} z={130} bg={LIMAU} /></Muka>
    <Muka id="g" cx={S} s={1.48} s2={1.56}><Susun x={84} y={270} baris={[[{c: 'di situlah', at: di('g', 'disitulah'), z: 180, w: 860}], [{c: 'aku belajar untuk', at: di('g', 'aku'), z: 120, k: 'ital'}]]} /></Muka>
    <Muka id="g2" cx={S} s={1.7} s2={1.76}><Kedip c="bisa menjelaskan" at={di('g2', 'bisa')} y={1530} z={140} /></Muka>
    <Muka id="g3" cx={S} s={1.9} s2={1.94} ext={0.38}><Kedip c="poin-poinku" at={di('g3', 'poinpoinku')} y={1530} z={180} /></Muka>
    <Ad a={c.g4.at} b={c.g4.end}><Dorong at={c.g4.at} arah="atas" sisi="masuk" id="q2"><Luruh a={c.g4.at} b={c.g4.end} /></Dorong></Ad>
    <Ad a={c.h.at} b={c.h.end}><Penuh src="panel.jpg" a={c.h.at} b={c.h.end} fokus="52% 50%" s={[1.08, 1.28]} redup={0.25} atas={0.25} filter="grayscale(1) contrast(1.1)" /><AbsoluteFill style={{background: '#7FB300', mixBlendMode: 'color', opacity: 0.4}} /><Susun x={84} y={1270} baris={[[{c: 'karena kan kita', at: di('h', 'karena'), z: 100, k: 'ital'}], [{c: 'gak tau ya,', at: di('h', 'gak'), z: 180, w: 860}]]} /><Tanya at={di('h', 'pewawancara')} /><Label j="kotak" c="pewawancara LPDP ini siapa" at={di('h', 'pewawancara')} y={1600} z={96} bg={LIMAU} /></Ad>
    <Kilat at={c.i.at} o={0.5} d={0.14} />
    <Muka id="i" cx={D} s={1.75} s2={1.6} zoom><Susun x={84} y={250} baris={[[{c: 'kebanyakan orang', at: di('i', 'kebanyakan'), z: 120, w: 760}]]} /><Label j="kotak" c="gagal karena itu." at={di('i', 'gagal')} y={1540} z={150} bg={LIMAU} /></Muka>
    <Muka id="j" cx={D} s={1.5} s2={1.78} ext={0.67}><Susun x={84} y={250} baris={[[{c: 'karena mereka', at: di('j', 'karena'), z: 100, k: 'ital'}], [{c: 'belum bisa menjelaskan', at: di('j', 'belum'), z: 120, w: 860}]]} /><Kedip c="apa yang mereka ingin lakukan." at={di('j', 'apa')} y={1540} z={104} /></Muka>
    <Ad a={AKHIR} b={DUR + 1}><Raster at={AKHIR} id="q3" y={1000}><Delapan a={AKHIR + 0.1} b={DUR} diam /><Label j="kotak" c="latihan sama 8 orang" at={AKHIR + 0.3} y={225} z={118} bg={LIMAU} /><Label j="kotak" c="yang berbeda." at={AKHIR + 0.5} y={355} z={86} bg={WHITE} /><Label j="kotak" c="Suara Berkelas" at={AKHIR + 0.9} al="l" x={60} y={1700} z={70} bg={LIMAU} /><W c="bareng Fathia Fairuza" at={AKHIR + 1.05} x={64} y={1800} z={54} w={640} /></Raster></Ad>
    <Blok at={c.b.at} seed="n" />
  </Kanvas>
);
const Judul8: React.FC = () => <><Ad a={0} b={c.e.end}><W c="aku latihan dengan" at={di('e', 'aku')} x={64} y={270} z={96} k="ital" /><Label j="kotak" c="8 orang yang berbeda" at={S8} y={390} z={110} bg={LIMAU} /></Ad><Ad a={c.e2.at} b={c.e2.end}><W c="dengan" at={di('e2', 'dengan')} x={64} y={270} z={96} k="ital" /><Label j="kotak" c="expertise yang berbeda juga" at={BEDA} y={390} z={96} bg={WHITE} /></Ad></>;
const Tanya: React.FC<{at: number}> = ({at}) => { const t = useT(); return <>{[[170, 640], [905, 560]].map(([x, y], i) => { const k = spr(t, at + i * 0.15, 2, 6); return t < at + i * 0.15 ? null : <div key={i} style={{position: 'absolute', left: x - 200, top: y - 260, width: 400, textAlign: 'center', fontFamily: 'IT', fontWeight: 900, fontSize: 420, lineHeight: 1, color: LIMAU, transform: `scale(${k}) rotate(${(i ? 8 : -8) + Math.sin(t * 2 + i) * 3}deg)`}}>?</div>; })}</>; };
void IO; void Coret; void VH;
