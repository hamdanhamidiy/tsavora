import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Ad, Cahaya, CLIPS, Dorong, GRN, Grid, hex, IN, INK, Kanvas, Kilat, Leak, LIN, mix, OUT, p, RED, shake, SOFT, spr, Susun, useT, Vig, VW, W, WHITE, YEL} from './kit';
import {Bicara, Chat, Penutup} from './adegan';

const c = Object.fromEntries(CLIPS.map((k) => [k.id, k]));
/** detik video mentah -> detik video jadi (dimajukan 0,04 dtk supaya teks terasa pas) */
const K = (raw: number) => { const q = CLIPS.find((k) => raw >= k.in - 0.03 && raw < k.out); if (!q) throw new Error(`${raw} di luar potongan`); return Math.max(0, q.at + raw - q.in - 0.04); };
const END = CLIPS[CLIPS.length - 1].end;

/** "iya" yang bermunculan di dinding belakang: semua hal diiyakan */
const Iya: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  return <>{Array.from({length: 26}).map((_, i) => {
    const s = at + 0.12 + i * 0.022, x = 30 + (i % 5) * 225 + random(`x${i}`) * 70, y = 790 + Math.floor(i / 5) * 165 + random(`y${i}`) * 50, k = spr(t, s, 2, 9);
    return t < s ? null : <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: 'IS', fontStyle: 'italic', fontSize: 74 + random(`z${i}`) * 46, color: YEL, opacity: 0.34 * Math.min(1, k), transform: `scale(${k}) rotate(${(random(`r${i}`) - 0.5) * 24}deg)`}}>iya</div>;
  })}</>;
};

/** Dua baterai: yang dikasih penuh, yang diharapkan kembali ternyata kosong. Ilustrasi, bukan data. */
const Baterai: React.FC<{a: number; penuh: number; harap: number; kosong: number}> = ({a, penuh, harap, kosong}) => {
  const t = useT(), i = p(t, a, a + 0.55), k1 = p(t, penuh - 0.25, penuh + 0.45, SOFT), k2 = p(t, harap - 0.35, harap + 0.4, SOFT), j = p(t, kosong, kosong + 0.42, IN), sk = shake(t, kosong + 0.36, 15);
  const kedip = t > kosong + 0.42 ? 0.45 + 0.55 * Math.abs(Math.sin((t - kosong) * 9)) : 1, w = 330, h = 620, top = 720;
  const Sel: React.FC<{x: number; isi: number; warna: string; hantu?: boolean; label: string; r: number}> = ({x, isi, warna, hantu, label, r}) => (
    <div style={{position: 'absolute', left: x, top: top + (1 - i) * 260, width: w, height: h, opacity: i, transform: `rotate(${r}deg)`}}>
      <div style={{position: 'absolute', left: w / 2 - 62, top: -44, width: 124, height: 52, borderRadius: '20px 20px 0 0', background: 'linear-gradient(90deg,#4b4d4b,#a9aaa4 40%,#5a5c59)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 62, background: 'linear-gradient(90deg, rgba(255,255,255,.13), rgba(255,255,255,.03) 32%, rgba(0,0,0,.35) 72%, rgba(255,255,255,.10))', boxShadow: `inset 0 0 0 7px rgba(247,246,241,.42), 0 50px 90px rgba(0,0,0,.6), 0 0 ${120 * isi}px ${hex(warna, 0.45)}`}} />
      <div style={{position: 'absolute', left: 24, right: 24, bottom: 24, height: (h - 48) * isi, borderRadius: 42, background: hantu ? `repeating-linear-gradient(-45deg, ${hex(warna, 0.6)} 0 22px, ${hex(warna, 0.26)} 22px 44px)` : `linear-gradient(90deg, ${warna}, #fff3d8 30%, ${warna} 62%, ${hex(warna, 0.72)})`, boxShadow: `0 0 60px ${hex(warna, 0.55)}`, opacity: hantu ? kedip : 1}} />
      <div style={{position: 'absolute', left: 48, top: 46, width: 26, height: h - 120, borderRadius: 14, background: 'linear-gradient(180deg, rgba(255,255,255,.5), rgba(255,255,255,.06))'}} />
      <div style={{position: 'absolute', left: -60, right: -60, top: h + 34, textAlign: 'center', fontFamily: 'IT', fontWeight: 560, fontSize: 56, letterSpacing: '-.05em', color: WHITE}}>{label}</div>
    </div>);
  return (
    <AbsoluteFill style={{background: INK}}>
      <Cahaya x={32} y={54} r={760} col="#8A6430" kuat={0.75} o={0.35 + 0.65 * k1} /><Cahaya x={72} y={54} r={760} col={j > 0.4 ? RED : '#3B5F50'} kuat={0.7} o={0.3 + 0.6 * Math.max(k2 * (1 - j), j)} /><Grid c="#C9B48A" o={0.07} />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${sk.x}px,${sk.y}px) scale(${mix(0.96, 1.03, p(t, a, kosong + 0.8, LIN))})`}}>
        <Sel x={140} isi={mix(0.05, 1, k1)} warna={YEL} label="yang aku kasih" r={-4} />
        <Sel x={VW - 140 - w} isi={mix(mix(0.03, 1, k2), 0.07, j)} warna={j > 0.5 ? RED : GRN} hantu label="yang kembali" r={4} />
      </div><Vig o={0.7} b={0.3} />
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => (
  <Kanvas>
    {/* kait */}
    <Ad a={0} b={c.h3.end}>
      <Bicara a={0} b={c.h3.end} masuk="diam" cam={{cx: 330, s: 1.7}} cam2={{s: 2.0, cx: 345}} pukul={K(41.13)}>
        <Susun y={390} out={c.h3.at - 0.1} baris={[[{c: 'enggak', at: 0, z: 236, glow: true}], [{c: 'semua', at: K(36.75), z: 176}, {c: 'orang', at: K(37.03), z: 176}], [{c: 'punya', at: K(38.27), z: 170, k: 'ital'}]]} />
        <Susun y={400} baris={[[{c: 'keinginan', at: K(39.79), z: 206, k: 'ital'}], [{c: 'untuk', at: K(40.51), z: 104, w: 600}, {c: 'membantu', at: K(40.69), z: 150}], [{c: 'kamu.', at: K(41.13), z: 290, w: 840, glow: true}]]} />
      </Bicara>
    </Ad>

    {/* semua diiyakan */}
    <Ad a={c.b1.at} b={c.b1.end}>
      <Bicara a={c.b1.at} b={c.b1.end} cam={{cx: 830, s: 1.5}} pukul={K(18.95)}
        behind={<><Iya at={K(18.95)} /><W c="iyain" at={K(18.95)} x={VW / 2} y={690} z={400} w={860} al="c" glow bebas /></>}>
        <Susun y={270} baris={[[{c: 'dari', at: K(17.17), z: 96, w: 600}, {c: 'kecil', at: K(17.41), z: 150, k: 'ital'}], [{c: 'semua hal', at: K(17.87), z: 130}, {c: 'aku', at: K(18.69), z: 130}]]} />
      </Bicara>
    </Ad>
    <Ad a={c.b2.at} b={c.b2.end}>
      <Bicara a={c.b2.at} b={c.b2.end} masuk="diam" cam={{cx: 850, s: 2.05}} gelap={0.95}>
        <Susun al="c" y={1330} baris={[[{c: 'dengan', at: K(20.11), z: 110, w: 600}], [{c: 'harapan', at: K(20.39), z: 230, k: 'ital'}]]} />
      </Bicara>
    </Ad>
    <Ad a={c.b3.at} b={c.b3.end}>
      <Bicara a={c.b3.at} b={c.b3.end} masuk="diam" cam={{cx: 830, s: 1.55}}>
        <Susun y={330} baris={[[{c: 'suatu saat', at: K(22.05), z: 150}], [{c: 'nanti', at: K(22.51), z: 220, k: 'ital'}]]} />
      </Bicara>
    </Ad>
    <Ad a={c.b4.at} b={c.b4.end}>
      <Bicara a={c.b4.at} b={c.b4.end} masuk="diam" cam={{cx: 850, s: 2.05}} gelap={0.95}>
        <Susun al="c" y={1290} baris={[[{c: 'itu akan', at: K(23.57), z: 104, w: 600}], [{c: 'berbalik', at: K(23.91), z: 236, glow: true}], [{c: 'ke aku', at: K(24.28), z: 150, k: 'ital'}]]} />
      </Bicara>
    </Ad>

    {/* tolong-menolong */}
    <Ad a={c.c.at} b={c.c.end}>
      <Bicara a={c.c.at} b={c.c.end} masuk="diam" cam={{cx: 830, s: 1.55}}>
        <Susun y={300} out={K(26.72)} baris={[[{c: 'aku mau', at: K(25.64), z: 110, w: 600}, {c: 'nolong', at: K(26.0), z: 170, k: 'ital'}], [{c: 'orang lain,', at: K(26.28), z: 176}]]} />
        <Susun y={300} baris={[[{c: 'orang lain', at: K(26.92), z: 130}], [{c: 'akan', at: K(27.16), z: 104, w: 600}, {c: 'nolong', at: K(27.34), z: 170, k: 'ital'}, {c: 'aku.', at: K(27.64), z: 176, glow: true}]]} />
      </Bicara>
    </Ad>

    {/* baterai */}
    <Ad a={c.d.at} b={c.e1.end}>
      <Baterai a={c.d.at} penuh={K(30.2)} harap={K(31.75)} kosong={K(32.6)} />
      <Susun y={290} out={K(30.85)} baris={[[{c: 'aku', at: K(29.5), z: 110, w: 600}, {c: 'berusaha', at: K(29.72), z: 170, k: 'ital'}], [{c: '100%', at: K(30.13), z: 270, w: 840, glow: true}]]} />
      <Susun y={290} out={K(32.33)} baris={[[{c: 'kembalinya', at: K(31.02), z: 170, k: 'ital'}], [{c: 'juga akan', at: K(31.38), z: 104, w: 600}, {c: '100%', at: K(31.7), z: 230, w: 840}]]} />
      <W c="enggak bisa." at={K(32.6)} x={VW / 2} y={470} z={166} al="c" w={840} col={RED} glow />
    </Ad>
    <Ad a={c.e2.at} b={c.e2.end}>
      <Bicara a={c.e2.at} b={c.e2.end} masuk="diam" cam={{cx: 335, s: 1.8}} filter="grayscale(1) contrast(1.08)">
        <Susun y={410} rapat={0.99} baris={[[{c: 'enggak semua orang', at: K(34.05), z: 130}], [{c: 'berpikir', at: K(34.68), z: 250, k: 'ital'}], [{c: 'seperti itu.', at: K(35.06), z: 150}]]} />
      </Bicara>
    </Ad>

    {/* belajar bilang enggak */}
    <Ad a={c.f.at} b={c.j.at + 0.38}><Dorong at={c.j.at} sisi="keluar" id="d1">
      <Bicara a={c.f.at} b={c.j.at} t0={c.f.at} clip="f" cam={{cx: 830, s: 1.5}} pukul={K(47.36)}
        behind={<W c="enggak" at={K(47.36)} x={VW / 2} y={700} z={284} w={860} al="c" glow bebas />}>
        <Susun y={236} baris={[[{c: 'seiring', at: K(45.08), z: 84, w: 560}, {c: 'berjalannya waktu', at: K(45.38), z: 84, w: 560}], [{c: 'aku jadi', at: K(46.08), z: 100, w: 640}, {c: 'belajar', at: K(46.4), z: 150, k: 'ital'}], [{c: 'untuk bilang', at: K(46.8), z: 110}]]} />
      </Bicara>
    </Dorong></Ad>

    {/* host */}
    <Ad a={c.j.at} b={c.j.end}><Dorong at={c.j.at} sisi="masuk" id="d2">
      <Bicara a={c.j.at} b={c.j.end} masuk="diam" cam={{cx: 1110, s: 1.5}}>
        <Susun y={300} out={K(66.43)} baris={[[{c: 'jangan', at: K(65.81), z: 190, k: 'ital'}], [{c: 'pakai POV', at: K(66.01), z: 160}]]} />
        <Susun y={270} baris={[[{c: 'kalau kita', at: K(66.63), z: 92, w: 600}, {c: 'baik', at: K(67.03), z: 150, k: 'ital'}, {c: 'ke orang,', at: K(67.2), z: 92, w: 600}], [{c: 'orang itu', at: K(67.6), z: 92, w: 600}, {c: 'baik', at: K(68.03), z: 150, k: 'ital'}, {c: 'ke kita,', at: K(68.17), z: 92, w: 600}]]} />
      </Bicara>
    </Dorong></Ad>
    <Ad a={c.k.at} b={c.k.end}>
      <Bicara a={c.k.at} b={c.k.end} masuk="diam" floor cam={{cx: 960, cy: 470, s: 0.6}} cam2={{s: 0.66}} gelap={0.2}>
        <Susun al="c" y={330} baris={[[{c: 'tapi kita baik', at: K(69.0), z: 130}, {c: 'ke orang', at: K(69.49), z: 130}], [{c: 'karena kita', at: K(69.87), z: 96, w: 600}, {c: 'emang', at: K(70.27), z: 130, k: 'ital'}], [{c: 'orang baik.', at: K(70.43), z: 220, w: 840, glow: true}]]} />
      </Bicara>
    </Ad>

    {/* kalau enggak nyaman, bilang */}
    <Ad a={c.g1.at} b={c.g1.end}>
      <Bicara a={c.g1.at} b={c.g1.end} masuk="diam" cam={{cx: 330, s: 1.7}} cam2={{s: 1.85}}>
        <Susun y={325} rapat={0.96} baris={[[{c: 'kalau ternyata', at: K(73.1), z: 104, w: 600}], [{c: 'kamu merasa', at: K(73.78), z: 140}], [{c: 'enggak nyaman,', at: K(74.28), z: 176, k: 'ital'}], [{c: 'ya udah,', at: K(74.65), z: 120, w: 640}, {c: 'bilang.', at: K(74.92), z: 190, glow: true}]]} />
      </Bicara>
    </Ad>
    <Ad a={c.g2.at} b={K(77.27)}>
      <Bicara a={c.g2.at} b={K(77.27)} masuk="diam" cam={{cx: 820, s: 1.55}}>
        <Susun y={290} rapat={1.14} baris={[[{c: 'jangan kayak', at: K(75.48), z: 120}], [{c: '“aduh, enggak nyaman', at: K(76.24), z: 150, k: 'ital'}]]} />
      </Bicara>
    </Ad>
    <Ad a={K(77.27)} b={K(79.45)}>
      <Chat a={K(77.27) - 0.15} b={K(79.45) + 0.45} nama="Teman" status="online" latar={['#5A4A30', '#0E0B08']} redup={0.4}
        pesan={[{k: 'dia', t: 'Bisa bantuin aku lagi?', h: '21.40', at: K(77.27) - 0.6}, {k: 'me', t: 'Ya udah deh, aku bantu', h: '21.41', at: K(77.82)}]}>
        <Susun y={205} out={K(78.18)} baris={[[{c: 'tapi ya udah,', at: K(77.3), z: 110, w: 620}], [{c: 'tolongin aja,', at: K(77.74), z: 170, k: 'ital'}]]} />
        <Susun y={205} baris={[[{c: 'siapa tahu nanti', at: K(78.32), z: 110, w: 620}], [{c: 'dia nolongin aku.”', at: K(78.82), z: 160, k: 'ital'}]]} />
      </Chat>
    </Ad>
    <Ad a={K(79.45)} b={K(80.98)}>
      <Bicara a={K(79.45)} b={K(80.98)} cam={{cx: 830, s: 1.55}} pukul={K(79.9)}>
        <Susun y={350} baris={[[{c: 'enggak bisa,', at: K(79.85), z: 210, w: 840}], [{c: 'guys.', at: K(80.3), z: 190, k: 'ital'}]]} />
      </Bicara>
    </Ad>
    <Ad a={K(80.98)} b={END}>
      <Bicara a={K(80.98)} b={END} masuk="diam" cam={{cx: 840, s: 2.05}} cam2={{s: 2.2}} gelap={0.95}>
        <Susun al="c" y={1330} baris={[[{c: 'enggak akan', at: K(81.02), z: 140}], [{c: 'bisa.', at: K(81.4), z: 290, w: 840, glow: true}]]} />
      </Bicara>
    </Ad>
    <Ad a={END} b={END + 9}><Penutup a={END} miring="berani bilang" tebal="enggak." sub="Suara Berkelas #264 · Freya JKT48" /></Ad>

    <Kilat at={K(32.6) + 0.36} o={0.3} />
    <Leak n="warm" at={c.b1.at} /><Leak n="warm" at={c.g1.at} flip />
  </Kanvas>
);
void OUT;
