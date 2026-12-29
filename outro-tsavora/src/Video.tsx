import React from 'react'; import {AbsoluteFill} from 'remotion';
import {bz, clamp, gepeng, H, KURVA, lajuRentang, maju, mix, pegas, useT, W} from './gerak'; import {pakaiHuruf, Teks} from './teks';
import B from './bentuk.json';
pakaiHuruf('Fraunces'); pakaiHuruf('Outfit');
// Latar sengaja kosong (tembus pandang). Bola melesat dari bawah, mengitari tengah, menumbuhkan daun yang dilewatinya, mendarat jadi matahari, lalu semuanya tersedot balik.
const O = '#F07F31', KRIM = '#FBF3E6', DARAT = .9, PERGI = 2.28, S = .66, CX = 540, CY = 842, [mx, my, mr] = B.matahari, SX = (mx - 256) * S, SY = (my - 256) * S, R1 = Math.hypot(SX, SY), R0 = 265;
type P = [number, number];
const jalur: P[] = [], sudut: number[] = [];
for (let i = 0; i <= 200; i++) { const k = 1 - i / 200; jalur.push([CX + R0 - 230 * k * k, CY + 1150 * k]); sudut.push(0); }
for (let i = 1; i <= 400; i++) { const a = i / 400 * 405, r = mix(R0, R1, (i / 400) ** 3.6), q = a * Math.PI / 180; jalur.push([CX + r * Math.cos(q), CY - r * Math.sin(q)]); sudut.push(a); }
const jarak = [0]; for (let i = 1; i < jalur.length; i++) jarak.push(jarak[i - 1] + Math.hypot(jalur[i][0] - jalur[i - 1][0], jalur[i][1] - jalur[i - 1][1]));
const TOTAL = jarak[jarak.length - 1], ease = bz(.22, .3, .32, 1), tempuh = (t: number) => ease(clamp(t / DARAT)) * TOTAL;
const di = (s: number): P => { let a = 0, b = jarak.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (jarak[m] <= s) a = m; else b = m; } const k = (s - jarak[a]) / (jarak[b] - jarak[a] || 1); return [mix(jalur[a][0], jalur[b][0], k), mix(jalur[a][1], jalur[b][1], k)]; };
const lewat = (deg: number) => { const s = jarak[sudut.findIndex((q) => q >= deg)]; for (let t = 0; t < DARAT; t += .002) if (tempuh(t) >= s) return t; return DARAT; };
export const TUMBUH = [lewat(95), lewat(190), lewat(275)];
export const laju = lajuRentang([[0, .56, 90], [.56, .8, 40], [PERGI, 2.64, 50]]);
const ekor = (t: number, r: number) => { const s1 = tempuh(t), s0 = Math.max(0, tempuh(t - .15)), n = 40; if (s1 - s0 < 8) return ''; const L: string[] = [], K: string[] = [];
  for (let i = 0; i <= n; i++) { const s = mix(s0, s1, i / n), p = di(s), q = di(Math.min(TOTAL, s + 2)), o = di(Math.max(0, s - 2)), dx = q[0] - o[0], dy = q[1] - o[1], d = Math.hypot(dx, dy) || 1, w = r * .96 * (i / n) ** .8; L.push(`${p[0] - dy / d * w} ${p[1] + dx / d * w}`); K.unshift(`${p[0] + dy / d * w} ${p[1] - dx / d * w}`); } return 'M' + [...L, ...K].join('L') + 'Z'; };
export const Video = () => { const t = useT(), z = t - DARAT, r0 = mr * S, r = mix(50, r0, maju(t, .3, .6, KURVA.halus)), [bx, by] = di(tempuh(t)), [gx, gy] = gepeng(z, .2);
  const hisap = (d: number) => bz(.6, -.18, .75, .3)(clamp((t - PERGI - d) / .3)), hilang = maju(t, PERGI + .27, .12, bz(.5, 0, .9, .5)), goyang = z < 0 ? 0 : 9 * Math.exp(-z * 9) * Math.sin(z * 22), napas = 1 + .018 * clamp((t - DARAT) / 1.4);
  const kilau = maju(t, 1.36, .5, KURVA.halus), x = z < 0 ? bx : CX + SX, y = z < 0 ? by : CY + SY, arah = [[-.7, -.5], [-.7, .7], [.7, .7]], mata = 1 + .16 * Math.sin(clamp((t - PERGI) / .3) * Math.PI);
  return <AbsoluteFill style={{overflow: 'hidden', transform: `scale(${napas})`, transformOrigin: `${CX}px 960px`}}>
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs><linearGradient id="k" gradientUnits="userSpaceOnUse" x1={mix(-160, 560, kilau)} y1={mix(-160, 560, kilau) * .4} x2={mix(-160, 560, kilau) + 130} y2={mix(-160, 560, kilau) * .4 + 60}><stop offset="0" stopColor={KRIM} /><stop offset=".5" stopColor="#FFC58E" /><stop offset="1" stopColor={KRIM} /></linearGradient></defs>
      {z > 0 && z < .55 && [0, .07].map((d) => { const p = KURVA.mundur(clamp((z - d) / .48)); return p > 0 && p < 1 && <circle key={d} cx={x} cy={y} r={r0 + 8 + p * (d ? 90 : 150)} fill="none" stroke={O} strokeWidth={mix(d ? 9 : 13, 0, p)} />; })}
      {B.keping.map((d, i) => { const p = pegas(t - TUMBUH[i], 120, 13.5), h = hisap(i * .03), k = p * (1 - h); return p > .004 && h < 1 && <g key={i} transform={`translate(${CX + arah[i][0] * goyang} ${CY + arah[i][1] * goyang}) scale(${S}) translate(${h * (mx - 256)} ${h * (my - 256)}) rotate(${-75 * (1 - p) + 60 * h}) scale(${k}) translate(-256 -256)`}><path d={d} fill={kilau > 0 && kilau < 1 ? 'url(#k)' : KRIM} /></g>; })}
      {z < 0 && <path d={ekor(t, r)} fill={O} />}
      <ellipse cx={x} cy={y} rx={r * gx * mata * (1 - hilang)} ry={r * gy * mata * (1 - hilang)} fill={O} />
    </svg>
    <div style={{position: 'absolute', left: 0, width: W, top: 1010, textAlign: 'center', fontFamily: 'Fraunces', fontStyle: 'italic', fontWeight: 500, fontSize: 48, lineHeight: '56px', color: '#EADCC9', opacity: maju(t, .92, .3) * (1 - maju(t, PERGI - .02, .16)), transform: `translateY(${24 * (1 - maju(t, .92, .5, KURVA.mundur)) - 16 * maju(t, PERGI - .02, .18, KURVA.pergi)}px)`}}>edited by</div>
    <Teks teks="Tsavora Studio" y={1112} s={86} w={700} ls={-.025} warna={KRIM} nyala={O} a={.94} b={PERGI - .05} masuk="balik" keluar="balik" jeda={.016} jedaKeluar={.005} />
  </AbsoluteFill>; };
