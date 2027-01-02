/** Peta perjalanan: garis pantai asli, kamera mengikuti rute, pin jatuh di tiap tempat. Panduan: references/patokan.md (Adegan penjelas).
 *  Bentuk daratan: Natural Earth (domain publik) lewat paket world-atlas. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import DUNIA from 'world-atlas/countries-10m.json';
import {campur, cepat, hex, INK, Laju, LIN, LUNCUR, mix, p, RED, SAMBUNG, useT, VH, VW, WHITE, YEL} from './kit';
import {KartuFoto} from './foto';
import {Selotip} from './modern';

type XY = [number, number];
/** lon, lat = bujur, lintang dalam derajat (selatan dan barat minus). at = detik kamera tiba di sana, tepat saat namanya diucapkan. n = label besar, atas = kata pengantar kecil, foto = berkas di media/gambar, zoom = lebih dekat (>1) atau lebih jauh (<1). */
export type Singgah = {lon: number; lat: number; at: number; n?: string; atas?: string; foto?: string; fokus?: string; zoom?: number};
const merc = (lon: number, lat: number): XY => [(lon * Math.PI) / 180, -Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))];
const T0 = DUNIA as any, [KX, KY] = T0.transform.scale, [GX, GY] = T0.transform.translate;
const GARIS = new Map<number, XY[]>();
const garis = (i: number): XY[] => { const n = i < 0 ? ~i : i; let g = GARIS.get(n); if (!g) { let x = 0, y = 0; g = (T0.arcs[n] as number[][]).map(([a, b]) => { x += a; y += b; return merc(x * KX + GX, Math.max(-84, Math.min(84, y * KY + GY))); }); GARIS.set(n, g); } return i < 0 ? [...g].reverse() : g; };
/** jalur SVG tiap negara yang menyentuh kotak [x0,y0,x1,y1]; titik yang lebih rapat dari 1/skala piksel dilewati. d = pantai rinci, h = pantai kasar untuk bayangan laut yang tebal (jauh lebih ringan digambar) */
const daratan = (k: number[], o: XY, skala: number) => (T0.objects.countries.geometries as any[]).flatMap((g) => {
  const P: number[][][] = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : []; let d = '', h = '';
  for (const q of P) for (const ring of q) {
    let w = 0, l0: number | null = null; const t = (ring as any as number[]).flatMap((i) => garis(i)).map(([x, y]): XY => { if (l0 !== null && Math.abs(x - l0) > Math.PI) w += x > l0 ? -2 * Math.PI : 2 * Math.PI; l0 = x; return [x + w, y]; }); // pulau yang melintasi garis 180 derajat tetap utuh
    let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const [x, y] of t) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); e = Math.max(e, y); }
    if (c < k[0] || a > k[2] || e < k[1] || b > k[3] || (c - a + e - b) * skala < 3) continue;
    let u: XY | null = null, v: XY | null = null; const s: string[] = [], r: string[] = [];
    for (const m of t) { const luar = m[0] < k[0] || m[0] > k[2] || m[1] < k[1] || m[1] > k[3]; if (u && Math.hypot(m[0] - u[0], m[1] - u[1]) * skala < (luar ? 60 : 0.9)) continue; u = m; const e = `${((m[0] - o[0]) * skala).toFixed(1)} ${((m[1] - o[1]) * skala).toFixed(1)}`; s.push(e); if (!v || Math.hypot(m[0] - v[0], m[1] - v[1]) * skala >= 9) { v = m; r.push(e); } }
    if (s.length > 2) d += `M${s.join('L')}Z`; if (r.length) h += `M${r.join('L')}Z`;
  }
  return d ? [{n: g.properties.name as string, d, h}] : [];
});
/** Kamera terbang dari tempat ke tempat; garis putus-putus memanjang di bawahnya. Satu tempat saja juga boleh (kamera turun mendekat).
 *  sorot = nama negara (bahasa Inggris, contoh 'Indonesia') yang diberi warna label. warna = warna laut dan garis, bawaannya warna utama. */
export const Peta: React.FC<{a: number; b: number; rute: Singgah[]; sorot?: string[]; warna?: string; children?: React.ReactNode}> = ({a, b, rute, sorot = [], warna = RED, children}) => {
  const t = useT(), kunci = JSON.stringify(rute), JX = VW / 2, pusat = (i: number) => VH * (rute[i].foto ? 0.33 : 0.46), LAUT = campur(warna, '#F4F8F6', 0.66), TEPI = campur(warna, INK, 0.25);
  const M = React.useMemo(() => {
    const T = rute.map((q) => merc(q.lon, q.lat)), jarak = T.slice(1).map((q, i) => Math.hypot(q[0] - T[i][0], q[1] - T[i][1])).map((d) => Math.max(d, 1e-4)), tengah = [...jarak].sort((x, y) => x - y)[jarak.length >> 1] ?? 0.05, U = Math.min(VW, VH * 0.8);
    const S = rute.map((q, i) => { const dekat = Math.min(jarak[i - 1] ?? 1e9, jarak[i] ?? 1e9), d = dekat > 1e8 ? tengah : Math.max(tengah / 2.4, Math.min(tengah * 2.4, dekat)); return Math.min(60000, (U * 0.6) / d) * (q.zoom ?? 1); });
    const s0 = Math.max(...S), kecil = Math.min(...S) * 0.5, px = (VW / 2 + 200) / kecil, py = (VH * 0.66 + 200) / kecil, xs = T.map((q) => q[0]), ys = T.map((q) => q[1]), K = [Math.min(...xs) - px, Math.min(...ys) - py, Math.max(...xs) + px, Math.max(...ys) + py];
    return {T, S, s0, o: T[0], negara: daratan(K, T[0], s0)};
  }, [kunci]);
  // perjalanan kamera: berangkat sebelum `at`, tiba tepat di `at`
  const kaki = (s: number, i: number) => { const at = rute[i].at, D = Math.max(0.55, Math.min(1.5, (at - rute[i - 1].at) * 0.75)); return p(s, at - D * 0.72, at + D * 0.28, SAMBUNG); };
  const kamera = (s: number) => {
    let x = M.T[0][0], y = M.T[0][1], z = 1 / M.S[0], j = pusat(0);
    for (let i = 1; i < rute.length; i++) { const k = kaki(s, i); if (k <= 0) break; const d = Math.hypot(M.T[i][0] - M.T[i - 1][0], M.T[i][1] - M.T[i - 1][1]); x = mix(M.T[i - 1][0], M.T[i][0], k); y = mix(M.T[i - 1][1], M.T[i][1], k); j = mix(pusat(i - 1), pusat(i), k); z = mix(1 / M.S[i - 1], 1 / M.S[i], k) + (Math.sin(k * Math.PI) * d * 0.32) / VW; }
    return {x, y, j, z: (1 / z) * mix(0.72, 1, p(s, a - 0.3, a + 0.9, LUNCUR)) * mix(0.9, 1.1, p(s, a, b, LIN))}; // kamera terus merayap maju, juga sesudah tiba
  };
  const c = kamera(t), layar = (q: XY): XY => [JX + (q[0] - c.x) * c.z, c.j + (q[1] - c.y) * c.z], f = (s: number) => { const k = kamera(s); return {x: -k.x * c.z, y: k.j - k.y * c.z}; };
  const jalur = (i: number, k: number) => { const A = M.T[i - 1], B = M.T[i], n = 48, l: string[] = [], bx = (B[1] - A[1]) * 0.14, by = (A[0] - B[0]) * 0.14, m = Math.round(n * k); for (let j = 0; j <= m; j++) { const u = Math.min(k, j / n), q = layar([mix(A[0], B[0], u) + bx * 4 * u * (1 - u), mix(A[1], B[1], u) + by * 4 * u * (1 - u)]); l.push(`${q[0].toFixed(1)} ${q[1].toFixed(1)}`); } return l; };
  const tf = `translate(${JX} ${c.j.toFixed(2)}) scale(${c.z / M.s0}) translate(${((M.o[0] - c.x) * M.s0).toFixed(2)} ${((M.o[1] - c.y) * M.s0).toFixed(2)})`, D = M.negara.map((q) => q.h).join('');
  return <AbsoluteFill style={{overflow: 'hidden', background: LAUT}}><Laju {...cepat(f, t)} rana={0.01} maks={16}>
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}><g transform={tf} strokeLinejoin="round">
      <path d={D} fill="none" stroke={hex(TEPI, 0.13)} strokeWidth={64} vectorEffect="non-scaling-stroke" /><path d={D} fill="none" stroke={hex(TEPI, 0.16)} strokeWidth={26} vectorEffect="non-scaling-stroke" />
      {M.negara.map((q, i) => <path key={i} d={q.d} fill={sorot.includes(q.n) ? campur(YEL, '#F3ECDC', 0.35) : ['#F4EFE2', '#EEE7D6', '#F7F3E9'][q.n.length % 3]} stroke={hex('#8A7B5E', 0.45)} strokeWidth={2} vectorEffect="non-scaling-stroke" />)}</g></svg>
    <AbsoluteFill style={{background: `radial-gradient(85% 60% at 50% 40%, rgba(255,255,255,.16), rgba(255,255,255,0) 60%), radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 62%, ${hex(INK, 0.3)})`}} />
    <svg width={VW} height={VH} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{rute.map((_, i) => { if (!i) return null; const k = kaki(t, i); if (k <= 0) return null; const l = jalur(i, k), u = l[l.length - 1].split(' ').map(Number); return <g key={i}><path d={`M${l.join('L')}`} fill="none" stroke={WHITE} strokeWidth={15} strokeLinecap="round" opacity={0.75} /><path d={`M${l.join('L')}`} fill="none" stroke={TEPI} strokeWidth={8} strokeDasharray="22 18" strokeLinecap="round" />{k < 1 ? <circle cx={u[0]} cy={u[1]} r={15} fill={TEPI} stroke={WHITE} strokeWidth={6} /> : null}</g>; })}</svg>
  </Laju>
    {rute.map((q, i) => { const at = i ? q.at : Math.max(q.at, a), k = p(t, at - 0.22, at + 0.3, LUNCUR); if (k <= 0) return null; const [x, y] = layar(M.T[i]), lalu = i + 1 < rute.length ? kaki(t, i + 1) : 0, s = mix(1, 0.62, lalu), g = p(t, at, at + 0.9); return <React.Fragment key={i}>
      {g > 0 && g < 1 ? <div style={{position: 'absolute', left: x - 120 * g, top: y - 50 * g, width: 240 * g, height: 100 * g, borderRadius: '50%', border: `6px solid ${hex(TEPI, 0.7 * (1 - g))}`}} /> : null}
      <div style={{position: 'absolute', left: x - 22 * s, top: y - 9 * s, width: 44 * s, height: 18 * s, borderRadius: '50%', background: `rgba(0,0,0,${0.3 * k})`, filter: 'blur(5px)'}} />
      <svg width={120} height={150} viewBox="-60 -140 120 150" style={{position: 'absolute', left: x - 60, top: y - 140, overflow: 'visible', transformOrigin: '60px 140px', transform: `translateY(${(-(1 - k) * 420).toFixed(1)}px) scale(${s}) rotate(${((1 - k) * -14).toFixed(2)}deg)`}}><path d="M0 0C-12 -26 -44 -52 -44 -88A44 44 0 1 1 44 -88C44 -52 12 -26 0 0Z" fill={YEL} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><circle cx={0} cy={-88} r={16} fill={INK} /></svg></React.Fragment>; })}
    {rute.map((q, i) => { const n = rute[i + 1], D = n ? Math.max(0.55, Math.min(1.5, (n.at - q.at) * 0.75)) : 0, out = n ? Math.max(q.at + 0.35, n.at - D * 0.72) : 1e9; return <React.Fragment key={`k${i}`}>
      {q.foto ? <KartuFoto src={q.foto} at={q.at + 0.05} out={out} x={VW / 2} y={VH * 0.575} w={Math.min(VW, VH * 0.6) * 0.7} h={Math.min(VW, VH * 0.6) * 0.66} r={i % 2 ? 3 : -3} dari={i % 2 ? -1 : 1} fokus={q.fokus} warna={warna} redup={0.12} /> : null}
      {q.atas ? <Selotip c={q.atas} at={q.at - 0.25} out={out} x={70} y={VH * 0.115} z={68} r={-2} bg={INK} col={WHITE} /> : null}
      {q.n ? <Selotip c={q.n} at={q.at} out={out} x={i % 2 ? 90 : 200} y={VH * (q.foto ? 0.745 : 0.64)} z={150} r={i % 2 ? -3 : 2} /> : null}</React.Fragment>; })}
    {children}</AbsoluteFill>;
};
