/** K50 "Gaji nol, mengajar 24 jam". Kertas kotak-kotak + biru tinta + selotip oranye.
 *  Adegan khusus: roda waktu (jam berputar, langit berganti, foto mengitari jam) dan slip gaji yang angkanya berhenti di 0. */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {bantuJam} from './jam';
import {c, DATAR, di, G, Penuh} from './bantu';
import {Ad, Cahaya, campur, Dorong, DUR, hex, INK, IO, Kanvas, LIN, mix, p, RED, shake, SOFT, Susun, useT, VH, VW, W, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {AlasKertas, Bidang, Coret, Frasa, Kedip, Kolase, Nama, Raster, Selotip, Timbul} from './modern';

const TINTA = '#101730', LEBAR = {cx: 300, s: 2.1}, DEKAT = {cx: 745, s: 1.5};

/* ---- jam dinding asli dengan jarum yang digambar ---- */
const Jam: React.FC<{x: number; y: number; w: number; jam: number}> = ({x, y, w, jam}) => <div style={{position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, filter: 'drop-shadow(0 34px 34px rgba(0,0,0,.35))'}}>
  <Img src={G('jam.webp')} style={{width: w, height: w}} />
  <svg viewBox="-100 -100 200 200" style={{position: 'absolute', inset: 0, overflow: 'visible'}} strokeLinecap="round">
    <g transform={`rotate(${jam * 30})`}><path d="M0 14V-42" stroke={TINTA} strokeWidth={8} /></g><g transform={`rotate(${jam * 360})`}><path d="M0 18V-64" stroke={RED} strokeWidth={5} /></g><circle r={8} fill={TINTA} /><circle r={3} fill={YEL} /></svg></div>;

/* ---- roda waktu ---- */
const HARI = [{t: c.c1.at, jam: 7, f: 'pagi.jpg', o: '60% 50%'}, {t: c.c2.at, jam: 4.5, f: 'subuh.jpg', o: '50% 78%'}, {t: c.c4.at, jam: 8, f: 'kelas.jpg', o: '72% 50%'}, {t: c.c5.at, jam: 16, f: 'sore.jpg', o: '50% 60%'}, {t: c.c6.at, jam: 20, f: 'malam.jpg', o: '50% 70%'}];
const Roda: React.FC = () => {
  const t = useT(), d = c.d.at, z = p(t, d - 0.12, d + 0.55, IO), putar = p(t, d - 0.1, c.d.end + 0.3, LIN);
  const u = HARI.slice(1).reduce((s, q) => s + p(t, q.t - 0.14, q.t + 0.36, IO), 0);
  const jam = HARI.slice(1).reduce((s, q, i) => s + (q.jam - HARI[i].jam) * p(t, q.t - 0.2, q.t + 0.62, SOFT), 5.6 + 1.4 * p(t, HARI[0].t, HARI[0].t + 0.7, SOFT)) + 48 * putar;
  const langit = bantuJam(jam), cy = mix(560, 930, z), R = 770 + z * 900, k = shake(t, c.d.at + 0.5, 8);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${langit}, ${campur(langit, '#FFFFFF', 0.28)})`, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.2) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.2) 2px, transparent 2px)', backgroundSize: '72px 72px', opacity: 0.6}} />
    <div style={{position: 'absolute', left: VW / 2 - 720, top: cy - 720, width: 1440, height: 1440, borderRadius: 720, border: `6px dashed ${hex(WHITE, 0.5)}`, boxSizing: 'border-box', transform: `scale(${1 + z * 0.5}) rotate(${-u * 72 - putar * 90}deg)`}} />
    {HARI.map((q, i) => { const s = (i - u) * 72, r = (s * Math.PI) / 180; if (Math.abs(s) > 110 || z > 0.98) return null; const lahir = i ? 1 : p(t, q.t - 0.05, q.t + 0.45); return <div key={i} style={{position: 'absolute', left: VW / 2 + Math.sin(r) * R - 390, top: cy + Math.cos(r) * R - 340 + (1 - lahir) * 900, width: 780, height: 680, transform: `rotate(${-s + (i % 2 ? 2 : -2)}deg)`, background: WHITE, padding: 18, boxSizing: 'border-box', boxShadow: '0 40px 60px rgba(0,0,0,.35)'}}><div style={{width: '100%', height: '100%', overflow: 'hidden'}}><Img src={G(q.f)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: q.o, transform: `scale(${1.14 - 0.1 * p(t, q.t, q.t + 2.2, SOFT)})`}} /></div></div>; })}
    <div style={{position: 'absolute', inset: 0, transform: `translate(${k.x}px,${k.y}px)`}}><Jam x={VW / 2} y={cy} w={mix(590, 940, z)} jam={jam} /></div>
  </AbsoluteFill>;
};
const Waktu: React.FC<{kecil: string; kt: number; besar: string; bt: number; out: number; x: number; r?: number}> = ({kecil, kt, besar, bt, out, x, r = -2}) => <><Selotip c={kecil} at={kt} out={out} x={x} y={1372} z={66} r={r} bg={INK} col={WHITE} /><Selotip c={besar} at={bt} out={out} x={x - 20} y={1545} z={150} r={r} /></>;

/* ---- slip gaji: angka berputar lalu berhenti di nol ---- */
const Slip: React.FC<{a: number; nol: number}> = ({a, nol}) => {
  const t = useT(), k = p(t, a, a + 0.5), h = shake(t, nol, 12), acak = (i: number, n: number, akhir: number) => t >= akhir ? '0' : [...Array(n)].map((_, j) => Math.floor(random(`g${i}${j}${Math.floor(t * 22)}`) * 10)).join('').replace(/^(\d)(\d{3})/, '$1.$2');
  const B = ['Mengajar pagi', 'Mengajar sore', 'Mengajar malam'];
  return <AbsoluteFill><AlasKertas /><div style={{position: 'absolute', left: 170, top: 700, width: 740, height: 740}}><Bidang /></div>
    <div style={{position: 'absolute', left: 150, top: 560, width: 780, height: 900, transform: `translate(${h.x}px,${(1 - k) * 1300 + h.y}px) rotate(${mix(9, -2.5, k)}deg)`, background: '#FFFEFA', boxShadow: '0 40px 70px rgba(10,16,36,.35)', color: TINTA, fontFamily: 'IT', padding: '54px 56px', boxSizing: 'border-box', clipPath: `polygon(${Array.from({length: 27}).map((_, i) => `${(i / 26) * 100}% ${i % 2 ? 0 : 1.8}%`).join(',')},${Array.from({length: 27}).map((_, i) => `${100 - (i / 26) * 100}% ${i % 2 ? 100 : 98.2}%`).join(',')})`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><span style={{fontWeight: 820, fontSize: 74, letterSpacing: '-.05em'}}>Slip gaji</span><span style={{fontFamily: 'IS', fontStyle: 'italic', fontSize: 44, color: RED}}>ilustrasi</span></div>
      <div style={{height: 5, background: TINTA, margin: '26px 0 12px'}} />
      {B.map((q, i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontWeight: 560, fontSize: 46, letterSpacing: '-.03em', padding: '23px 0', borderBottom: `3px dashed ${hex(TINTA, 0.25)}`}}><span>{q}</span><span style={{fontVariantNumeric: 'tabular-nums'}}>Rp {acak(i, 4, nol - 0.36 + i * 0.12)}</span></div>)}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 56}}><span style={{fontWeight: 700, fontSize: 52}}>Total</span><span style={{fontWeight: 880, fontSize: 168, lineHeight: 1.1, letterSpacing: '-.05em', color: RED, fontVariantNumeric: 'tabular-nums'}}>{t < nol ? <span style={{fontSize: 130}}>{acak(9, 4, 1e9)}</span> : 'Rp 0'}</span></div>
    </div>
    <Coret j="oval" at={nol + 0.1} x={705} y={1232} s={440} h={230} r={-4} col={YEL} tebal={16} /></AbsoluteFill>;
};

const NOL = di('f', 'nol'), AKHIR = c.l2.end + 0.35;
export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={c.a.end}><Bicara a={0} b={c.a.end} masuk="diam" cam={LEBAR} cam2={{s: 2.28}} pukul={di('a', 'gak')} behind={<Potongan src="dompet.webp" at={di('a', 'gak') - 0.05} x={800} y={870} w={640} dari="kanan" r={6} />}>
      <Susun x={84} y={270} baris={[[{c: 'rasanya', at: 0, z: 88, w: 600, d: 0.12}, {c: 'aneh', at: di('a', 'aneh'), z: 200, k: 'ital', d: 0.2}, {c: 'sekali', at: di('a', 'sekali'), z: 88, w: 600}], [{c: 'orang kok', at: di('a', 'orang'), z: 120}], [{c: 'gak digaji', at: di('a', 'gak'), z: 170, w: 860, tag: true}, {c: 'sih.', at: di('a', 'sih'), z: 92, w: 600}]]} /></Bicara></Ad>
    <Ad a={c.b.at} b={c.b.end + 0.4}><Dorong at={c.c1.at} arah="atas" sisi="keluar" id="d1"><Bicara a={c.b.at} b={c.b.end + 0.4} clip="b" t0={c.b.at} cam={LEBAR} cam2={{s: 2.2}}>
      <Susun x={84} y={420} baris={[[{c: 'jadi saya ingat', at: di('b', 'jadi'), z: 92, w: 600}], [{c: 'waktu itu', at: di('b', 'waktu'), z: 120, k: 'ital'}], [{c: 'guru-guru', at: di('b', 'guru-guru'), z: 190, w: 840}, {c: 'saya.', at: di('b', 'saya', 2), z: 110, k: 'ital'}]]} />
      <Nama nama="Ahmad Fuadi" jabatan="Penulis Negeri 5 Menara" at={c.b.at + 0.15} y={1490} /></Bicara></Dorong></Ad>

    <Ad a={c.c1.at} b={c.d.end + 0.4}><Dorong at={c.c1.at} arah="atas" sisi="masuk" id="d2"><Roda />
      <Waktu kecil="ngajar itu" kt={di('c1', 'ngajar')} besar="dari pagi ya." bt={di('c1', 'dari')} out={c.c2.at - 0.08} x={90} />
      <Waktu kecil="bahkan setelah subuh" kt={di('c2', 'bahkan')} besar="udah mulai mengajar." bt={di('c3', 'udah')} out={c.c4.at - 0.1} x={80} r={1.5} />
      <Waktu kecil="lalu" kt={di('c4', 'lalu')} besar="masuk kelas." bt={di('c4', 'masuk')} out={c.c5.at - 0.1} x={130} />
      <Waktu kecil="nanti sore" kt={di('c5', 'nanti')} besar="ada yang ngajar lagi." bt={di('c5', 'ada')} out={c.c6.at - 0.1} x={80} r={1.5} />
      <Waktu kecil="malam" kt={di('c6', 'malam')} besar="ada lagi ngajar." bt={di('c6', 'ada')} out={c.d.at - 0.12} x={100} />
      <Selotip c="mereka bekerja" at={di('d', 'mereka')} x={90} y={270} z={80} r={-2} bg={INK} col={WHITE} /><Selotip c="round the clock" at={di('d', 'round')} x={90} y={430} z={138} r={-2} />
      <Selotip c="24/7" at={di('d', '24/7')} x={300} y={1545} z={250} r={-3} bg={RED} col={WHITE} /></Dorong></Ad>

    <Ad a={c.e.at} b={c.e.end + 0.42}><Bicara a={c.e.at} b={c.e.end + 0.42} clip="e" t0={c.e.at} cam={{cx: 745, s: 1.7}} cam2={{s: 1.8}}>
      <Frasa y={1470} atas={{c: 'dan ketika', at: di('e', 'dan')}} utama={{c: 'ditanya,', at: di('e', 'ditanya'), k: 'ital'}} /></Bicara></Ad>
    <Ad a={c.e2.at} b={c.f.end}><Raster at={c.e2.at} id="r1" y={1300}><Slip a={c.e2.at} nol={NOL} />
      <W c="gajinya" at={di('e2', 'gajinya')} out={c.f.at - 0.06} od={0.08} x={90} y={290} z={110} col={TINTA} style={DATAR} /><W c="berapa?" at={di('e2', 'berapa')} out={c.f.at - 0.06} od={0.08} x={90} y={450} z={190} k="ital" col={RED} style={DATAR} />
      <W c="gajinya yang" at={di('f', 'gajinya')} x={90} y={290} z={110} col={TINTA} style={DATAR} /><W c="nol." at={NOL} x={90} y={470} z={230} w={860} col={RED} style={DATAR} /></Raster></Ad>
    <Ad a={c.f2.at} b={c.f2.end}><Bicara a={c.f2.at} b={c.f2.end} cam={{cx: 300, s: 2.5}} cam2={{s: 2.6}} pukul={di('f2', 'digaji')}>
      <Susun x={84} y={300} baris={[[{c: 'tidak', at: di('f2', 'tidak'), z: 210, k: 'ital'}], [{c: 'digaji.', at: di('f2', 'digaji'), z: 220, w: 860}]]} /></Bicara></Ad>

    <Ad a={c.g.at} b={c.g2.at + 0.42}><Bicara a={c.g.at} b={c.g.end + 0.42} clip="g" t0={c.g.at} cam={LEBAR} cam2={{s: 2.25}}>
      <Susun x={84} y={300} out={di('g', 'karena') - 0.1} baris={[[{c: 'dan itulah', at: di('g', 'dan'), z: 100, w: 600}], [{c: 'definisi', at: di('g', 'definisi'), z: 160, k: 'ital'}], [{c: 'keikhlasan.', at: di('g', 'keikhlasan'), z: 190, w: 860, tag: true}]]} />
      <W c="karena dia" at={di('g', 'karena')} x={84} y={560} z={150} k="ital" /></Bicara></Ad>
    <Ad a={c.g2.at} b={c.g2.end}><Raster at={c.g2.at} id="r2" x={300} y={900}><Kolase a={c.g2.at} b={c.g2.end} atas={{c: 'memberikan sesuatu', at: di('g2', 'memberikan')}} tengah={<Potongan src="buku.webp" at={c.g2.at + 0.15} x={560} y={1130} w={760} dari="bawah" d={0.6} />}>
      <Selotip c="ilmu" at={di('g2', 'ilmu')} out={di('g2', 'dan') + 0.05} x={560} y={1560} z={220} r={-4} /><KartuFoto src="murid.jpg" at={di('g2', 'dan') - 0.05} x={540} y={1110} w={860} h={820} r={3} redup={0.15} fokus="40% 50%" />
      <Selotip c="dan semua" at={di("g2", "dan")} x={90} y={1412} z={96} r={-2} bg={INK} col={WHITE} /><Selotip c="perhatian itu." at={di('g2', 'perhatian')} x={140} y={1580} z={140} r={-2} /></Kolase></Raster></Ad>

    <Ad a={c.h.at} b={c.h.end}><Bicara a={c.h.at} b={c.h.end} cam={LEBAR} cam2={{s: 2.3}}>
      <Susun x={84} y={330} out={di('h', 'karena', 2) - 0.08} baris={[[{c: 'bukan', at: di('h', 'bukan'), z: 200, w: 860}], [{c: 'karena', at: di('h', 'karena'), z: 100, w: 600}, {c: 'apa-apa,', at: di('h', 'apa-apa'), z: 170, k: 'ital'}]]} />
      <Susun x={84} y={330} baris={[[{c: 'karena itu', at: di('h', 'karena', 2), z: 110, w: 600}], [{c: 'pengabdian', at: di('h', 'pengabdian'), z: 180, w: 860, tag: true}], [{c: 'dia', at: di('h', 'dia'), z: 140, k: 'ital'}]]} /></Bicara></Ad>
    <Ad a={c.h1.at} b={c.h2.end}><AlasKertas jenis="gelap" /><Cahaya x={50} y={-4} r={1500} col={RED} kuat={0.95} o={1} /><Cahaya x={50} y={0} r={900} col={YEL} kuat={0.55} o={0.8} />
      <Timbul c="Allah" at={di('h1', 'allah') - 0.12} y={560} z={330} /><Potongan src="sujud.webp" at={c.h1.at} x={540} y={1090} w={760} dari="bawah" d={0.6} />
      <Selotip c="melalui" at={di('h2', 'melalui')} x={150} y={1385} z={92} r={-2} bg={RED} col={WHITE} /><Selotip c="mengajar." at={di('h2', 'mengajar')} x={210} y={1565} z={160} r={-2} /></Ad>

    <Ad a={c.i.at} b={c.i.end + 0.4}><Dorong at={c.i2.at} sisi="keluar" id="d3"><Bicara a={c.i.at} b={c.i.end + 0.4} clip="i" t0={c.i.at} cam={LEBAR} cam2={{s: 2.2}}>
      <Susun x={84} y={330} baris={[[{c: 'nah kemudian nanya,', at: di('i', 'nah'), z: 92, w: 600}], [{c: 'bagaimana', at: di('i', 'bagaimana'), z: 150, k: 'ital'}], [{c: 'dia hidup?', at: di('i', 'dia'), z: 190, w: 860}]]} /></Bicara></Dorong></Ad>
    <Ad a={c.i2.at} b={c.i2.end}><Dorong at={c.i2.at} sisi="masuk" id="d4"><AlasKertas /><div style={{position: 'absolute', left: 140, top: 560, width: 800, height: 800}}><Bidang /></div>
      <Potongan src="nasi.webp" at={c.i2.at + 0.1} x={540} y={970} w={980} dari="bawah" d={0.6} miring={[[di('i2', 'semua'), 9]]} />
      <W c="pesantren" at={di('i2', 'pesantren')} x={84} y={290} z={170} w={820} col={TINTA} style={DATAR} /><W c="meng-cover" at={di('i2', 'meng-cover')} x={VW - 90} y={440} z={140} k="ital" al="r" col={RED} style={DATAR} />
      <Selotip c="semua biaya hidup." at={di('i2', 'semua')} x={80} y={1540} z={122} r={-2} /></Dorong></Ad>

    <Ad a={c.j.at} b={c.j.end}><Bicara a={c.j.at} b={c.j.end} cam={DEKAT} cam2={{s: 1.6}}>
      <Susun al="c" y={260} baris={[[{c: 'tanpa harus', at: di('j', 'tanpa'), z: 104, w: 600}], [{c: 'mikirin', at: di('j', 'mikirin'), z: 170, w: 840}, {c: 'apa-apa,', at: di('j', 'apa-apa'), z: 150, k: 'ital'}]]} /></Bicara></Ad>
    <Ad a={c.j1.at} b={c.j2.end}><Bicara a={c.j1.at} b={c.j2.end} masuk="diam" cam={{cx: 745, s: 1.62}} cam2={{s: 1.5}} behind={<Potongan src="doa.webp" at={di('j1', 'memberikan')} x={250} y={700} w={560} dari="kiri" r={-6} />}>
      <Frasa y={1420} out={c.j2.at - 0.05} atas={{c: 'dia', at: di('j1', 'dia')}} utama={{c: 'memberikan', at: di('j1', 'memberikan')}} />
      <Frasa y={1420} atas={{c: 'dengan sepenuh', at: di('j2', 'dengan')}} utama={{c: 'keikhlasan.', at: di('j2', 'keikhlasan'), k: 'ital'}} /></Bicara></Ad>

    <Ad a={c.k.at} b={c.k1.end}><Bicara a={c.k.at} b={c.k1.end} cam={{cx: 745, s: 1.42}} cam2={{s: 1.52}}>
      <Susun al="c" y={240} out={c.k1.at - 0.06} baris={[[{c: 'tentu saja itu', at: di('k', 'tentu'), z: 96, w: 600}], [{c: 'gak bisa', at: di('k', 'gak'), z: 180, w: 860}], [{c: 'dipakai di luar ya,', at: di('k', 'dipakai'), z: 116, k: 'ital'}]]} />
      <W c="tapi" at={di('k1', 'tapi')} x={VW / 2} al="c" y={420} z={250} k="ital" d={0.16} /></Bicara></Ad>
    <Ad a={c.k2.at} b={c.k2.end}><Bicara a={c.k2.at} b={c.k2.end} cam={DEKAT} cam2={{s: 1.66}}>
      <Frasa y={1440} out={di('k2', 'keikhlasan') - 0.1} utama={{c: 'beginilah.', at: di('k2', 'beginilah')}} />
      <Susun al="c" y={235} baris={[[{c: 'keikhlasan', at: di('k2', 'keikhlasan'), z: 180, w: 860}], [{c: 'yang', at: di('k2', 'yang'), z: 96, w: 600}, {c: 'ideal itu.', at: di('k2', 'ideal'), z: 170, k: 'ital'}]]} /></Bicara></Ad>

    <Ad a={c.l.at} b={c.l.end}><Bicara a={c.l.at} b={c.l.end} cam={{cx: 745, s: 1.6}} cam2={{s: 1.5}}>
      <Susun al="c" y={250} baris={[[{c: 'tidak ada', at: di('l', 'tidak'), z: 120, w: 600}], [{c: 'transaksi', at: di('l', 'transaksi'), z: 210, w: 860}], [{c: 'antar manusia.', at: di('l', 'antar'), z: 130, k: 'ital'}]]} /><Coret j="garis" at={di('l', 'antar')} x={540} y={385} s={800} r={-3} col={YEL} tebal={18} d={0.35} /></Bicara></Ad>
    <Ad a={c.l2.at} b={AKHIR + 0.42}><Bicara a={c.l2.at} b={AKHIR + 0.42} clip="l2" t0={c.l2.at} masuk="diam" cam={{cx: 745, s: 1.5}} cam2={{s: 1.72}} behind={<><Cahaya x={50} y={6} r={1300} col={RED} kuat={0.95} o={1} /><Cahaya x={50} y={4} r={800} col={YEL} kuat={0.5} o={0.8} /></>}>
      <Susun al="c" y={205} baris={[[{c: 'transaksinya', at: di('l2', 'transaksinya'), z: 130, w: 640}], [{c: 'sama', at: di('l2', 'sama'), z: 110, k: 'ital'}, {c: 'Tuhan aja.', at: di('l2', 'tuhan'), z: 156, w: 860, tag: true}]]} /></Bicara></Ad>

    <Ad a={AKHIR} b={DUR + 1}><Raster at={AKHIR} id="r3" y={960}><AlasKertas /><div style={{position: 'absolute', left: 190, top: 760, width: 700, height: 700}}><Bidang /></div><JamAkhir a={AKHIR} />
      <W c="gaji nol," at={AKHIR + 0.3} x={84} y={330} z={200} w={860} col={TINTA} style={DATAR} /><W c="mengajar 24 jam." at={AKHIR + 0.45} x={84} y={490} z={146} k="ital" col={RED} style={DATAR} />
      <Selotip c="Suara Berkelas #261" at={AKHIR + 0.7} x={84} y={1510} z={76} r={-1.5} /><W c="bareng Ahmad Fuadi" at={AKHIR + 0.9} x={90} y={1600} z={58} w={620} col={TINTA} style={DATAR} /></Raster></Ad>
  </Kanvas>
);
const JamAkhir: React.FC<{a: number}> = ({a}) => { const t = useT(), k = p(t, a + 0.05, a + 0.6); return <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * 900}px)`}}><Jam x={540} y={980} w={760} jam={4.5 + 24 * p(t, a, a + 2.6, SOFT)} /></div>; };
void Penuh; void VH;
