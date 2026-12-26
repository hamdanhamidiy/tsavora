/** K92 "Gelar dihapus dari CV". Hijau pasar + kuning, alas taplak kotak-kotak, teks seperti struk kasir.
 *  Adegan khusus: struk yang mencetak ucapannya, CV dengan baris Columbia yang dihapus, troli berisi topi wisuda. */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {c, di, G, Label, Muka, Penuh, TK} from './bantu';
import {Ad, Dorong, DUR, hex, INK, IO, Kanvas, Leak, LIN, mix, p, RED, shake, SOFT, Susun, useT, VW, W, YEL} from './kit';
import {KartuFoto, Potongan} from './foto';
import {Batang, Blok, Coret, Nama} from './modern';

const HIJAU = '#0E6B2F', KERTAS = '#FFFEF8', MERAH = '#D7261E';
const Taplak: React.FC<{warna?: string}> = ({warna = '#138A3D'}) => { const t = useT(), g = (t * 10) % 180; return <AbsoluteFill style={{background: '#F6F8EA'}}><div style={{position: 'absolute', inset: -200, transform: 'rotate(-7deg)', backgroundImage: `linear-gradient(90deg, ${hex(warna, 0.5)} 50%, transparent 50%), linear-gradient(${hex(warna, 0.5)} 50%, transparent 50%)`, backgroundSize: '180px 180px', backgroundPosition: `${g}px ${g}px`}} /><AbsoluteFill style={{background: 'radial-gradient(900px 1200px at 50% 45%, transparent 40%, rgba(6,40,18,.35) 100%)'}} /></AbsoluteFill>; };
const Gigi: React.FC<{w: number; atas?: boolean}> = ({w, atas}) => { const n = 24; return <svg width={w} height={22} style={{position: 'absolute', left: 0, [atas ? 'top' : 'bottom']: -21}}><path d={atas ? `M0 22${Array.from({length: n}).map((_, i) => `L${((i + 0.5) * w) / n} 4L${((i + 1) * w) / n} 22`).join('')}Z` : `M0 0${Array.from({length: n}).map((_, i) => `L${((i + 0.5) * w) / n} 18L${((i + 1) * w) / n} 0`).join('')}Z`} fill={KERTAS} /></svg>; };
/* ---- struk ---- */
const BARIS: [string, string, number][] = [['Dia', '', di('e', 'dia')], ['daftar', '', di('e', 'daftar')], ['jadi', 'kasir', di('e', 'kasir')], ['di', "Trader Joe's", di('e', 'trader')]];
const Struk: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT(), n = BARIS.reduce((s, r) => s + p(t, r[2] - 0.06, r[2] + 0.1, LIN), 0), H = 250 + n * 190, z = p(t, a, b, SOFT), g = n % 1 > 0.02 ? Math.sin(t * 60) * 2.5 : 0;
  return <AbsoluteFill style={{overflow: 'hidden'}}><Taplak /><div style={{position: 'absolute', inset: 0, transform: `scale(${mix(1, 1.06, z)})`}}>
    <Potongan src="troli.webp" at={a - 0.2} x={820} y={1560} w={620} dari="kanan" />
    <div style={{position: 'absolute', left: 150, top: 330, width: 780, height: 1500, overflow: 'hidden'}}><div style={{position: 'absolute', left: 40, top: H - 1090 + g, width: 700, height: 1090, background: KERTAS, boxShadow: '0 30px 40px rgba(6,40,18,.3)', color: '#14210F', fontFamily: 'IT'}}><Gigi w={700} />
      <div style={{position: 'absolute', left: 48, right: 48, bottom: 24}}>{BARIS.map(([l, r, s], i) => <div key={i} style={{height: 190, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '5px dashed rgba(20,33,15,.35)', opacity: t > s - 0.08 ? 1 : 0, fontSize: r.length > 6 ? 88 : 112, fontWeight: i === 2 ? 860 : 600, letterSpacing: '-.05em'}}><span>{l}</span><span style={{color: i === 2 ? HIJAU : undefined}}>{r}</span></div>)}</div></div></div>
    <div style={{position: 'absolute', left: 110, top: 220, width: 860, height: 150, borderRadius: 34, background: INK, boxShadow: '0 26px 40px rgba(6,40,18,.45)'}}><div style={{position: 'absolute', left: 50, right: 50, bottom: 34, height: 18, borderRadius: 9, background: '#000'}} /><div style={{position: 'absolute', left: 60, top: 34, width: 26, height: 26, borderRadius: 13, background: Math.sin(t * 20) > 0 ? YEL : '#4d5b1c'}} /></div></div></AbsoluteFill>;
};
/* ---- CV ---- */
const HAPUS = di('g2', 'hapus'), CIT = di('g2', 'columbia'), HILANG = di('g2', 'cv-nya') - 0.05;
const Cv: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT(), k = p(t, a, a + 0.5), z = p(t, a, b, SOFT), h = p(t, CIT + 0.15, HILANG + 0.25, LIN), x0 = 250, x1 = 860, px = h > 0 && h < 1 ? mix(x0, x1, h) : h >= 1 ? 1200 + p(t, HILANG + 0.25, HILANG + 0.6) * 300 : mix(1300, x0, p(t, CIT - 0.35, CIT + 0.15, SOFT)), gy = h > 0 && h < 1 ? Math.sin(t * 34) * 30 : 0;
  const Garis = (w: number, i: number) => <div key={i} style={{width: w, height: 20, borderRadius: 10, background: '#DCE3D4', marginBottom: 24}} />;
  return <AbsoluteFill style={{overflow: 'hidden'}}><Taplak /><div style={{position: 'absolute', inset: 0, transform: `scale(${mix(1, 1.09, z)})`, transformOrigin: '50% 52%'}}>
    <div style={{position: 'absolute', left: 120, top: 470, width: 840, height: 1180, background: KERTAS, transform: `translateY(${(1 - k) * 1500}px) rotate(${mix(9, -1.6, k)}deg)`, boxShadow: '0 40px 60px rgba(6,40,18,.38)', padding: '58px 70px', boxSizing: 'border-box', fontFamily: 'IT', color: '#14210F'}}>
      <div style={{fontSize: 118, fontWeight: 860, letterSpacing: '-.05em', lineHeight: 1}}>CV</div><div style={{display: 'flex', gap: 30, margin: '34px 0 42px'}}><div style={{width: 150, height: 150, background: '#CFE0C8'}} /><div style={{paddingTop: 20}}>{[330, 260].map(Garis)}</div></div>
      <div style={{fontSize: 46, fontWeight: 760, color: HIJAU, letterSpacing: '-.03em'}}>Pendidikan</div>
      <div style={{position: 'relative', height: 190, borderTop: '5px solid #14210F', marginTop: 16}}><div style={{position: 'absolute', left: 0, top: 44, fontFamily: 'IS', fontSize: 92, whiteSpace: 'pre', letterSpacing: '-.02em', clipPath: `inset(-20px 0 -20px ${h * 100}%)`, opacity: p(t, a + 0.4, a + 0.6)}}>Columbia University</div><div style={{position: 'absolute', left: 0, top: 104, width: `${h * 100}%`, height: 26, background: '#EFEDE0', borderRadius: 13}} /></div>
      {[640, 560, 600, 420, 620, 520].map(Garis)}</div>
    <Img src={G('pensil.webp')} style={{position: 'absolute', left: px, top: 1040 + gy, width: 760, transform: 'rotate(8deg)', filter: 'drop-shadow(0 30px 26px rgba(6,40,18,.4))'}} /></div>
    {t < HAPUS + 1.35 ? <><Label j="nota" c="akhirnya dia hapus" at={di('g2', 'akhirnya')} out={HAPUS + 1.2} y={330} z={108} r={-2} /></> : <Label j="nota" c="kuliah di Columbia" at={di('g2', 'kuliah')} out={HILANG - 0.1} y={330} z={108} r={1.5} />}
    <Label j="kotak" c="dari CV-nya." at={di('g2', 'dari')} y={330} z={138} r={-2} bg={MERAH} /></AbsoluteFill>;
};
const Cap: React.FC<{c: string; at: number; y: number; col?: string}> = ({c: s, at, y, col = HIJAU}) => { const t = useT(), k = p(t, at - 0.1, at + 0.05, IO); return t < at - 0.1 ? null : <div data-w={s} data-z={150} data-tag="1" data-bebas="1" style={{position: 'absolute', left: 130, top: y, width: 820, height: 220, border: `16px solid ${col}`, borderRadius: 24, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'IT', fontWeight: 880, fontSize: 158, letterSpacing: '-.05em', color: col, background: hex(KERTAS, 0.93), transform: `rotate(-6deg) scale(${mix(2.4, 1, k)})`, opacity: k}}>{s}</div>; };
/* ---- Trader Joe's = Indomaret ---- */
const Samaan: React.FC<{a: number}> = ({a}) => { const t = useT(), m = p(t, di('d3', 'indomaret') - 0.2, di('d3', 'indomaret') + 0.15, IO), y = mix(1920, 960, m), kj = shake(t, di('d3', 'indomaret') + 0.05, 10); return <AbsoluteFill style={{overflow: 'hidden', transform: `translate(${kj.x}px,${kj.y}px)`}}><Penuh src="rak.jpg" a={a} b={c.d3.end} fokus="30% 50%" s={[1.25, 1.05]} redup={0.35} />
  <div style={{position: 'absolute', left: 0, top: y, width: VW, height: 960, overflow: 'hidden', borderTop: `20px solid ${YEL}`}}><Img src={G('lorong.jpg')} style={{position: 'absolute', width: VW, height: 1300, top: -120, objectFit: 'cover', objectPosition: '50% 30%', transform: `scale(${mix(1.2, 1.05, p(t, a, c.d3.end, SOFT))})`}} /><AbsoluteFill style={{background: hex(INK, 0.3)}} /></div>
  <Label j="nota" c="Trader Joe's itu" at={di('d', 'trader')} y={520} z={124} r={-2} /><Label j="pil" c="kayak" at={di('d2', 'kayak')} y={985} z={96} bg={RED} /><Label j="nota" c="Indomaret lah ya" at={di('d3', 'indomaret')} y={1390} z={124} r={2} /><Label j="kotak" c="kalau di Indonesia" at={di('d3', 'kalau')} y={1590} z={80} r={2} /></AbsoluteFill>; };

const S = 780, L = 336, AKHIR = c.j2.end + 0.25;
export const Main: React.FC = () => (
  <Kanvas>
    <Muka id="a" cx={S} s={1.62} s2={1.42} ext={0} strobo={0.02} behind={<><W c="hard" at={di('a', 'hard')} x={VW / 2} al="c" y={610} z={400} w={880} col={YEL} bebas /></>}>
      <W c="That's how" at={0} x={84} y={270} z={100} w={620} d={0.12} /><Label j="nota" c="it is to find jobs" at={di('a', 'find') - 0.2} y={1420} z={108} r={-2} /><Label j="kotak" c="nowadays" at={di('a', 'nowadays')} y={1590} z={130} r={-2} /></Muka>
    <Muka id="b" cx={S} s={1.5} ext={0.62} zoom><Susun x={84} y={270} baris={[[{c: 'bahkan temen aku', at: di('b', 'bahkan'), z: 108, w: 640}], [{c: 'yang orang', at: di('b', 'yang'), z: 116, k: 'ital'}], [{c: 'Amerika', at: di('b', 'amerika'), z: 230, w: 860, tag: true}]]} /></Muka>
    <Ad a={c.b2.at} b={c.b2.end}><Batang at={c.b2.at} warna={YEL}><Penuh src="ny.jpg" a={c.b2.at} b={c.b2.end} fokus="50% 50%" s={[1.3, 1.08]} redup={0.35} atas={0.25} />
      <W c="mencari kerja" at={di('b2', 'mencari')} x={84} y={310} z={150} w={800} /><W c="di Amerika itu" at={di('b2', 'di')} x={84} y={460} z={130} k="ital" />
      <KartuFoto src="lamar.jpg" at={di('b2', 'susah') - 0.35} x={540} y={1080} w={800} h={820} r={-4} redup={0.05} fokus="50% 72%" /><Label j="nota" c="susah sekali." at={di('b2', 'susah')} y={1590} z={150} r={2} /></Batang></Ad>
    <Muka id="c" cx={S} s={1.7} behind={<Potongan src="dompet.webp" at={di('c', 'butuh') - 0.1} x={560} y={430} w={1000} dari="atas" />}><Label j="nota" c="kita butuh uang ya," at={di('c', 'kita')} y={1500} z={108} r={-1.5} /></Muka>
    <Muka id="c2" cx={S} s={1.46} s2={1.55} ext={0.38}><Nama nama="Fathia Fairuza" jabatan="Lulusan Columbia University" at={c.c2.at + 0.1} out={di('c2', 'ngelamar') - 0.1} y={1500} /><Susun x={84} y={270} baris={[[{c: 'akhirnya sampai', at: di('c2', 'akhirnya'), z: 110, w: 620}], [{c: 'ngelamar', at: di('c2', 'ngelamar'), z: 200, w: 860}, ], [{c: "ke Trader Joe's", at: di('c2', 'ke'), z: 130, k: 'ital', col: YEL}]]} /></Muka>
    <Ad a={c.d.at} b={c.d3.end}><Raya at={c.d.at}><Samaan a={c.d.at} /></Raya></Ad>
    <Ad a={c.e.at} b={c.e.end}><Struk a={c.e.at} b={c.e.end} /></Ad>
    <Muka id="e2" cx={L} s={2.7} s2={2.9} pukul={di('e2', 'gak')}><Label j="kotak" c="dia gak keterima." at={di('e2', 'dia')} y={1520} z={130} r={-2} bg={MERAH} /></Muka>
    <Muka id="f" cx={L} s={2.45} s2={2.62} ext={0.38}><W c="kenapa gitu ya?" at={di('f', 'kenapa')} x={84} y={400} z={150} w={760} /><W c="katanya," at={di('f', 'katanya')} x={84} y={560} z={150} k="ital" col={YEL} /></Muka>
    <Ad a={c.f2.at} b={c.f2.end}><Dorong at={c.f2.at} arah="atas" sisi="masuk" id="m2"><Penuh src="columbia.jpg" a={c.f2.at} b={c.f2.end} fokus="55% 50%" s={[1.05, 1.22]} redup={0.3} atas={0.3} /><W c="because you have" at={di('f2', 'because')} x={84} y={330} z={120} w={700} />
      <W c="a degree" at={di('f2', 'a')} x={84} y={510} z={220} w={880} col={YEL} /><Potongan src="topi.webp" at={di('f2', 'degree') - 0.15} x={560} y={1010} w={900} dari="kanan" /><Label j="nota" c="from Columbia" at={di('f2', 'from')} y={1580} z={140} r={-2} /></Dorong></Ad>
    <Muka id="f3" cx={L} s={2.7} s2={2.85} ext={0.21}><Susun x={84} y={420} baris={[[{c: 'ngapain lu', at: di('f3', 'ngapain'), z: 180, w: 840}], [{c: "kerja di Trader Joe's?", at: di('f3', 'kerja'), z: 112, k: 'ital'}]]} /></Muka>
    <Muka id="g" cx={S} s={1.75} s2={1.85} mulai={0.21} ext={0.62}><Label j="nota" c="dia saking butuhnya," at={di('g', 'saking')} y={1480} z={110} r={-1.5} /></Muka>
    <Ad a={c.g2.at} b={c.g2.end}><Batang at={c.g2.at} warna={YEL}><Cv a={c.g2.at} b={c.g2.end} /></Batang></Ad>
    <Muka id="h" cx={S} s={1.5} s2={1.6} behind={<KartuFoto src="kasir.jpg" at={di('h', 'daftar') - 0.1} x={540} y={430} w={900} h={620} r={-3} redup={0.05} fokus="30% 50%" />}><Label j="nota" c="dan daftar lagi" at={di('h', 'dan')} out={di('h', 'diterima') - 0.12} y={1500} z={124} /><Cap c="diterima." at={di('h', 'diterima')} y={1370} /></Muka>
    <Leak n="warm" at={c.j.at} o={0.8} />
    <Muka id="j" cx={S} s={1.8} s2={1.86}><Label j="nota" c="gak hanya di Amerika ya." at={di('j', 'hanya') - 0.1} y={1500} z={98} r={1.5} /></Muka>
    <Muka id="j2" cx={S} s={1.42} s2={1.56} ext={0.65}><Susun x={84} y={255} baris={[[{c: 'I believe', at: di('j2', 'i'), z: 100, k: 'ital'}], [{c: 'di Indonesia juga', at: di('j2', 'di'), z: 120, w: 760}], [{c: 'lagi susah banget', at: di('j2', 'lagi'), z: 130, w: 860, tag: true}]]} /><Label j="nota" c="mencari kerja." at={di('j2', 'mencari')} y={1530} z={140} r={-2} /></Muka>
    <Ad a={AKHIR} b={DUR + 1}><Dorong at={AKHIR} sisi="masuk" id="m4"><Taplak /><Troli a={AKHIR} /><Label j="kotak" c="gelarnya dihapus," at={AKHIR + 0.35} y={380} z={128} r={-2} bg={HIJAU} /><Label j="nota" c="baru diterima." at={AKHIR + 0.65} y={570} z={150} r={1.5} />
      <Label j="kotak" c="Suara Berkelas" at={AKHIR + 0.95} al="l" x={84} y={1580} z={74} /><W c="bareng Fathia Fairuza" at={AKHIR + 1.1} x={88} y={1680} z={56} w={680} col="#14210F" style={TK} /></Dorong></Ad>
    <Blok at={c.e.at} seed="k" />
  </Kanvas>
);
const Raya: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => <Dorong at={at} sisi="masuk" id="m1">{children}</Dorong>;
const Troli: React.FC<{a: number}> = ({a}) => { const t = useT(), k = p(t, a, a + 0.9), x = mix(-900, 0, k), r = (1 - k) * -7; return <div style={{position: 'absolute', left: x, top: 0, width: VW, height: 1920, transform: `rotate(${r}deg)`}}><Img src={G('topi.webp')} style={{position: 'absolute', left: 300, top: 740 + Math.abs(Math.sin(t * 9)) * -18 * (1 - k), width: 560, transform: 'rotate(-10deg)'}} /><Img src={G('troli.webp')} style={{position: 'absolute', left: 170, top: 820, width: 740, filter: 'drop-shadow(0 40px 30px rgba(6,40,18,.4))'}} /></div>; };
void Coret; void RED;
