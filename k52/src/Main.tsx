/** K52 "Usaha dan hasil ada jarak". Kertas terakota muda + bidang miring + hijau mint.
 *  Adegan khusus: meteran tegak dari USAHA ke HASIL yang memendek lalu memanjang puluhan tahun, kartu nilai D dan C, tiga bidang miring. */
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, staticFile} from 'remotion';
import {c, DATAR, di, G, Penuh} from './bantu';
import {Ad, campur, Dorong, DUR, hex, INK, IO, Kanvas, Kilat, LIN, mix, p, RED, shake, SOFT, spr, Susun, useT, VH, VW, W, WHITE, YEL} from './kit';
import {Bicara} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {AlasKertas, Batang, Bidang, Coret, Frasa, Kedip, Nama, Selotip} from './modern';
if (typeof document !== 'undefined') { const h = delayRender('arab'); new FontFace('AR', `url(${staticFile('fonts/arab.woff2')})`, {weight: '700'}).load().then((f) => { (document.fonts as any).add(f); continueRender(h); }); }

const TINTA = '#26100A', A1 = {cx: 745, s: 1.5}, LEBAR = {cx: 300, s: 2.1}, KERTAS = campur(RED, '#FFFFFF', 0.72);

/* ---- kertas nilai ---- */
const Nilai: React.FC<{h: string; at: number; x: number; y: number; r: number; mapel: string}> = ({h, at, x, y, r, mapel}) => {
  const t = useT(), k = spr(t, at - 0.1, 1.6, 7); if (t < at - 0.1) return null;
  return <div style={{position: 'absolute', left: x - 200, top: y - 260, width: 400, height: 520, background: '#FFFDF8', boxShadow: '0 34px 54px rgba(50,15,5,.4)', transform: `translateY(${(1 - k) * 900}px) rotate(${r + (1 - k) * 30}deg)`, padding: 34, boxSizing: 'border-box', color: TINTA, fontFamily: 'IT'}}>
    <div style={{fontWeight: 700, fontSize: 38, letterSpacing: '-.03em'}}>{mapel}</div>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{height: 7, width: `${92 - ((i * 37) % 40)}%`, background: hex(TINTA, 0.16), marginTop: 27}} />)}
    <div style={{position: 'absolute', right: 34, bottom: 6, fontWeight: 880, fontSize: 290, lineHeight: 1, color: RED, transform: `scale(${mix(2.4, 1, p(t, at, at + 0.16, IO))})`, opacity: t < at ? 0 : 1}}>{h}</div></div>;
};
/* ---- tiga mantra: nomor, tulisan Arab, latin ---- */
const Mantra: React.FC<{no: string; arab: string; at: number; y?: number; terang?: boolean}> = ({no, arab, at, y = 330, terang}) => { const t = useT(), k = p(t, at, at + 0.5), q = p(t, at + 0.05, at + 0.85, SOFT); return t < at ? null : <div style={{position: 'absolute', left: 84, right: 84, top: y, opacity: k, transform: `translateY(${(1 - k) * 60}px)`}}>
  <span style={{position: 'absolute', left: 0, top: -170, width: 110, height: 110, borderRadius: 55, background: YEL, color: TINTA, display: 'grid', placeItems: 'center', fontFamily: 'IT', fontWeight: 860, fontSize: 70}}>{no}</span>
  <div dir="rtl" style={{fontFamily: 'AR', fontWeight: 700, fontSize: arab.length > 24 ? 98 : 176, lineHeight: 1.5, textAlign: 'center', color: terang ? WHITE : TINTA, whiteSpace: 'nowrap', clipPath: `inset(-20% 0 -20% ${(1 - q) * 100}%)`, textShadow: terang ? '0 6px 40px rgba(0,0,0,.6)' : 'none'}}>{arab}</div></div>; };

/* ---- meteran usaha -> hasil (tegak, USAHA di bawah, HASIL di atas) ---- */
const Jarak: React.FC = () => {
  const t = useT(), a = c.f.at, s1 = di('g', 'split'), s2 = di('g', 'langsung'), th = di('g2', 'puluhan'), lm = di('g3', 'lama');
  const D = 640 - 380 * p(t, s1, s1 + 0.16, IO) + 580 * p(t, c.g2.at - 0.05, th + 0.1, SOFT) + 5200 * p(t, th - 0.1, c.g3.at + 0.1, SOFT) + 3600 * p(t, c.g3.at - 0.05, c.g3.end + 0.5, SOFT);
  const ikut = p(t, th - 0.25, th + 0.35, IO), dasar = 1330, atas = dasar - D, kam = mix(0, Math.max(0, 560 - atas), ikut) + Math.sin(t * 5) * 5 * ikut, h = shake(t, s1 + 0.14, 18), sk = mix(1.02, 1, p(t, a, a + 1));
  const gr = p(t, di('f', 'antara') - 0.1, di('f', 'jarak'), SOFT), n0 = Math.max(0, Math.floor((kam - 700) / 95)), T10 = Math.floor(D / 95);
  return <AbsoluteFill style={{background: KERTAS, overflow: 'hidden'}}><AlasKertas />
    <div style={{position: 'absolute', inset: 0, transform: `translate(${h.x}px,${h.y + kam}px) scale(${sk})`}}>
      <div style={{position: 'absolute', left: 452, top: mix(dasar, atas, gr), width: 176, height: D * gr, background: YEL, boxShadow: '0 20px 40px rgba(80,20,5,.28)'}} />
      {Array.from({length: 26}).map((_, i) => { const q = n0 + i + 1; if (q > T10 * gr) return null; const y = dasar - q * 95, b = q % 5 === 0; return <React.Fragment key={q}><div style={{position: 'absolute', left: 452, top: y, width: b ? 110 : 60, height: 7, background: TINTA}} />{b && t > th - 0.1 ? <div style={{position: 'absolute', left: 660, top: y - 44, fontFamily: 'IT', fontWeight: 820, fontSize: 74, letterSpacing: '-.05em', color: TINTA}}>{q * 1} th</div> : null}</React.Fragment>; })}
      <Potongan src="benih.webp" at={di('f', 'usaha') - 0.15} x={540} y={dasar + 40} w={600} dari="kiri" />
      <div style={{position: 'absolute', left: 0, top: atas - 260, opacity: t < di('f', 'hasil') - 0.15 ? 0 : 1, transform: `translateY(${(1 - p(t, di('f', 'hasil') - 0.15, di('f', 'hasil') + 0.25)) * -900}px)`}}><Img src={G('piala.webp')} style={{position: 'absolute', left: 400, top: -120, width: 260, filter: 'sepia(.7) saturate(1.9) hue-rotate(-8deg) drop-shadow(0 20px 20px rgba(0,0,0,.35))'}} /></div>
    </div>
    {t > s1 && t < s1 + 0.5 ? <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 1 - p(t, s1 + 0.12, s1 + 0.5, LIN)}}><Penuh src="petir.jpg" a={s1} b={s1 + 0.5} redup={0} /></AbsoluteFill> : null}
    {t > s2 && t < c.g2.at - 0.05 ? <Coret j="percik" at={s2} x={540} y={960} s={900} col={RED} tebal={16} d={0.2} /> : null}
  </AbsoluteFill>;
};
/* ---- tiga bidang miring ---- */
const Tiga: React.FC = () => { const t = useT(), L = [{f: 'panjatf.jpg', at: c.p1.at, o: '50% 45%'}, {f: 'tetes.jpg', at: di('p2', 'kesabaran') - 0.05, o: '50% 30%'}, {f: 'lurus.jpg', at: di('p2', 'konsistensi') - 0.05, o: '50% 60%'}];
  return <AbsoluteFill style={{background: INK}}>{L.map((q, i) => { const k = p(t, q.at, q.at + 0.4), y0 = i * 640; return <div key={i} style={{position: 'absolute', left: -20, top: y0 - 110, width: VW + 40, height: 860, clipPath: 'polygon(0 21%, 100% 4%, 100% 79%, 0 96%)', transform: `translateX(${(1 - k) * (i % 2 ? -1200 : 1200)}px)`}}><Img src={G(q.f)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: q.o, transform: `scale(${1.18 - 0.1 * p(t, q.at, c.p2.end, SOFT)})`}} /><AbsoluteFill style={{background: `linear-gradient(90deg, ${hex(INK, 0.75)}, ${hex(INK, 0.1)} 75%)`}} /></div>; })}</AbsoluteFill>; };

const AKHIR = c.q2.end + 0.35, D2 = di('d', 'memang');
export const Main: React.FC = () => (
  <Kanvas>
    <Ad a={0} b={c.a.end}><Bicara a={0} b={c.a.end} cam={A1} cam2={{s: 1.62}} pukul={di('a', 'berhasil')} behind={<Potongan src="piala.webp" at={di('a', 'berhasil') - 0.1} x={905} y={560} w={330} dari="atas" r={8} />}>
      <Susun x={84} y={230} out={di('a', 'bersungguh-sungguh') - 0.1} baris={[[{c: 'apakah selalu ada', at: 0, z: 100, w: 600, d: 0.14}], [{c: 'jaminan', at: di('a', 'jaminan'), z: 210, w: 860, tag: true}], [{c: 'atau garansi', at: di('a', 'atau'), z: 150, k: 'ital'}]]} />
      <Kedip c="bersungguh-sungguh" at={di('a', 'bersungguh-sungguh')} y={1390} z={130} w={760} /><Kedip c="akan berhasil?" at={di('a', 'akan')} y={1550} z={160} k="ital" /></Bicara></Ad>
    <Ad a={c.b.at} b={c.b.end + 0.62}><Bicara a={c.b.at} b={c.b.end + 0.62} clip="b" t0={c.b.at} cam={{cx: 745, s: 1.85}} cam2={{s: 1.75}}>
      <Frasa y={1420} out={di('b', 'enggak') - 0.06} atas={{c: 'pengalaman', at: di('b', 'pengalaman')}} utama={{c: 'hidup kita', at: di('b', 'hidup'), k: 'ital'}} /><Frasa y={1420} utama={{c: 'enggak', at: di('b', 'enggak')}} bawah={{c: 'ternyata.', at: di('b', 'ternyata'), k: 'ital'}} z={230} />
      <Nama nama="Ahmad Fuadi" jabatan="Penulis Negeri 5 Menara" at={c.b.at + 0.1} y={205} /></Bicara></Ad>

    <Ad a={c.c.at} b={c.c.end}><Batang at={c.c.at} warna={YEL}><AlasKertas /><div style={{position: 'absolute', left: 120, top: 640, width: 840, height: 800}}><Bidang /></div>
      <Potongan src="ujian.webp" at={c.c.at + 0.1} x={540} y={1150} w={820} dari="bawah" d={0.6} />
      <W c="kita udah" at={di('c', 'kita')} x={84} y={230} z={96} w={620} col={TINTA} style={DATAR} /><W c="sungguh-sungguh" at={di('c', 'sungguh-sungguh')} x={84} y={370} z={110} w={860} col={TINTA} style={DATAR} /><W c="semester ini" at={di('c', 'semester')} x={VW - 90} y={490} z={120} k="ital" al="r" col={RED} style={DATAR} />
      <Nilai h="D" mapel="Nilai" at={di('c', 'd')} x={205} y={1215} r={-8} /><Nilai h="C" mapel="Nilai" at={di('c', 'c')} x={885} y={1170} r={7} />
      <Selotip c="masih dapat D," at={di('c', 'masih')} out={di('c', 'dapat', 2) - 0.06} x={90} y={1545} z={134} r={-2} /><Selotip c="dapat C gitu ya." at={di('c', 'dapat', 2)} x={90} y={1545} z={130} r={2} /></Batang></Ad>

    <Ad a={c.d.at} b={c.d2.end}><Ad a={c.d.at} b={c.d2.at}><Bicara a={c.d.at} b={c.d.end} cam={A1} cam2={{s: 1.58}}><Susun al="c" y={205} baris={[[{c: 'karena', at: di('d', 'karena'), z: 96, w: 600}, {c: 'ternyata', at: di('d', 'ternyata'), z: 150, k: 'ital'}], [{c: 'memang gak', at: D2, z: 150, w: 840}], [{c: 'di sana.', at: di('d', 'disana'), z: 130, k: 'ital'}]]} /></Bicara></Ad>
      <Ad a={c.d2.at} b={c.d2.end}><Bicara a={c.d2.at} b={c.d2.end} masuk="diam" cam={{cx: 745, s: 1.8}} cam2={{s: 1.86}}><Frasa y={1450} atas={{c: 'gak berdiri', at: di('d2', 'gak')}} utama={{c: 'sendiri', at: di('d2', 'sendiri')}} z={220} /></Bicara></Ad></Ad>
    <Ad a={c.e.at} b={c.e2.end + 0.4}><Dorong at={c.m1.at} sisi="keluar" id="d1"><Ad a={c.e.at} b={c.e2.at}><Bicara a={c.e.at} b={c.e.end} cam={A1} cam2={{s: 1.56}}><Susun al="c" y={270} baris={[[{c: 'makanya di', at: di('e', 'makanya'), z: 110, w: 600}], [{c: 'Gontor itu', at: di('e', 'gontor'), z: 184, w: 860}]]} /></Bicara></Ad>
      <Ad a={c.e2.at} b={c.e2.end + 0.4}><Bicara a={c.e2.at} b={c.e2.end + 0.4} clip="e2" t0={c.e2.at} masuk="diam" cam={{cx: 745, s: 1.72}} cam2={{s: 1.8}}><Kedip c="ada namanya" at={di('e2', 'ada')} y={1450} z={180} k="ital" /></Bicara></Ad></Dorong></Ad>

    {/* tiga mantra */}
    <Ad a={c.m1.at} b={c.m1.end}><Dorong at={c.m1.at} sisi="masuk" id="d2"><AlasKertas /><div style={{position: 'absolute', left: 120, top: 760, width: 840, height: 760}}><Bidang /></div><Potongan src="panjat.webp" at={c.m1.at + 0.05} x={560} y={1200} w={900} dari="bawah" d={0.5} />
      <W c="pertama itu" at={di('m1', 'pertama')} x={230} y={236} z={100} k="ital" col={TINTA} style={DATAR} /><Mantra no="1" arab="مَنْ جَدَّ وَجَدَ" at={di('m1', 'pertama')} y={320} /><Selotip c="man jadda wajada" at={di('m1', 'man')} x={80} y={1560} z={124} r={-2} /></Dorong></Ad>
    <Ad a={c.m2.at} b={c.m2.end}><Bicara a={c.m2.at} b={c.m2.end} cam={A1} cam2={{s: 1.42}} behind={<Potongan src="pasir.webp" at={di('m2', 'man') - 0.3} x={190} y={900} w={330} dari="kiri" r={-6} />}>
      <W c="yang kedua baitnya" at={di('m2', 'yang')} x={230} y={236} z={92} k="ital" /><Mantra no="2" arab="مَنْ صَبَرَ ظَفِرَ" at={di('m2', 'kedua')} y={320} terang /><Selotip c="man shabara zhafira" at={di('m2', 'man')} x={80} y={1540} z={116} r={-2} /></Bicara></Ad>
    <Ad a={c.m3.at} b={c.m3.end}><Bicara a={c.m3.at} b={c.m3.end} masuk="diam" cam={{cx: 745, s: 1.6}} cam2={{s: 1.68}}><Susun al="c" y={250} baris={[[{c: 'siapa yang', at: di('m3', 'siapa'), z: 100, w: 600}, {c: 'bersabar', at: di('m3', 'bersabar'), z: 160, k: 'ital'}], [{c: 'dia yang', at: di('m3', 'dia'), z: 100, w: 600}, {c: 'beruntung', at: di('m3', 'beruntung'), z: 170, w: 860}]]} /></Bicara></Ad>

    {/* jarak */}
    <Ad a={c.f.at} b={c.g3.end}><Jarak />
      <Ad a={c.f.at} b={c.g.at}><Selotip c="hasil" at={di('f', 'hasil')} x={690} y={560} z={130} r={3} bg={TINTA} col={WHITE} /><Selotip c="usaha" at={di('f', 'usaha')} x={80} y={1560} z={150} r={-3} bg={TINTA} col={WHITE} /><W c="ternyata antara" at={di('f', 'ternyata')} x={84} y={236} z={92} w={620} col={TINTA} style={DATAR} /><W c="ada jarak." at={di('f', 'ada')} x={VW - 60} y={1000} z={92} k="ital" al="r" col={RED} style={DATAR} w={700} /></Ad>
      <Ad a={c.g.at} b={c.g2.at}><W c="jaraknya bisa" at={di('g', 'jaraknya')} x={84} y={270} z={110} w={620} col={TINTA} style={DATAR} /><W c="split second" at={di('g', 'split')} x={84} y={440} z={180} k="ital" col={RED} style={DATAR} /><Selotip c="langsung berhasil," at={di('g', 'langsung')} x={80} y={1570} z={130} r={-2} bg={TINTA} col={WHITE} /></Ad>
      <Ad a={c.g2.at} b={c.g3.at}><Selotip c="bisa puluhan tahun," at={di('g2', 'bisa')} x={70} y={1545} z={126} r={-2} bg={TINTA} col={WHITE} /></Ad><Ad a={c.g3.at} b={c.g3.end}><Selotip c="bisa lama sekali." at={di('g3', 'bisa')} x={70} y={1545} z={134} r={2} bg={RED} col={WHITE} /></Ad></Ad>
    <Kilat at={di('g', 'split')} o={0.8} d={0.12} />
    <Ad a={c.h.at} b={c.h.end}><Bicara a={c.h.at} b={c.h.end} cam={{cx: 745, s: 1.4}} cam2={{s: 1.48}} pukul={di('h', 'sabar')}><Susun al="c" y={205} baris={[[{c: 'jarak itu', at: di('h', 'jarak'), z: 116, k: 'ital'}, {c: 'isinya', at: di('h', 'isinya'), z: 98, w: 600}], [{c: 'sabar.', at: di('h', 'sabar'), z: 190, w: 880, tag: true}]]} /></Bicara></Ad>
    <Ad a={c.j.at} b={c.j.end + 0.62}><Bicara a={c.j.at} b={c.j.end + 0.62} clip="j" t0={c.j.at} cam={{cx: 745, s: 1.7}} cam2={{s: 1.58}}><Frasa y={1440} out={di('j', 'ternyata') - 0.06} atas={{c: 'dan gak', at: di('j', 'dan')}} utama={{c: 'berhenti di sana', at: di('j', 'berhenti')}} /><Frasa y={1440} atas={{c: 'ternyata, ada yang', at: di('j', 'ternyata')}} utama={{c: 'ketiga.', at: di('j', 'ketiga'), k: 'ital'}} z={220} /></Bicara></Ad>

    <Ad a={c.k.at} b={c.k.end}><Batang at={c.k.at} warna={YEL}><AlasKertas /><KartuFoto src="lurus.jpg" at={c.k.at} x={540} y={1090} w={820} h={880} r={-2} redup={0.05} fokus="50% 70%" />
      <W c="ketiga" at={c.k.at + 0.1} x={230} y={236} z={100} k="ital" col={TINTA} style={DATAR} /><Mantra no="3" arab="مَنْ سَارَ عَلَى الدَّرْبِ وَصَلَ" at={c.k.at + 0.05} y={330} /><Selotip c="man sara 'alad darbi" at={di('k', 'man')} x={70} y={1440} z={104} r={-2} /><Selotip c="washala" at={di('k', 'washala')} x={300} y={1580} z={130} r={-2} bg={TINTA} col={WHITE} /></Batang></Ad>
    <Ad a={c.l.at} b={c.l2.at}><Penuh src="jalan.jpg" a={c.l.at} b={c.l2.at + 0.2} fokus="78% 50%" s={[1.05, 1.3]} redup={0.35} filter="contrast(1.1) sepia(.18)" /><Kedip c="artinya" at={di('l', 'artinya')} y={300} z={130} w={700} warna={RED} akhir={TINTA} /><Kedip c="siapa yang berjalan" at={di('l1', 'siapa')} y={1350} z={124} w={740} /><Kedip c="di jalannya" at={di('l1', 'di')} y={1520} z={180} k="ital" /></Ad>
    <Ad a={c.l2.at} b={c.n.end}><Ujung /><Ad a={c.l2.at} b={c.n.at}><Kedip c="akan sampai" at={di('l2', 'akan')} y={330} z={150} k="ital" warna={RED} akhir={TINTA} /><Selotip c="di ujung jalan." at={di('l3', 'di')} x={90} y={1545} z={140} r={-2} /></Ad>
      <Ad a={c.n.at} b={c.n.end}><Selotip c="gak belok-belok" at={di('n', 'gak')} x={90} y={1400} z={116} r={-2} bg={TINTA} col={WHITE} /><Selotip c="nyampe kan." at={di('n', 'nyampe')} x={180} y={1560} z={150} r={-2} /></Ad></Ad>

    <Ad a={c.n2.at} b={c.o.end}><Ad a={c.n2.at} b={c.o.at}><Bicara a={c.n2.at} b={c.n2.end} cam={LEBAR} cam2={{s: 2.2}}><Susun x={84} y={330} baris={[[{c: 'gak tau', at: di('n2', 'gak'), z: 120, w: 620}], [{c: 'berapa lama', at: di('n2', 'berapa'), z: 160, k: 'ital'}], [{c: 'tapi nyampe.', at: di('n2', 'tapi'), z: 180, w: 860, tag: true}]]} /></Bicara></Ad>
      <Ad a={c.o.at} b={c.o.end}><Bicara a={c.o.at} b={c.o.end} masuk="diam" cam={{cx: 300, s: 2.4}} cam2={{s: 2.2}}><Susun x={84} y={290} out={di('o', 'kombinasi', 2) - 0.08} baris={[[{c: 'jadi', at: di('o', 'jadi'), z: 96, w: 600}, {c: 'kombinasi itu', at: di('o', 'kombinasi'), z: 140, w: 760}], [{c: 'menurut saya', at: di('o', 'menurut'), z: 130, k: 'ital'}]]} /><Susun x={84} y={290} baris={[[{c: 'kombinasi yang', at: di('o', 'kombinasi', 2), z: 130, w: 700}], [{c: 'lethal ya.', at: di('o', 'lethal'), z: 230, w: 880, tag: true}]]} /></Bicara></Ad></Ad>

    <Ad a={c.p1.at} b={c.p2.end}><Tiga /><W c="kesungguhan," at={di('p1', 'kesungguhan')} x={70} y={500} z={134} w={820} /><W c="kesabaran," at={di('p2', 'kesabaran')} x={70} y={1030} z={170} k="ital" /><W c="konsistensi." at={di('p2', 'konsistensi')} x={70} y={1600} z={160} w={820} col={YEL} /></Ad>
    <Ad a={c.q1.at} b={AKHIR + 0.5}><Bicara a={c.q1.at} b={c.q1.end} clip="q1" t0={c.q1.at} masuk="diam" cam={{cx: 745, s: 1.6}} />
      <Ad a={c.q2.at} b={AKHIR + 0.5}><Bicara a={c.q2.at} b={AKHIR + 0.5} clip="q2" t0={c.q2.at} masuk="diam" cam={{cx: 745, s: 1.6}} cam2={{s: 1.72}} /></Ad>
      <Selotip c="sungguh" at={di('q1', 'sungguh')} x={90} y={235} z={130} r={-3} bg={RED} col={WHITE} /><Selotip c="sabar" at={di('q2', 'sabar')} x={660} y={390} z={130} r={3} /><Selotip c="konsisten." at={di('q2', 'konsisten')} x={170} y={1500} z={180} r={-2} bg={WHITE} /></Ad>

    <Ad a={AKHIR} b={DUR + 1}><Batang at={AKHIR} warna={YEL}><AlasKertas /><KartuFoto src="pohonf.jpg" at={AKHIR + 0.15} x={540} y={1020} w={860} h={800} r={-3} redup={0} fokus="50% 82%" /><Potongan src="benih.webp" at={AKHIR + 0.4} x={300} y={1330} w={520} dari="kiri" />
      <W c="usaha dan hasil" at={AKHIR + 0.3} x={84} y={310} z={120} w={840} col={TINTA} style={DATAR} /><W c="ada jaraknya." at={AKHIR + 0.45} x={84} y={480} z={164} k="ital" col={RED} style={DATAR} />
      <Selotip c="Suara Berkelas #261" at={AKHIR + 0.7} x={300} y={1545} z={74} r={-1.5} /><W c="bareng Ahmad Fuadi" at={AKHIR + 0.9} x={VW - 90} y={1640} z={58} w={620} al="r" col={TINTA} style={DATAR} /></Batang></Ad>
  </Kanvas>
);
/* ---- jalan lurus: garis tengahnya menyala sampai ke cakrawala, lalu bendera tertancap di ujungnya ---- */
const Ujung: React.FC = () => { const t = useT(), a = c.l2.at, k = p(t, a, c.n.end, SOFT), g = p(t, a + 0.1, di('l3', 'ujung') + 0.2, SOFT), b = spr(t, di('l3', 'ujung') + 0.05, 1.6, 7);
  return <AbsoluteFill style={{overflow: 'hidden', background: INK}}><div style={{position: 'absolute', inset: 0, transformOrigin: '50% 43%', transform: `scale(${mix(1.05, 1.42, k)})`}}><Img src={G('lurus.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', filter: 'saturate(1.15) contrast(1.05)'}} />
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}><path d={`M${mix(470, 536, 0)} 1920 L${mix(470, 537, g)} ${mix(1920, 820, g)} L${mix(610, 543, g)} ${mix(1920, 820, g)} L610 1920Z`} fill={YEL} opacity={0.92} />{b > 0.01 ? <g transform={`translate(540 820) scale(${b})`}><path d="M0 0V-190" stroke={TINTA} strokeWidth={9} strokeLinecap="round" /><path d={`M4 -188 Q50 -${200 + Math.sin(t * 9) * 9} 118 -170 Q60 -${150 - Math.sin(t * 9) * 9} 118 -112 Q50 -100 4 -118Z`} fill={RED} /></g> : null}</svg></div></AbsoluteFill>; };
