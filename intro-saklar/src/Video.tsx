import React from 'react'; import {AbsoluteFill} from 'remotion';
import {clamp, H, lajuRentang, maju, mix, pegas, per, useT, W, warna} from './gerak'; import {pakaiHuruf, Teks} from './teks';
pakaiHuruf('Outfit');
const LATAR = '#2A170D', BADAN = '#A8683A', TOTOL = '#6B3B1C', KEPALA = '#FFF1DC', GESER = .74, SAMPAI = .9;   // ukuran sama dengan logo/saklar.mjs
export const laju = lajuRentang([]);
const Logo = () => { const t = useT();
  const lahir = pegas(t - .04, 170, 15), z = t - SAMPAI, siap = maju(t, .52, .2), naik = pegas(t - GESER, 330, 19), ky = mix(342 + 9 * siap, 182, naik), nyala = clamp((t - GESER) / .2), v = Math.sin(clamp((t - GESER) / .17) * Math.PI);
  const sentak = z < 0 ? 0 : -13 * Math.exp(-z * 7) * Math.sin(z * 24), miring = z < 0 ? 0 : 4 * Math.exp(-z * 3.4) * Math.sin(z * 13) + 1.1 * clamp((z - .7) / .6) * Math.sin((z - .7) * 2.6);
  const kuping = per(t - .95, 'kenyal'), kibas = 14 * Math.exp(-Math.max(0, t - 2.42) * 5) * Math.sin(Math.max(0, t - 2.42) * 26), kedip = 1 - .82 * Math.max(0, 1 - Math.abs(t - 2.38) / .07), mata = per(t - 1.14, 'ikon');
  const tanduk = (x: number, q: number, a: number) => { const p = per(t - a, 'ikon'); if (p <= 0) return null; const ux = x + q * 5 * p, uy = 128 - 62 * p; return <g key={x}><path d={`M${x} 128L${ux} ${uy}`} stroke={KEPALA} strokeWidth={21} strokeLinecap="round" /><circle cx={ux} cy={uy} r={20 * Math.min(1.12, p)} fill={KEPALA} /></g>; };
  const telinga = (q: number) => kuping > 0 && <g key={q} transform={`translate(${256 + q * 60} 182) scale(${q} 1) rotate(${-18 + (1 - kuping) * 60 - kibas}) scale(${kuping} ${Math.min(1, kuping)})`}><ellipse cx={51} cy={2} rx={48} ry={21} fill={KEPALA} /></g>;
  return <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(${W / 2} 790) scale(${2.4 * (1 + .02 * clamp((t - 1) / 2.2)) * Math.max(0, lahir)}) translate(-256 -236)`}><g transform={`translate(0 ${sentak}) rotate(${miring} 256 420)`}>
    <rect x={178} y={104} width={156} height={316} rx={78} fill={warna('#4A2F20', BADAN, nyala)} />
    {[[232, 282, 18], [284, 318, 21], [230, 356, 16]].map(([x, y, r], i) => { const p = per(t - 1.02 - i * .07, 'ikon'); return p > 0 && <rect key={i} x={x - r * p} y={y - r * p} width={2 * r * p} height={2 * r * p} rx={10 * p} fill={TOTOL} />; })}
    <g transform={`translate(0 ${ky - 182})`}>{telinga(-1)}{telinga(1)}{tanduk(228, -1, .93)}{tanduk(284, 1, 1)}<ellipse cx={256} cy={182} rx={64 * (1 - .1 * v)} ry={64 * (1 + .16 * v)} fill={warna('#CDB9A2', KEPALA, nyala)} />
      {mata > 0 && [234, 278].map((x) => <ellipse key={x} cx={x} cy={180} rx={12 * mata} ry={12 * mata * kedip} fill={LATAR} />)}</g>
  </g></g></svg>; };
export const Video = () => { const t = useT(); return <AbsoluteFill style={{background: warna('#140A05', LATAR, clamp((t - GESER) / .16))}}><Logo /><Teks teks="Tsavora Studio" y={1420} s={142} w={700} ls={-.025} warna={KEPALA} a={1.44} masuk="balik" jeda={.025} /></AbsoluteFill>; };
