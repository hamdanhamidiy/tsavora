import React from 'react'; import {AbsoluteFill, Img, staticFile} from 'remotion';
import {bz, clamp, gepeng, H, KURVA, lajuRentang, maju, mix, pegas, useT, W} from './gerak'; import {pakaiHuruf, Teks} from './teks';
import B from './bentuk.json';
pakaiHuruf('Fraunces'); pakaiHuruf('Outfit');
// Detik 0 = frame terakhir video asli. Kartu pergi -> kotak "Suara Berkelas" mengecil jadi bola -> bola jadi matahari logo.
const O = 'rgb(254,136,91)', KRIM = '#F7F0E6', LEPAS = .34, DARAT = .72, S = .66, CX = 540, CY = 842, [mx, my, mr] = B.matahari;
const SX = CX + (mx - 256) * S, SY = CY + (my - 256) * S, masukCepat = bz(.55, 0, .9, .5);
export const laju = lajuRentang([[.07, .5, 110], [.5, .7, 60]]);
export const Video = () => { const t = useT(), habis = maju(t, 2.38, .3);
  const c = maju(t, .06, .34, KURVA.kamera), w = mix(466, 88, c), f = KURVA.kamera(clamp((t - LEPAS) / (DARAT - LEPAS))), r = mix(44, mr * S, f);
  const x = mix(311, SX, f) - 150 * Math.sin(f * Math.PI), y = mix(1345, SY, f) - 40 * Math.sin(f * Math.PI), [gx, gy] = gepeng(t - DARAT, .22), tarik = 1 + .28 * Math.sin(f * Math.PI), cahaya = clamp((t - .6) / .4);
  return <AbsoluteFill style={{background: '#0A0809', overflow: 'hidden'}}><AbsoluteFill style={{opacity: 1 - habis}}>
    <Img src={staticFile('latar.png')} style={{position: 'absolute', left: 0, top: 0}} />
    {t < .42 && <Img src={staticFile('latar0.png')} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - maju(t, .04, .36)}} />}
    <div style={{position: 'absolute', left: CX - 520, top: CY - 420, width: 1040, height: 1000, opacity: .3 * cahaya, background: 'radial-gradient(closest-side, rgba(254,136,91,.55), rgba(254,136,91,0))'}} />
    {[0, 1, 2].map((i) => { const p = masukCepat(clamp((t - .03 - i * .045) / .34)), d = i === 1 ? 1 : -1; return p < 1 && <Img key={i} src={staticFile(`kartu${i}.png`)} style={{position: 'absolute', left: 0, top: 250, transformOrigin: `540px ${190 + i * 312}px`, transform: `translateX(${d * 1120 * p}px) rotate(${d * 7 * p}deg)`}} />; })}
    <Img src={staticFile('teks.png')} style={{position: 'absolute', left: 60, top: 1390, opacity: 1 - maju(t, .02, .2), transform: `translateY(${26 * maju(t, .02, .22, masukCepat)}px)`}} />
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      {B.keping.map((d, i) => { const p = pegas(t - .68 - i * .06, 150, 15); return p > .01 && <g key={i} transform={`translate(${CX} ${CY}) scale(${S}) translate(${mx - 256} ${my - 256}) rotate(${-38 * (1 - p)}) scale(${p}) translate(${-mx} ${-my})`}><path d={d} fill={KRIM} /></g>; })}
      {t >= LEPAS + .06 && <ellipse cx={x} cy={y} rx={r * gx / Math.sqrt(tarik)} ry={r * gy * tarik} fill={O} />}
    </svg>
    {t < LEPAS + .06 && <div style={{position: 'absolute', left: x - w / 2, top: y - 44, width: w, height: 88, borderRadius: mix(18, 44, clamp(c * 1.6)), background: O, overflow: 'hidden'}}>
      <Img src={staticFile('merek.png')} style={{position: 'absolute', left: w / 2 - 225, top: 1, opacity: 1 - maju(t, .04, .16)}} /></div>}
    <div style={{position: 'absolute', left: 0, width: W, top: 1010, textAlign: 'center', fontFamily: 'Fraunces', fontStyle: 'italic', fontWeight: 400, fontSize: 46, lineHeight: '56px', color: KRIM, opacity: .85 * maju(t, .92, .3), transform: `translateY(${22 * (1 - maju(t, .92, .45, KURVA.mundur))}px)`}}>edited by</div>
    <Teks teks="Tsavora Studio" y={1112} s={86} w={700} ls={-.025} warna={KRIM} nyala="#FE885B" a={1} masuk="balik" jeda={.018} />
  </AbsoluteFill></AbsoluteFill>; };
