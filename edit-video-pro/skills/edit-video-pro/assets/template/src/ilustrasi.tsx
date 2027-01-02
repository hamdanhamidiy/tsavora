/** Adegan penjelas dari empat video patokan user: benda nyata di atas gambar datar sederhana. Panduan: references/patokan.md
 *  Waktu = detik video jadi, posisi = piksel kanvas. Isi `benda` boleh foto potongan (<Foto src>) atau gambar kode. */
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {campur, cepat, DULU, HOST, IN, INK, IO, Laju, LIN, masuk, mix, p, RED, SOFT, spr, useT, VH, VW, WHITE, YEL} from './kit';
import {AlasKertas, Kertas} from './modern';

/** Foto dari media/gambar selebar w, tanpa gerak sendiri: untuk ditaruh di dalam adegan lain. */
export const Foto: React.FC<{src: string; w: number; r?: number}> = ({src, w, r = 0}) => <Img src={`${HOST}/gambar/${src}`} style={{display: 'block', width: w, transform: r ? `rotate(${r}deg)` : undefined, filter: 'drop-shadow(0 16px 16px rgba(0,0,0,.28))'}} />;
/** Meletakkan isi dengan titik tengah-bawahnya di (x, y). */
const Alas: React.FC<{x: number; y: number; r?: number; s?: number; children: React.ReactNode}> = ({x, y, r = 0, s = 1, children}) => <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) rotate(${r}deg) scale(${s})`, transformOrigin: '50% 70%'}}>{children}</div>;

/** Tangga menuju pintu: tahapan, proses, hampir berhasil. naik = detik benda melompat ke anak tangga berikutnya.
 *  pintu = foto pintu (opsional). tutup = detik pintu tertutup; benda lalu terpental jatuh. Teks di atas y 480. */
export const Tangga: React.FC<{a: number; benda: React.ReactNode; naik: number[]; tutup?: number; pintu?: string; warna?: string; nyala?: string; kertas?: Kertas; children?: React.ReactNode}> = ({a, benda, naik, tutup, pintu, warna = RED, nyala = YEL, kertas = 'titik', children}) => {
  const t = useT(), n = naik.length + 1, wa = VW * 0.31, wb = (VW - wa) / n, bawah = VH * 0.87, puncak = VH * 0.52;
  const tangga = Array.from({length: n + 1}).map((_, i) => ({x: i < n ? i * wb : VW - wa, w: i < n ? wb : wa, y: mix(bawah, puncak, i / n)}));
  const tumbuh = (i: number) => spr(t, a + 0.08 + i * 0.07, 1.5, 7);
  const kaki = (i: number) => ({x: tangga[i].x + tangga[i].w / 2, y: VH + (tangga[i].y - VH) * tumbuh(i)});
  let pos = kaki(0), putar = 0; naik.forEach((s, i) => { const k = p(t, s, s + 0.32, IO), z = kaki(i + 1); if (t >= s) { pos = {x: mix(pos.x, z.x, k), y: mix(pos.y, z.y, k) - Math.sin(k * Math.PI) * 130}; putar = Math.sin(k * Math.PI) * -10; } });
  const buka = tutup === undefined ? 1 : 1 - p(t, tutup, tutup + 0.16, IN), jatuh = tutup === undefined ? 0 : Math.max(0, t - tutup - 0.12);
  pos = {x: pos.x - jatuh * 620, y: pos.y - jatuh * 700 + jatuh * jatuh * 2600}; putar -= jatuh * 420;
  const pw = wa * 0.84, ph = pw * 1.5, px = VW - wa * 0.95, py = kaki(n).y - ph, tampak = p(t, a + 0.3, a + 0.6);
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas jenis={kertas} warna={warna} />
    <div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, opacity: tampak, perspective: 1300, background: `radial-gradient(circle at 50% 55%, #fff, ${nyala} 75%)`, boxShadow: `0 0 ${70 * buka}px ${nyala}`, border: `8px solid ${INK}`, borderBottom: 0, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '100% 50%', transform: `rotateY(${78 * buka}deg)`, background: campur('#7A4B2A', INK, 0.12), overflow: 'hidden'}}>{pintu ? <Img src={`${HOST}/gambar/${pintu}`} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <>{[8, 53].map((q) => <div key={q} style={{position: 'absolute', left: '14%', right: '14%', top: `${q}%`, height: '38%', border: '5px solid rgba(0,0,0,.28)', boxShadow: 'inset 0 0 22px rgba(0,0,0,.3)'}} />)}<div style={{position: 'absolute', left: '7%', top: '50%', width: 16, height: 16, borderRadius: 9, background: '#E8C46A'}} /></>}</div></div>
    {tangga.map((q, i) => <div key={i} style={{position: 'absolute', left: q.x, top: kaki(i).y, width: q.w + 1, height: VH, background: i === n ? warna : campur(warna, '#FFFFFF', i % 2 ? 0.42 : 0.55), borderTop: `11px solid ${INK}`, boxSizing: 'border-box'}} />)}
    <Alas x={jatuh ? pos.x : Math.max(VW * 0.13, pos.x)} y={pos.y + 8} r={putar} s={spr(t, a + 0.3, 2.2, 9)}>{benda}</Alas>{children}
  </AbsoluteFill>;
};

/** Timbangan: dua hal dibandingkan. miring = [[detik, derajat]]: minus = kiri turun, plus = kanan turun. kiri/kanan = {isi, at, out?}. Teks di atas y 560. */
export const Timbangan: React.FC<{a: number; kiri: {isi: React.ReactNode; at: number; out?: number}; kanan: ({isi: React.ReactNode; at: number; out?: number})[]; miring: [number, number][]; warna?: string; kertas?: Kertas; children?: React.ReactNode}> = ({a, kiri, kanan, miring, warna = RED, kertas = 'titik', children}) => {
  const t = useT(), r = miring.reduce((q, [s, v], i) => q + (v - (i ? miring[i - 1][1] : 0)) * spr(t, s, 1.3, 4.5), 0) + Math.sin(t * 1.5) * 0.5, cx = VW / 2, cy = VH * 0.36, L = VW * 0.315, tali = VH * 0.23, q = masuk(t, a), rad = (r * Math.PI) / 180;
  const sisi = (s: 1 | -1) => ({x: cx + s * Math.cos(rad) * L, y: cy + s * Math.sin(rad) * L}), pw = VW * 0.185;
  const piring = (s: 1 | -1, isi: {isi: React.ReactNode; at: number; out?: number}[]) => { const e = sisi(s), y = e.y + tali; return <React.Fragment key={s}><svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}><path d={`M${e.x} ${e.y}L${e.x - pw + 14} ${y}M${e.x} ${e.y}L${e.x + pw - 14} ${y}`} stroke={INK} strokeWidth={7} fill="none" /></svg>
    {isi.filter((b) => t >= b.at && t < (b.out ?? 1e9) + 0.2).map((b, i) => { const m = p(t, b.at, b.at + 0.32, IN), o = p(t, b.out ?? 1e9, (b.out ?? 1e9) + 0.2, IN); return <Alas key={i} x={e.x + o * s * 500} y={y + 10 - (1 - m) * 1100}>{b.isi}</Alas>; })}
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}><path d={`M${e.x - pw} ${y}Q${e.x} ${y + 130} ${e.x + pw} ${y}Z`} fill={warna} /></svg></React.Fragment>; };
  const A = sisi(-1), B = sisi(1);
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas jenis={kertas} warna={warna} /><AbsoluteFill style={{transform: `translateY(${(1 - q) * VH * 0.8}px)`}}>
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}><path d={`M${cx} ${cy}V${VH * 0.85}`} stroke={INK} strokeWidth={36} /><path d={`M${cx - 220} ${VH * 0.85}H${cx + 220}`} stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d={`M${A.x} ${A.y}L${B.x} ${B.y}`} stroke={INK} strokeWidth={24} strokeLinecap="round" /></svg>
    {piring(-1, [kiri])}{piring(1, kanan)}<div style={{position: 'absolute', left: cx - 33, top: cy - 33, width: 66, height: 66, borderRadius: 40, boxSizing: 'border-box', border: `9px solid ${INK}`, background: YEL}} />
  </AbsoluteFill>{children}</AbsoluteFill>;
};

/** Penggaris yang memanjang di antara dua benda: jarak, waktu, proses. tinggi = [[detik, piksel]] berurutan. puncak menempel di ujung atas, kaki di dasar.
 *  satuan = tulisan tiap garis besar, dihitung dari bawah (hanya angka yang diucapkan pembicara). Teks di atas y 480. */
export const Penggaris: React.FC<{a: number; tinggi: [number, number][]; puncak?: React.ReactNode; atPuncak?: number; kaki?: React.ReactNode; atKaki?: number; x?: number; dasar?: number; w?: number; satuan?: (i: number) => string; warna?: string; kertas?: Kertas; children?: React.ReactNode}> = ({a, tinggi, puncak, atPuncak = a, kaki, atKaki = a, x = VW / 2, dasar = VH * 0.74, w = 176, satuan, warna = YEL, kertas, children}) => {
  const t = useT(), h = tinggi.reduce((q, [s, v], i) => q + (v - (i ? tinggi[i - 1][1] : 0)) * p(t, s, s + 0.9, SOFT), 0), jatuh = 1 - masuk(t, atPuncak), datang = 1 - masuk(t, atKaki);
  return <AbsoluteFill style={{overflow: 'hidden'}}><AlasKertas jenis={kertas} /><AbsoluteFill style={{transform: `scale(${1 + 0.022 * Math.max(0, t - a)})`, transformOrigin: '50% 80%'}}>
    <div style={{position: 'absolute', left: x - w / 2, top: dasar - h, width: w, height: h, background: warna, boxShadow: '0 18px 30px rgba(0,0,0,.16)', overflow: 'hidden'}}>{Array.from({length: Math.ceil(h / 96)}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, bottom: (i + 1) * 96, width: (i + 1) % 5 ? w * 0.34 : w * 0.62, height: 7, background: INK}} />)}</div>
    {satuan ? Array.from({length: Math.floor(h / 480)}).map((_, i) => <div key={i} style={{position: 'absolute', left: x + w / 2 + 34, top: dasar - (i + 1) * 480 - 36, fontFamily: 'IT', fontWeight: 800, fontSize: 60, letterSpacing: '-.04em', color: INK}}>{satuan(i + 1)}</div>) : null}
    {puncak && t >= atPuncak - DULU ? <Alas x={x} y={dasar - h + 14 - jatuh * 1100} r={Math.sin(t * 1.5) * 1.2}>{puncak}</Alas> : null}
    {kaki && t >= atKaki - DULU ? <Alas x={x - datang * 1000} y={dasar + 170} r={datang * -12}>{kaki}</Alas> : null}</AbsoluteFill>{children}
  </AbsoluteFill>;
};

/** Bingkai panah di kiri dan kanan layar: tekanan, naik, peringatan. Makin lama makin tebal. Taruh di dalam isi `Bicara`; jauhkan teks 170 px dari tepi. */
export const PitaPanah: React.FC<{at: number; out?: number; w?: number; warna?: string; dasar?: string; laju?: number}> = ({at, out = 1e9, w = 118, warna = YEL, dasar = INK, laju = 170}) => {
  const t = useT(); if (t < at || t > out + 0.2) return null; const W = w * p(t, at, at + 0.35) * (1 - p(t, out, out + 0.2, IN)) * (1 + 0.1 * Math.min(3, t - at)), u = 96, g = ((t - at) * laju) % u;
  return <>{[0, 1].map((s) => <svg key={s} width={W} height={VH} viewBox={`0 0 100 ${VH}`} preserveAspectRatio="none" style={{position: 'absolute', top: 0, left: s ? VW - W : 0, background: dasar}}>{Array.from({length: Math.ceil(VH / u) + 3}).map((_, i) => { const y = i * u - g - u; return <path key={i} d={`M0 ${y + 50}L50 ${y}L100 ${y + 50}V${y + 98}L50 ${y + 48}L0 ${y + 98}Z`} fill={warna} />; })}</svg>)}</>;
};

/** Dua sampai empat foto bertumpuk miring memenuhi layar, satu per kata: daftar sifat, langkah, unsur. Teks ditulis sendiri di atasnya: garis dasar kata ke-i = panelY(i, n). */
export const panelY = (i: number, n: number) => (VH * (i + 0.72)) / n;
export const PanelFoto: React.FC<{isi: {src: string; at: number; fokus?: string}[]; redup?: number; children?: React.ReactNode}> = ({isi, redup = 0.4, children}) => {
  const t = useT(), n = isi.length, h = VH / n, m = 75;
  return <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>{isi.map((q, i) => { if (t < q.at - DULU) return null; const f = (u: number) => ({x: (i % 2 ? -1 : 1) * (1 - masuk(u, q.at)) * VW, y: 0}), at = i ? m : 0, bw = i < n - 1 ? m : 0;
    return <div key={i} style={{position: 'absolute', left: 0, top: i * h - at, width: VW, height: h + at + bw, transform: `translateX(${f(t).x.toFixed(2)}px)`}}><Laju {...cepat(f, t)} w={VW} h={h + at + bw}><div style={{position: 'absolute', inset: 0, clipPath: `polygon(0 ${i ? m * 2 : 0}px, 100% 0, 100% ${h + at + bw - (i < n - 1 ? m * 2 : 0) - 10}px, 0 100%)`}}><Img src={`${HOST}/gambar/${q.src}`} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: q.fokus ?? '50% 40%', transform: `scale(${1.05 + 0.03 * Math.min(4, t - q.at)})`}} /><div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${campur(INK, WHITE, 0.25)}, ${INK})`, opacity: redup}} /></div></Laju></div>; })}{children}</AbsoluteFill>;
};

/** Satu foto memenuhi layar, maju pelan: suasana atau tempat, 1-3 dtk. terang = foto terang, tepi atas dicerahkan supaya teks gelap terbaca. children = teks, Jalur, Coret. */
export const FotoPenuh: React.FC<{a: number; src: string; fokus?: string; bw?: boolean; terang?: boolean; redup?: number; maju?: number; duoton?: string; children?: React.ReactNode}> = ({a, src, fokus = '50% 50%', bw, terang, redup = 0.55, maju = 0.045, duoton, children}) => {
  const t = useT(), c = terang ? '#FFFFFF' : INK;
  return <AbsoluteFill style={{background: INK, overflow: 'hidden'}}><AbsoluteFill style={{isolation: 'isolate', transform: `scale(${1.03 + maju * Math.max(0, t - a)})`}}><Img src={`${HOST}/gambar/${src}`} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: fokus, filter: bw || duoton ? 'grayscale(1) contrast(1.15)' : undefined}} />{duoton ? <AbsoluteFill style={{background: duoton, mixBlendMode: 'color'}} /> : null}</AbsoluteFill>
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${c}, transparent 42%${terang ? '' : `, transparent 62%, ${INK}`})`, opacity: redup}} />{children}</AbsoluteFill>;
};

/** Garis lurus di permukaan foto (jalan, lantai) menuju titik hilang, lalu bendera berdiri di ujungnya. x, y = titik hilang di layar. */
export const Jalur: React.FC<{at: number; x: number; y: number; kaki?: number; lebar?: number; bendera?: number; warna?: string; warnaBendera?: string}> = ({at, x, y, kaki = x, lebar = 150, bendera, warna = YEL, warnaBendera = RED}) => {
  const t = useT(); if (t < at) return null; const k = p(t, at, at + 0.7, SOFT), y1 = mix(VH, y, k), x1 = mix(kaki, x, k), w1 = mix(lebar, 8, k), b = bendera === undefined ? 0 : spr(t, bendera, 1.8, 7), H = 260 * b, g = Math.sin(t * 5) * 9;
  return <svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}><path d={`M${kaki - lebar / 2} ${VH}L${x1 - w1 / 2} ${y1}L${x1 + w1 / 2} ${y1}L${kaki + lebar / 2} ${VH}Z`} fill={warna} opacity={0.94} />{b > 0.01 ? <><path d={`M${x} ${y}V${y - H}`} stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={`M${x + 5} ${y - H}q80 ${-18 + g} 158 ${26 + g}l-34 42l34 46q-80 ${-34 - g} -158 ${-14 - g}Z`} fill={warnaBendera} transform={`translate(${x} ${y - H}) scale(${b}) translate(${-x} ${-(y - H)})`} /></> : null}</svg>;
};

/** Tangan menulis sendiri: garis muncul tepat di ujung alat tulis. garis = daftar {titik: [[x, y], ...], at, d?}, dihubungkan lurus-halus. tangan = foto potongan, ujung = [0..1, 0..1] letak ujung alat tulis di foto itu. Latar: foto papan tulis lewat FotoPenuh, atau AlasKertas. */
export const Menulis: React.FC<{garis: {titik: [number, number][]; at: number; d?: number}[]; tangan?: string; w?: number; ujung?: [number, number]; warna?: string; tebal?: number}> = ({garis, tangan, w = 700, ujung = [0.05, 0.08], warna = WHITE, tebal = 44}) => {
  const t = useT(), di = (q: [number, number][], k: number): [number, number] => { const L = q.slice(1).map((b, i) => Math.hypot(b[0] - q[i][0], b[1] - q[i][1])), T = L.reduce((x, y) => x + y, 0); let s = k * T; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const m = L[i] ? Math.min(1, s / L[i]) : 0; return [mix(q[i][0], q[i + 1][0], m), mix(q[i][1], q[i + 1][1], m)]; } s -= L[i]; } return q[0]; };
  const jauh: [number, number] = [VW + 260, VH * 0.75]; let pen = jauh;
  garis.forEach((g, i) => { const d = g.d ?? 0.5, dari = i ? garis[i - 1].titik[garis[i - 1].titik.length - 1] : jauh, sb = i ? garis[i - 1].at + (garis[i - 1].d ?? 0.5) : 0, m0 = Math.max(sb, g.at - 0.4); if (t >= m0) { const m = p(t, m0, g.at, SOFT); pen = t < g.at ? [mix(dari[0], g.titik[0][0], m), mix(dari[1], g.titik[0][1], m)] : di(g.titik, p(t, g.at, g.at + d, IO)); } });
  return <><svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}>{garis.map((g, i) => { if (t <= g.at) return null; const k = p(t, g.at, g.at + (g.d ?? 0.5), IO), N = 60, s = Array.from({length: Math.max(2, Math.ceil(N * k) + 1)}).map((_, j, u) => di(g.titik, (k * j) / (u.length - 1))); return <path key={i} d={'M' + s.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={warna} strokeWidth={tebal} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.93} />; })}</svg>
    {tangan ? <div style={{position: 'absolute', left: pen[0], top: pen[1], width: w, transform: `translate(${-ujung[0] * 100}%,${-ujung[1] * 100}%)`}}><Foto src={tangan} w={w} /></div> : null}</>;
};

/** Bulatan nomor di depan judul butir: 1, 2, 3. */
export const Nomor: React.FC<{n: number | string; at: number; out?: number; x?: number; y: number; z?: number; warna?: string}> = ({n, at, out = 1e9, x = 130, y, z = 108, warna = YEL}) => { const t = useT(); return t < at || t >= out ? null : <div style={{position: 'absolute', left: x - z / 2, top: y - z / 2, width: z, height: z, borderRadius: z, background: warna, color: '#141210', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'IT', fontWeight: 860, fontSize: z * 0.56, transform: `scale(${spr(t, at, 2.6, 9)})`}}>{n}</div>; };

/** Toga wisuda gambar datar, lebar w. Contoh benda kecil yang digambar dari kode. */
export const Toga: React.FC<{w?: number; warna?: string; tali?: string}> = ({w = 250, warna = INK, tali = YEL}) => <svg width={w} height={w * 0.72} viewBox="0 0 250 180" style={{display: 'block', filter: 'drop-shadow(0 12px 12px rgba(0,0,0,.25))'}}><path d="M62 82V146Q125 184 188 146V82Z" fill={campur(warna, '#000000', 0.25)} /><path d="M62 134Q125 172 188 134V146Q125 184 62 146Z" fill={campur(warna, '#ffffff', 0.2)} /><path d="M125 4L248 62L125 120L2 62Z" fill={warna} /><path d="M125 4L248 62L125 62Z" fill={campur(warna, '#ffffff', 0.14)} /><path d="M125 60Q214 66 218 122" stroke={tali} strokeWidth={6} fill="none" /><circle cx={125} cy={60} r={8} fill={tali} /><path d="M211 118h14l5 50h-24Z" fill={tali} /></svg>;
void LIN;
