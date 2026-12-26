/** K54 "Semua mulai dari nol". Krem + bidang lengkung + merah tua + biru langit.
 *  Adegan khusus: mesin tik yang mengetik kalimatnya, amplop naskah terbang melewati toko kecil ke gedung besar, kotak batas yang mengurung lalu pecah. */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {c, DATAR, di, G, Penuh} from './bantu';
import {Ad, Dorong, DUR, hex, INK, IO, Kanvas, Kilat, LIN, mix, p, RED, shake, SOFT, spr, Susun, useT, VH, VW, W, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {AlasKertas, Bidang, Bingkai, Coret, Frasa, Kedip, Nama, Raster, Selotip, Timbul} from './modern';

const TINTA = '#2A0D16', A1 = {cx: 780, s: 1.5}, LEBAR = {cx: 300, s: 2.1};

/* ---- mesin tik ---- */
const TIK: [string, number][][] = [[['Ketika', di('a', 'ketika')], [' saya', di('a', 'saya')]], [['menulis', di('a', 'menulis')], [' novel', di('a', 'novel')]], [['pertama', di('a', 'pertama')], [' kali', di('a', 'kali')]], [['2009,', di('a', '2009')]]];
const MesinTik: React.FC<{a: number}> = ({a}) => {
  const t = useT(), k = p(t, a, a + 0.55), baris = TIK.slice(1).reduce((s, r) => s + p(t, r[0][1] - 0.16, r[0][1], IO), 0), ket = (r: [string, number][]) => r.map(([s, w]) => s.slice(0, Math.max(0, Math.ceil((t - w) / 0.045)))).join('');
  const aktif = TIK.flat().some(([s, w]) => t > w && t < w + s.length * 0.045 + 0.02), g = aktif ? Math.sin(t * 58) * 2.5 : 0;
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas /><div style={{position: 'absolute', left: 130, top: 560, width: 820, height: 1100}}><Bidang /></div>
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * 1300}px) scale(${mix(1, 1.05, p(t, a, c.a.end, SOFT))})`}}>
      <div style={{position: 'absolute', left: 215, top: 640 - baris * 138, width: 650, height: 1000, background: '#FFFEFB', boxShadow: '0 24px 50px rgba(60,10,25,.3)', padding: '52px 0', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'IS', fontSize: 102, lineHeight: '138px', color: TINTA, whiteSpace: 'pre'}}>{TIK.map((r, i) => <div key={i} style={{height: 138, color: i === 3 ? RED : TINTA}}>{ket(r)}</div>)}</div>
      <Img src={G('mesin.webp')} style={{position: 'absolute', left: 40, top: 800 + g, width: 1000, filter: 'drop-shadow(0 34px 34px rgba(50,8,20,.45))'}} /></div></AbsoluteFill>;
};
/* ---- amplop naskah ---- */
const Amplop: React.FC<{x: number; y: number; w: number; r: number; o?: number}> = ({x, y, w, r, o = 1}) => <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.33, width: w, height: w * 0.66, opacity: o, transform: `rotate(${r}deg)`, filter: 'drop-shadow(0 24px 22px rgba(50,8,20,.4))'}}><svg viewBox="0 0 300 198" style={{width: '100%', height: '100%', overflow: 'visible'}}><rect x={24} y={-34} width={252} height={120} fill="#FFFEFB" />{[0, 1, 2].map((i) => <rect key={i} x={48} y={-14 + i * 22} width={i === 2 ? 120 : 200} height={7} fill={hex(TINTA, 0.35)} />)}<rect width={300} height={198} rx={8} fill="#E8C99A" /><path d="M0 8L150 112L300 8V190A8 8 0 0 1 292 198H8A8 8 0 0 1 0 190Z" fill="#D9B47F" /><path d="M0 194L118 90M300 194L182 90" stroke="#B98F58" strokeWidth={3} /><circle cx={150} cy={112} r={24} fill={RED} /></svg></div>;
const Kirim: React.FC<{a: number; tiba: number}> = ({a, tiba}) => {
  const t = useT(), u = p(t, a + 0.15, tiba, SOFT), r = 1 - u, P = [[60, 1330], [330, 420], [700, 640]], x = r * r * P[0][0] + 2 * r * u * P[1][0] + u * u * P[2][0], y = r * r * P[0][1] + 2 * r * u * P[1][1] + u * u * P[2][1], h = shake(t, tiba, 12), jejak = Array.from({length: 26}).map((_, i) => i / 25).filter((q) => q < u - 0.03);
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas /><div style={{position: 'absolute', left: 430, top: 520, width: 620, height: 1300}}><Bidang /></div>
    <div style={{position: 'absolute', inset: 0, transform: `translate(${h.x}px,${h.y}px)`}}><Potongan src="gedung.webp" at={a - 0.05} x={740} y={1220} w={800} dari="bawah" d={0.5} /><KartuFoto src="kecilp.jpg" at={a + 0.05} x={230} y={1290} w={330} h={240} r={-4} redup={0} fokus="50% 50%" /></div>
    {jejak.map((q) => { const s = 1 - q; return <div key={q} style={{position: 'absolute', left: s * s * P[0][0] + 2 * s * q * P[1][0] + q * q * P[2][0] - 8, top: s * s * P[0][1] + 2 * s * q * P[1][1] + q * q * P[2][1] - 8, width: 16, height: 16, borderRadius: 8, background: RED}} />; })}
    <Amplop x={x} y={y} w={mix(420, 270, u)} r={mix(-26, 14, u) + Math.sin(t * 9) * 3} />{t > tiba ? <Coret j="percik" at={tiba} x={700} y={640} s={560} col={YEL} tebal={14} d={0.22} /> : null}</AbsoluteFill>;
};
/* ---- naskah dicap ---- */
const Cap: React.FC<{at: number}> = ({at}) => { const t = useT(), k = p(t, at - 0.12, at + 0.05, IO); return t < at - 0.12 ? null : <div style={{position: 'absolute', left: 150, top: 900, width: 780, height: 240, border: `18px solid ${RED}`, borderRadius: 28, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'IT', fontWeight: 880, fontSize: 150, letterSpacing: '-.04em', color: RED, background: hex('#FFFEFB', 0.82), transform: `rotate(-9deg) scale(${mix(2.6, 1, k)})`, opacity: k, boxShadow: '0 20px 40px rgba(60,10,25,.25)'}} data-w="diterima" data-z={150} data-tag="1" data-bebas="1">diterima</div>; };
/* ---- kotak batas ---- */
const Kurung: React.FC<{a: number; kunci: number; pecah: number}> = ({a, kunci, pecah}) => { const t = useT(), k = p(t, a, kunci, IO), x = t - pecah, h = shake(t, kunci, 9), L = mix(-60, 150, k), T0 = mix(430, 620, k), B = mix(1800, 1320, k), R = VW - L; const S: [number, number, number, number][] = [[L, T0, R, T0], [R, T0, R, B], [R, B, L, B], [L, B, L, T0]];
  if (x > 0.7) return null; return <svg width={VW} height={VH} style={{position: 'absolute', inset: 0, overflow: 'visible', transform: `translate(${h.x}px,${h.y}px)`}}>{S.map(([x0, y0, x1, y1], i) => { const q = Math.max(0, x), v = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]; return <g key={i} transform={`translate(${v[0] * q * 1700} ${v[1] * q * 1900 + q * q * 900}) rotate(${q * (i % 2 ? 130 : -110)} ${(x0 + x1) / 2} ${(y0 + y1) / 2})`}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={YEL} strokeWidth={22} strokeLinecap="round" /></g>; })}</svg>; };

const TIBA = di('o', 'besar') + 0.1, CAP = di('p3', 'diterima') + 0.1, TERBIT = di('p3', 'dan'), COBA = c.u.at + 0.15, AKHIR = c.v.end + 0.35;
export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={c.q.end + 0.4}><Dorong at={c.a.at} arah="atas" sisi="keluar" id="d1"><Bicara a={0} b={c.q.end + 0.4} clip="q" t0={0} masuk="diam" cam={LEBAR} cam2={{s: 2.32}}>
      <Susun x={84} y={270} out={di('q', 'pernah') - 0.08} baris={[[{c: 'setiap penulis', at: 0, z: 116, w: 640, d: 0.14}], [{c: 'terbesar', at: di('q', 'terbesar'), z: 230, w: 880}], [{c: 'manapun', at: di('q', 'manapun'), z: 150, k: 'ital'}]]} />
      <Susun x={84} y={290} baris={[[{c: 'pernah jadi', at: di('q', 'pernah'), z: 116, w: 640}], [{c: 'penulis', at: di('q', 'penulis', 2), z: 170, k: 'ital'}], [{c: 'pemula.', at: di('q', 'pemula'), z: 230, w: 880, tag: true}]]} /></Bicara></Dorong></Ad>
    <Ad a={c.a.at} b={c.a.end}><Dorong at={c.a.at} arah="atas" sisi="masuk" id="d2"><MesinTik a={c.a.at} /></Dorong></Ad>

    <Ad a={c.b.at} b={c.c.end}><Ad a={c.b.at} b={c.c.at}><Bicara a={c.b.at} b={c.b.end} cam={A1} cam2={{s: 1.56}} behind={<Potongan src="naskah.webp" at={di('b', 'naskah') - 0.12} x={240} y={560} w={620} dari="kiri" r={-10} />}><Frasa y={1450} atas={{c: 'saya sudah punya', at: di('b', 'saya')}} utama={{c: 'naskah,', at: di('b', 'naskah')}} z={230} /></Bicara></Ad>
      <Ad a={c.c.at} b={c.c.end}><Bicara a={c.c.at} b={c.c.end} masuk="diam" cam={{cx: 780, s: 1.7}} cam2={{s: 1.74}}><Kedip c="saya bilang," at={di('c', 'saya')} y={1450} z={180} k="ital" /></Bicara></Ad></Ad>
    <Ad a={c.d.at} b={c.d.end}><Bicara a={c.d.at} b={c.d.end} cam={{cx: 780, s: 1.6}} cam2={{s: 1.48}}><Susun al="c" y={270} baris={[[{c: 'ke orang', at: di('d', 'ke'), z: 150, w: 760}], [{c: 'yang saya biasa', at: di('d', 'yang'), z: 116, k: 'ital'}], [{c: 'berlatih menulis', at: di('d', 'berlatih'), z: 130, w: 820}]]} /><Nama nama="Ahmad Fuadi" jabatan="Penulis Negeri 5 Menara" at={c.d.at + 0.05} y={1500} /></Bicara></Ad>
    <Ad a={c.e.at} b={c.e.end + 0.42}><Bicara a={c.e.at} b={c.e.end + 0.42} clip="e" t0={c.e.at} masuk="diam" cam={{cx: 780, s: 1.9}} cam2={{s: 2}}><Kedip c="saya mau" at={di('e', 'saya')} y={1460} z={210} /></Bicara></Ad>
    <Ad a={c.f.at} b={c.f2.end}><Raster at={c.f.at} id="r1" y={1500}><Menara a={c.f.at} />
      <W c="diterbitkan" at={di('f', 'diterbitkan')} x={84} y={270} z={130} w={760} col={TINTA} style={DATAR} /><W c="penerbit" at={di('f', 'penerbit')} x={84} y={430} z={170} k="ital" col={RED} style={DATAR} /><Selotip c="terbesar." at={di('f2', 'terbesar')} x={120} y={1550} z={210} r={-3} /></Raster></Ad>

    <Ad a={c.g.at} b={c.i.end}><Ad a={c.g.at} b={c.h.at}><Bicara a={c.g.at} b={c.g.end} cam={{cx: 780, s: 1.6}} cam2={{s: 1.65}}><Kedip c="dia bilang," at={di('g', 'dia')} y={1460} z={180} k="ital" /></Bicara></Ad>
      <Ad a={c.h.at} b={c.i.at}><Bicara a={c.h.at} b={c.h.end} masuk="diam" cam={{cx: 780, s: 2}} cam2={{s: 2.1}}><Kedip c="jangan" at={di('h', 'jangan')} y={1490} z={270} w={860} /></Bicara></Ad>
      <Ad a={c.i.at} b={c.i.end}><Bicara a={c.i.at} b={c.i.end} masuk="diam" cam={A1} cam2={{s: 1.56}}><Susun al="c" y={235} baris={[[{c: 'kita penulis', at: di('i', 'kita'), z: 130, w: 640}], [{c: 'pemula', at: di('i', 'pemula'), z: 240, k: 'ital'}]]} /></Bicara></Ad></Ad>
    <Ad a={c.j.at} b={c.j.end}><Bingkai a={c.j.at} b={c.j.end + 0.5} mulai={c.j.at} akhir={0.4} bg="#EDEAE4" isi={<Img src={G('kecil.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 50%'}} />}>
      <W c="di penerbit" at={di('j', 'di')} x={VW / 2} al="c" y={330} z={150} w={760} col={TINTA} style={DATAR} /><W c="kecil" at={di('j', 'kecil')} x={VW / 2} al="c" y={480} z={130} k="ital" col={RED} style={DATAR} /><Selotip c="aja dulu." at={di('j', 'aja')} x={280} y={1540} z={130} r={-2} /></Bingkai></Ad>
    <Ad a={c.k.at} b={c.k.end}><Bicara a={c.k.at} b={c.k.end} cam={A1} cam2={{s: 1.58}} behind={<Potongan src="bingung.webp" at={di('k', 'gak') - 0.15} x={210} y={640} w={560} dari="kiri" />}><Frasa y={1450} atas={{c: 'kan kita', at: di('k', 'kan')}} utama={{c: 'gak dikenal.', at: di('k', 'gak')}} z={200} /></Bicara></Ad>
    <Ad a={c.l.at} b={c.m.end}><Ad a={c.l.at} b={c.m.at}><Bicara a={c.l.at} b={c.l.end} cam={LEBAR} cam2={{s: 2.18}}><Susun x={84} y={420} baris={[[{c: 'waktu itu', at: di('l', 'waktu'), z: 130, k: 'ital'}], [{c: 'saya bilang,', at: di('l', 'saya'), z: 160, w: 800}]]} /></Bicara></Ad>
      <Ad a={c.m.at} b={c.m.end}><Bicara a={c.m.at} b={c.m.end} masuk="diam" cam={{cx: 300, s: 2.5}} cam2={{s: 2.6}}><Susun x={84} y={420} baris={[[{c: 'mungkin ada', at: di('m', 'mungkin'), z: 130, w: 660}], [{c: 'benarnya.', at: di('m', 'benarnya'), z: 210, k: 'ital'}]]} /></Bicara></Ad></Ad>

    <Ad a={c.n.at} b={c.n.end + 0.38}><Dorong at={c.o.at} sisi="keluar" id="d3"><Bicara a={c.n.at} b={c.n.end + 0.38} clip="n" t0={c.n.at} cam={{cx: 780, s: 1.48}} cam2={{s: 1.36}} pukul={di('n', 'tetap')}>
      <Susun al="c" y={270} out={di('n', 'saya', 2) - 0.08} baris={[[{c: 'kemudian itu', at: di('n', 'kemudian'), z: 110, w: 620}], [{c: 'saya balik,', at: di('n', 'saya'), z: 170, k: 'ital'}]]} />
      <Susun al="c" y={270} out={di('n', 'saya', 3) - 0.08} baris={[[{c: 'saya gak ikuti', at: di('n', 'saya', 2), z: 130, w: 760}], [{c: 'nasihatnya,', at: di('n', 'nasihatnya'), z: 180, k: 'ital'}]]} />
      <Susun al="c" y={205} baris={[[{c: 'saya', at: di('n', 'saya', 3), z: 110, w: 620}, {c: 'tetap', at: di('n', 'tetap'), z: 190, w: 860}], [{c: 'kirim', at: di('n', 'kirim'), z: 170, w: 880, tag: true}]]} /></Bicara></Dorong></Ad>
    <Ad a={c.o.at} b={c.o.end}><Dorong at={c.o.at} sisi="masuk" id="d4"><Kirim a={c.o.at} tiba={TIBA} /><W c="naskah saya" at={di('o', 'naskah')} x={84} y={270} z={150} w={800} col={TINTA} style={DATAR} /><Selotip c="ke penerbit besar" at={di('o', 'ke')} x={80} y={1550} z={128} r={-2} /></Dorong></Ad>

    <Ad a={c.p.at} b={c.p2.end}><Ad a={c.p.at} b={c.p2.at}><Bicara a={c.p.at} b={c.p.end} cam={A1} cam2={{s: 1.58}}><Frasa y={1450} atas={{c: 'dan', at: di('p', 'dan')}} utama={{c: 'Alhamdulillah', at: di('p', 'alhamdulillah'), k: 'ital'}} z={200} /></Bicara></Ad>
      <Ad a={c.p2.at} b={c.p2.end}><Bicara a={c.p2.at} b={c.p2.end} masuk="diam" cam={{cx: 780, s: 1.75}} cam2={{s: 1.8}}><Frasa y={1450} atas={{c: 'kemudian', at: di('p2', 'kemudian')}} utama={{c: 'ternyata', at: di('p2', 'ternyata')}} z={200} /></Bicara></Ad></Ad>
    <Ad a={c.p3.at} b={c.p3.end}><AlasKertas /><div style={{position: 'absolute', left: 140, top: 520, width: 800, height: 1000}}><Bidang /></div><Potongan src="naskah.webp" at={c.p3.at - 0.1} x={540} y={1030} w={1040} dari="bawah" d={0.3} /><Cap at={CAP} />
      <KartuFoto src="tokobuku.jpg" at={TERBIT} x={540} y={960} w={880} h={960} r={3} redup={0.1} fokus="70% 50%" /><Selotip c="dan diterbitkan." at={TERBIT} x={80} y={1550} z={140} r={-2} /></Ad>

    <Ad a={c.r.at} b={c.r.end}><Bicara a={c.r.at} b={c.r.end} cam={{cx: 780, s: 1.5}} cam2={{s: 1.62}} behind={<Nol at={di('r', 'from')} />}><Kedip c="starting from zero" at={di('r', 'starting')} y={1410} z={150} w={780} /><Kedip c="semua orang." at={di('r', 'semua')} y={1570} z={170} k="ital" /></Bicara></Ad>
    <Ad a={c.t.at} b={COBA}><Ad a={c.t.at} b={c.t2.at}><Bicara a={c.t.at} b={c.t.end} masuk="diam" cam={LEBAR} cam2={{s: 2.2}} /></Ad><Ad a={c.t2.at} b={COBA}><Bicara a={c.t2.at} b={COBA} clip="t2" t0={c.t2.at} masuk="diam" cam={{cx: 300, s: 2.2}} cam2={{s: 2.34}} /></Ad>
      <Kurung a={c.t.at} kunci={di('t2', 'di')} pecah={1e9} /><Susun x={84} y={300} out={c.t2.at - 0.05} baris={[[{c: 'jangan', at: di('t', 'jangan'), z: 130, k: 'ital'}, {c: 'batasin', at: di('t', 'batasin'), z: 200, w: 880}]]} />
      <Susun x={84} y={260} baris={[[{c: '\u201csaya hanya', at: di('t2', 'saya'), z: 150, w: 760}], [{c: 'bisa di sini\u201d', at: di('t2', 'bisa'), z: 170, k: 'ital'}]]} /></Ad>
    <Ad a={COBA} b={c.u.end}><Bicara a={COBA} b={c.u.end} clip="u" t0={c.u.at} masuk="diam" cam={{cx: 780, s: 1.72}} cam2={{s: 1.52}}><Kurung a={0} kunci={0.1} pecah={COBA} /><Frasa y={1450} out={di('u', 'dicoba') - 0.05} utama={{c: 'langsung aja,', at: COBA, k: 'ital'}} z={190} /><Kedip c="dicoba aja." at={di('u', 'dicoba')} y={1470} z={210} w={860} /></Bicara></Ad>
    <Kilat at={COBA} o={0.6} d={0.14} />
    <Ad a={c.v.at} b={AKHIR + 0.42}><Bicara a={c.v.at} b={AKHIR + 0.42} clip="v" t0={c.v.at} masuk="diam" cam={{cx: 780, s: 1.5}} cam2={{s: 1.62}} behind={<Potongan src="merpati.webp" at={c.v.at} x={250} y={520} w={480} dari="kiri" pergi={[AKHIR - 0.3, -500, -900]} />}><Frasa y={1450} atas={{c: 'gak pernah ada', at: di('v', 'gak')}} utama={{c: 'ruginya.', at: di('v', 'ruginya')}} z={230} /></Bicara></Ad>

    <Ad a={AKHIR} b={DUR + 1}><Raster at={AKHIR} id="r2" y={1000}><Penuh src="start.jpg" a={AKHIR} b={DUR} fokus="50% 50%" s={[1.25, 1.04]} redup={0.3} atas={0.5} />
      <W c="semua mulai" at={AKHIR + 0.3} x={84} y={310} z={160} w={820} /><W c="dari nol." at={AKHIR + 0.45} x={84} y={510} z={230} k="ital" col={YEL} /><Selotip c="Suara Berkelas #261" at={AKHIR + 0.7} x={84} y={1540} z={76} r={-1.5} /><W c="bareng Ahmad Fuadi" at={AKHIR + 0.9} x={90} y={1640} z={58} w={620} /></Raster></Ad>
  </Kanvas>
);
const Menara: React.FC<{a: number}> = ({a}) => { const t = useT(), z = p(t, a, c.f2.end, SOFT); return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas /><div style={{position: 'absolute', left: 130, top: 480, width: 820, height: 1500}}><Bidang /></div><div style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: `scale(${mix(0.78, 0.97, z)})`}}><Potongan src="gedung.webp" at={a} x={540} y={1250} w={900} dari="bawah" d={0.8} /></div></AbsoluteFill>; };
const Nol: React.FC<{at: number}> = ({at}) => { const t = useT(), k = spr(t, at, 1.6, 6); return t < at ? null : <div style={{position: 'absolute', left: 540 - 420, top: 120, width: 840, height: 1040, borderRadius: '50%', border: `120px solid ${RED}`, boxSizing: 'border-box', transform: `scale(${k}) rotate(${(1 - k) * -40}deg)`, boxShadow: `0 0 90px ${hex(RED, 0.6)}, inset 0 0 60px ${hex(INK, 0.5)}`}} />; };
void Timbul; void LIN; void random; void WHITE;
