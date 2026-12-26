/** K53 "Tulisan gak ikut dikubur". Kertas koran + teal + selotip kuning.
 *  Adegan khusus: kertas beterbangan keluar dari makam, peta asli Maroko-Andalusia dengan kamera menyusuri rute, patung yang terbuka dari siluet, huruf beterbangan. */
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, random, staticFile} from 'remotion';
import {c, DATAR, di, G, Penuh} from './bantu';
import {Ad, Cahaya, Dorong, DUR, hex, INK, IO, Kanvas, Kilat, LIN, mix, p, RED, shake, SOFT, spr, Susun, useT, VH, VW, W, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {AlasKertas, Bidang, Blok, Coret, Frasa, Kedip, Nama, Raster, Selotip, Timbul} from './modern';
import {KOTA, NEGARA} from './peta';
if (typeof document !== 'undefined') { const h = delayRender('arab'); new FontFace('AR', `url(${staticFile('fonts/arab.woff2')})`, {weight: '700'}).load().then((f) => { (document.fonts as any).add(f); continueRender(h); }); }

const TINTA = '#0E1F22', DUA = {cx: 555, s: 1.5}, LEBAR = {cx: 300, s: 2.1}, SOLO = {cx: 840, s: 1.5};

/* ---- makam: orangnya berhenti, kertasnya terbang ---- */
const Makam: React.FC<{a: number; terbang: number}> = ({a, terbang}) => {
  const t = useT(), k = p(t, a, a + 0.5), n = 22;
  const lembar = (i: number, depan: boolean) => { const g = (q: string) => random(`lk${i}${q}`), s = terbang + i * 0.105, x = t - s; if (x < 0 || (i % 2 === 0) !== depan) return null; const u = Math.min(1, x / 1.7), w = 170 + g('w') * 150; return <div key={i} style={{position: 'absolute', left: 540 + (g('x') - 0.5) * 300 + (g('v') - 0.5) * 1100 * u + Math.sin(x * 4 + i) * 40 - w / 2, top: 1290 - 1750 * u * (0.75 + g('h') * 0.4), width: w, height: w * 1.35, background: '#FFFDF6', boxShadow: '0 20px 30px rgba(0,20,25,.3)', transform: `perspective(900px) rotateX(${Math.sin(x * 5 + i) * 42}deg) rotateZ(${(g('r') - 0.5) * 70 + x * (g('s') - 0.5) * 160}deg) scale(${Math.min(1, x * 5)})`, padding: w * 0.1, boxSizing: 'border-box'}}>{Array.from({length: 7}).map((_, j) => <div key={j} style={{height: w * 0.035, width: `${70 + random(`lg${i}${j}`) * 30}%`, background: j === 0 ? RED : hex(TINTA, 0.5), marginBottom: w * 0.1}} />)}</div>; };
  return <AbsoluteFill><AlasKertas /><div style={{position: 'absolute', left: 170, top: 620, width: 740, height: 860}}><Bidang /></div>{Array.from({length: n}).map((_, i) => lembar(i, false))}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1290 + (1 - k) * 600, height: 700, background: '#1B1712', clipPath: 'polygon(0 9%, 9% 5%, 22% 8%, 34% 2%, 50% 6%, 63% 1%, 78% 7%, 90% 3%, 100% 8%, 100% 100%, 0 100%)'}} />
    <Potongan src="nisan.webp" at={a} x={540} y={1060} w={560} dari="bawah" d={0.5} />{Array.from({length: n}).map((_, i) => lembar(i, true))}</AbsoluteFill>;
};

/* ---- peta ---- */
const HENTI: {t: number; k: string; z: number; foto?: string; fokus?: string}[] = [{t: c.e2.at, k: 'maroko', z: 1, foto: 'maroko.jpg', fokus: '60% 75%'}, {t: di('f', 'nyeberang'), k: 'gibraltar', z: 2.5, foto: 'gibraltar.jpg', fokus: '30% 60%'}, {t: c.g.at, k: 'andalusia', z: 0.95}, {t: di('h', 'jalanlah'), k: 'sevilla', z: 1.5, foto: 'sevilla.jpg', fokus: '50% 35%'}, {t: di('h', 'tarifa') - 0.1, k: 'tarifa', z: 2.6}, {t: di('i', 'ada'), k: 'barcelona', z: 0.6, foto: 'barcelona.jpg', fokus: '50% 25%'}, {t: di('i', 'sampai'), k: 'cordoba', z: 1.5, foto: 'cordoba.jpg', fokus: '50% 45%'}];
const RUTE = ['maroko', 'gibraltar', 'andalusia', 'sevilla', 'tarifa', 'barcelona', 'cordoba'];
const Peta: React.FC = () => {
  const t = useT(), u = HENTI.slice(1).reduce((s, q) => s + p(t, q.t - 0.3, q.t + 0.45, IO), 0), i = Math.min(HENTI.length - 2, Math.floor(u)), f = u - i, A = HENTI[i], B = HENTI[i + 1], a = KOTA[A.k], b = KOTA[B.k];
  const jauh = Math.hypot(a[0] - b[0], a[1] - b[1]), cx = mix(a[0], b[0], f), cy = mix(a[1], b[1], f), z = Math.exp(mix(Math.log(A.z), Math.log(B.z), f)) * (1 - (jauh > 900 ? 0.35 : 0.12) * Math.sin(f * Math.PI)) * (1 + 0.015 * Math.sin(t));
  const TX = 540, TY = 640; let d = `M${KOTA.maroko.join(' ')}`; for (let q = 1; q <= i; q++) d += `L${KOTA[RUTE[q]].join(' ')}`; if (f > 0) d += `L${cx} ${cy}`;
  return <AbsoluteFill style={{background: '#A9CFD0', overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.22) 0 3px, transparent 3px 42px)', opacity: 0.6}} />
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><g transform={`translate(${TX} ${TY}) scale(${z}) translate(${-cx} ${-cy})`} strokeLinejoin="round">
      {Object.entries(NEGARA).map(([n, q]) => <path key={'b' + n} d={q} fill={hex(INK, 0.28)} transform={`translate(${10 / z} ${22 / z})`} />)}
      {Object.entries(NEGARA).map(([n, q]) => <path key={n} d={q} fill={{Spain: '#F4EFDF', Morocco: '#EBD9AE', Portugal: '#E2DDCB', Gibraltar: RED}[n] ?? '#DAD6C7'} stroke="#8C8468" strokeWidth={3.5 / z} />)}
      <path d={d} fill="none" stroke={RED} strokeWidth={15 / z} strokeLinecap="round" strokeDasharray={`${34 / z} ${28 / z}`} />
      {RUTE.filter((q) => q !== 'andalusia').map((q) => { const n = RUTE.indexOf(q), on = u > n - 0.35; if (!on) return null; const [x, y] = KOTA[q]; return <g key={q} transform={`translate(${x} ${y}) scale(${1 / z})`}><circle r={24} fill={WHITE} stroke={RED} strokeWidth={12} /></g>; })}
      <g transform={`translate(${cx} ${cy}) scale(${1 / z})`}><path d="M0 0C-16 -38 -46 -58 -46 -92A46 46 0 0 1 46 -92C46 -58 16 -38 0 0Z" fill={YEL} stroke={TINTA} strokeWidth={8} transform={`translate(0 ${-14 * Math.abs(Math.sin(f * Math.PI * 2))})`} /><circle cy={-92} r={16} fill={TINTA} /></g></g></svg>
    {HENTI.map((q, n) => q.foto ? <KartuFoto key={n} src={q.foto} at={q.t - 0.05} out={(HENTI[n + 1]?.t ?? 1e9) - 0.2} x={540} y={1130} w={760} h={740} r={n % 2 ? 3 : -3} redup={0.05} fokus={q.fokus} dari={n % 2 ? 1 : -1} /> : null)}
  </AbsoluteFill>;
};

/* ---- patung: siluet dulu, baru terbuka saat "batu" ---- */
const Patung: React.FC<{a: number; buka: number}> = ({a, buka}) => {
  const t = useT(), k = p(t, buka - 0.05, buka + 0.3), h = shake(t, buka + 0.05, 12), z = mix(1, 1.1, p(t, a, c.o.end, SOFT));
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas /><div style={{position: 'absolute', left: 160, top: 640, width: 760, height: 880}}><Bidang /></div>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 80%', transform: `translate(${h.x}px,${h.y}px) scale(${z})`}}><Img src={G('patung.webp')} style={{position: 'absolute', left: 220, top: 620 + (1 - p(t, a, a + 0.6)) * 1200, width: 640, filter: `brightness(${mix(0.03, 1.08, k)}) contrast(${mix(1, 1.08, k)}) drop-shadow(0 26px 26px rgba(0,0,0,.4))`}} /></div>
    {t < buka ? <W c="?" at={a + 0.35} x={545} al="c" y={1010} z={210} k="ital" col={YEL} bebas /> : null}</AbsoluteFill>;
};

/* ---- huruf terbang ---- */
const HURUF = [...'ابتثجحدرسعقكلمنهوي'], LATIN = [...'aAbdeghikMnrstu'];
const Terbang: React.FC<{at: number; ramai: number}> = ({at, ramai}) => { const t = useT(); return <>{Array.from({length: 74}).map((_, i) => { const g = (q: string) => random(`hf${i}${q}`), s = i < 16 ? at + i * 0.09 : ramai + (i - 16) * 0.026, x = t - s; if (x < 0) return null; const ar = i % 3 !== 0, u = x * (0.55 + g('v') * 0.5), z = 66 + g('z') * 120; return <div key={i} style={{position: 'absolute', left: 300 + g('x') * 560 + (g('d') - 0.5) * 760 * u, top: 1240 + g('y') * 260 - 1350 * u, fontFamily: ar ? 'AR' : 'IS', fontWeight: ar ? 700 : 400, fontSize: z, lineHeight: 1, color: i % 5 === 0 ? WHITE : YEL, opacity: Math.min(1, x * 6), textShadow: `0 0 34px ${hex(YEL, 0.75)}`, transform: `rotate(${(g('r') - 0.5) * 60 + x * (g('s') - 0.5) * 120}deg) scale(${Math.min(1, 0.2 + x * 3)})`}}>{ar ? HURUF[i % HURUF.length] : LATIN[i % LATIN.length]}</div>; })}</>; };
/* ---- jendela bidik kamera ---- */
const Bidik: React.FC<{a: number}> = ({a}) => { const t = useT(), k = p(t, a, a + 0.3), L = 130; return <svg width={VW} height={VH} style={{position: 'absolute', inset: 0, opacity: k}}>{[[90, 560, 1, 1], [990, 560, -1, 1], [90, 1240, 1, -1], [990, 1240, -1, -1]].map(([x, y, sx, sy], i) => <path key={i} d={`M${x} ${y + sy * L}V${y}H${x + sx * L}`} fill="none" stroke={WHITE} strokeWidth={11} strokeLinecap="round" transform={`translate(${-sx * 50 * (1 - k)} ${-sy * 50 * (1 - k)})`} />)}<circle cx={940} cy={625} r={15} fill="#FF4A3D" opacity={Math.sin(t * 12) > 0 ? 1 : 0.2} /></svg>; };

const HIDUP = di('d', 'dia') - 0.05, FOTO = di('m', 'foto-foto'), BATU = di('o', 'batu'), PAT = di('p', 'patung') - 0.35, KTB = di('t', 'kitabnya'), JDL = di('t', 'judulnya'), PES = di('t', 'di'), AKHIR = c.w.end + 0.35;
export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={c.b.end + 0.42}><Ad a={0} b={c.b.at}><Bicara a={0} b={c.a.end} masuk="diam" cam={{cx: 555, s: 1.72}} cam2={{s: 1.8}}><Kedip c="kenapa" at={0} y={1330} z={130} w={640} /><Kedip c="menulis?" at={di('a', 'menulis')} y={1550} z={240} k="ital" /></Bicara></Ad>
      <Ad a={c.b.at} b={c.b.end + 0.42}><Bicara a={c.b.at} b={c.b.end + 0.42} clip="b" t0={c.b.at} masuk="diam" cam={DUA} cam2={{s: 1.6}}><Susun al="c" y={205} baris={[[{c: 'tulisan', at: di('b', 'tulisan'), z: 160, w: 860}], [{c: 'itu kan', at: di('b', 'itu'), z: 90, w: 600}, {c: 'gak pernah', at: di('b', 'gak'), z: 112, k: 'ital'}], [{c: 'dikubur', at: di('b', 'dikubur'), z: 120, w: 860, tag: true}]]} /></Bicara></Ad></Ad>
    <Ad a={c.c.at} b={HIDUP}><Raster at={c.c.at} id="r1" y={1100}><Makam a={c.c.at} terbang={di('d', 'tulisan') + 0.05} />
      <W c="kalau kita" at={di('c', 'kalau')} out={c.d.at - 0.05} od={0.08} x={84} y={270} z={110} w={620} col={TINTA} style={DATAR} /><W c="meninggal." at={di('c', 'meninggal')} out={c.d.at - 0.05} od={0.08} x={84} y={440} z={190} k="ital" col={RED} style={DATAR} />
      <Selotip c="tulisan gak ikut dikubur," at={di('d', 'tulisan')} x={60} y={280} z={100} r={-2} bg={TINTA} col={WHITE} /><Selotip c="gak ikut dikafani" at={di('d', 'gak', 2)} x={110} y={430} z={118} r={1.5} /></Raster></Ad>
    <Ad a={HIDUP} b={c.d.end}><Bicara a={HIDUP} b={c.d.end} clip="d" t0={c.d.at} masuk="zoom" cam={{cx: 555, s: 1.7}} cam2={{s: 1.78}}><Frasa y={1470} atas={{c: 'dia akan terus', at: di('d', 'dia')}} utama={{c: 'hidup.', at: di('d', 'hidup'), k: 'ital'}} z={260} /></Bicara></Ad>

    <Ad a={c.e.at} b={c.e.end + 0.38}><Dorong at={c.e2.at} arah="atas" sisi="keluar" id="d1"><Bicara a={c.e.at} b={c.e.end + 0.38} clip="e" t0={c.e.at} cam={DUA} cam2={{s: 1.56}}><Kedip c="saya pernah" at={di('e', 'saya')} y={1430} z={170} k="ital" /><Nama nama="Ahmad Fuadi" jabatan="Penulis Negeri 5 Menara" at={c.e.at} y={300} /></Bicara></Dorong></Ad>
    <Ad a={c.e2.at} b={c.i.end + 0.42}><Dorong at={c.e2.at} arah="atas" sisi="masuk" id="d2"><Peta />
      <Selotip c="jalan itu dari" at={di('e2', 'jalan')} out={di('e2', 'waktu') - 0.05} x={80} y={270} z={92} r={-2} bg={TINTA} col={WHITE} /><Selotip c="Maroko" at={di('e2', 'maroko')} out={HENTI[1].t - 0.2} x={300} y={1545} z={190} r={-3} />
      <Selotip c="waktu itu traveling" at={di('e2', 'waktu')} out={HENTI[1].t - 0.2} x={80} y={250} z={88} r={-2} bg={TINTA} col={WHITE} /><Selotip c="sama istri," at={di('e2', 'sama')} out={HENTI[1].t - 0.2} x={480} y={375} z={100} r={2} />
      <Selotip c="nyeberang" at={HENTI[1].t} out={HENTI[2].t - 0.15} x={80} y={270} z={100} r={-2} bg={TINTA} col={WHITE} /><Selotip c="Selat Gibraltar" at={di('f', 'selat')} out={HENTI[2].t - 0.15} x={100} y={1545} z={140} r={-2} />
      <Selotip c="ke" at={di('g', 'ke')} out={HENTI[3].t - 0.2} x={120} y={1150} z={110} r={-2} bg={TINTA} col={WHITE} /><Selotip c="Andalusia." at={di('g', 'andalusia')} out={HENTI[3].t - 0.2} x={120} y={1380} z={190} r={-2} />
      <Selotip c="lalu jalanlah ke" at={di('h', 'lalu') + 0.24} out={HENTI[4].t - 0.15} x={80} y={270} z={92} r={-2} bg={TINTA} col={WHITE} /><Selotip c="Sevilla," at={di('h', 'sevilla')} out={HENTI[4].t - 0.15} x={300} y={1545} z={180} r={-3} />
      <Selotip c="Tarifa," at={di('h', 'tarifa')} out={HENTI[5].t - 0.15} x={250} y={1180} z={210} r={-3} />
      <Selotip c="ada" at={di('i', 'ada')} out={HENTI[6].t - 0.15} x={80} y={270} z={100} r={-2} bg={TINTA} col={WHITE} /><Selotip c="Barcelona," at={di('i', 'barcelona')} out={HENTI[6].t - 0.15} x={200} y={1545} z={170} r={2} />
      <Selotip c="sampai di" at={di('i', 'sampai')} x={80} y={270} z={100} r={-2} bg={TINTA} col={WHITE} /><Selotip c="Cordoba." at={di('i', 'cordoba')} x={250} y={1545} z={190} r={-3} /></Dorong></Ad>

    <Ad a={c.j.at} b={c.k.end}><Raster at={c.j.at} id="r2" y={700}><Ad a={c.j.at} b={c.k.at}><Bicara a={c.j.at} b={c.j.end} cam={DUA} cam2={{s: 1.6}}><Susun al="c" y={290} baris={[[{c: 'di Cordoba saya', at: di('j', 'di'), z: 110, w: 640}], [{c: 'ketemu', at: di('j', 'ketemu'), z: 150, k: 'ital'}, {c: 'seseorang', at: di('j', 'seseorang'), z: 180, w: 860}]]} /></Bicara></Ad>
      <Ad a={c.k.at} b={c.k.end}><Bicara a={c.k.at} b={c.k.end} masuk="diam" cam={{cx: 555, s: 1.85}} cam2={{s: 1.92}}><Frasa y={1450} atas={{c: 'yang saya', at: di('k', 'yang')}} utama={{c: 'kenal banget.', at: di('k', 'kenal'), k: 'ital'}} z={200} /></Bicara></Ad></Raster></Ad>
    <Ad a={c.l.at} b={c.m.end}><Ad a={c.l.at} b={c.m.at}><Bicara a={c.l.at} b={c.l.end} masuk="diam" cam={DUA} cam2={{s: 1.54}}><Frasa y={1450} atas={{c: 'dia', at: di('l', 'dia')}} utama={{c: 'gak kenal saya', at: di('l', 'gak')}} bawah={{c: 'sih.', at: di('l', 'sih'), k: 'ital'}} /></Bicara></Ad>
      <Ad a={c.m.at} b={c.m.end}><Bicara a={c.m.at} b={c.m.end} masuk="diam" cam={{cx: 555, s: 1.6}} cam2={{s: 1.7}} filter="contrast(1.08) saturate(.85)"><Bidik a={c.m.at} /><Kedip c="saya foto-foto." at={di('m', 'saya')} y={1470} z={180} /></Bicara></Ad></Ad>
    <Kilat at={FOTO} o={0.9} d={0.16} /><Kilat at={FOTO + 0.24} o={0.8} d={0.16} />

    <Ad a={c.n.at} b={PAT}><Patung a={c.n.at} buka={BATU} />
      <W c="setelah itu" at={di('n', 'setelah')} out={c.o.at - 0.06} od={0.08} x={84} y={240} z={96} w={620} col={TINTA} style={DATAR} /><W c="dia diem aja." at={di('n', 'dia')} out={c.o.at - 0.06} od={0.08} x={84} y={400} z={170} k="ital" col={RED} style={DATAR} />
      <W c="kenapa?" at={di('o', 'kenapa')} out={di('o', 'karena') - 0.06} od={0.08} x={84} y={390} z={210} k="ital" col={RED} style={DATAR} /><W c="karena dia udah" at={di('o', 'karena')} x={84} y={240} z={100} w={620} col={TINTA} style={DATAR} /><W c="jadi batu." at={di('o', 'jadi')} x={84} y={410} z={200} w={860} col={TINTA} style={DATAR} /></Ad>
    <Ad a={PAT} b={c.p.end}><Penuh src="patungf.jpg" a={PAT} b={c.p.end} s={[1.35, 1.05]} fokus="50% 30%" redup={0.4} /><Timbul c="patung." at={di('p', 'patung')} y={1540} z={270} /></Ad>
    <Kilat at={PAT} o={0.6} d={0.14} />

    <Ad a={c.q.at} b={c.q.end}><Bicara a={c.q.at} b={c.q.end} cam={LEBAR} cam2={{s: 2.3}}><Susun x={84} y={290} out={di('q', 'karena') - 0.08} baris={[[{c: 'kenapa saya merasa', at: di('q', 'kenapa'), z: 100, w: 620}], [{c: 'sangat kenal', at: di('q', 'sangat'), z: 180, w: 860}], [{c: 'dia?', at: di('q', 'dia'), z: 170, k: 'ital'}]]} />
      <Susun x={84} y={310} baris={[[{c: 'karena dia patung', at: di('q', 'karena'), z: 110, w: 620}], [{c: 'seorang', at: di('q', 'seorang'), z: 130, k: 'ital'}], [{c: 'penulis.', at: di('q', 'penulis'), z: 220, w: 880, tag: true}]]} /></Bicara></Ad>
    <Ad a={c.r.at} b={c.s.end}><Penuh src="mezquita.jpg" a={c.r.at} b={c.s.end} s={[1.05, 1.2]} redup={0.55} atas={0.2} /><Cahaya x={50} y={50} r={900} col={RED} kuat={0.7} o={0.8} /><Potongan src="patung.webp" at={c.r.at} x={540} y={1130} w={720} dari="bawah" d={0.6} />
      <Kedip c="penulis yang ulama," at={di('r', 'penulis')} out={c.s.at + 0.02} y={320} z={130} k="ital" /><Kedip c="namanya" at={di('s', 'namanya')} y={230} z={90} w={620} /><Timbul c="Ibnu Rusyd" at={di('s', 'ibnu')} y={410} z={190} /><Selotip c="atau Averroes" at={di('s', 'atau')} x={170} y={1560} z={130} r={-2} /></Ad>

    <Ad a={c.t.at} b={PES}><Bicara a={c.t.at} b={PES} clip="t" t0={c.t.at} cam={{cx: 840, s: 1.8}} cam2={{s: 1.72}}><Frasa y={1450} atas={{c: 'sampai', at: di('t', 'sampai')}} utama={{c: 'detik ini,', at: di('t', 'detik'), k: 'ital'}} z={220} /></Bicara></Ad>
    <Ad a={PES} b={KTB}><Bicara a={PES} b={KTB} clip="t" t0={c.t.at} masuk="diam" cam={{cx: 840, s: 1.36}} cam2={{s: 1.42}}><Susun al="c" y={210} baris={[[{c: 'di banyak', at: di('t', 'di'), z: 100, w: 620}], [{c: 'pesantren', at: di('t', 'pesantren'), z: 200, w: 860}], [{c: 'seluruh dunia,', at: di('t', 'seluruh'), z: 150, k: 'ital'}]]} /></Bicara></Ad>
    <Ad a={KTB} b={JDL}><Bicara a={KTB} b={JDL} clip="t" t0={c.t.at} cam={SOLO} cam2={{s: 1.45}} behind={<KartuFoto src="baca.jpg" at={KTB} x={250} y={620} w={420} h={620} r={-5} redup={0.05} fokus="50% 40%" />}><Frasa y={1470} atas={{c: 'kitabnya', at: di('t', 'kitabnya')}} utama={{c: 'masih dibaca,', at: di('t', 'masih')}} /></Bicara></Ad>
    <Ad a={JDL} b={c.t.end}><Bicara a={JDL} b={c.t.end} clip="t" t0={c.t.at} masuk="diam" cam={{cx: 840, s: 1.6}} cam2={{s: 1.7}}><Kedip c="judulnya" at={JDL} y={1245} z={92} w={640} /><Kedip c="Bidayatul" at={di('t', 'bidayatul')} y={1410} z={160} k="ital" /><Selotip c="Mujtahid." at={di('t', 'mujtahid')} x={230} y={1605} z={170} r={-2} /></Bicara></Ad>

    <Ad a={c.u1.at} b={c.u2.end}><Penuh src="pena.jpg" a={c.u1.at} b={c.u2.end} fokus="64% 50%" s={[1.05, 1.3]} redup={0.2} /><Cahaya x={55} y={70} r={900} col={YEL} kuat={0.4} o={p0} /><Terbang at={c.u1.at + 0.15} ramai={di('u2', 'terbang') - 0.05} />
      <Selotip c="setiap hurufnya" at={di('u1', 'setiap')} out={c.u2.at - 0.02} x={80} y={1378} z={110} r={-2} bg={TINTA} col={WHITE} /><Selotip c="dibaca" at={di('u1', 'dibaca')} out={c.u2.at - 0.02} x={300} y={1565} z={160} r={-2} />
      <Selotip c="setiap hurufnya terbang" at={di('u2', 'setiap')} x={60} y={1388} z={100} r={-2} bg={TINTA} col={WHITE} /><Selotip c="jadi investasi" at={di('u2', 'jadi')} x={90} y={1565} z={146} r={-2} /></Ad>
    <Ad a={c.u3.at} b={c.v.end}><Ad a={c.u3.at} b={c.v.at}><Bicara a={c.u3.at} b={c.u3.end} cam={SOLO} cam2={{s: 1.56}}><Frasa y={1450} atas={{c: 'jariahnya itu', at: di('u3', 'jariahnya')}} utama={{c: 'insya Allah', at: di('u3', 'insya'), k: 'ital'}} z={200} /></Bicara></Ad>
      <Ad a={c.v.at} b={c.v.end}><Bicara a={c.v.at} b={c.v.end} masuk="diam" cam={{cx: 840, s: 1.42}} cam2={{s: 1.34}}><Susun al="c" y={210} baris={[[{c: 'bisa gak kita', at: di('v', 'bisa'), z: 100, w: 620}, {c: 'punya', at: di('v', 'punya'), z: 110, k: 'ital'}], [{c: 'investasi', at: di('v', 'investasi'), z: 200, w: 860}], [{c: 'kayak gitu', at: di('v', 'kayak'), z: 130, k: 'ital'}]]} /></Bicara></Ad></Ad>
    <Ad a={c.w.at} b={AKHIR + 0.42}><Bicara a={c.w.at} b={AKHIR + 0.42} clip="w" t0={c.w.at} masuk="diam" cam={SOLO} cam2={{s: 1.62}} behind={<Potongan src="tumpuk.webp" at={di('w', 'dengan') - 0.15} x={190} y={760} w={330} dari="bawah" r={-3} />}><Frasa y={1450} out={di('w', 'dengan') - 0.05} atas={{c: 'bisa', at: di('w', 'bisa')}} utama={{c: 'salah satunya', at: di('w', 'salah'), k: 'ital'}} /><Frasa y={1450} atas={{c: 'dengan', at: di('w', 'dengan')}} utama={{c: 'menulis.', at: di('w', 'menulis')}} z={230} /></Bicara></Ad>

    <Ad a={AKHIR} b={DUR + 1}><Raster at={AKHIR} id="r3" y={1000}><AlasKertas /><div style={{position: 'absolute', left: 260, top: 640, width: 700, height: 830}}><Bidang /></div><Potongan src="patung.webp" at={AKHIR + 0.1} x={610} y={1010} w={600} dari="kanan" d={0.6} />
      <W c="tulisan gak ikut" at={AKHIR + 0.3} x={84} y={280} z={130} w={840} col={TINTA} style={DATAR} /><W c="dikubur." at={AKHIR + 0.45} x={84} y={470} z={210} k="ital" col={RED} style={DATAR} /><Selotip c="Suara Berkelas #261" at={AKHIR + 0.7} x={84} y={1560} z={76} r={-1.5} /><W c="bareng Ahmad Fuadi" at={AKHIR + 0.9} x={90} y={1650} z={58} w={620} col={TINTA} style={DATAR} /></Raster></Ad>
    <Blok at={c.t.at} seed="b" />
  </Kanvas>
);
const p0 = 0.8; void Coret; void spr; void LIN;
