/** Adegan siap pakai. Tiap adegan menerima a (mulai) dan b (selesai) dalam detik; bungkus dengan <Ad a b> di Main.
 *  Ini titik awal: ubah, gabung, atau tulis adegan baru sesuai isi videonya. */
import React from 'react';
import {AbsoluteFill, Easing, Img, random, useCurrentFrame} from 'remotion';
import {bump, Cahaya, Cam, campur, FPS, frameOf, Fx, GRN, Grid, hex, HOST, IN, INK, IO, LIN, LUNCUR, masuk, mix, OUT, p, RED, shake, SOFT, spr, Stage, useT, VH, Vig, VW, W, WHITE, YEL} from './kit';
import {Msg, Phone, Screen} from './hp';

/** Orang bicara, kamera bergerak dari cam ke cam2. pukul = detik kata penekanan (kamera menghentak masuk). fokus = [mulai, selesai] latar & orang mengabur supaya teks menonjol. strobo = detik orangnya berkedip jadi siluet putih tiga kali (pembuka). */
export const Bicara: React.FC<{a: number; b: number; cam: Cam; cam2?: Partial<Cam>; clip?: string; t0?: number; pukul?: number; fokus?: [number, number]; behind?: React.ReactNode; children?: React.ReactNode; gelap?: number; filter?: string; floor?: boolean; masuk?: 'zoom' | 'diam'; strobo?: number}> = ({a, b, cam, cam2 = {}, clip, t0, pukul, fokus, behind, children, gelap = 0.6, filter, floor, masuk = 'zoom', strobo}) => {
  const t = useT(), k = p(t, a, b, SOFT), i = masuk === 'zoom' ? 1 - p(t, a - 0.34, a + 0.56, LUNCUR) : 0, h = pukul ? p(t, pukul - 0.12, pukul + 0.34, LUNCUR) : 0, sk = pukul ? shake(t, pukul, 4) : {x: 0, y: 0, r: 0};
  const s = mix(cam.s, cam2.s ?? cam.s * 1.05, k) + i * 0.3 + h * 0.16, cy = cam.cy === undefined ? undefined : mix(cam.cy, cam2.cy ?? cam.cy, k);
  const f = fokus ? p(t, fokus[0], fokus[0] + 0.3, SOFT) * (1 - p(t, fokus[1], fokus[1] + 0.2, LIN)) : 0;
  const kam = {cx: mix(cam.cx, cam2.cx ?? cam.cx, k), cy, s, dx: sk.x, dy: sk.y, r: sk.r}, q = strobo === undefined ? -1 : t - strobo, nyala = (q >= 0 && q < 0.034) || (q >= 0.067 && q < 0.1) || (q >= 0.134 && q < 0.167);
  return <Stage clip={clip} t0={t0} blur={f} filter={filter} floor={floor} behind={behind} cam={kam} front={<><Vig b={gelap} />{nyala ? <Stage clip={clip} t0={t0} cam={kam} plate={false} cut shadow={0} filter="brightness(0) invert(.96)" /> : null}{children}</>} />;
};

/** Dua kartu 3D yang berbalik satu per satu: salah vs benar, sebelum vs sesudah, A vs B. */
type K = {judul: string; sub?: string; at: number; ok?: boolean};
export const Kartu: React.FC<{a: number; kiri: K; kanan: K; children?: React.ReactNode}> = ({a, kiri, kanan, children}) => {
  const t = useT(), f = [spr(t, kiri.at - 0.06, 1.7, 7), spr(t, kanan.at - 0.06, 1.7, 7)], act = [p(t, kiri.at - 0.12, kiri.at + 0.2) * (1 - 0.75 * p(t, kanan.at - 0.12, kanan.at + 0.17, SOFT)), p(t, kanan.at - 0.1, kanan.at + 0.24)], k = shake(t, kiri.at + 0.1, 8);
  const warna = (q: K) => (q.ok ? GRN : RED), cx = VW / 2, V = VH > VW, hk = V ? 800 : 610, top = V ? VH * 0.315 : (VH - 640) / 2; // tegak: kartu lebih jangkung supaya tengah layar terisi
  return (
    <AbsoluteFill style={{background: INK, transform: `translate(${k.x}px,${k.y}px)`}}>
      <Cahaya x={mix(36, 64, act[1])} y={50} r={900} col="#1F6E63" kuat={0.95} o={1 - Math.max(act[0], act[1]) * 0.7} /><Cahaya x={34} y={50} r={900} col={warna(kiri)} kuat={0.62} o={act[0]} /><Cahaya x={66} y={50} r={900} col={warna(kanan)} kuat={0.62} o={act[1]} /><Grid />
      <div style={{position: 'absolute', inset: 0, perspective: 1700, perspectiveOrigin: '50% 48%'}}><div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${mix(-7, 7, p(t, kiri.at - 0.3, kanan.at + 0.5, SOFT))}deg) scale(${mix(0.86, 0.98, p(t, a, a + 1.5))})`}}>
        {[kiri, kanan].map((q, i) => { const c = warna(q), an = mix(180, 0, f[i]) + Math.sin(t * 1.4 + i * 2) * 3, L = p(f[i], 0.35, 0.8, LIN), dim = i === 0 ? act[1] : 0, x = cx - 458 + i * 480; const face: React.CSSProperties = {position: 'absolute', inset: 0, borderRadius: 48, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'}; return (
          <div key={i} style={{position: 'absolute', left: x, top, width: 436, height: hk, transformStyle: 'preserve-3d', transform: `translateY(${-act[i] * 34 + Math.sin(t * 1.7 + i * 2) * 6}px) translateZ(${act[i] * 90}px) rotateY(${an}deg) rotateX(${mix(6, 2, f[i])}deg)`}}>
            <div style={{position: 'absolute', left: 20, right: 20, top: hk + 80, height: 60, borderRadius: '50%', background: 'rgba(0,0,0,.75)', filter: 'blur(26px)', transform: `rotateY(${-an}deg)`}} />
            <div style={{...face, transform: 'rotateY(180deg)', background: 'linear-gradient(160deg, rgba(160,190,190,.20), rgba(24,40,44,.42) 60%, rgba(120,150,150,.14))', boxShadow: 'inset 0 0 0 2px rgba(220,240,236,.20)', display: 'grid', placeItems: 'center', fontFamily: 'IS', fontStyle: 'italic', fontSize: 230, color: 'rgba(224,240,236,.20)'}}>?</div>
            <div style={{...face, background: 'linear-gradient(165deg,#FFFDF6 0%,#EFE9DA 62%,#D9D1BD 100%)', boxShadow: `0 0 ${90 * act[i]}px ${hex(c, 0.6 * act[i])}, inset 0 0 0 ${5 * act[i]}px ${c}`, color: '#15130E', textAlign: 'center', filter: dim ? `brightness(${1 - dim * 0.42})` : undefined}}>
              <div style={{position: 'absolute', left: 133, top: V ? 140 : 84, width: 170, height: 170, borderRadius: 85, background: c, transform: `scale(${spr(L, 0.1, 1.4, 5) * (V ? 1.25 : 1)})`, display: 'grid', placeItems: 'center', boxShadow: `0 18px 40px ${hex(c, 0.4)}`}}>
                <svg width="92" height="92" viewBox="0 0 92 92" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">{q.ok ? <path d="M12 48 L36 72 L80 20" strokeDasharray="100" strokeDashoffset={100 * (1 - p(L, 0.4, 1))} /> : <><path d="M18 18 L74 74" strokeDasharray="80" strokeDashoffset={80 * (1 - p(L, 0.3, 0.7))} /><path d="M74 18 L18 74" strokeDasharray="80" strokeDashoffset={80 * (1 - p(L, 0.55, 1))} /></>}</svg></div>
              <div style={{position: 'absolute', left: 16, right: 16, top: V ? 420 : 312, fontFamily: 'IT', fontWeight: 800, fontSize: Math.min(92, (q.judul.includes(' ') ? 620 : 760) / Math.max(...(q.judul.includes(' ') ? q.judul.split(' ').map((x) => x.length) : [q.judul.length]))), lineHeight: 1.1, letterSpacing: '-.06em'}}>{q.judul}</div>
              <div style={{position: 'absolute', left: 30, right: 30, top: V ? 650 : q.judul.includes(' ') ? 532 : 432, fontFamily: 'IT', fontWeight: 520, fontSize: 39, letterSpacing: '-.035em', lineHeight: 1.14, color: '#5A5446'}}>{q.sub}</div>
            </div>
          </div>); })}
      </div></div>
      <Vig o={0.7} b={0} />{children}
    </AbsoluteFill>
  );
};

/** Satu balon pesan, lalu kamera mundur dan ratusan balon lain muncul (gosip, komentar, viral, banyak pelanggan). sebar = detik kamera mulai mundur. */
export const Pil: React.FC<{a: number; b: number; sebar: number; isi: string[]; inti: {c: string; at: number}[]; warna?: string; foto?: string}> = ({a, b, sebar, isi, inti, warna = RED, foto}) => {
  const t = useT(), i = spr(t, a + 0.06, 1.2, 6.5), back = p(t, sebar, sebar + 1.55, Easing.bezier(0.5, 0, 0.2, 1)), z = mix(1.36, 0.47, back), out = p(t, b - 0.26, b, IN);
  const Orang = () => <svg viewBox="0 0 122 122" width="122" height="122" fill="rgba(10,6,6,.6)"><circle cx="61" cy="48" r="22" /><path d="M16 124 C18 88 40 78 61 78 C82 78 104 88 106 124 Z" /></svg>;
  const pil = (hi: number, hue: number, c: React.ReactNode, img?: string) => <div style={{position: 'relative', minHeight: 168, borderRadius: 84, display: 'inline-flex', alignItems: 'center', gap: 30, padding: '0 56px 0 24px', boxSizing: 'border-box', background: hi > 0.5 ? `linear-gradient(170deg, ${hex(warna, 0.95)}, ${hex(warna, 0.72)})` : `linear-gradient(170deg, rgba(255,255,255,${0.14 + hi * 0.1}), rgba(20,20,24,.62) 70%)`, boxShadow: `inset 0 0 0 2px rgba(255,255,255,${0.15 + hi * 0.3}), 0 30px 70px rgba(0,0,0,.45)${hi ? `, 0 0 ${110 * hi}px ${hex(warna, 0.55)}` : ''}`, fontFamily: 'IT', fontWeight: 620, fontSize: 66, lineHeight: 1.1, letterSpacing: '-.04em', color: WHITE, whiteSpace: 'pre', flex: 'none'}}><div style={{width: 122, height: 122, borderRadius: 61, overflow: 'hidden', flex: 'none', background: `linear-gradient(150deg, hsl(${hue} 46% 66%), hsl(${hue - 10} 52% 34%))`}}>{img ? <Img src={img} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Orang />}</div>{c}</div>;
  return (
    <AbsoluteFill style={{background: INK, filter: out > 0 ? `blur(${out * 22}px)` : undefined, transform: `scale(${1 + out * 0.5})`}}>
      <Cahaya x={50} y={mix(60, 48, i)} r={1100} col={warna} kuat={0.72} o={1} />
      <div style={{position: 'absolute', left: VW / 2, top: VH / 2, transform: `scale(${z}) rotate(${mix(0, -7, back)}deg)`}}>
        {back > 0 ? [-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => { const o = p(t, sebar + 0.05 + Math.abs(r) * 0.09, sebar + 0.65 + Math.abs(r) * 0.09), far = Math.abs(r) / 8; return (
          <div key={r} style={{position: 'absolute', left: -2300 - (VW > 1200 ? 900 : 0) + (r % 2 ? 1 : -1) * (t - sebar) * 66 + ((r * 173) % 260), top: r * 214 - 84, display: 'flex', gap: 40, opacity: o * (1 - far * 0.5), transform: `translateY(${(1 - o) * -r * 60}px)`, filter: far > 0.5 ? `blur(${(far - 0.35) * 11}px)` : undefined}}>
            {Array.from({length: VW > 1200 ? 14 : 9}).map((_, q) => <React.Fragment key={q}>{pil(0, Math.floor(random(`h${r}${q}`) * 60), <span style={{opacity: 0.82}}>{isi[Math.floor(random(`g${r}${q}`) * isi.length)]}</span>)}</React.Fragment>)}
          </div>); }) : null}
        <div style={{position: 'absolute', left: 0, top: -84, transform: `translateX(-50%) translateY(${(1 - i) * 700}px) scale(${mix(0.7, 1, i) * (1 + back * 0.34)})`, filter: t < a + 0.4 ? `blur(${(1 - p(t, a + 0.06, a + 0.4)) * 24}px)` : undefined}}>
          {pil(0.4 + 0.6 * back, 30, <span>{t < inti[0].at ? <span style={{display: 'inline-flex', gap: 14}}>{[0, 1, 2].map((q) => <span key={q} style={{width: 18, height: 18, borderRadius: 9, background: WHITE, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 13 - q * 1.1))}} />)}</span> : inti.map((k, q) => t < k.at ? null : <span key={q} style={{opacity: p(t, k.at, k.at + 0.12, LIN)}}>{k.c}</span>)}</span>, foto)}
        </div>
      </div>
      <Vig o={0.8} b={0.3} />
    </AbsoluteFill>
  );
};

/** Layar terbelah atas-bawah (9:16) atau kiri-kanan (16:9). Dua sudut dari klip yang sama atau klip berbeda. */
export const Belah: React.FC<{a: number; satu: {cam: Cam; clip?: string; t0?: number}; dua: {cam: Cam; clip?: string; t0?: number}; children?: React.ReactNode}> = ({a, satu, dua, children}) => {
  const t = useT(), k = mix(0.7, 1, masuk(t, a)), V = VH > VW, w = V ? VW : VW / 2 - 4, h = V ? VH / 2 - 4 : VH;
  return (
    <AbsoluteFill style={{background: INK}}>
      {[satu, dua].map((q, i) => <div key={i} style={{position: 'absolute', left: V ? 0 : i * (VW / 2 + 4), top: V ? i * (VH / 2 + 4) : 0, width: w, height: h, overflow: 'hidden', transform: V ? `translateX(${(1 - k) * (i ? 1 : -1) * VW}px)` : `translateY(${(1 - k) * (i ? 1 : -1) * VH}px)`}}>
        <div style={{position: 'absolute', left: (w - VW) / 2, top: (h - VH) / 2, width: VW, height: VH}}><Stage clip={q.clip} t0={q.t0} cam={{...q.cam, s: q.cam.s + 0.05 * p(t, a, a + 3, SOFT)}} /></div></div>)}
      <AbsoluteFill style={{background: `linear-gradient(${V ? 180 : 90}deg, rgba(0,0,0,0) 36%, rgba(0,0,0,.52) 47%, rgba(0,0,0,.52) 53%, rgba(0,0,0,0) 64%)`}} />{children}
    </AbsoluteFill>
  );
};

/** Siluet hitam di depan warna pekat: benci, takut, misteri, kejutan. behind = kata raksasa di balik orang. */
export const Siluet: React.FC<{a: number; cam: Cam; clip?: string; t0?: number; warna?: string; behind?: React.ReactNode; children?: React.ReactNode}> = ({a, cam, clip, t0, warna = RED, behind, children}) => {
  const t = useT(), k = shake(t, a + 0.02, 24, 0.6), {seg, g, n} = frameOf(t, clip, t0), m = `${HOST}/${seg}m/${n}.webp`, s = cam.s * (1 + 0.06 * p(t, a, a + 1.6, SOFT)), cy = cam.cy ?? g.h - VH / 2 / s;
  return (
    <AbsoluteFill style={{background: INK, transform: `translate(${k.x}px,${k.y}px) rotate(${k.r}deg) scale(1.08)`}}>
      <AbsoluteFill style={{background: `radial-gradient(900px 1050px at 50% 62%, ${warna} 0%, ${hex(warna, 0.85)} 34%, ${hex(warna, 0.4)} 68%, ${hex(warna, 0.06)} 100%)`, opacity: 0.88 + 0.12 * Math.sin(t * 9)}} />
      <Fx n="smoke" o={0.2} blend="multiply" style={{transform: `scale(1.6) translate(${(t - a) * 60}px, ${-(t - a) * 40}px)`}} />{behind}
      <div style={{position: 'absolute', left: VW / 2, top: VH / 2, width: 0, height: 0, transform: `scale(${s}) translate(${-cam.cx}px,${-cy}px)`, transformOrigin: '0 0'}}><Img src={m} style={{position: 'absolute', left: 0, top: 0, width: g.w, height: g.h, filter: 'brightness(0)'}} /><Img src={m} style={{position: 'absolute', left: 0, top: 0, width: g.w, height: g.h, filter: 'brightness(0)'}} /></div>
      {children}<AbsoluteFill style={{background: '#fff', opacity: (1 - p(t, a, a + 0.18, LIN)) * 0.7}} />
    </AbsoluteFill>
  );
};

/** HP dengan chat yang diketik langsung. redup = gelapnya bagian bawah (naikkan ke 0.9 kalau ada teks di sana). ketik = pesan yang diketik lalu terkirim; pesan = gelembung berikutnya. */
export const Chat: React.FC<{a: number; b: number; ketik?: {t: string; mulai: number; kirim: number}; pesan?: (Msg & {at: number})[]; nama?: string; status?: string; aksen?: string; latar?: [string, string]; redup?: number; children?: React.ReactNode}> = ({a, b, ketik, pesan = [], nama, status, aksen, latar = ['#4A84A8', '#0C1C28'], redup = 0.5, children}) => {
  const t = useT(), i = spr(t, a + 0.1, 1.15, 6), fall = p(t, b - 0.45, b, IN), sent = ketik ? t > ketik.kirim : true, V = VH > VW, sc = V ? 1.62 : 1.1;
  const m: Msg[] = [...(ketik && sent ? [{k: 'me' as const, t: ketik.t, h: '09.41', s: spr(t, ketik.kirim, 2.2, 9)}] : []), ...pesan.filter((q) => t > q.at).map((q) => ({...q, s: spr(t, q.at, 2.2, 9)}))];
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${latar[0]}, ${latar[1]})`}}><AbsoluteFill style={{background: 'radial-gradient(700px 900px at 50% 60%, rgba(2,6,10,0), rgba(2,6,10,.58) 100%)'}} />
      <div style={{position: 'absolute', inset: 0, perspective: 2000}}><div style={{position: 'absolute', left: VW * (V ? 0.5 : 0.72) - 207, top: VH * (V ? 0.594 : 0.5) - 434, transformStyle: 'preserve-3d', transform: `translateY(${(1 - i) * VH * 0.8 + fall * VH + Math.sin(t * 1.6) * 8}px) rotateZ(${mix(-16, -3, i) - fall * 24}deg) rotateY(${mix(62, 0, i) + Math.sin(t * 0.9) * 9}deg) rotateX(${mix(24, 5, i)}deg) scale(${sc + 0.05 * p(t, a, b, SOFT)})`, filter: t < a + 0.35 ? `blur(${(1 - p(t, a + 0.1, a + 0.35)) * 14}px)` : fall > 0.1 ? `blur(${fall * 9}px)` : undefined}}>
        <div style={{position: 'absolute', left: 30, right: 30, top: 60, bottom: -30, borderRadius: 80, background: 'rgba(0,0,0,.6)', filter: 'blur(50px)'}} />
        <Phone sheen={p(t, a + 0.3, a + 1.5, LIN) * 1.4 - 0.2}><Screen nama={nama} status={status} aksen={aksen} msgs={m} input={ketik && !sent ? ketik.t.slice(0, Math.floor(p(t, ketik.mulai, ketik.kirim - 0.06, LIN) * ketik.t.length)) : ''} caret={!sent && Math.floor(t * 5) % 2 === 0} /></Phone>
      </div></div>
      {V ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,8,12,.38) 0%, rgba(3,8,12,0) 22%, rgba(3,8,12,0) 56%, rgba(3,8,12,1) 88%)', opacity: (1 - fall) * redup}} /> : null}{children}
    </AbsoluteFill>
  );
};

/** Orang hitam-putih di depan roda gigi logam 3D yang makin cepat: berpikir berlebihan, proses, mesin, sistem. Butuh media/gir (node gear/run.mjs).
 *  Teks bawah jangan menutup wajah: cam.s sekitar 1.5 dan garis dasar teks di bawah 85% tinggi kanvas. */
export const Gir: React.FC<{a: number; b: number; cam: Cam; clip?: string; t0?: number; warna?: [string, string]; pukul?: number[]; children?: React.ReactNode; orang?: boolean}> = ({a, b, cam, clip, t0, warna = ['#18343A', '#78100E'], pukul = [], children, orang = true}) => {
  const t = useT(), x = Math.max(0, t - a), i = p(t, a, a + 0.5), n = String((Math.floor(x * 22 + Math.pow(Math.max(0, x - 1.4), 2.1) * 9) % 40) + 1).padStart(4, '0'), lv = p(t, a + (b - a) * 0.35, b, LIN), z = mix(1.5, 1.12, i) - 0.2 * p(t, a + 1.2, b, SOFT) + p(t, b - 0.24, b, IN) * 1.3;
  const k = pukul.map((q) => shake(t, q, 14)).reduce((s, q) => ({x: s.x + q.x, y: s.y + q.y}), {x: 0, y: 0}), gw = 1620, gh = 2250;
  return (
    <AbsoluteFill style={{background: INK}}><Cahaya y={44} r={1050} col={warna[0]} kuat={1} o={1 - lv} /><Cahaya y={44} r={1050} col={warna[1]} kuat={1} o={lv} /><Grid o={0.1} />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${k.x}px,${k.y}px) scale(${z})`, transformOrigin: '50% 48%'}}><Img src={`${HOST}/gir/${n}.webp`} style={{position: 'absolute', left: VW / 2 - gw / 2 + 20, top: VH / 3 - gh * 0.405, width: gw, height: gh, transform: `scale(${mix(0.6, 0.82, i)}) rotate(${x * -1.6}deg)`, transformOrigin: '49% 39%', opacity: i, filter: 'brightness(.92)'}} /></div>
      {orang ? <Stage clip={clip} t0={t0} plate={false} cut shadow={0.9} filter="grayscale(1) contrast(1.18) brightness(1.14)" cam={{...cam, s: cam.s * z / 1.12, dx: k.x, dy: k.y + 150 + (1 - i) * 500}} /> : null}
      <Vig o={0.7} b={0.85} /><div style={{position: 'absolute', inset: 0, transform: `translate(${k.x * 1.3}px,${k.y * 1.3}px)`}}>{children}</div>
    </AbsoluteFill>
  );
};

/** Bingkai film lama yang bergetar: "dulu", kenangan, sejarah. */
export const FilmLama: React.FC<{a: number; cam: Cam; clip?: string; t0?: number; children?: React.ReactNode}> = ({a, cam, clip, t0, children}) => {
  const f = useCurrentFrame(), t = f / FPS, q = Math.floor(t * 15), jx = (random(`x${q}`) - 0.5) * 9, jy = (random(`y${q}`) - 0.5) * 12, g = p(t, a - 0.06, a + 0.2), V = VH > VW, L = (V ? 0.055 : 0.14) * VW * g, U = (V ? 0.17 : 0.08) * VH * g, w = VW - 2 * L, h = VH - U - (V ? 0.215 : 0.2) * VH * g;
  return (
    <AbsoluteFill style={{background: '#0B0A08'}}><div style={{position: 'absolute', left: L, top: U, width: w, height: h, borderRadius: 44 * g, overflow: 'hidden', transform: `translate(${jx}px,${jy}px)`}}>
      <div style={{position: 'absolute', left: -L, top: -U, width: VW, height: VH}}><Stage clip={clip} t0={t0} cam={cam} filter={`grayscale(1) sepia(.42) contrast(1.22) brightness(${0.9 + random(`f${q}`) * 0.16})`} /></div>
      <Img src={`${HOST}/fx/film${q % 8}.jpg`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'screen', opacity: 0.75, transform: q % 2 ? 'scaleX(-1)' : undefined}} /><div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 220px 60px rgba(0,0,0,.8)'}} /></div>{children}
    </AbsoluteFill>
  );
};

/** Latar bergerak untuk adegan tanpa footage: bola cahaya besar yang hanyut pelan. */
export const Latar: React.FC<{warna: string[]; dasar?: string; grid?: boolean; children?: React.ReactNode}> = ({warna, dasar = INK, grid, children}) => {
  const t = useT();
  return <AbsoluteFill style={{background: dasar, overflow: 'hidden'}}>{warna.map((c, i) => { const q = i * 2.1, r = Math.max(VW, VH) * (0.62 + 0.12 * (i % 3)); return <div key={i} style={{position: 'absolute', left: VW * (0.5 + 0.42 * Math.sin(t * 0.33 + q)) - r / 2, top: VH * (0.5 + 0.4 * Math.cos(t * 0.27 + q * 1.4)) - r / 2, width: r, height: r, borderRadius: r, background: `radial-gradient(circle, ${hex(c, 1)} 0%, ${hex(c, 0.5)} 38%, ${hex(c, 0)} 70%)`}} />; })}{grid ? <Grid c={WHITE} o={0.09} /> : null}{children}</AbsoluteFill>;
};

/** Angka besar yang menghitung naik. Pakai hanya untuk angka yang memang diberikan user. */
export const Angka: React.FC<{at: number; dari?: number; ke: number; d?: number; awal?: string; akhir?: string; desimal?: number; x?: number; y: number; z?: number; glow?: boolean}> = ({at, dari = 0, ke, d = 1.1, awal = '', akhir = '', desimal = 0, x = VW / 2, y, z = 330, glow = true}) => {
  const t = useT(); if (t < at) return null; const v = mix(dari, ke, p(t, at, at + d, Easing.bezier(0.2, 0.7, 0.1, 1)));
  return <W c={`${awal}${v.toLocaleString('id-ID', {minimumFractionDigits: desimal, maximumFractionDigits: desimal})}${akhir}`}  at={at} x={x} y={y} z={z} w={840} al="c" glow={glow} style={{fontVariantNumeric: 'tabular-nums'}} />;
};

/** Daftar poin yang masuk satu per satu; poin lama meredup saat poin baru datang. */
export const Daftar: React.FC<{isi: {c: string; at: number}[]; x?: number; y: number; z?: number; jarak?: number}> = ({isi, x = 78, y, z = 92, jarak = 1.75}) => {
  const t = useT(), kini = isi.filter((q) => t >= q.at).length - 1;
  return <>{isi.map((q, i) => t < q.at ? null : <React.Fragment key={i}><div style={{position: 'absolute', left: x, top: y + i * z * jarak - z * 0.86, width: z, height: z, borderRadius: z * 0.3, background: i === kini ? YEL : hex(WHITE, 0.16), color: i === kini ? '#14110A' : WHITE, display: 'grid', placeItems: 'center', fontFamily: 'IT', fontWeight: 800, fontSize: z * 0.56, transform: `scale(${spr(t, q.at, 1.8, 8)})`}}>{i + 1}</div><W c={q.c} at={q.at + 0.05} x={x + z * 1.35} y={y + i * z * jarak} z={z} style={{opacity: i === kini ? 1 : 0.5}} /></React.Fragment>)}</>;
};

/** Foto/gambar user: zoom pelan (ken burns) dengan sudut membulat. Simpan gambar di media/gambar/. */
export const Gambar: React.FC<{src: string; a: number; b: number; kotak?: [number, number, number, number]; dari?: number; ke?: number}> = ({src, a, b, kotak, dari = 1.02, ke = 1.12}) => {
  const t = useT(), [x, y, w, h] = kotak ?? [0, 0, VW, VH], i = masuk(t, a);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: kotak ? 40 : 0, transform: kotak ? `translateY(${((1 - i) * (VH - y + 60)).toFixed(1)}px) rotate(${((1 - i) * 6).toFixed(2)}deg)` : undefined, boxShadow: kotak ? '0 50px 120px rgba(0,0,0,.5)' : undefined}}><Img src={`${HOST}/gambar/${src}`} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${mix(dari, ke, p(t, a, b, LIN))})`}} /></div>;
};

/** warna kartu penutup dari aksen: kuning digeser ke amber supaya tidak jadi hijau lumut saat digelapkan */
const hangat = (c: string) => { const n = parseInt(c.slice(1), 16), q = [n >> 16, (n >> 8) & 255, n & 255]; return q[0] >= q[1] && q[1] > q[2] ? '#' + [0.5, 0.36, 0.2].map((f, i) => Math.round(q[i] * f).toString(16).padStart(2, '0')).join('') : campur(c, INK, 0.52); };
/** Kartu penutup: gumpalan cahaya yang menajam jadi nama. */
export const Penutup: React.FC<{a: number; miring?: string; tebal: string; sub?: string; warna?: string}> = ({a, miring, tebal, sub, warna = hangat(YEL)}) => {
  const t = useT(), k = p(t, a, a + 0.63), bl = 1 - p(t, a + 0.04, a + 0.68, SOFT), n = (miring?.length ?? 0) * 0.42 + tebal.length * 0.52 + 0.3, dua = VH > VW && !!miring, z = dua ? Math.min(150, (VW - 170) / (miring!.length * 0.42 + 0.3)) : Math.min(176, (VW - 150) / n), zt = dua ? Math.min(290, (VW - 150) / (tebal.length * 0.54 + 0.2)) : z * 0.9; // tegak: dua baris supaya kata intinya besar
  return (
    <AbsoluteFill style={{background: INK}}><Cahaya y={48} r={950} col={warna} kuat={0.95} o={mix(1.4, 1, p(t, a, a + 1.2, SOFT))} />
      <div data-w={tebal} data-tag="1" data-z={z} data-bebas={bl > 0.3 ? 1 : 0} style={{position: 'absolute', left: '50%', top: '46%', filter: bl > 0.01 ? `blur(${bl * 46}px)` : undefined, transform: `translate(-50%,-50%) scale(${mix(0.35, 1, k)})`, color: WHITE, textShadow: `0 0 ${40 + bl * 60}px ${hex(YEL, 0.35 + bl * 0.6)}`, whiteSpace: 'pre', lineHeight: 1.15}}>
        {miring ? <span style={{fontFamily: 'IS', fontStyle: 'italic', fontSize: z, letterSpacing: '-.03em', ...(dua ? {display: 'block', textAlign: 'center', lineHeight: 1.05} : {})}}>{miring}{dua ? '' : ' '}</span> : null}<span style={{fontFamily: 'IT', fontWeight: 820, fontSize: zt, letterSpacing: '-.065em', ...(dua ? {display: 'block', textAlign: 'center', lineHeight: 1.08} : {})}}>{tebal}</span></div>
      {sub ? <W c={sub} at={a + 0.6} x={VW / 2} y={VH * 0.46 + (dua ? (z * 1.05 + zt * 1.08) / 2 + 92 : z * 1.16)} z={Math.min(58, (VW - 160) / (sub.length * 0.5))} al="c" w={480} col="#E8DCC0" d={0.5} /> : null}
      <AbsoluteFill style={{background: '#FFF6DC', opacity: 1 - p(t, a, a + 0.18, OUT)}} />
    </AbsoluteFill>
  );
};
export {bump, IO};
