/** Transisi mulus: benda dari adegan lama BERUBAH MENJADI adegan baru, dengan kabur gerak sungguhan.
 *  Dasar dan cara memilih: references/transisi-mulus.md. Waktu = detik video jadi, posisi = piksel kanvas. */
import React from 'react';
import {AbsoluteFill, Easing, random} from 'remotion';
import {campur, GeserWaktu, IN, INK, LIN, lebar, mix, OUT, p, useT, VH, VW, WHITE, YEL} from './kit';

/** lama rana terbuka (detik). 0,02 = kabur sekelas film 24 fps, tetap terasa di video 60 fps */
export const RANA = 0.02;
/** mendekat: pelan lalu makin cepat, diputus di puncak. menjauh: melesat lalu mendarat halus. DARAT: mendekat lalu mendarat halus, untuk tujuan yang bergambar (wajah, foto) */
export const DEKAT = Easing.bezier(0.42, 0, 0.8, 0.82), JAUH = Easing.bezier(0.1, 0.72, 0.16, 1), DARAT = Easing.bezier(0.5, 0, 0.3, 1);
/** Skala lewat kedalaman, seperti kamera 3D: 1/skala yang berubah rata, bukan skalanya. Zoom biasa terasa datar karena melewatkan ini. */
export const dalam = (a: number, b: number, k: number) => 1 / mix(1 / a, 1 / b, k);

/* ---------- kabur gerak ---------- */
const Di = React.createContext(false);
/** Rata-rata n gambar tanpa merusak warna: dipasang berpasangan (1/2 + 1/2), bukan n lapis x 1/n yang membuat warna gelap kehijauan. */
const Rata: React.FC<{isi: React.ReactNode[]}> = ({isi}) => { const n = isi.length; if (n === 1) return <>{isi[0]}</>; const s: React.CSSProperties = {position: 'absolute', inset: 0, opacity: 0.5}; return <div style={{position: 'absolute', inset: 0, isolation: 'isolate'}}><div style={s}><Rata isi={isi.slice(0, n / 2)} /></div><div style={{...s, mixBlendMode: 'plus-lighter' as any}}><Rata isi={isi.slice(n / 2)} /></div></div>; };
/** isi yang digambar dari waktu setempat; dipakai supaya gambar tidak dimuat ulang tiap frame */
export const PerWaktu: React.FC<{g: (t: number) => React.ReactNode}> = ({g}) => <>{g(useT())}</>;
const pangkat = (x: number, maks: number) => Math.min(maks, x <= 1 ? 1 : 2 ** Math.ceil(Math.log2(x)));
/** Kabur gerak: isi digambar n kali (2, 4, 8, 16) di waktu yang sedikit berbeda lalu dirata-rata. Isi harus memakai useT(). n = 1 berarti tajam dan gratis. batas = [x0, y0, x1, y1] daerah yang dilewati benda. Kabur di dalam Kabur otomatis tidak digandakan. */
export const Kabur: React.FC<{n: number; rana?: number; halus?: number; batas?: [number, number, number, number]; children: React.ReactNode}> = ({n, rana = RANA, halus = 0, batas, children}) => {
  const dalamKabur = React.useContext(Di), g = React.useContext(GeserWaktu), m = dalamKabur ? 1 : pangkat(n, 16);
  if (m === 1) return <>{children}</>;
  const isi = Array.from({length: m}).map((_, i) => <GeserWaktu.Provider key={i} value={g + ((i + 0.5) / m - 0.5) * rana}><Di.Provider value={true}>{children}</Di.Provider></GeserWaktu.Provider>);
  const [x0, y0, x1, y1] = batas ? [Math.max(-20, Math.floor(batas[0])), Math.max(-20, Math.floor(batas[1])), Math.min(VW + 20, Math.ceil(batas[2])), Math.min(VH + 20, Math.ceil(batas[3]))] : [0, 0, VW, VH]; if (x1 <= x0 || y1 <= y0) return null;
  // lapisan dipotong sebesar daerah geraknya: lapisan seukuran kanvas membuat render 5-10 kali lebih lama
  return <div style={{position: 'absolute', left: x0, top: y0, width: x1 - x0, height: y1 - y0, overflow: 'hidden', filter: halus > 0.6 ? `blur(${halus.toFixed(1)}px)` : undefined}}><Rata isi={isi.map((c, i) => <div key={i} style={{position: 'absolute', left: -x0, top: -y0, width: VW, height: VH}}>{c}</div>)} /></div>;
};
export type Pose = {x: number; y: number; s?: number; sx?: number; sy?: number; r?: number; rx?: number; ry?: number; o?: number};
const RAD = Math.PI / 180, PERSP = 1700;
const sudut = (q: Pose, w: number, h: number) => { const c = Math.cos((q.r ?? 0) * RAD), d = Math.sin((q.r ?? 0) * RAD), s = q.s ?? 1; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const ry = (q.ry ?? 0) * RAD, rx = (q.rx ?? 0) * RAD, z = PERSP / (PERSP + (i * w / 2) * s * Math.sin(ry) * 0.8), a = (i * w / 2) * s * (q.sx ?? 1) * Math.cos(ry) * z, b = (j * h / 2) * s * (q.sy ?? 1) * Math.cos(rx) * z; return [q.x + a * c - b * d, q.y + a * d + b * c]; }); };
/** jarak tempuh terjauh (px) sebuah kotak selama rana terbuka */
export const jarak = (f: (t: number) => Pose, t: number, w: number, h: number, rana = RANA) => { const a = sudut(f(t - rana / 2), w, h), b = sudut(f(t + rana / 2), w, h); return Math.max(...a.map((q, i) => Math.hypot(q[0] - b[i][0], q[1] - b[i][1]))); };
const Kotakan: React.FC<{f: (t: number) => Pose; w: number; h: number; poros?: string; oto?: boolean; children: React.ReactNode}> = ({f, w, h, poros = '50% 50%', oto, children}) => { const q = f(useT()), s = q.s ?? 1; if ((q.o ?? 1) <= 0.002) return null; return <div style={{position: 'absolute', left: oto ? q.x : q.x - w / 2, top: oto ? q.y : q.y - h / 2, width: w, height: oto ? undefined : h, opacity: q.o, transformOrigin: poros, transform: `${oto ? 'translate(-50%,-50%) ' : ''}${q.rx || q.ry ? `perspective(${PERSP}px) ` : ''}rotate(${q.r ?? 0}deg) ${q.rx || q.ry ? `rotateX(${q.rx ?? 0}deg) rotateY(${q.ry ?? 0}deg) ` : ''}scale(${Math.max(0.0001, s * (q.sx ?? 1))},${Math.max(0.0001, s * (q.sy ?? 1))})`}}>{children}</div>; };
/** Benda yang bergerak menurut f(t) -> {x, y, s, sx, sy, r, rx, ry, o}. x, y = titik tengah; oto = tinggi mengikuti isi. Banyaknya sampel kabur dihitung dari kecepatannya: diam = tajam, melesat = kabur searah gerak. */
export const Gerak: React.FC<{f: (t: number) => Pose; w: number; h: number; rana?: number; maks?: number; poros?: string; oto?: boolean; children: React.ReactNode}> = ({f, w, h, rana = RANA, maks = 16, poros, oto, children}) => { const t = useT(), d = jarak(f, t, w, h, rana), n = d < 2.5 ? 1 : pangkat(d / 7, maks); return <Kabur n={n} rana={rana} halus={n > 1 ? Math.min(7, (d / n) * 0.3) : 0} batas={oto || poros ? undefined : daerah([{f, w, h}], t, rana)}><Kotakan f={f} w={w} h={h} poros={poros} oto={oto}>{children}</Kotakan></Kabur>; };
type Benda = {f: (t: number) => Pose; w: number; h: number; isi: React.ReactNode};
const daerah = (B: Omit<Benda, 'isi'>[], t: number, rana: number): [number, number, number, number] => { const q = B.flatMap((b) => [t - rana / 2, t, t + rana / 2].flatMap((s) => sudut(b.f(s), b.w, b.h))), M = 70; return [Math.min(...q.map((c) => c[0])) - M, Math.min(...q.map((c) => c[1])) - M, Math.max(...q.map((c) => c[0])) + M, Math.max(...q.map((c) => c[1])) + M]; };
/** Banyak benda dengan satu kabur bersama (huruf, kartu orbit, tumpukan). Jauh lebih ringan daripada satu Gerak per benda. */
export const GerakBanyak: React.FC<{benda: Benda[]; rana?: number; maks?: number}> = ({benda, rana = RANA, maks = 16}) => { const t = useT(); if (!benda.length) return null; const d = Math.max(...benda.filter((b) => (b.f(t).o ?? 1) > 0.02).map((b) => jarak(b.f, t, b.w, b.h, rana)), 0); return <Kabur n={d < 2.5 ? 1 : pangkat(d / 7, maks)} rana={rana} batas={daerah(benda, t, rana)}>{benda.map((b, i) => <Kotakan key={i} f={b.f} w={b.w} h={b.h}>{b.isi}</Kotakan>)}</Kabur>; };
/** gerak melayang kecil supaya benda yang dibaca tidak pernah mati */
export const apung = (t: number, i = 0, k = 1) => ({x: Math.sin(t * 1.1 + i * 2.1) * 4 * k, y: Math.sin(t * 1.7 + i * 1.3) * 6 * k, r: Math.sin(t * 1.3 + i) * 0.8 * k});

/* ---------- estafet ---------- */
export type Kotak = {x: number; y: number; w: number; h: number; r?: number; bulat?: number};
export const PENUH: Kotak = {x: VW / 2, y: VH / 2, w: VW, h: VH, r: 0, bulat: 0};
/** Satu benda berpindah dari kotak `dari` ke kotak `ke`, dan isinya berganti di tengah jalan saat geraknya tercepat.
 *  Kartu -> layar penuh: benda itu menjadi latar adegan berikutnya. Layar penuh -> kartu: adegan lama menjadi benda di adegan baru.
 *  a..b = kapan terlihat (b biasanya at + len, disambung adegan yang gambarnya SAMA PERSIS dengan isi akhir). isi, isi2 dirancang di ukuran `ukur` lalu menutup kotak (cover).
 *  putar = derajat berbalik (180: isi2 di baliknya). lengkung = [dx, dy] simpangan jalur di tengah. pindah = porsi jalan saat isi -> isi2. */
export const Estafet: React.FC<{at: number; len?: number; a?: number; b?: number; dari: Kotak; ke: Kotak; isi: React.ReactNode; isi2?: React.ReactNode; ukur?: [number, number]; ukur2?: [number, number]; putar?: number; lengkung?: [number, number]; pindah?: [number, number]; kurva?: (n: number) => number; bayang?: boolean}> = ({at, len, a, b, dari, ke, isi, isi2, ukur = [VW, VH], ukur2 = ukur, putar = 0, lengkung = [0, 0], pindah = [0.45, 0.75], kurva, bayang = true}) => {
  const t = useT(), besar = ke.w * ke.h > dari.w * dari.h, L = len ?? (besar ? 0.5 : 0.55), e = kurva ?? (besar ? DEKAT : JAUH);
  if (t < (a ?? at) - 1e-6 || t >= (b ?? at + L) - 1e-6) return null;
  const K = (s: number) => p(s, at, at + L, e);
  const luas = (s: number) => { const k = K(s), w = dalam(dari.w, ke.w, k), h = dalam(dari.h, ke.h, k), m = Math.abs(ke.w - dari.w) > 1 ? (w - dari.w) / (ke.w - dari.w) : k; return {k, m, w, h}; };
  // ukuran kotak ikut pose lewat sx, sy supaya kecepatan tepinya terhitung
  const W0 = Math.max(dari.w, ke.w), H0 = Math.max(dari.h, ke.h);
  const f = (s: number): Pose => { const q = luas(s), kecil = 1 - Math.min(1, (q.w * q.h) / (VW * VH)), g = apung(s, dari.x, kecil), l = Math.sin(q.k * Math.PI); return {x: mix(dari.x, ke.x, q.m) + g.x + l * lengkung[0], y: mix(dari.y, ke.y, q.m) + g.y + l * lengkung[1], s: 1, sx: q.w / W0, sy: q.h / H0, r: mix(dari.r ?? 0, ke.r ?? 0, q.k) + g.r, ry: putar * q.k}; };
  const wajah = (s: number) => {
    const q = luas(s), sx = q.w / W0, sy = q.h / H0, balik = Math.abs(((putar * q.k) % 360 + 360) % 360 - 180) < 90, x = isi2 ? (putar ? (Math.abs(putar * q.k) > 90 ? 1 : 0) : p(q.k, pindah[0], pindah[1], LIN)) : 0;
    const muka = (c: React.ReactNode, [uw, uh]: [number, number], o: number) => { const z = Math.max(q.w / uw, q.h / uh); return o <= 0 ? null : <div style={{position: 'absolute', left: '50%', top: '50%', width: uw, height: uh, opacity: o, transform: `translate(-50%,-50%) scale(${z / sx},${z / sy})`}}>{c}</div>; };
    const R = mix(dari.bulat ?? 34, ke.bulat ?? 34, Math.min(1, q.m)); // sudut tidak ikut gepeng
    return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: `${R / sx}px / ${R / sy}px`, transform: putar && balik ? 'scaleX(-1)' : undefined}}>{muka(isi, ukur, x >= 1 ? 0 : 1)}{muka(isi2, ukur2, x)}</div>;
  };
  const q = luas(t), c = f(t);
  return <>{bayang && q.k < 0.97 && (besar || q.k > 0.2) ? <div style={{position: 'absolute', left: c.x - q.w / 2, top: c.y - q.h / 2 + 34, width: q.w, height: q.h, borderRadius: 40, background: 'rgba(0,0,0,.42)', filter: 'blur(38px)', transform: `perspective(${PERSP}px) rotate(${c.r}deg) rotateY(${c.ry}deg)`}} /> : null}
    <Gerak f={f} w={W0} h={H0} maks={8}><PerWaktu g={wajah} /></Gerak></>;
};

/** Kisi: satu gambar ternyata satu dari banyak (kamera mundur), lalu kamera menukik ke petak tujuan yang berisi adegan berikutnya (children).
 *  at = mulai mundur, masuk = mulai menukik. Berakhir penuh di masuk + lenMasuk, disambung adegan yang sama. isi = gambar petak seukuran kanvas; isi[0] = petak asal. awal = kotak kartu asal (perbandingan sisi sama dengan kanvas) kalau kisi lahir dari kartu, bukan dari layar penuh; petak lain lalu berdatangan dari luar. */
export const Kisi: React.FC<{at: number; masuk: number; lenMasuk?: number; len?: number; isi: React.ReactNode[]; children: React.ReactNode; tujuan?: [number, number]; kecil?: number; bg?: string; miring?: number; awal?: Kotak}> = ({at, masuk, lenMasuk = 0.75, len = 0.7, isi, children, tujuan = [1, 1], kecil = 0.2, bg = INK, miring = -5, awal = PENUH}) => {
  const t = useT(); if (t < at || t >= masuk + lenMasuk) return null;
  const G = 70, U = VW + G, V = VH + G;
  const kam = (s: number) => { const a = p(s, at, at + len, JAUH), b = p(s, masuk, masuk + lenMasuk, DARAT), z0 = dalam(awal.w / VW, kecil, a) * (1 - 0.03 * Math.max(0, s - at)), z = dalam(z0, 1, b); return {z, x: tujuan[0] * U * b, y: tujuan[1] * V * b, r: mix(awal.r ?? 0, miring, a) * (1 - b), m: 1 - Math.min(1, z), px: mix(awal.x, VW / 2, a), py: mix(awal.y, VH / 2, a), renggang: 1 + (awal.w < VW ? 2.2 * (1 - a) : 0)}; };
  const lapis = (s: number) => { const q = kam(s), nx = Math.ceil(VW / 2 / q.z / U + 0.8), ny = Math.ceil(VH / 2 / q.z / V + 0.8), cx = Math.round(q.x / U), cy = Math.round(q.y / V), sel: React.ReactNode[] = [];
    for (let j = cy - ny; j <= cy + ny; j++) for (let i = cx - nx; i <= cx + nx; i++) { const tuju = i === tujuan[0] && j === tujuan[1], asal = !i && !j; sel.push(<div key={`${i},${j}`} style={{position: 'absolute', left: i * U * q.renggang - VW / 2, top: j * V * q.renggang - VH / 2, width: VW, height: VH, overflow: 'hidden', borderRadius: Math.min(1, q.m * 3) * 90}}>{tuju ? children : isi[asal ? 0 : Math.floor(random(`ks${i},${j}`) * isi.length)]}</div>); }
    return <AbsoluteFill style={{background: bg}}><div style={{position: 'absolute', left: q.px, top: q.py, transformOrigin: '0 0', transform: `rotate(${q.r}deg) scale(${q.z}) translate(${-q.x}px,${-q.y}px)`}}>{sel}</div></AbsoluteFill>; };
  const a = kam(t - RANA / 2), b = kam(t + RANA / 2), d = Math.abs(b.z / a.z - 1) * VH * 0.5 + Math.hypot(b.x - a.x, b.y - a.y) * a.z * 0.5 + Math.abs(b.renggang - a.renggang) * V * a.z;
  return <Kabur n={d < 3 ? 1 : pangkat(d / 9, 8)} halus={Math.min(4, d / 60)}><PerWaktu g={lapis} /></Kabur>;
};

/** Piksel: latar baru (children) tumbuh kotak demi kotak dari satu sudut. Pakai di `behind` supaya orangnya tidak terpotong: hanya dunianya yang berganti. */
export const Piksel: React.FC<{at: number; len?: number; dari?: [number, number]; sel?: number; warna?: string[]; seed?: string; children: React.ReactNode}> = ({at, len = 0.45, dari = [1, 0.1], sel = 60, warna = [YEL, WHITE, campur(YEL, INK, 0.35), INK], seed = 'px', children}) => {
  const t = useT(); if (t < at) return null; if (t >= at + len + 0.12) return <AbsoluteFill>{children}</AbsoluteFill>;
  const nx = Math.ceil(VW / sel), ny = Math.ceil(VH / sel), maks = Math.hypot(Math.max(dari[0], 1 - dari[0]) * VW, Math.max(dari[1], 1 - dari[1]) * VH); let buka = ''; const kot: React.ReactNode[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = Math.hypot((i + 0.5) * sel - dari[0] * VW, (j + 0.5) * sel - dari[1] * VH) / maks, s = at + (d * 0.78 + random(`${seed}${i},${j}`) * 0.22) * (len - 0.08), k = p(t, s, s + 0.1, LIN); if (k <= 0) continue; const x = i * sel, y = j * sel;
    if (k >= 1) buka += `M${x - 0.5} ${y - 0.5}h${sel + 1}v${sel + 1}h${-sel - 1}z`; else { const u = sel * Math.min(1, k * 1.6); kot.push(<rect key={`${i},${j}`} x={x + (sel - u) / 2} y={y + (sel - u) / 2} width={u} height={u} fill={warna[Math.floor(random(`w${seed}${i},${j}`) * warna.length)]} />); } }
  return <AbsoluteFill>{buka ? <AbsoluteFill style={{clipPath: `path('${buka}')`}}>{children}</AbsoluteFill> : null}<svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}>{kot}</svg></AbsoluteFill>;
};

/** Orbit: kartu berputar mengitari orang. Pasang DUA kali dengan nilai sama: sisi="belakang" di `behind`, sisi="depan" di isi adegan. Datang dari luar, pergi terlempar makin cepat. */
export const Orbit: React.FC<{isi: React.ReactNode[]; at: number; out?: number; sisi: 'belakang' | 'depan'; x?: number; y?: number; rx?: number; ry?: number; w?: number; h?: number; laju?: number; bulat?: number}> = ({isi, at, out = 1e9, sisi, x = VW / 2, y = VH * 0.56, rx = VW * 0.46, ry = 170, w = 230, h = 320, laju = 1.5, bulat = 22}) => {
  const t = useT(); if (t < at || t > out + 0.6) return null;
  return <GerakBanyak maks={8} benda={isi.flatMap((c, i) => { const s0 = at + i * 0.045, s1 = out + i * 0.03; if (t < s0) return [];
    const f = (s: number): Pose => { const m = p(s, s0, s0 + 0.7, OUT), k = p(s, s1, s1 + 0.42, IN), th = (i / isi.length) * 6.283 + laju * (s - at) - (1 - m) * 1.6, z = Math.cos(th), R = mix(2.4, 1, m) + k * 2.2; return {x: x + Math.sin(th) * rx * R, y: y + z * ry * R + Math.sin(s * 1.6 + i) * 8, s: (0.8 + 0.24 * z) * (1 + k * 0.5), ry: Math.sin(th) * -38, r: Math.sin(th * 1.0 + i) * 7}; };
    const th = (i / isi.length) * 6.283 + laju * (t - at) - (1 - p(t, s0, s0 + 0.7, OUT)) * 1.6, depan = Math.cos(th) > 0; if (depan !== (sisi === 'depan')) return [];
    return [{f, w, h, isi: <div style={{position: 'absolute', inset: 0, borderRadius: bulat, overflow: 'hidden', boxShadow: '0 18px 34px rgba(0,0,0,.35)', filter: depan ? undefined : 'brightness(.8)'}}>{c}</div>}]; })} />;
};

/* ---------- teks ---------- */
export type Arah = 'bawah' | 'atas' | 'kiri' | 'kanan' | 'selang' | 'tarik';
/** Kata yang tiap hurufnya datang bergelombang dengan kabur gerak, lalu pergi bergelombang makin cepat. Tidak pernah memudar.
 *  dari: 'selang' = huruf ganjil dari atas, genap dari bawah. maks = lebar terbesar, kata panjang mengecil sendiri. 'tarik' = huruf raksasa memanjang yang menyusut ke tempatnya (kata kunci).
 *  Pasang `out` 0,1-0,25 dtk SETELAH kata berikutnya mulai, supaya pergi dan datang saling menimpa. */
export const Huruf: React.FC<{c: string; at: number; out?: number; x: number; y: number; z: number; k?: 'sans' | 'serif' | 'ital'; w?: number; col?: string; al?: 'l' | 'c' | 'r'; dari?: Arah; ke?: 'atas' | 'bawah' | 'kiri' | 'kanan'; jeda?: number; d?: number; jauh?: number; maks?: number; bebas?: boolean}> = ({c, at, out = 1e9, x, y, z: z0, k = 'sans', w = 760, col = WHITE, al = 'l', dari = 'selang', ke = 'atas', jeda = 0.028, d = 0.42, jauh = 1.5, maks = VW - 140, bebas}) => {
  const z = z0 * Math.min(1, maks / lebar(c, z0, k, w)), t = useT(), H = [...c], n = H.length, D1 = 0.3, j1 = Math.min(0.022, 0.16 / n); if (t < at || t > out + D1 + n * j1) return null;
  const W0 = lebar(c, z, k, w), X = al === 'l' ? x : al === 'r' ? x - W0 : x - W0 / 2, J = Math.max(z * jauh, 90), sp = k === 'sans' ? 0.017 : 0, tenang = t > at + n * jeda + d * 0.6 && t < out;
  const huruf: React.CSSProperties = {fontFamily: k === 'sans' ? 'IT' : 'IS', fontStyle: k === 'ital' ? 'italic' : 'normal', fontWeight: k === 'sans' ? w : 400, fontSize: z, lineHeight: 1.12, whiteSpace: 'pre', color: col, letterSpacing: 0};
  return <>
    <div data-w={c} data-z={z} data-bebas={bebas || !tenang ? 1 : 0} style={{...huruf, position: 'absolute', left: X, top: y - z * 0.86, visibility: 'hidden'}}><span style={{display: 'inline-block', width: W0}}>{c.slice(0, 1)}</span></div>
    <GerakBanyak benda={H.flatMap((h, i) => { if (h === ' ') return []; const s0 = at + i * jeda, s1 = out + i * j1; if (t < s0 || t > s1 + D1) return [];
      const lw = lebar(h, z, k, w) + z * 0.06, lx = X + lebar(H.slice(0, i + 1).join(''), z, k, w) - lebar(h, z, k, w) + lw / 2 - z * (0.03 + sp), ly = y - z * 0.86 + z * 0.56, arah = dari === 'selang' ? (i % 2 ? 'bawah' : 'atas') : dari;
      const f = (s: number): Pose => { const e = p(s, s0, s0 + d, Easing.bezier(0.14, 0.9, 0.24, 1.04)), q = 1 - e, o = p(s, s1, s1 + D1, IN), g = J * q, l = 1.35 * (ke === 'atas' || ke === 'bawah' ? (ke === 'atas' ? y : VH - y + z) : ke === 'kiri' ? lx + lw : VW - lx + lw) * o;
        const tr = arah === 'tarik', sy = (tr ? 1 + 1.5 * q : 1) * (1 + o * 0.5), hanyut = 1.2 * Math.sin(s * 1.6 + i * 0.7) * (z / 200);
        return {x: lx + (arah === 'kiri' ? -g : arah === 'kanan' ? g : 0) + (ke === 'kiri' ? -l : ke === 'kanan' ? l : 0) + (tr ? (i - (n - 1) / 2) * z * 0.22 * q : 0), y: ly + (arah === 'atas' ? -g : arah === 'bawah' ? g : 0) + (ke === 'atas' ? -l : ke === 'bawah' ? l : 0) - (tr ? z * 0.62 * 1.12 * 0.5 * (sy - 1) : 0) + hanyut, sx: tr ? 1 + 0.5 * q : 1, sy, r: (arah === 'atas' ? -9 : arah === 'bawah' ? 9 : 0) * q, o: p(s, s0, s0 + 0.07, LIN)}; };
      return [{f, w: lw, h: z * 1.12, isi: <div style={{...huruf, position: 'absolute', left: z * 0.03, top: 0}}>{h}</div>}]; })} />
  </>;
};
