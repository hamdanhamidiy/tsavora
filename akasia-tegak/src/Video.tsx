import React from 'react'; import {AbsoluteFill} from 'remotion';
import {acak, clamp, gepeng, H, KURVA, maju, mix, pegas, useT, W} from './gerak'; import {lebarTeks, pakaiHuruf, Teks} from './teks'; import {Butir, Cahaya} from './latar';
import B from './bentuk.json';
pakaiHuruf('Outfit');
// Satu berkas untuk mendatar dan tegak. Matahari terbit -> hari terang -> bukit -> celahnya tumbuh jadi pohon akasia.
const T = '#2A170D', MALAM = '#160B06', KRIM = '#F6E9D7', O = '#E9772A', MADU = '#F4BE80', DATAR = W > H, X = W / 2;
export const laju = () => 0;
const FAJAR = 1, BUKIT = 1.5, GIGIT = 2, POHON = 2.5, NAMA = 3.2;
const S0 = DATAR ? 2.35 : 2.5, S1 = DATAR ? 1.55 : 2.05, Y0 = DATAR ? 540 : 860, Y1 = DATAR ? 540 : 800, [mx, my, mr] = B.matahari, UFUK = DATAR ? 800 : 1240;
const UK = DATAR ? 206 : 128, lebar = lebarTeks('Tsavora', 206, 700, undefined, -.025), GAP = 78, kiri = (W - (300 * S1 + GAP + lebar)) / 2;
export const Video = () => { const t = useT(), pin = pegas(t - NAMA, 120, 17), sc = mix(S0, S1, pin) * (1 + .012 * clamp((t - 4) / 1.5)), cx = mix(X, DATAR ? kiri + 150 * S1 : X, pin), cy = mix(Y0, Y1, pin);
  const id = Math.round(t * 1e4); const lyr = (x: number, y: number): [number, number] => [cx + (x - 256) * sc, cy + (y - 256) * sc];
  // matahari: terbit (0-1), naik sedikit, lalu melompat ke pojok bukit (1,62-2)
  const terbit = KURVA.angka(clamp((t + .12) / 1.1)), [ax, ay] = lyr(mx, my), ps = maju(t, 1.6, .4, KURVA.kamera), sy0 = mix(UFUK + 190, Y0 - (DATAR ? 60 : 80), terbit) - 26 * Math.sin(clamp((t - 1) / .6) * Math.PI), z = t - GIGIT;
  const R0 = DATAR ? 150 : 190, r = mix(R0, mr * sc, ps), sx = mix(X, ax, ps), sy = mix(sy0, ay, ps) - (DATAR ? 150 : 210) * Math.sin(ps * Math.PI), [gx, gy] = gepeng(z, .2);
  const siang = maju(t, FAJAR, .36, KURVA.kamera), jari = siang * Math.hypot(W, H) * 1.02, kena = z < 0 ? 0 : Math.exp(-z * 7) * Math.sin(z * 24);
  const lahir = pegas(t - BUKIT, 125, 13), garis = mix(432, 200, maju(t, POHON, .5, KURVA.kamera)), zp = t - POHON - .34, buka = zp < 0 ? 0 : Math.exp(-zp * 5.5) * Math.sin(zp * 17), selesai = t > POHON + .35;
  // letak matahari di ruang logo, supaya gigitannya mengikuti
  const lx = 256 + (sx - cx) / sc, ly = 256 + (sy - cy) / sc, gr = (r / sc) * (B.gigit / mr) * clamp(ps * 1.6);
  const geser = [[-3, -9], [-11, 5], [11, 5]];
  return <AbsoluteFill style={{background: MALAM, overflow: 'hidden'}}>
    {siang < 1 && <><Cahaya x={X} y={UFUK} r={W * .75} ry={H * .42} warna={O} k={.12 + .5 * terbit} /><Cahaya x={sx} y={sy} r={R0 * 3.4} warna="#FF9A4A" k={.5 * terbit} />
      {Array.from({length: 26}, (_, i) => { const k = (1 - maju(t, .35, .5)) * clamp(t / .1) * (.35 + .65 * acak(i + 50)); return <div key={i} style={{position: 'absolute', left: acak(i) * W, top: acak(i + 90) * UFUK * .8, width: 5, height: 5, borderRadius: 9, background: KRIM, opacity: k}} />; })}</>}
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><mask id={`g${id}`} maskUnits="userSpaceOnUse" x="-600" y="-900" width="1900" height="2400"><rect x="-600" y="-900" width="1900" height="2400" fill="#fff" />{ps > 0 && <circle cx={lx} cy={ly} r={gr} fill="#000" />}</mask><clipPath id={`u${id}`}><rect x="60" y="60" width="400" height={Math.max(0, garis - 60)} /></clipPath></defs>
      {siang < 1 && <rect x={0} y={UFUK} width={W} height={H - UFUK} fill="#0C0603"  />}
      {siang < 1 && <rect x={X - W * .5 * terbit} y={UFUK - 2} width={W * terbit} height={4} fill={O} opacity={.9} />}
      {siang > 0 && <circle cx={sx} cy={sy0} r={jari} fill={KRIM} />}
      {[0, .1, .2].map((d) => { const p = KURVA.mundur(clamp((t - FAJAR - d) / .9)); return p > 0 && p < 1 && <circle key={d} cx={X} cy={sy0} r={R0 + p * 760} fill="none" stroke={MADU} strokeWidth={mix(40, 0, p)} opacity={.8 * (1 - p)} />; })}
      {lahir > .01 && <g transform={`translate(${cx - 14 * kena} ${cy + 16 * kena}) rotate(${2.4 * kena}) scale(${sc}) translate(-256 -256)`}><g mask={selesai ? undefined : `url(#g${id})`}><g transform={`translate(256 ${mix(470, 256, clamp(lahir, 0, 1.2))}) scale(${mix(.5, 1, lahir)} ${lahir}) translate(-256 -256)`}>
        {t < POHON ? <path d={B.kotak} fill={T} /> : <>{B.keping.map((d, i) => <path key={i} d={d} fill={T} transform={`translate(${geser[i][0] * buka} ${geser[i][1] * buka})`} />)}{!selesai && <path d={B.kotak} fill={T} clipPath={`url(#u${id})`} />}</>}
      </g></g></g>}
      <g clipPath={t < .9 ? `url(#a${id})` : undefined}><ellipse cx={sx} cy={sy} rx={r * gx} ry={r * gy} fill={O} /></g><clipPath id={`a${id}`}><rect x={0} y={0} width={W} height={UFUK} /></clipPath>
      {z > 0 && z < .5 && Array.from({length: 9}, (_, i) => { const a = (-150 + i * 22.5) * Math.PI / 180, p = KURVA.mundur(clamp(z / .45)), a0 = r + 26 + p * 90, L = 44 * (1 - p); return <path key={i} d={`M${ax + Math.cos(a) * a0} ${ay + Math.sin(a) * a0}l${Math.cos(a) * L} ${Math.sin(a) * L}`} stroke={O} strokeWidth={12} strokeLinecap="round" opacity={L > 2 ? 1 : 0} />; })}
    </svg>
    {DATAR ? <><Teks teks="Tsavora" x={kiri + 300 * S1 + GAP} rata="kiri" y={Y1 - 98} s={UK} w={700} ls={-.025} warna={T} a={NAMA + .1} masuk="balik" jeda={.03} /><Teks teks="Studio" x={kiri + 300 * S1 + GAP} rata="kiri" y={Y1 + 98} s={UK} w={700} ls={-.025} warna={T} a={NAMA + .22} masuk="balik" jeda={.03} /></>
      : <Teks teks="Tsavora Studio" y={1270} s={UK} w={700} ls={-.025} warna={T} a={NAMA + .1} masuk="balik" jeda={.025} maks={W * .92} />}
    <Butir k={.05} /></AbsoluteFill>; };
