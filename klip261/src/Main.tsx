/** Klip #261: "definisi orang besar". Kertas kraft + hijau zamrud + selotip limau.
 *  Adegan khusus: takhta (kursi, uang, raja) yang roboh, peta perjalanan bukit-jembatan-gang, papan tulis alif-ba. */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {Ad, Cahaya, CLIPS, Dorong, DUR, hex, HOST, IN, INK, IO, Kanvas, LIN, mix, p, RED, shake, SOFT, Susun, T, useT, VH, VW, W, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {AlasKertas, Bidang, Bingkai, Coret, Frasa, Kedip, Kolase, Nama, Raster, Selotip, Timbul} from './modern';

const c = Object.fromEntries(CLIPS.map((k) => [k.id, k]));
/** saat sebuah kata diucapkan DI DALAM klip tertentu */
const di = (id: string, kata: string, ke = 1): number => { for (let n = 1, m = 0; ; n++) { const w = T(kata, n); if (w >= c[id].at - 0.06 && ++m === ke) return Math.max(w, c[id].at); } };
const TINTA = '#17130C', GELAP = {textShadow: 'none'} as React.CSSProperties;
const AF = {cx: 745, s: 1.5}, SAMPING = {cx: 300, s: 2.1};

/* ---- 1. takhta: tiga hal yang dikira "besar" ditumpuk, lalu lembarannya roboh saat "tapi" ---- */
const Takhta: React.FC<{a: number; kaya: number; kuasa: number; roboh: number}> = ({a, kaya, kuasa, roboh}) => {
  const t = useT(), f = p(t, roboh, roboh + 0.72, IN), k1 = shake(t, a + 0.36, 10), k2 = shake(t, kuasa + 0.34, 13), g = t > kuasa ? Math.sin((t - kuasa) * 9) * 0.9 : 0;
  return <AbsoluteFill style={{transformOrigin: '0% 100%', transform: `translate(${k1.x + k2.x - f * 260}px,${k1.y + k2.y + f * 700}px) rotate(${f * -74}deg)`, boxShadow: '0 0 90px rgba(0,0,0,.8)'}}>
    <div style={{position: 'absolute', inset: -46}}><AlasKertas /></div>
    <div style={{position: 'absolute', left: 150, top: 640, width: 780, height: 860, transform: `rotate(${mix(5, -3, p(t, a, a + 0.6))}deg) scale(${mix(0.6, 1, p(t, a, a + 0.5))})`}}><Bidang /></div>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 90%', transform: `rotate(${g}deg) scale(${mix(1.06, 1, p(t, a, roboh, SOFT))})`}}>
      <Potongan src="uang.webp" at={kaya} x={560} y={945} w={850} r={-6} dari="kanan" />
      <Potongan src="kursi.webp" at={a} x={540} y={1330} w={800} dari="atas" d={0.42} />
      <Potongan src="raja.webp" at={kuasa} x={540} y={1030} w={205} dari="atas" d={0.4} />
    </div>
  </AbsoluteFill>;
};
const Judul: React.FC<{kecil?: {c: string; at: number}; c: string; at: number; ekor: string; ekorAt: number; out: number}> = ({kecil, c: kata, at, ekor, ekorAt, out}) => <>
  {kecil ? <W c={kecil.c} at={kecil.at} out={out} od={0.08} x={90} y={160} z={76} w={620} col={TINTA} style={GELAP} /> : null}
  <W c={kata} at={at} out={out} od={0.08} x={84} y={340} z={kata.length > 8 ? 168 : 190} w={860} col={TINTA} style={GELAP} />
  <W c={ekor} at={ekorAt} out={out} od={0.08} x={VW - 90} y={450} z={100} k="ital" al="r" col={RED} style={GELAP} />
</>;

/* ---- 2. peta perjalanan: kamera menyusuri garis putus-putus dari satu tempat terlupakan ke tempat berikutnya ---- */
const HALTE = [[540, 930], [1720, 1360], [2860, 800]];
const JALUR = (u: number): [number, number] => { const i = Math.min(1, Math.floor(u)), q = u - i, [x0, y0] = HALTE[i], [x1, y1] = HALTE[i + 1], mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + (i ? 520 : -560), r = 1 - q; return [r * r * x0 + 2 * r * q * mx + q * q * x1, r * r * y0 + 2 * r * q * my + q * q * y1]; };
const Peta: React.FC<{a: number; b: number; ke2: number; ke3: number}> = ({a, b, ke2, ke3}) => {
  const t = useT(), u = p(t, ke2 - 0.34, ke2 + 0.3, IO) + p(t, ke3 - 0.34, ke3 + 0.3, IO), [px, py] = JALUR(u), i = Math.min(1, Math.floor(u)), cx = mix(HALTE[i][0], HALTE[i + 1][0], u - i), cy = mix(HALTE[i][1], HALTE[i + 1][1], u - i) + 30;
  const s = 1 - 0.2 * Math.sin(Math.min(1, u - Math.floor(u)) * Math.PI) + 0.03 * p(t, a, b, LIN);
  const titik = Array.from({length: 61}).map((_, n) => [(n / 60) * 2, ...JALUR((n / 60) * 2)]);
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas />
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${VW / 2}px,${VH / 2}px) rotate(${Math.sin(t * 0.9) * 0.8}deg) scale(${s}) translate(${-cx}px,${-cy}px)`}}>
      {/* garis kontur seperti peta */}
      <svg style={{position: 'absolute', left: -700, top: -900, width: 4900, height: 4200, overflow: 'visible'}} fill="none" stroke={hex('#5A3F1C', 0.2)} strokeWidth={4}>{HALTE.flatMap(([hx, hy], h) => [0, 1, 2, 3, 4].map((q) => { const R = 620 + q * 105, N = 40; return <path key={`${h}${q}`} d={'M' + Array.from({length: N + 1}).map((_, m) => { const w = ((m % N) / N) * 6.283, r = R * (1 + 0.09 * Math.sin(w * 3 + h * 2) + 0.05 * Math.sin(w * 5 + h)); return `${(hx + 700 + Math.cos(w) * r).toFixed(0)} ${(hy + 900 + Math.sin(w) * r * 1.05).toFixed(0)}`; }).join('L')} />; }))}</svg>
      {titik.map(([q, x, y], n) => q > u + 0.01 && n ? <div key={n} style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, background: hex('#5A3F1C', 0.35)}} /> : <div key={n} style={{position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 14, background: RED}} />)}
      <div style={{position: 'absolute', left: px - 34, top: py - 34, width: 68, height: 68, borderRadius: 34, background: YEL, boxShadow: `0 0 0 14px ${RED}, 0 18px 30px rgba(0,0,0,.4)`}} />
      <KartuFoto src="bukit.jpg" at={a - 0.1} x={HALTE[0][0]} y={HALTE[0][1]} w={800} h={980} r={-3} redup={0.12} />
      <KartuFoto src="jembatan.jpg" at={ke2 - 0.28} x={HALTE[1][0]} y={HALTE[1][1]} w={780} h={980} r={3} redup={0} dari={-1} fokus="50% 45%" />
      <KartuFoto src="gang.jpg" at={ke3 - 0.28} x={HALTE[2][0]} y={HALTE[2][1]} w={800} h={980} r={-2} redup={0.1} fokus="50% 80%" />
    </div>
  </AbsoluteFill>;
};

/* ---- 3. papan tulis: tangan menulis alif lalu ba, dari kanan ke kiri ---- */
type Pt = [number, number];
const ALIF: Pt[] = [[800, 740], [786, 900], [800, 1080], [790, 1270]], BA: Pt[] = [[650, 1000], [672, 1190], [150, 1190], [180, 975]], TITIK: Pt = [412, 1290];
const bez = (q: Pt[], u: number): Pt => { const r = 1 - u, f = (i: 0 | 1) => r * r * r * q[0][i] + 3 * r * r * u * q[1][i] + 3 * r * u * u * q[2][i] + u * u * u * q[3][i]; return [f(0), f(1)]; };
const kurva = (q: Pt[], u: number) => 'M' + Array.from({length: 31}).map((_, i) => bez(q, (i / 30) * u).map((v) => v.toFixed(1)).join(' ')).join('L');
const Papan: React.FC<{a: number; satu: number; dua: number}> = ({a, satu, dua}) => {
  const t = useT(), u1 = p(t, satu, satu + 0.4, SOFT), u2 = p(t, dua, dua + 0.42, SOFT), tk = p(t, dua + 0.54, dua + 0.6, LIN), ti: Pt = [1000, 1420];
  const pin = (q: Pt, w: Pt, k: number): Pt => [mix(q[0], w[0], k), mix(q[1], w[1], k)];
  const tip: Pt = t < satu ? pin(ti, ALIF[0], p(t, a, satu, IO)) : t < satu + 0.4 ? bez(ALIF, u1) : t < dua ? pin(ALIF[3], BA[0], p(t, dua - 0.34, dua, IO)) : t < dua + 0.42 ? bez(BA, u2) : t < dua + 0.62 ? pin(BA[3], TITIK, p(t, dua + 0.42, dua + 0.54, IO)) : pin(TITIK, [760, 1500], p(t, dua + 0.64, dua + 1.1, SOFT));
  const L = {fill: 'none', stroke: '#F6F3E7', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <AbsoluteFill style={{background: '#12392C', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${mix(1.02, 1.09, p(t, a, dua + 1.2, SOFT))})`}}>
      <Img src={`${HOST}/gambar/papan.jpg`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.5) brightness(1.05)', opacity: 0.8, mixBlendMode: 'overlay'}} />
      <AbsoluteFill style={{background: 'radial-gradient(75% 60% at 45% 50%, rgba(255,255,255,.12), rgba(0,0,0,.45) 100%)'}} />
      <svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}>
        <filter id="kapur" filterUnits="userSpaceOnUse" x={0} y={0} width={VW} height={VH}><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={4} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={9} result="d" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -5.5 4.1" result="m" /><feComposite in="d" in2="m" operator="in" /></filter>
        <g filter="url(#kapur)">{u1 > 0 ? <path d={kurva(ALIF, u1)} {...L} strokeWidth={50} /> : null}{u2 > 0 ? <path d={kurva(BA, u2)} {...L} strokeWidth={50} /> : null}{tk > 0 ? <circle cx={TITIK[0]} cy={TITIK[1]} r={34 * tk} fill="#F6F3E7" /> : null}
        </g></svg>
    </AbsoluteFill>
    <Img src={`${HOST}/gambar/kapur.webp`} style={{position: 'absolute', left: tip[0] - 22, top: tip[1] - 60, width: 1260, filter: 'drop-shadow(-14px 26px 20px rgba(0,0,0,.45))', transformOrigin: '2% 6%', transform: `rotate(${Math.sin(t * 17) * 0.8}deg)`}} />
  </AbsoluteFill>;
};

/* ---- label harga di belakang pembicara ---- */
const LabelHarga: React.FC<{at: number; coret: number}> = ({at, coret}) => {
  const t = useT(), k = p(t, at, at + 0.45), a = (1 - k) * -40 + Math.sin((t - at) * 5) * 5 * Math.exp(-(t - at) * 1.2);
  return t < at ? null : <div style={{position: 'absolute', left: 90, top: 60, width: 900, transformOrigin: '92% 40%', transform: `translateY(${(1 - k) * -700}px) rotate(${a}deg)`}}>
    <Img src={`${HOST}/gambar/label.webp`} style={{width: 900, filter: 'drop-shadow(0 24px 24px rgba(0,0,0,.45))'}} />
    <div style={{position: 'absolute', left: 170, top: 92, fontFamily: 'IT', fontWeight: 860, fontSize: 210, letterSpacing: '-.05em', color: '#221A10', transform: 'rotate(14deg)'}}>Rp</div>
    <Coret j="silang" at={coret} x={370} y={240} s={340} col={YEL} tebal={36} d={0.3} />
  </div>;
};

const AKHIR = c.e.end + 0.5;
const kata = {
  sini: c.k2.at, didik: di('k3', 'didik'), jadi: di('k3', 'menjadi'), dia: di('b1', 'dia'), roboh: di('t', 'tapi'), gelap: di('p3', 'yang'), ajar: di('h1', 'mengajarkan'), denganI: di('h2', 'dengan'),
};

export const Main: React.FC = () => (
  <Kanvas>
    {/* pembuka: pertanyaannya langsung */}
    <Ad a={0} b={c.q.end}><Bicara a={0} b={c.q.end} cam={{cx: 745, s: 1.5}} cam2={{s: 1.42}} behind={<W c="besar?" at={di('q', 'besar')} x={VW / 2} al="c" y={682} z={318} w={880} col={YEL} bebas d={0.2} />}>
      <Susun al="c" y={205} baris={[[{c: 'apa', at: 0, z: 96, w: 600, d: 0.12}, {c: 'definisi', at: di('q', 'definisi'), z: 150, k: 'ital', d: 0.2}], [{c: 'orang', at: di('q', 'orang'), z: 130, d: 0.2}]]} /></Bicara></Ad>

    <Ad a={c.k1.at} b={c.k2.at + 0.42}><Bicara a={c.k1.at} b={c.k1.end + 0.42} clip="k1" t0={c.k1.at} cam={{cx: 745, s: 1.95}} cam2={{s: 2.02}}>
      <Frasa y={1420} atas={{c: 'kiai saya', at: di('k1', 'kiai')}} utama={{c: 'bilang gini,', at: di('k1', 'bilang'), k: 'ital'}} /></Bicara></Ad>

    <Ad a={c.k2.at} b={kata.jadi}><Raster at={c.k2.at} id="r1" y={1300}><Kolase a={c.k2.at} b={kata.jadi} atas={{c: 'kalian di sini', at: di('k2', 'kalian')}} judul={{c: 'didik', at: kata.didik}}
      tengah={<Potongan src="santri.webp" at={c.k2.at + 0.12} x={540} y={1330} w={1010} dari="bawah" />}><Kedip c="akan kami" at={di('k3', 'akan')} y={400} z={76} w={620} warna={RED} akhir={TINTA} /></Kolase></Raster></Ad>

    <Ad a={kata.jadi} b={c.k3.end}><Bicara a={kata.jadi} b={c.k3.end} cam={{cx: 745, s: 1.42}} cam2={{s: 1.5}}>
      <Susun al="c" y={260} baris={[[{c: 'menjadi', at: kata.jadi, z: 100, k: 'ital'}], [{c: 'orang besar.', at: di('k3', 'orang'), z: 176, w: 840, tag: true}]]} /></Bicara></Ad>

    <Ad a={c.s.at} b={c.s.end}><Bicara a={c.s.at} b={c.s.end} cam={{cx: 700, s: 1.45}} cam2={{s: 1.5}} behind={<Potongan src="sukses.webp" at={di('s', 'mungkin')} x={175} y={1040} w={430} dari="kiri" r={-4} />}>
      <Susun x={96} y={225} baris={[[{c: 'orang besar', at: di('s', 'orang'), z: 150}], [{c: 'kira-kira', at: di('s', 'kira-kira'), z: 88, w: 600}, {c: 'mungkin', at: di('s', 'mungkin'), z: 104, k: 'ital'}]]} />
      <Selotip c="orang sukses ya." at={di('s', 'orang', 2)} x={70} y={545} z={96} r={-3} />
      <Nama nama="Ahmad Fuadi" jabatan="Penulis Negeri 5 Menara" at={c.s.at + 0.1} y={1530} /></Bicara></Ad>

    {/* bukan jabatan, kekayaan, kekuasaan */}
    <Ad a={c.b1.at} b={kata.dia}><Bicara a={c.b1.at} b={kata.dia} cam={SAMPING} cam2={{s: 2.2}}>
      <Susun x={90} y={330} baris={[[{c: 'orang besar itu', at: di('b1', 'orang'), z: 130}], [{c: 'bukan', at: di('b1', 'bukan'), z: 190, tag: true, w: 860}, {c: 'berarti', at: di('b1', 'berarti'), z: 140, k: 'ital'}]]} /></Bicara></Ad>

    {/* tapi: lembaran takhta roboh dan pembicaranya ada di baliknya */}
    <Ad a={c.t.at} b={c.t.end}><Bicara a={c.t.at} b={c.t.end} masuk="diam" cam={{cx: 300, s: 2.0}} cam2={{s: 2.12}} pukul={di('t', 'mau')}>
      <Susun x={90} y={250} baris={[[{c: 'tapi', at: kata.roboh + 0.1, z: 84, w: 600}, {c: 'orang besar', at: di('t', 'orang'), z: 140}], [{c: 'itu adalah orang', at: di('t', 'itu'), z: 92, w: 600}], [{c: 'yang', at: di('t', 'yang'), z: 110, k: 'ital'}, {c: 'mau', at: di('t', 'mau'), z: 210, w: 880, tag: true}]]} /></Bicara></Ad>
    <Ad a={kata.dia} b={kata.roboh + 0.74}><Takhta a={kata.dia} kaya={di('b2', 'kekayaan')} kuasa={di('b3', 'kekuasaan')} roboh={kata.roboh} />
      <Judul kecil={{c: 'dia punya', at: kata.dia + 0.05}} c="jabatan" at={di('b1', 'jabatan')} ekor="yang besar." ekorAt={di('b1', 'yang')} out={c.b2.at - 0.08} />
      <Judul c="kekayaan" at={di('b2', 'kekayaan')} ekor="yang besar," ekorAt={di('b2', 'yang')} out={c.b3.at - 0.08} />
      <Judul c="kekuasaan" at={di('b3', 'kekuasaan')} ekor="yang besar," ekorAt={di('b3', 'yang')} out={kata.roboh - 0.08} /></Ad>

    {/* perjalanan ke tempat yang tidak dilihat orang */}
    <Ad a={c.p1.at} b={kata.gelap}><Peta a={c.p1.at} b={kata.gelap} ke2={c.p2.at} ke3={c.p3.at} />
      <Kedip c="datang ke balik" at={di('p1', 'datang')} out={c.p2.at - 0.2} y={290} z={112} k="ital" warna={RED} akhir={TINTA} /><Selotip c="sebuah bukit," at={di('p1', 'sebuah')} out={c.p2.at - 0.2} x={150} y={1560} z={118} r={-2} />
      <Kedip c="ke bawah" at={di('p2', 'ke')} out={c.p3.at - 0.2} y={290} z={124} k="ital" warna={RED} akhir={TINTA} /><Selotip c="sebuah jembatan," at={di('p2', 'sebuah')} out={c.p3.at - 0.2} x={110} y={1560} z={108} r={2} />
      <Kedip c="ke tempat" at={di('p3', 'ke')} y={290} z={124} k="ital" warna={RED} akhir={TINTA} /><Selotip c="gang-gang" at={di('p3', 'gang-gang')} x={200} y={1560} z={130} r={-2} /></Ad>
    <Ad a={kata.gelap} b={c.p3.end}><Bicara a={kata.gelap} b={c.p3.end} masuk="diam" cam={{cx: 300, s: 2.3}} cam2={{s: 2.2}} filter="grayscale(1) brightness(1.02) contrast(1.12)" />
      <Susun x={90} y={330} baris={[[{c: 'yang gak', at: kata.gelap, z: 100, w: 600}], [{c: 'dilihat', at: di('p3', 'dilihat'), z: 200, k: 'ital'}], [{c: 'orang.', at: di('p3', 'orang'), z: 150}]]} /></Ad>

    {/* satu huruf, dua huruf */}
    <Ad a={c.h1.at} b={kata.ajar + 0.38}><Dorong at={kata.ajar} sisi="keluar" id="d1"><Bicara a={c.h1.at} b={kata.ajar + 0.38} cam={AF} cam2={{s: 1.56}}>
      <Susun al="c" y={300} baris={[[{c: 'datang', at: di('h1', 'datang'), z: 170}], [{c: 'ke sana,', at: di('h1', 'ke'), z: 170, k: 'ital'}]]} /></Bicara></Dorong></Ad>
    <Ad a={kata.ajar} b={kata.denganI}><Dorong at={kata.ajar} sisi="masuk" id="d2"><Papan a={kata.ajar} satu={di('h1', 'satu')} dua={di('h2', 'dua')} />
      <Kedip c="mengajarkan" at={kata.ajar + 0.08} y={300} z={104} k="ital" /><W c="satu huruf," at={di('h1', 'satu')} out={c.h2.at - 0.06} od={0.08} x={VW / 2} al="c" y={490} z={176} w={860} /><W c="dua huruf" at={di('h2', 'dua')} x={VW / 2} al="c" y={490} z={176} w={860} col={YEL} /></Dorong></Ad>
    <Ad a={kata.denganI} b={c.h2.end}><Bingkai a={kata.denganI} b={c.h2.end + 0.4} mulai={kata.denganI + 0.05} akhir={0.8} bg="#C9A67A" isi={<Img src={`${HOST}/gambar/kelas.jpg`} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%'}} />}>
      <W c="dengan" at={kata.denganI} x={150} y={1385} z={120} k="ital" /><Selotip c="ikhlas." at={di('h2', 'ikhlas')} x={320} y={1640} z={190} r={-3} /></Bingkai></Ad>

    {/* definisi berbalik: kursi jadi tunas */}
    <Ad a={c.d.at} b={c.d.end}><Bicara a={c.d.at} b={c.d.end} cam={AF} cam2={{s: 1.56}} behind={<KartuFoto src="kursif.jpg" src2="tunas.jpg" at={c.d.at - 0.1} x={540} y={490} w={800} h={740} r={-3} redup={0.1} putar={di('d', 'tiba-tiba') + 0.15} fokus="50% 62%" />}>
      <Frasa y={1470} atas={{c: 'definisinya', at: di('d', 'definisinya')}} utama={{c: 'tiba-tiba', at: di('d', 'tiba-tiba'), k: 'ital'}} bawah={{c: 'berubah.', at: di('d', 'berubah'), pil: true}} /></Bicara></Ad>
    <Ad a={c.o.at} b={c.o.end}><Bicara a={c.o.at} b={c.o.end} cam={{cx: 745, s: 2.1}} cam2={{s: 2.25}}>
      <Frasa y={1420} atas={{c: 'oh,', at: di('o', 'oh')}} utama={{c: 'ternyata', at: di('o', 'ternyata')}} /></Bicara></Ad>
    <Ad a={c.m1.at} b={c.m2.at + 0.42}><Bicara a={c.m1.at} b={c.m1.end + 0.42} clip="m1" t0={c.m1.at} cam={AF} cam2={{s: 1.6}}>
      <Susun al="c" y={215} baris={[[{c: 'menjadi', at: di('m1', 'menjadi'), z: 92, w: 600}], [{c: 'orang besar', at: di('m1', 'orang'), z: 170, w: 840}], [{c: 'itu adalah', at: di('m1', 'itu'), z: 124, k: 'ital'}]]} /></Bicara></Ad>
    <Ad a={c.m2.at} b={c.m2.end}><Raster at={c.m2.at} id="r2" y={1000}><Kolase a={c.m2.at} b={c.m2.end} bentuk="lingkaran" atas={{c: 'memberikan', at: di('m2', 'memberikan')}} tengah={<><Potongan src="hadiah.webp" at={c.m2.at + 0.1} x={540} y={930} w={1200} dari="kiri" /></>}
      label={[{c: 'apa yang', at: di('m2', 'apa'), x: 90, y: 1440, z: 100, bg: TINTA, col: WHITE}, {c: 'dia punya.', at: di('m2', 'dia'), x: 230, y: 1610, z: 160}]} /></Raster></Ad>

    {/* tanpa transaksi */}
    <Ad a={c.l1.at} b={c.l1.end}><Bicara a={c.l1.at} b={c.l1.end} cam={AF} cam2={{s: 1.58}}><Susun al="c" y={330} baris={[[{c: 'sebisa', at: di('l1', 'sebisa'), z: 210, k: 'ital'}, {c: 'dia', at: di('l1', 'dia'), z: 190, w: 840}]]} /></Bicara></Ad>
    <Ad a={c.l2.at} b={c.l3.end}><Ad a={c.l2.at} b={c.l2.end}><Bicara a={c.l2.at} b={c.l2.end} cam={{cx: 745, s: 1.75}} cam2={{s: 1.5}} behind={<LabelHarga at={di('l2', 'landasan')} coret={1e9} />}>
        <Frasa y={1470} atas={{c: 'dengan', at: di('l2', 'dengan')}} utama={{c: 'landasan', at: di('l2', 'landasan')}} /></Bicara></Ad>
      <Ad a={c.l3.at} b={c.l3.end}><Bicara a={c.l3.at} b={c.l3.end} masuk="diam" cam={AF} cam2={{s: 1.55}} pukul={di('l3', 'transaksi')} behind={<LabelHarga at={di('l2', 'landasan')} coret={di('l3', 'transaksi')} />}>
        <Frasa y={1470} atas={{c: 'tidak ada', at: di('l3', 'tidak')}} utama={{c: 'transaksi.', at: di('l3', 'transaksi'), k: 'ital'}} /></Bicara></Ad></Ad>
    <Ad a={c.i.at} b={c.i.end}><Bicara a={c.i.at} b={c.i.end} cam={{cx: 745, s: 1.6}} cam2={{s: 1.5}}><Susun al="c" y={210} baris={[[{c: 'memberikan', at: di('i', 'memberikan'), z: 120}], [{c: 'dengan', at: di('i', 'dengan'), z: 110, k: 'ital'}, {c: 'ikhlas.', at: di('i', 'ikhlas'), z: 180, w: 860, tag: true}]]} /></Bicara></Ad>

    {/* uangnya terbang */}
    <Ad a={c.j1.at} b={c.j2.end}><Bicara a={c.j1.at} b={c.j2.end} cam={{cx: 745, s: 1.78}} cam2={{s: 1.5}} behind={<>{[[170, 420, 470, -20, 0], [900, 330, 520, 24, 0.08], [540, 250, 560, 4, 0.16], [120, 860, 380, 38, 0.24]].map(([x, y, w, r, d], n) => <Potongan key={n} src="uang.webp" at={di('j1', 'gak') + d} x={x} y={y} w={w} r={r} dari="atas" pergi={[di('j2', 'transaction') - 0.05 + d * 0.8, n % 2 ? 1300 : -1300, -700]} />)}</>}>
      <Frasa y={1470} atas={{c: 'jadi gak ada', at: di('j1', 'jadi')}} utama={{c: 'monetary', at: di('j2', 'monetary'), k: 'ital'}} bawah={{c: 'transaction ya,', at: di('j2', 'transaction')}} /></Bicara></Ad>

    {/* hanya kepada yang di atas */}
    <Ad a={c.a1.at} b={c.a2.at + 0.38}><Dorong at={c.a2.at} arah="atas" sisi="keluar" id="d3"><Bicara a={c.a1.at} b={c.a1.end + 0.38} clip="a1" t0={c.a1.at} cam={AF} cam2={{s: 1.56}}><W c="yang ada" at={di('a1', 'yang')} x={VW / 2} al="c" y={400} z={190} k="ital" /></Bicara></Dorong></Ad>
    <Ad a={c.a2.at} b={c.a2.end}><Dorong at={c.a2.at} arah="atas" sisi="masuk" id="d4"><AlasKertas jenis="gelap" /><Cahaya x={50} y={-4} r={1500} col={RED} kuat={0.95} o={1} /><Cahaya x={50} y={-2} r={900} col={YEL} kuat={0.5} o={0.75} />
      <Kedip c="kepada yang" at={di('a2', 'kepada')} y={360} z={110} k="ital" /><Timbul c="di atas" at={di('a2', 'di')} y={640} z={300} w={880} />
      <Potongan src="langit.webp" at={c.a2.at + 0.1} x={540} y={1440} w={960} dari="bawah" d={0.8} /><Selotip c="saja." at={di('a2', 'saja')} x={360} y={1520} z={150} r={-3} /></Dorong></Ad>

    <Ad a={c.e.at} b={AKHIR + 0.42}><Bicara a={c.e.at} b={AKHIR + 0.42} masuk="diam" clip="e" t0={c.e.at} cam={{cx: 960, cy: 560, s: 0.6}} cam2={{s: 0.66}} floor>
      <Susun al="c" y={270} rapat={1.04} baris={[[{c: 'nah, itulah', at: di('e', 'nah'), z: 96, w: 600}], [{c: 'definisi', at: di('e', 'definisi'), z: 170, k: 'ital'}], [{c: 'ikhlas.', at: di('e', 'ikhlas'), z: 220, w: 880, tag: true}]]} /></Bicara></Ad>
    <Ad a={AKHIR} b={DUR + 1}><Raster at={AKHIR} id="r3" y={1200}><AlasKertas /><div style={{position: 'absolute', left: 330, top: 820, width: 900, height: 760}}><Bidang /></div>
      <Potongan src="tunasp.webp" at={AKHIR + 0.1} x={600} y={1180} w={1000} dari="kanan" />
      <W c="definisi" at={AKHIR + 0.3} x={84} y={400} z={130} k="ital" col={RED} style={GELAP} /><W c="orang besar." at={AKHIR + 0.45} x={82} y={560} z={146} w={880} col={TINTA} style={GELAP} />
      <Selotip c="Suara Berkelas #261" at={AKHIR + 0.7} x={84} y={740} z={72} r={-1.5} /><W c="bareng Ahmad Fuadi" at={AKHIR + 0.9} x={90} y={1690} z={64} w={640} col={TINTA} style={GELAP} /></Raster></Ad>
  </Kanvas>
);
void INK;
