import React from 'react'; import {AbsoluteFill} from 'remotion';
import {acak, clamp, gepeng, H, KURVA, maju, mix, pegas, per, useT, W, warna} from './gerak'; import {HURUF, lebarTeks, pakaiHuruf, Teks} from './teks'; import {Butir, Cahaya} from './latar';
pakaiHuruf('Outfit');
const HITAM = '#120904', LATAR = '#2A170D', TUA = '#6B3B1C', BADAN = '#A8683A', KARAMEL = '#D98A45', MADU = '#F4BE80', KRIM = '#FFF1DC', X = W / 2, Y = H / 2;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

/* ===== guliran: tiga jentikan jempol, yang keempat direm bola ===== */
const LANGKAH = 560, REM = 2;
const gulir = (t: number) => { if (t >= REM) { const z = t - REM; return 9 + .27 * Math.exp(-z * 8) * Math.sin(z * 22); } const n = Math.min(3, Math.floor(t / .5)), p = clamp((t - n * .5) / .5); return n * 2 + (n < 3 ? 2 * (1 - (1 - p) ** 2.6) : 3 * p); };
export const laju = (t: number) => t < 2.12 ? Math.abs(gulir(t + .008) - gulir(t - .008)) * LANGKAH * .85 : t > 6.62 && t < 6.98 ? 34 : 0;

const G = [[KARAMEL, '#7A3A18'], [MADU, '#C8702F'], [BADAN, '#3C1A0B'], ['#FFE0B5', KARAMEL], ['#8A4A24', LATAR], ['#E8A763', TUA]];
/** isi kartu video: gambar sederhana, bukan kotak kosong */
const Gambar = ({n}: {n: number}) => { const g = G[n % 6], k = n % 6; return <svg width={400} height={520} viewBox="0 0 400 520" style={{position: 'absolute', left: '50%', top: '50%', marginLeft: -200, marginTop: -260}}><defs><linearGradient id={`g${k}`} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor={g[0]} /><stop offset="1" stopColor={g[1]} /></linearGradient></defs><rect width={400} height={520} fill={`url(#g${k})`} />
  {k === 0 && <><circle cx={270} cy={170} r={74} fill={KRIM} /><path d="M0 400Q110 270 220 380T400 330V520H0Z" fill={TUA} /><path d="M0 460Q140 360 400 450V520H0Z" fill={LATAR} /></>}
  {k === 1 && [0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={48 + i * 45} y={260 - [60, 120, 90, 170, 110, 140, 50][i]} width={26} height={2 * [60, 120, 90, 170, 110, 140, 50][i]} rx={13} fill={i === 3 ? KRIM : TUA} />)}
  {k === 2 && <><circle cx={200} cy={250} r={96} fill="none" stroke={MADU} strokeWidth={16} /><path d="M172 200L256 250L172 300Z" fill={KRIM} stroke={KRIM} strokeWidth={14} strokeLinejoin="round" /></>}
  {k === 3 && <><circle cx={200} cy={200} r={66} fill={LATAR} /><path d="M70 460Q70 300 200 300T330 460Z" fill={LATAR} /></>}
  {k === 4 && [0, 1, 2, 3].map((i) => <rect key={i} x={50 + [0, 60, 20, 90][i]} y={130 + i * 74} width={[220, 170, 280, 190][i]} height={50} rx={16} fill={[MADU, KARAMEL, KRIM, BADAN][i]} />)}
  {k === 5 && [150, 110, 70, 30].map((r, i) => <circle key={r} cx={200} cy={250} r={r} fill={[TUA, MADU, LATAR, KRIM][i]} />)}</svg>; };

const SK = 2.507, LB = 359 * SK, TB = 156 * SK, RK = 62 * SK, GX = 102 * SK;   // ukuran logo di tengah layar
const HB = 300, KATA = 'berhenti', RT = 36;
const Awal = () => { const t = useT(), z = t - REM, s = gulir(t), lebar = lebarTeks(KATA, HB, 800, HURUF.utama, -.04), tx = X - (lebar + 24 + RT * 2) / 2, dx = tx + lebar + 24 + RT, dy = Y + HB * .355 - RT;
  const rata = maju(t, 2.86, .64, KURVA.mekar), badan = pegas(t - 3, 130, 14), pergi = maju(t, 2.95, .5, KURVA.pergi), dorong = 1.12 + .05 * clamp(t / 2) + .05 * maju(t, 2, 1);
  const kolom = [-2, -1, 0, 1, 2].flatMap((c) => { const arah = c % 2 ? -1 : 1, off = s * arah + (c % 2 ? .5 : 0); return [-3, -2, -1, 0, 1, 2, 3].map((j) => { const fr = ((off % 1) + 1) % 1, y = (j - fr + (fr > .5 ? 1 : 0)) * LANGKAH, idx = Math.floor(off + (fr > .5 ? 1 : 0) + .0001) + j, tengah = c === 0 && j === 0; if (tengah && t > 2.2) return null; const x = c * 440, d = Math.hypot(x, y) || 1, nyala = z < 0 ? 0 : clamp((z * 3000 - d) / 260), redup = mix(.74, .34, nyala) + .16 * maju(t, 2.35, .4), kilat = z > 0 ? Math.exp(-Math.max(0, z - d / 3000) * 9) * nyala : 0;
    return <div key={`${c},${j}`} style={{position: 'absolute', left: X - 200, top: Y - 260, width: 400, height: 520, borderRadius: 40, overflow: 'hidden', transform: `translate(${x + x / d * pergi * 1700}px, ${y + y / d * pergi * 1700}px) scale(${1 + kilat * .05})`}}><Gambar n={((idx * 5 + c * 2 + 60) % 6 + 6) % 6} /><div style={{position: 'absolute', inset: 0, background: HITAM, opacity: clamp(redup - kilat * .3)}} /></div>; }); });
  // bola: jatuh -> titik -> tombol
  const jt = clamp((t - 1.62) / .38), [gx, gy] = gepeng(z, .34), jadi = maju(t, 3.02, .48, KURVA.mekar), kx = X - GX, bx = mix(dx, kx, jadi), by = t < REM ? mix(-120, dy, jt * jt) : mix(dy, Y, jadi) - 190 * Math.sin(jadi * Math.PI), br = mix(RT, RK, pegas(t - 3.08, 150, 14));
  const lw = mix(400, LB, badan), lh = mix(520, TB, badan), isi = maju(t, 3.0, .22), getar = z < 0 ? 0 : 16 * Math.exp(-z * 9) * Math.sin(z * 46), hilang = maju(t, 2.86, .2, KURVA.pergi);
  const tekan = maju(t, 4.24, .22), geser = pegas(t - 4.46, 330, 21), v = Math.sin(clamp((t - 4.46) / .17) * Math.PI), hidup = clamp((t - 4.48) / .12), px = bx - 16 * tekan * (1 - geser) + 2 * GX * geser;
  return <AbsoluteFill style={{background: warna(HITAM, LATAR, hidup), overflow: 'hidden'}}>
    <Cahaya x={X} y={Y} r={1100} ry={620} warna={KARAMEL} k={.16 * maju(t, 3.2, .4) + .5 * hidup * Math.exp(-Math.max(0, t - 4.5) * 2.4)} />
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${getar}px) perspective(1500px) rotateX(${20 * (1 - rata)}deg) rotateZ(${-9 * (1 - rata)}deg) scale(${mix(dorong, 1, rata)})`}}>
      {t < 3.5 && kolom}
      {t > 2.2 && <div style={{position: 'absolute', left: X - lw / 2, top: Y - lh / 2, width: lw, height: lh, borderRadius: Math.min(lh / 2, mix(40, TB / 2, clamp(badan * 1.2))), overflow: 'hidden', background: warna('#24140B', BADAN, hidup), boxShadow: `inset 0 0 0 3px ${warna('#5B3A25', MADU, hidup)}${hidup > 0 ? '00' : ''}`}}>{isi < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - isi}}><Gambar n={((9 * 5 + 60) % 6)} /><div style={{position: 'absolute', inset: 0, background: HITAM, opacity: .5}} /></div>}</div>}
    </div>
    {t < 3.1 && <div style={{position: 'absolute', inset: 0, transform: `translateY(${getar * 1.4}px)`}}>{[-2, -1, 0, 1, 2, 3].map((j) => { const b = Math.floor(s + .5) + j, y = (b - s) * 380, akhir = b === 9, mati = z > 0 && !akhir ? 1 - clamp(z / .12) : 1; if (b > 9) return null; const fokus = clamp(1 - Math.abs(y) / 380); return <div key={b} style={{position: 'absolute', left: akhir ? tx : 0, width: akhir ? undefined : W, textAlign: 'center', top: Y + y - HB * .63, lineHeight: 1.26, fontFamily: HURUF.utama, fontWeight: 800, fontSize: HB, letterSpacing: '-.04em', whiteSpace: 'nowrap', color: KRIM, opacity: mix(.16, 1, fokus) * mati * (1 - hilang), filter: hilang > 0 ? `blur(${hilang * 30}px)` : undefined}}>{akhir ? KATA : 'scroll'}</div>; })}</div>}
    <Svg>{z > 0 && z < .9 && [0, .09].map((d) => { const p = KURVA.mundur(clamp((z - d) / .8)); return <circle key={d} cx={dx} cy={dy} r={RT + p * 1500} fill="none" stroke={KRIM} strokeWidth={mix(46, 0, p)} opacity={.8 * (1 - p)} />; })}
      {t > 1.6 && <ellipse cx={px} cy={by + (t < 3 ? getar * 1.4 : 0)} rx={br * gx * (1 + .22 * v)} ry={br * gy * (1 - .1 * v)} fill={KRIM} />}</Svg>
    <Teks teks="satu geseran" y={206} s={150} w={700} ls={-.03} warna={KRIM} a={3.4} masuk="naik" b={4.5} keluar="kabur" />
  </AbsoluteFill>; };

/* ===== lorong bentuk saklar: cincin terakhir berhenti sebagai badan logo ===== */
const M0 = 4.62, M1 = 7, N = 14, JD = .5, AW = 1.15, ZT = N * JD + AW, WC = [MADU, TUA, KARAMEL, LATAR, '#C8702F', HITAM];
const PILAR = [BADAN, ...Array.from({length: N - 1}, (_, i) => i > N - 5 ? LATAR : WC[(i + 0) % 6]), BADAN];
const Lorong = () => { const t = useT(), q = (t - M0) / (M1 - M0), zz = ZT * KURVA.kamera(clamp(q)) * .45 + ZT * .55 * clamp(q) ** 1.6 * (1 - .0) , amp = Math.sin(clamp(q) * Math.PI) ** 1.2, wx = 260 * amp * Math.sin((t - M0) * 3.1), wy = 120 * amp * Math.cos((t - M0) * 2.3);
  const g = maju(t, 6.62, .38, KURVA.mekar), besar = mix(RK, 285, pegas(t - 4.72, 150, 14)), r = mix(besar, RK, g), hit = [5, 5.5, 6].reduce((a, h) => a + (t > h ? Math.exp(-(t - h) * 11) * Math.sin((t - h) * 30) : 0), 0), awal = maju(t, M0, .4, KURVA.mekar), bx = mix(mix(X + GX, X + wx, awal), X + GX, g), by = Y + wy * awal * (1 - g);
  const K = [['jadi', 4.98, 5.46], ['lebih', 5.48, 5.96], ['hidup.', 5.98, 6.62]] as const;
  return <AbsoluteFill style={{background: LATAR, overflow: 'hidden'}}><Cahaya x={X} y={Y} r={1100} ry={620} warna={KARAMEL} k={(.16 + .5 * Math.exp(-(t - 4.5) * 2.4)) * (1 - maju(t, 5, .4))} /><Svg>{PILAR.map((c, i) => { const l = zz - (i ? i * JD + AW : 0), sc = Math.exp(l) * (i ? pegas(t - 4.86 - i * .03, 120, 16) : 1); if (sc < .03 || sc > 30) return null; const j = clamp(-l / 2.4), rx = X + wx * j * (1 - g), ry = Y + wy * j * (1 - g); return <rect key={i} x={-LB / 2} y={-TB / 2} width={LB} height={TB} rx={TB / 2} fill={c} transform={`translate(${rx} ${ry}) rotate(${-l * 9 * amp}) scale(${sc})`} />; })}
    <g transform={`translate(${bx} ${by}) scale(${1 + .09 * hit} ${1 - .09 * hit})`}><circle r={r} fill={KRIM} /></g></Svg>
    {K.map(([k, a, b]) => <div key={k} style={{position: 'absolute', inset: 0, transform: `translate(${bx - X}px, ${by - Y}px) scale(${r / 285})`}}><Teks teks={k} y={Y} s={176} w={800} ls={-.04} warna={LATAR} a={a} masuk="pop" per="kata" b={b} keluar={k === 'hidup.' ? 'kabur' : 'potong'} /></div>)}
  </AbsoluteFill>; };

/* ===== logo ===== */
const Akhir = () => { const t = useT(), z = t - 7, pin = pegas(t - 7.5, 105, 15), sc = mix(SK, 1.72, pin) * (1 + .012 * clamp((t - 8) / 2)), cx = mix(X, 556, pin), cy = mix(Y, 604, pin), tubruk = 26 * Math.exp(-z * 8) * Math.sin(z * 26), miring = -3.4 * Math.exp(-z * 4) * Math.sin(z * 14) - 5 * Math.sin(clamp((t - 7.5) / .5) * Math.PI);
  const lonjong = .05 * Math.exp(-z * 7) * Math.cos(z * 24), kedip = (a: number, d = .07) => 1 - Math.max(0, 1 - Math.abs(t - a) / d), mata = Math.max(.14, Math.min(pegas(t - 7.12, 300, 17), kedip(8.5), kedip(9.25))), lirik = 7 * (maju(t, 7.72, .14) - maju(t, 8.7, .16));
  const ayun = 13 * Math.exp(-z * 3.4) * Math.sin(z * 15) + 9 * Math.exp(-Math.max(0, t - 7.95) * 4) * Math.sin(Math.max(0, t - 7.95) * 18) + 5 * Math.exp(-Math.max(0, t - 9.25) * 5) * Math.sin(Math.max(0, t - 9.25) * 22);
  const tanduk = (x0: number, x1: number, a: number) => { const p = per(t - a, 'ikon'); return p > 0 && <g key={x0} transform={`rotate(${ayun} ${x0} 232)`}><path d={`M${x0} 230L${mix(x0, x1, p)} ${230 - 78 * p}`} stroke={KRIM} strokeWidth={20} strokeLinecap="round" /><circle cx={mix(x0, x1, p)} cy={230 - 78 * p} r={18.5 * Math.min(1.15, p)} fill={KRIM} /></g>; };
  return <AbsoluteFill style={{background: LATAR, overflow: 'hidden'}}><Cahaya x={cx} y={cy} r={1000} ry={700} warna={BADAN} k={.3 + .4 * Math.exp(-z * 3)} />
    <Svg>{[0, 1, 2].map((i) => { const p = KURVA.mundur(clamp((z - i * .08) / 1.3)), k = 1 + p * (1.5 + i * .55); return z > i * .08 && <rect key={i} x={X - LB / 2 * k} y={Y - TB / 2 * k} width={LB * k} height={TB * k} rx={TB / 2 * k} fill="none" stroke={KARAMEL} strokeWidth={mix(24, 2, p)} opacity={.8 * (1 - p)} />; })}
      {Array.from({length: 18}, (_, i) => { const a = i / 18 * Math.PI * 2 + acak(i) * .3, p = KURVA.mundur(clamp(z / (.9 + .5 * acak(i + 9)))), L = 60 + 90 * acak(i + 30), hi = 1 - maju(t, 7.35 + .3 * acak(i), .4); return hi > 0 && <rect key={i} x={-L / 2} y={-13} width={L * (1 - .3 * p)} height={26} rx={13} fill={[MADU, KARAMEL, KRIM][i % 3]} opacity={hi} transform={`translate(${X + Math.cos(a) * (430 + p * 520)} ${Y + Math.sin(a) * (170 + p * 420)}) rotate(${a * 57.3})`} />; })}
      <g transform={`translate(${cx + tubruk} ${cy}) rotate(${miring}) scale(${sc * (1 + lonjong)} ${sc * (1 - lonjong)}) translate(-256.5 -279)`}>
        <rect x={77} y={201} width={359} height={156} rx={78} fill={BADAN} />{[[136, 258, 17], [214, 248, 14], [186, 310, 20]].map(([x, y, r], i) => { const p = per(t - 7.1 - i * .07, 'ikon'); return p > 0 && <rect key={i} x={x - r * p} y={y - r * p} width={2 * r * p} height={2 * r * p} rx={r * p * .5} fill={TUA} />; })}
        {tanduk(334, 329, 7.04)}{tanduk(381, 387, 7.12)}<circle cx={358.5} cy={279} r={62} fill={KRIM} />{t > 7.12 && [340, 379].map((x) => <ellipse key={x} cx={x + lirik} cy={275} rx={11.5} ry={11.5 * mata} fill={LATAR} />)}
      </g></Svg>
    <Teks teks="Tsavora" x={948} rata="kiri" y={474} s={206} w={700} ls={-.025} warna={KRIM} a={7.62} masuk="balik" jeda={.03} /><Teks teks="Studio" x={948} rata="kiri" y={668} s={206} w={700} ls={-.025} warna={KRIM} a={7.74} masuk="balik" jeda={.03} />
    <Teks teks="Video yang bikin kamu berhenti scroll." x={954} rata="kiri" y={818} s={43} w={500} ls={-.01} warna={MADU} a={8.05} masuk="naik" jeda={.04} /></AbsoluteFill>; };
export const Video = () => { const t = useT(); return <AbsoluteFill style={{background: HITAM}}>{t < M0 ? <Awal /> : t < M1 ? <Lorong /> : <Akhir />}<Butir k={.06} /></AbsoluteFill>; };
