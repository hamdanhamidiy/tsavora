import React from 'react'; import {AbsoluteFill} from 'remotion';
import {clamp, gepeng, H, K, KURVA, lajuRentang, maju, mix, pegas, per, useT, W} from './gerak'; import {pakaiHuruf, Teks} from './teks';
pakaiHuruf('Outfit');
const BG = '#121317', KUNING = '#FFD04A', C = ['#FF7A59', '#6BE3C1', '#7FA8FF', '#FF8FC4', '#FFD04A'], GELAP = ['#C94D30', '#37AF8E', '#4B76D6', '#D85C95', '#D6A41F'];
const X = [164, 150, 170, 154, 164], KIRI = [-120, 78, -90, 96, -60], HENTAK = K(3), S = 2.3;   // satuan logo, lihat logo/final.mjs
export const laju = lajuRentang([[.02, .26, 30]]);
/** Leher memantul setelah kepala mendarat: makin ke atas makin jauh, lalu bergoyang pelan. */
const pantulan = (t: number, k: number) => { const z = t - HENTAK; return z < 0 ? {dx: 0, dy: 0} : {dy: 17 * k * Math.exp(-z * 6) * Math.sin(z * 21), dx: 7 * k * k * Math.exp(-z * 3.4) * Math.sin(z * 13) + 2.4 * k * k * clamp((z - .6) / .8) * Math.sin((z - .6) * 2.6)}; };
const Logo = () => { const t = useT();
  const cam = maju(t, .85, .6, KURVA.kamera), sk = S * mix(1.32, 1, cam) * (1 + .018 * clamp((t - 1.5) / 2.5)), cx = mix(236, 235, cam), cy = mix(325, 248.5, cam), sy0 = mix(H / 2, 790, cam);
  const ph = mix(480, 262, maju(t, .4, .46, KURVA.halus)), z = t - HENTAK;
  // playhead -> kepala
  const m = pegas(t - .94, 210, 20), jatuh = clamp((t - HENTAK + .26) / .26), naik = maju(t, .94, .3, KURVA.datang);
  const hw = mix(7, 212, m), hh = mix(306, 88, m), hx = mix(ph + 3.5, 270, m), hy = z < 0 ? mix(mix(332, 96, naik), 150, jatuh * jatuh) : 150, p0 = pantulan(t, 1), [gx, gy] = gepeng(z, .16), muncul = clamp((t - .3) / .1);
  const tanduk = (x: number, a: number) => { const p = per(t - a, 'ikon'); return p <= 0 ? null : <g><path d={`M${x} 118V${118 - 48 * p}`} stroke={KUNING} strokeWidth={17} /><circle cx={x} cy={118 - 52 * p} r={15 * Math.min(1.1, p)} fill={KUNING} /></g>; };
  const kuping = per(t - 1.62, 'kenyal'), kedip = 1 - .92 * Math.max(0, 1 - Math.abs(t - 2.95) / .07), mata = per(t - 1.78, 'ikon') * kedip, kibas = z > 1 ? 16 * Math.exp(-(t - 3.05) * 5) * Math.sin(clamp(t - 3.05, 0, 9) * 26) : 0;
  return <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(${W / 2} ${sy0}) scale(${sk}) translate(${-cx} ${-cy})`}>
    {X.map((x, i) => { const y = 204 + i * 50, masuk = maju(t, i * .035, .34, KURVA.datang), arah = i % 2 ? -1 : 1, geser = (1 - masuk) * 700 * arah, ciut = pegas(t - .84 - i * .035, 230, 19), {dx, dy} = pantulan(t, (5 - i) / 5.5), l = mix(KIRI[i], x, ciut) + geser, r = Math.max(x + 112, Math.min(560, ph + 3)) + geser, w = Math.max(20, r - l);
      return <g key={i} transform={`translate(${dx} ${dy})`}><rect x={l} y={y} width={w} height={42} rx={14} fill={C[i]} />
        <svg x={l + 8} y={y} width={Math.max(1, w - 16)} height={42} style={{overflow: 'hidden'}} opacity={1 - clamp((t - .84) / .16)}>{Array.from({length: 62}, (_, k) => { const h = 6 + 20 * Math.abs(Math.sin(k * 1.7 + i * 2) * Math.cos(k * .43 + i)); return <rect key={k} x={KIRI[i] + 14 + k * 11 + geser - l - 8} y={21 - h / 2} width={5} height={h} rx={2.5} fill={GELAP[i]} />; })}</svg></g>; })}
    {t > .3 && <g transform={`translate(${p0.dx} ${p0.dy})`}><g transform={`translate(270 194) scale(${gx} ${gy}) translate(-270 -194)`}>
      {kuping > 0 && <g transform={`translate(172 148) rotate(${18 + (1 - kuping) * -70 + kibas}) scale(${Math.max(0, kuping)} 1)`}><ellipse cx={-38} cy={0} rx={38} ry={16} fill={KUNING} /></g>}
      {tanduk(200, 1.58)}{tanduk(240, 1.66)}
      <rect x={hx - hw / 2} y={hy - (hh * muncul) / 2} width={hw} height={hh * muncul} rx={Math.min(40, hw / 2)} fill={KUNING} />
      {m < .5 && <rect x={hx - 13 * (1 - m)} y={hy - hh / 2 - 8} width={26 * (1 - m)} height={24} rx={8} fill={KUNING} opacity={muncul} />}
      {mata > 0 && <g fill={BG}><ellipse cx={286} cy={142} rx={12 * Math.min(1.1, per(t - 1.78, 'ikon'))} ry={12 * Math.max(.2, mata)} /><circle cx={348} cy={146} r={6 * clamp((t - 1.78) / .12)} /></g>}
    </g></g>}
  </g></svg>; };
export const Video = () => <AbsoluteFill style={{background: BG}}><Logo /><Teks teks="Tsavora Studio" y={1420} s={142} w={700} ls={-.025} warna="#FFFFFF" a={K(4) - .06} masuk="balik" jeda={.03} /></AbsoluteFill>;
