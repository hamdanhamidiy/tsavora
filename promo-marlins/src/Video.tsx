import React from 'react'; import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion'; import {clamp, KURVA, lajuRentang, maju, useT} from './gerak'; import {pakaiHuruf, Teks} from './teks'; import {NAVY, BIRU, useBahan} from './bahan'; import {Dunia, latar} from './Dunia'; import {T} from './waktu';
pakaiHuruf('Geist'); export const laju = lajuRentang([]);
const KIRI = 96, G = T.ganti, A = [T.dekatSoal + .3, ...G.map((x) => x + .14)], BAG: [string, string][] = [['Grammar', '15 soal'], ['Vocabulary', '15 soal'], ['Time & numbers', '10 soal'], ['Reading', '10 soal'], ['Listening', '10 soal']];
export const Video = () => { const t = useT(), ok = useBahan(), cek = useVideoConfig().id === 'Cek', z = t - T.akhir, o = clamp(z / .5), naik = (d: number) => ({opacity: clamp((z - d) / .3), transform: `translateY(${40 * (1 - maju(z, d, .7, KURVA.datang))}px)`});
  return <AbsoluteFill style={{background: latar(t), fontFamily: 'Geist'}}>{ok && !cek && <Dunia t={t} />}
    <Teks teks={'Siap menjawab?'} x={KIRI} rata="kiri" y={835} s={104} w={680} a={3.55} b={T.tutup - .05} warna="#fff" />
    <Teks teks={'60\nsoal'} x={KIRI} rata="kiri" y={500} s={210} w={700} a={T.soal + .5} b={T.dekatSoal - .05} warna={NAVY} aksen="60" warnaAksen={BIRU} baris={.95} />
    {BAG.map(([n, j], i) => { const b = i < 4 ? G[i] - .14 : T.contoh - .25; return <React.Fragment key={n}><Teks teks={n} x={150} rata="kiri" y={80} s={84} w={700} a={A[i]} b={b} warna={NAVY} jeda={.03} /><Teks teks={j} x={1770} rata="kanan" y={80} s={84} w={600} a={A[i] + .08} b={b} warna={BIRU} jeda={.03} /></React.Fragment>; })}
    <Teks teks={'10\npaket'} x={KIRI} rata="kiri" y={450} s={150} w={700} a={T.paket + .6} b={T.baris - .1} warna={NAVY} aksen="10" warnaAksen={BIRU} baris={.95} />
    <Teks teks={'Level A2–B2'} x={KIRI} rata="kiri" y={680} s={62} w={600} a={T.paket + 1.2} b={T.baris - .1} warna={BIRU} />
    <Teks teks={'Sesuai posisimu'} x={960} y={140} s={100} w={700} a={T.baris + .25} b={T.hasil - .1} warna={NAVY} aksen="posisimu" warnaAksen={BIRU} />
    <Teks teks={'Batas\nlulus 70'} x={KIRI} rata="kiri" y={540} s={112} w={700} a={T.batas} b={T.sertifikat} warna={NAVY} aksen="70" warnaAksen={BIRU} />
    {z > 0 && <AbsoluteFill style={{color: '#fff'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 118, display: 'flex', justifyContent: 'center', ...naik(0)}}><div style={{width: 176, height: 176, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile('ui/logo.png')} style={{width: 146}} /></div></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 316, textAlign: 'center', fontWeight: 700, fontSize: 158, letterSpacing: '-.045em', lineHeight: 1, ...naik(.08)}}>Marlins Test</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 486, textAlign: 'center', fontWeight: 500, fontSize: 50, letterSpacing: '-.01em', ...naik(.16)}}>dari LTE Cruise</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 330, background: 'linear-gradient(transparent, rgba(11,31,63,.8) 45%)', opacity: o}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 838, textAlign: 'center', fontWeight: 600, fontSize: 56, letterSpacing: '-.015em', ...naik(.35)}}>marlint-test-lte-eight.vercel.app</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 954, textAlign: 'center', fontWeight: 500, fontSize: 38, color: '#CFE4FF', ...naik(.45)}}>Simulasi latihan, bukan tes Marlins resmi.</div></AbsoluteFill>}
  </AbsoluteFill>; };
