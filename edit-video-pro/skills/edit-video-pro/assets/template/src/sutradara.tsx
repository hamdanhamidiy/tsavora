/** Sutradara: menggambar semua adegan dari rencana.json. Main.tsx dibuat oleh scripts/rencana.py dan hanya berisi data; letak, kamera, dan geraknya diputuskan di sini.
 *  Menambah resep: buat varian baru di salah satu adegan di bawah, lalu daftarkan namanya di VARIAN (scripts/rencana.py). Panduan: references/rencana.md */
import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {ayun, Cam, campur, CLIPS, diKlip, HOST, hex, INK, Kanvas, LIN, LUNCUR, masuk, mix, p, pergi, Rentang0, RED, SEG, SOFT, Stage, Tempat, useT, VH, VW, WHITE, YEL, lebar, W} from './kit';
import {AlasKertas, Bidang, Bentuk, Coret, GAYA, Grafik, Kata, KartuMiring, Kerumunan, Kolase, Meja, Panggung, Selotip, Susunan, tinta} from './modern';
import {Angka, Chat, Daftar, FilmLama, Kartu, Latar, Penutup, Siluet} from './adegan';
import {KartuFoto, Potongan} from './foto';
import {FotoPenuh, Nomor, PanelFoto, Tangga, Timbangan} from './ilustrasi';
import {Peta} from './peta';
import {Seharian} from './jam';
import {Lewat, Rangkai} from './sambung';
import {Bait, Bait1, K1, M, Syair, U, Zona} from './naskah';
import {KHUSUS} from './khusus';

/** utuh = 1: foto persegi (jpg); selain itu potongan tembus (webp) */
export type Foto1 = {src: string; at: number; utuh?: number; fokus?: string};
/** satu adegan yang sudah dihitung rencana.py. j = jenis, v = varian, arah = sisi (1 kanan, -1 kiri), tingkat = jarak kamera 0..2, d = isi khusus tiap jenis */
export type Adegan1 = {j: string; v: string; a: number; b: number; lewat?: Lewat; warna?: number; arah?: number; tingkat?: number; susunan?: Susunan; bentuk?: Bentuk; bait: Bait1[]; foto?: Foto1[]; d?: any};
type Q = {q: Adegan1};
const V = VH > VW, LZ = VW - 2 * M, AMAN = VH * (V ? 0.872 : 0.92); // di bawah AMAN tertutup tombol TikTok dan Reels

/* ---------- kamera yang mengikuti wajah ---------- */
type K4 = {l: number; t: number; r: number; b: number};
const med = (x: number[]) => [...x].sort((a, b) => a - b)[x.length >> 1], ingat: Record<string, number[]> = {};
/** kotak wajah khas sebuah klip, dalam piksel video mentah: [x, y, w, h] */
const wajahDi = (id: string) => ingat[id] ??= (() => { const g = SEG[id]; if (!g) return [0, 0, 1, 1]; const w = (g.wajah ?? []).filter((q): q is number[] => !!q); return w.length ? [0, 1, 2, 3].map((i) => med(w.map((q) => q[i]))) : [g.w * 0.36, g.h * 0.12, g.w * 0.28, g.h * 0.3]; })();
const klipDi = (t: number) => CLIPS.find((k) => t < k.end - 1e-6) ?? CLIPS[CLIPS.length - 1];
/** Kamera yang menaruh wajah di (x, y) kanvas. tingkat 0 jauh, 1 sedang, 2 dekat. kotak = letak wajah yang sebenarnya sesudah dibatasi tepi footage. */
const bidik = (id: string, tingkat: number, x = 0.5, y = 0.42, kali = 1): {cam: Cam; kotak: K4} => {
  const g = SEG[id]; if (!g) throw new Error(`Klip "${id}" belum diolah: jalankan scripts/footage.py`);
  const f = wajahDi(id), s0 = Math.max(VW / g.w, VH / g.h), T = V ? [0.2, 0.25, 0.31] : [0.34, 0.44, 0.56], a = Math.max(s0 * (V ? 1 : 1.15), (T[0] * VH) / f[3]), s = Math.min(Math.max(a * [1, 1.25, 1.55][tingkat], Math.min((T[tingkat] * VH) / f[3], a * 1.7)), Math.max(s0 * 1.7, 1.35)) * kali;
  const cx = Math.max(VW / 2 / s, Math.min(g.w - VW / 2 / s, f[0] + f[2] / 2 - ((x - 0.5) * VW) / s)), cy0 = f[1] + f[3] / 2 - ((y - 0.5) * VH) / s, cy = Math.max(g.wall ? -600 : VH / 2 / s, Math.min(g.h - VH / 2 / s, cy0));
  return {cam: {cx, cy, s}, kotak: {l: (f[0] - cx) * s + VW / 2, r: (f[0] + f[2] - cx) * s + VW / 2, t: (f[1] - cy) * s + VH / 2, b: (f[1] + f[3] - cy) * s + VH / 2}};
};
type Bidik = {tingkat: number; x?: number; y?: number};
/** Daerah wajah selama kamera `Orang` merayap sampai `zum` kali: titik bidiknya tetap, hanya membesar dari tengah layar. Ruang teks dihitung dari sini, bukan dari bidik(..., kali) yang boleh bergeser lebih jauh daripada kamera aslinya. */
const daerahMuka = (id: string, {tingkat, x, y}: Bidik, zum = 1.08): K4 => { const B = bidik(id, tingkat, x, y).kotak, u = (v: number, c: number, kecil: boolean) => { const w = c + (v - c) * zum; return kecil ? Math.min(v, w) : Math.max(v, w); }; return {l: u(B.l, VW / 2, true), r: u(B.r, VW / 2, false), t: u(B.t, VH / 2, true), b: u(B.b, VH / 2, false)}; };
/** Pembicara. Kamera datang dengan zoom halus lalu merayap; potongan lompat di dalam adegan disamarkan dengan ganti ukuran. atas, bawah = gelapnya tepi untuk teks. */
const Orang: React.FC<{a: number; b: number; k: Bidik; behind?: React.ReactNode; atas?: number; bawah?: number; redup?: number; pukul?: number; filter?: string; blur?: number; diam?: boolean; children?: React.ReactNode}> = ({a, b, k, behind, atas = 0, bawah = 0.62, redup = 0, pukul, filter, blur = 0, diam, children}) => {
  const t = useT(), now = diKlip(t, React.useContext(Rentang0)), c = klipDi(now), c0 = klipDi(a + 0.02), ganjil = Math.abs(CLIPS.indexOf(c) - CLIPS.indexOf(c0)) % 2, {cam} = bidik(c.id, k.tingkat, k.x, k.y, ganjil ? 1.13 : 1);
  const s = cam.s * (1 + 0.05 * p(t, a, b, SOFT) + (diam ? 0 : 0.1 * (1 - p(t, a - 0.34, a + 0.56, LUNCUR))) + (pukul ? 0.07 * p(t, pukul - 0.12, pukul + 0.34, LUNCUR) : 0));
  return <Stage cam={{...cam, s}} blur={blur} filter={filter} behind={behind} front={<>
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, atas)} 0%, ${hex(INK, atas * 0.7)} 24%, ${hex(INK, 0)} 46%, ${hex(INK, 0)} 54%, ${hex(INK, bawah * 0.8)} 78%, ${hex(INK, bawah)} 100%)`}} />{redup ? <AbsoluteFill style={{background: hex(INK, redup)}} /> : null}{children}</>} />;
};
/** Jendela berisi pembicara: kanvas penuh diperkecil atau diperbesar sampai wajahnya setinggi `muka` (porsi jendela) dan berpusat di `pusat`, tanpa tepi kosong. kotak = letak wajah di layar. */
const lubang = (id: string, [x, y, w, h]: Zona, muka = 0.46, pusat = 0.48) => {
  const k = {tingkat: 0, x: 0.5, y: 0.45}, B = daerahMuka(id, k, 1.03), q = Math.min(Math.max((muka * h) / (B.b - B.t), w / VW, h / VH), 1.5), kiri = Math.max(w - q * VW, Math.min(0, w / 2 - (q * (B.l + B.r)) / 2)), atas = Math.max(h - q * VH, Math.min(0, h * pusat - (q * (B.t + B.b)) / 2));
  return {k, q, kiri, atas, kotak: {l: x + kiri + B.l * q, r: x + kiri + B.r * q, t: y + atas + B.t * q, b: y + atas + B.b * q}};
};
const OrangDi: React.FC<{a: number; b: number; L: ReturnType<typeof lubang>; bawah?: number}> = ({a, b, L, bawah = 0}) => <div style={{position: 'absolute', left: L.kiri, top: L.atas, width: VW, height: VH, transform: `scale(${L.q.toFixed(5)})`, transformOrigin: '0 0'}}><Orang a={a} b={b} k={L.k} bawah={bawah} /></div>;
/** zona teks di sekitar wajah. null = tidak cukup ruang */
const zonaAtas = (k: K4): Zona | null => { const y = VH * 0.07, h = k.t - VH * 0.03 - y; return h > VH * 0.115 ? [M, y, LZ, h] : null; };
const zonaDada = (k: K4): Zona | null => { const y = Math.max(k.b + VH * 0.025, VH * (V ? 0.58 : 0.6)), h = AMAN - y; return h > VH * 0.12 ? [M, y, LZ, h] : null; };
const zonaSisi = (k: K4, arah: number): Zona => { const ki = k.l - VW * 0.045 - M, ka = VW - M - (k.r + VW * 0.045), kanan = Math.abs(ki - ka) < VW * 0.1 ? arah < 0 : ka > ki; return kanan ? [VW - M - ka, VH * 0.14, ka, VH * 0.74] : [M, VH * 0.14, ki, VH * 0.74]; };
const kataDari = (b: Bait1[]) => b.flatMap((x) => x.kata);
/** teks di atas pembicara: pilih zona yang benar-benar muat. Zona kosong dipakai dada dengan kamera lebih tinggi. */
const teksOrang = (id: string, v: string, tingkat: number, arah: number): {k: Bidik; zona: Zona; atas: number; bawah: number; al?: 'l' | 'c'; jangkar: 'atas' | 'tengah' | 'bawah'} => {
  if (!V) { const k = {tingkat, x: arah > 0 ? 0.7 : 0.3, y: 0.46}, z = zonaSisi(daerahMuka(id, k), arah); return {k, zona: z, atas: 0.2, bawah: 0.5, al: 'l', jangkar: 'tengah'}; }
  if (v === 'atas') { const k = {tingkat, x: 0.5, y: 0.6}, z = zonaAtas(daerahMuka(id, k)); if (z) return {k, zona: z, atas: 0.62, bawah: 0.35, jangkar: 'bawah'}; }
  for (const y of [0.4, 0.36, 0.32, 0.28]) { const k = {tingkat, x: 0.5, y}, z = zonaDada(daerahMuka(id, k)); if (z) return {k, zona: z, atas: 0, bawah: 0.78, jangkar: 'tengah'}; }
  return {k: {tingkat: 0, x: 0.5, y: 0.3}, zona: [M, VH * 0.7, LZ, AMAN - VH * 0.7], atas: 0, bawah: 0.85, jangkar: 'bawah'};
};

/* ---------- benda ---------- */
/** foto apa pun di dalam kotak (x, y = tengah): potongan tembus apa adanya, foto utuh jadi cetakan bertepi putih */
const Benda: React.FC<{f: Foto1; x: number; y: number; w: number; h: number; r?: number; dari?: 'bawah' | 'atas' | 'kiri' | 'kanan' | 'pop'; out?: number; balik?: boolean}> = ({f, x, y, w, h, r = 0, dari = 'bawah', out, balik}) => f.utuh ? <Cetak f={f} x={x} y={y} w={w} h={h} r={r || -3} dari={dari} out={out} /> : <Tempat.Provider value={{x, y, w, h}}><Potongan src={f.src} at={f.at} out={out} dari={dari} r={r} balik={balik} /></Tempat.Provider>;
/** foto cetak bertepi putih */
const Cetak: React.FC<{f: Foto1; x: number; y: number; w: number; h: number; r?: number; dari?: string; out?: number}> = ({f, x, y, w, h, r = -3, dari = 'bawah', out = 1e9}) => {
  const t = useT(); if (t < f.at - 0.32) return null; const k = masuk(t, f.at), o = pergi(t, out, 0.34), [dx, dy] = dari === 'kiri' ? [-1, 0] : dari === 'kanan' ? [1, 0] : dari === 'atas' ? [0, -1] : [0, 1], q = 1 - k + o;
  return <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, padding: U * 0.018, boxSizing: 'border-box', background: '#FBFAF6', boxShadow: '0 30px 60px rgba(0,0,0,.35)', transform: `translate(${(dx * q * (VW + w)).toFixed(1)}px,${(dy * q * (VH * 0.9)).toFixed(1)}px) rotate(${(r + q * 9 + ayun(t, f.at + 0.1, 1.1)).toFixed(3)}deg)`}}><div style={{width: '100%', height: '100%', overflow: 'hidden'}}><Img src={`${HOST}/gambar/${f.src}`} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: f.fokus ?? '50% 40%', transform: `scale(${1.04 + 0.025 * Math.max(0, t - f.at)})`}} /></div></div>;
};

/* ---------- adegan ---------- */
const AWajah: React.FC<Q> = ({q}) => {
  const id = klipDi(q.a + 0.02).id, tk = q.tingkat ?? 0, arah = q.arah ?? 1, kunci = kataDari(q.bait).find((x) => x.k);
  if (q.v === 'jendela') { const [x, y, w, h] = V ? [VW * 0.07, VH * 0.085, VW * 0.86, VH * 0.5] : [arah > 0 ? VW * 0.46 : VW * 0.05, VH * 0.1, VW * 0.49, VH * 0.8], L = lubang(id, [x, y, w, h], V ? 0.5 : 0.48); return <AbsoluteFill><AlasKertas warna={RED} /><Geser a={q.a} b={q.b}>
      <div style={{position: 'absolute', left: x - 26, top: y + 34, width: w, height: h, borderRadius: 46, background: RED, transform: `rotate(${-arah * 2.2}deg)`}} />
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 46, overflow: 'hidden', transform: `rotate(${arah * 0.8}deg)`, boxShadow: '0 40px 80px rgba(0,0,0,.35)'}}><OrangDi a={q.a} b={q.b} L={L} /></div></Geser>
      <Syair bait={q.bait} zona={V ? [M, VH * 0.625, LZ, AMAN - VH * 0.625] : [arah > 0 ? M : VW * 0.59, VH * 0.16, VW * 0.34, VH * 0.68]} nada="kertas" jangkar={V ? 'tengah' : 'tengah'} /></AbsoluteFill>; }
  if (q.v === 'belakang' && kunci) { // kata kunci raksasa di antara dinding dan orangnya; sisanya di dada
    const k = {tingkat: 0, x: 0.5, y: V ? 0.52 : 0.62}, B = daerahMuka(id, k), z = Math.min((VW * 0.92) / (lebar(kunci.c, 100, 'sans', 860) / 100), U * 0.46, (B.t - VH * 0.05) / 0.5), y = B.t + z * 0.24, D = zonaDada(B) ?? [M, VH * 0.74, LZ, AMAN - VH * 0.74] as Zona;
    if (z > U * 0.17) { const b0 = q.bait[0], sisa: Bait1[] = [{...b0, kata: b0.kata.filter((x) => x !== kunci)}, ...q.bait.slice(1)].filter((x) => x.kata.length); return <Orang a={q.a} b={q.b} k={k} atas={0.45} bawah={0.78} pukul={kunci.at} behind={<Kata c={kunci.c} at={kunci.at} x={VW / 2} y={y} z={z} w={860} maks={1e5} />}><Syair bait={sisa} zona={D} jangkar="tengah" /></Orang>; } }
  const Z = teksOrang(id, q.v, q.v === 'dekat' ? 2 : tk, arah);
  return <Orang a={q.a} b={q.b} k={Z.k} atas={Z.atas} bawah={Z.bawah} pukul={q.v === 'dekat' ? kunci?.at : undefined}><Syair bait={q.bait} zona={Z.zona} al={Z.al} jangkar={Z.jangkar} /></Orang>;
};
/** rayapan kecil supaya susunan kertas tidak pernah diam */
const Geser: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const t = useT(), k = p(t, a - 0.3, b + 0.3, LIN); return <div style={{position: 'absolute', inset: 0, transform: `translate(${mix(-12, 12, k).toFixed(2)}px,${mix(10, -10, k).toFixed(2)}px) scale(${mix(1, 1.045, k).toFixed(5)})`}}>{children}</div>; };
const AWajahFoto: React.FC<Q> = ({q}) => {
  const id = klipDi(q.a + 0.02).id, arah = q.arah ?? 1, F = q.foto ?? [], f = F[0]; if (!f) return <AWajah q={{...q, v: 'dada'}} />;
  if (q.v === 'belah') { // setengah layar foto, setengah layar pembicara
    const [x, y, w, h] = V ? [0, 0, VW, VH * 0.37] : [arah > 0 ? 0 : VW / 2, 0, VW / 2, VH], O: Zona = V ? [0, h, VW, VH - h] : [arah > 0 ? VW / 2 : 0, 0, VW / 2, VH], J = lubang(id, O, V ? 0.3 : 0.42, V ? 0.27 : 0.46), z = V ? zonaDada(J.kotak) ?? [M, VH * 0.75, LZ, AMAN - VH * 0.75] as Zona : [x + VW * 0.04, VH * 0.6, w - VW * 0.08, VH * 0.3] as Zona;
    return <AbsoluteFill style={{background: INK}}><div style={{position: 'absolute', left: O[0], top: O[1], width: O[2], height: O[3], overflow: 'hidden'}}><OrangDi a={q.a} b={q.b} L={J} bawah={0} /></div>{V ? <AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0)} 58%, ${hex(INK, 0.8)} 82%)`}} /> : null}<Belahan a={q.a} x={x} y={y} w={w} h={h} dari={V ? 'atas' : arah > 0 ? 'kiri' : 'kanan'}>{f.utuh ? <FotoPenuhKotak f={f} a={q.a} /> : <><AlasKertas jenis="warna" warna={RED} /><Tempat.Provider value={{x: w / 2, y: h * (V ? 0.53 : 0.36), w: Math.min(w, h) * (V ? 0.86 : 0.6), h: h * (V ? 0.8 : 0.5)}}><DalamKotak w={w} h={h}><Potongan src={f.src} at={f.at} dari="bawah" r={arah * 3} /></DalamKotak></Tempat.Provider></>}</Belahan><Syair bait={q.bait} zona={z} /></AbsoluteFill>;
  }
  const tk = V ? 0 : 0, Z = teksOrang(id, 'dada', tk, arah), B = daerahMuka(id, Z.k, 1.04), yk = Math.max(VH * 0.2, Math.min(VH * 0.42, B.t + (B.b - B.t) * 0.12)), cx = (B.l + B.r) / 2;
  if (q.v === 'keliling' && V) { const P0 = [[arah, -0.02, 0.36, 5], [-arah, 0.05, 0.32, -7], [arah, 0.27, 0.24, 9]]; return <Orang a={q.a} b={q.b} k={Z.k} atas={0.3} bawah={Z.bawah} behind={<>{F.slice(0, 3).map((x, i) => { const [s, dy, w, r] = P0[i]; return <Benda key={i} f={x} x={Math.max(VW * w * 0.5 + 12, Math.min(VW * (1 - w * 0.5) - 12, cx + s * VW * 0.36))} y={yk + dy * VH} w={VW * w} h={VH * w * 0.56} r={r * arah} dari="pop" />; })}</>}><Syair bait={q.bait} zona={Z.zona} al={Z.al} jangkar={Z.jangkar} /></Orang>; }
  // samping: satu foto besar di belakang bahu, foto kedua di sisi seberangnya
  const w = V ? VW * 0.56 : VW * 0.26, h = V ? VH * 0.33 : VH * 0.52, sisi = (i: number) => V ? cx + arah * (i ? -1 : 1) * VW * 0.3 : Math.max(w * 0.55, Math.min(VW - w * 0.55, cx + arah * (i ? -1 : 1) * VW * 0.2));
  return <Orang a={q.a} b={q.b} k={Z.k} atas={0.25} bawah={Z.bawah} behind={<>{F.slice(0, 2).map((x, i) => x.utuh ? <KartuFoto key={i} src={x.src} at={x.at} x={sisi(i)} y={yk + (i ? VH * 0.05 : 0)} w={w * (i ? 0.84 : 1)} h={h * (i ? 0.84 : 1)} r={arah * (i ? -6 : 5)} redup={0.15} fokus={x.fokus} dari={arah * (i ? -1 : 1) > 0 ? 1 : -1} /> : <Benda key={i} f={x} x={sisi(i) + arah * (i ? -1 : 1) * VW * 0.02} y={yk} w={w * (i ? 0.7 : 0.86)} h={h} r={arah * (i ? -6 : 5)} dari={arah * (i ? -1 : 1) > 0 ? 'kanan' : 'kiri'} />)}</>}><Syair bait={q.bait} zona={Z.zona} al={Z.al} jangkar={Z.jangkar} /></Orang>;
};
/** kotak yang masuk dari tepi layar dan memotong isinya */
const Belahan: React.FC<{a: number; x: number; y: number; w: number; h: number; dari: 'atas' | 'kiri' | 'kanan'; children: React.ReactNode}> = ({a, x, y, w, h, dari, children}) => { const t = useT(), q = 1 - masuk(t, a + 0.1), d = dari === 'atas' ? [0, -h - 30] : dari === 'kiri' ? [-w - 30, 0] : [w + 30, 0]; return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', transform: `translate(${(d[0] * q).toFixed(1)}px,${(d[1] * q).toFixed(1)}px)`, boxShadow: '0 20px 60px rgba(0,0,0,.45)', borderBottom: dari === 'atas' ? `10px solid ${YEL}` : undefined, boxSizing: 'border-box'}}>{children}</div>; };
const DalamKotak: React.FC<{w: number; h: number; children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', left: 0, top: 0}}>{children}</div>;
const FotoPenuhKotak: React.FC<{f: Foto1; a: number}> = ({f, a}) => { const t = useT(); return <Img src={`${HOST}/gambar/${f.src}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: f.fokus ?? '50% 40%', transform: `scale(${1.04 + 0.035 * Math.max(0, t - a)})`}} />; };

const AKolase: React.FC<Q> = ({q}) => {
  const K = kataDari(q.bait), i0 = Math.max(0, K.findIndex((x) => x.k)), b0 = q.bait[0].kata, i1 = b0.length - 1 - [...b0].reverse().findIndex((x) => x.k), ada = b0.some((x) => x.k), akhir = ada ? i1 : Math.min(1, K.length - 1), ga = (x: K1[]) => ({c: x.map((y) => y.c).join(' '), at: x[0].at});
  const atas = K.slice(0, i0), judul = K.slice(i0, akhir + 1), sisa = K.slice(akhir + 1), potong = sisa.length > 4 ? [sisa.slice(0, Math.ceil(sisa.length / 2)), sisa.slice(Math.ceil(sisa.length / 2))] : sisa.length ? [sisa] : [];
  const F = q.foto ?? [], su = q.susunan ?? 'poster', orang = !F.length && CLIPS.length > 0, arah = q.arah ?? 1, id = CLIPS.length ? klipDi(q.a + 0.02).id : '', letak = V ? {poster: [0.5, 0.6], belah: [0.5, 0.55], penuh: [0.5, 0.6], sudut: [0.54, 0.36], tumpuk: [0.5, 0.36]}[su] : {poster: [0.71, 0.46], belah: [0.74, 0.46], penuh: [0.5, 0.5], sudut: [0.26, 0.46], tumpuk: [0.73, 0.46]}[su];
  const isi = F.slice(0, 2).map((f, i) => { const [bx, by] = letak; return i ? <Benda key={i} f={f} x={VW * (bx + arah * (V ? 0.3 : 0.14))} y={VH * (by + (V ? 0.13 : 0.24))} w={U * 0.34} h={VH * (V ? 0.16 : 0.3)} r={-arah * 9} dari={arah > 0 ? 'kanan' : 'kiri'} /> : f.utuh ? <Cetak key={i} f={f} x={VW * bx} y={VH * (by + 0.01)} w={V ? VW * 0.66 : VW * 0.3} h={V ? VH * 0.34 : VH * 0.62} r={arah * 3} /> : <Potongan key={i} src={f.src} at={f.at} r={arah * 2} dari={['bawah', 'kanan', 'kiri'][Math.floor(random(`kd${q.a}`) * 3)] as 'bawah'} />; });
  return <Kolase a={q.a} b={q.b} susunan={su} bentuk={q.bentuk} judul={judul.length ? ga(judul) : undefined} atas={atas.length ? ga(atas) : undefined} label={potong.map((x, i) => ({...ga(x), bg: i ? WHITE : YEL, z: V ? 104 : 84}))} tengah={F.length ? <>{isi}</> : undefined} orang={orang ? {cam: bidik(id, 0, letak[0], letak[1] - (V ? 0.05 : 0.04)).cam} : undefined} />;
};
const AFoto: React.FC<Q> = ({q}) => {
  const f = (q.foto ?? [])[0]; if (!f) return <ATeks q={{...q, v: 'mesh'}} />; if (!f.utuh) return <ASorot q={{...q, v: 'kertas'}} />;
  const atas = q.v === 'atas', Z: Zona = q.v === 'duoton' ? [M, VH * 0.28, LZ, VH * 0.44] : atas ? [M, VH * 0.08, LZ, VH * 0.34] : [M, VH * 0.54, LZ, AMAN - VH * 0.54];
  return <FotoPenuh a={q.a} src={f.src} fokus={f.fokus} duoton={q.v === 'duoton' ? RED : undefined} bw={q.v === 'bw'} redup={q.v === 'duoton' ? 0.7 : 0.82}><Syair bait={q.bait} zona={Z} jangkar={atas ? 'atas' : q.v === 'duoton' ? 'tengah' : 'bawah'} al={V ? undefined : 'l'} /></FotoPenuh>;
};
/** satu benda jadi bintang layar */
const ASorot: React.FC<Q> = ({q}) => {
  const F = q.foto ?? [], f = F[0], t = useT(), arah = q.arah ?? 1; if (!f) return <ATeks q={{...q, v: 'panggung'}} />;
  const [x, y, w, h] = V ? [VW / 2, VH * 0.36, VW * 0.78, VH * 0.4] : [arah > 0 ? VW * 0.73 : VW * 0.27, VH * 0.5, VW * 0.4, VH * 0.76], Z: Zona = V ? [M, VH * 0.6, LZ, AMAN - VH * 0.6] : [arah > 0 ? M : VW * 0.52, VH * 0.16, VW * 0.41, VH * 0.68];
  const dua = F[1] ? <Benda f={F[1]} x={x + arah * (V ? VW * 0.3 : -VW * 0.14)} y={y + h * 0.36} w={w * 0.44} h={h * 0.44} r={arah * 11} dari={arah > 0 ? 'kanan' : 'kiri'} /> : null, satu = <Benda f={f} x={x} y={y} w={w} h={h} r={-arah * 4} dari={q.v === 'panggung' ? 'atas' : 'bawah'} />;
  if (q.v === 'panggung') return <Panggung a={q.a} warna={RED} hias seed={`s${q.a.toFixed(1)}`}><Geser a={q.a} b={q.b}>{satu}{dua}</Geser><Syair bait={q.bait} zona={Z} al={V ? undefined : 'l'} /></Panggung>;
  if (q.v === 'ubin') { const u = VW / (V ? 4 : 8), n = Math.ceil(VH / u) + 3, g = (t * 70) % (u * 2); return <AbsoluteFill style={{background: RED, overflow: 'hidden'}}><div style={{position: 'absolute', inset: 0, transform: `rotate(${-arah * 8}deg) scale(1.25)`, opacity: 0.34}}>{Array.from({length: n}).map((_, r) => Array.from({length: V ? 6 : 10}).map((__, c) => <Img key={`${r}-${c}`} src={`${HOST}/gambar/${f.src}`} style={{position: 'absolute', left: (c - 1) * u + (r % 2 ? u / 2 : 0) + u * 0.12, top: (r - 2) * u + g + u * 0.12, width: u * 0.76, height: u * 0.76, objectFit: f.utuh ? 'cover' : 'contain', filter: 'grayscale(1)', mixBlendMode: 'luminosity'}} />))}</div>
      <AbsoluteFill style={{background: `radial-gradient(70% 50% at 50% 48%, ${hex(RED, 0.9)}, ${hex(RED, 0.1)})`}} /><Syair bait={q.bait} zona={V ? [M, VH * 0.25, LZ, VH * 0.48] : [VW * 0.16, VH * 0.18, VW * 0.68, VH * 0.64]} nada="warna" al="c" /></AbsoluteFill>; }
  return <AbsoluteFill><AlasKertas warna={RED} /><Geser a={q.a} b={q.b}><div style={{position: 'absolute', left: x - w * 0.4, top: y - h * 0.4, width: w * 0.8, height: h * 0.8, transform: `rotate(${-arah * 3}deg) scale(${mix(0.6, 1, masuk(t, q.a)).toFixed(4)})`}}><Bidang bentuk={q.bentuk ?? GAYA.bentuk} warna={RED} /></div>{satu}{dua}</Geser><Syair bait={q.bait} zona={Z} nada="kertas" al={V ? undefined : 'l'} /></AbsoluteFill>;
};
/** layar penuh huruf, tanpa foto */
const ATeks: React.FC<Q> = ({q}) => {
  const Z: Zona = V ? [M, VH * 0.2, LZ, VH * 0.58] : [VW * 0.1, VH * 0.14, VW * 0.8, VH * 0.72], arah = q.arah ?? 1, akhir = kataDari(q.bait).slice(-1)[0]?.at ?? q.a;
  const hias = <>{V ? <><Coret j="percik" at={q.a + 0.15} x={VW * 0.5 + arah * VW * 0.33} y={VH * 0.14} s={120} col={q.v === 'blok' ? tinta(RED) : YEL} tebal={10} /><Coret j="garis" at={akhir + 0.15} x={VW / 2} y={VH * 0.82} s={VW * 0.5} r={-2} col={q.v === 'blok' ? tinta(RED) : q.v === 'kertas' ? RED : YEL} tebal={13} /></> : null}</>;
  if (q.v === 'ulang') return <AKolase q={{...q, susunan: 'penuh', foto: []}} />;
  if (q.v === 'kertas') return <AbsoluteFill><AlasKertas warna={RED} /><Geser a={q.a} b={q.b}>{hias}</Geser><Syair bait={q.bait} zona={Z} nada="kertas" besar={1.4} /></AbsoluteFill>;
  if (q.v === 'blok') return <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 38%, ${campur(RED, '#ffffff', 0.14)}, ${RED} 62%, ${campur(RED, '#000000', 0.2)})`}}><Geser a={q.a} b={q.b}>{hias}</Geser><Syair bait={q.bait} zona={Z} nada="warna" besar={1.4} /></AbsoluteFill>;
  if (q.v === 'panggung' || q.v === 'bola') return <Panggung a={q.a} warna={RED} hias bola={q.v === 'bola'} seed={`t${q.a.toFixed(1)}`}><Syair bait={q.bait} zona={Z} besar={1.4} /></Panggung>;
  return <Latar warna={[RED, campur(RED, YEL, 0.4), campur(RED, INK, 0.5)]} grid><AbsoluteFill style={{background: hex(INK, 0.28)}} /><Geser a={q.a} b={q.b}>{hias}</Geser><Syair bait={q.bait} zona={Z} besar={1.4} /></Latar>;
};
const ATAS: Zona = V ? [M, VH * 0.075, LZ, VH * 0.17] : [M, VH * 0.07, LZ, VH * 0.17];
const ADaftar: React.FC<Q> = ({q}) => {
  const t = useT(), isi = (q.d?.isi ?? []) as {c: string; at: number; sub?: string}[], F = q.foto ?? [], n = isi.length, ada = kataDari(q.bait).length > 0;
  if (q.v === 'panel' && F.filter((f) => f.utuh).length >= n) return <PanelFoto isi={isi.map((x, i) => ({src: F[i].src, at: x.at, fokus: F[i].fokus}))} redup={0.5}>{isi.map((x, i) => <Kata key={i} c={x.c} at={x.at} x={VW / 2} y={(VH * (i + 0.6)) / n} z={U * 0.15} w={800} />)}</PanelFoto>;
  if (q.v === 'miring') return <KartuMiring a={q.a} b={q.b} isi={isi.map((x, i) => ({judul: x.c, sub: x.sub, at: x.at, foto: F[i]?.utuh ? F[i].src : undefined}))} />;
  const y0 = VH * (ada ? 0.33 : 0.24), L = Math.min(VH * (V ? 0.13 : 0.16), (AMAN - y0) / n), kecil = F.some((f) => !f.utuh) && q.v !== 'wajah' ? L * 0.92 : 0, z = Math.min(U * 0.105, L * 0.56, ...isi.map((x) => (LZ - kecil) / (lebar(x.c, 100, 'sans', 790) / 100 + 1.85)));
  if (q.v === 'wajah' && CLIPS.length) return <Orang a={q.a} b={q.b} k={{tingkat: 1, y: 0.42}} redup={0.62} blur={0.9} bawah={0.3}><Syair bait={q.bait} zona={ATAS} /><Daftar isi={isi} y={y0 + L * 0.7} z={z} jarak={L / z} /></Orang>;
  return <AbsoluteFill><AlasKertas warna={RED} /><Syair bait={q.bait} zona={ATAS} nada="kertas" /><Geser a={q.a} b={q.b}>{isi.map((x, i) => { const y = y0 + L * (i + 0.62), k = masuk(t, x.at), teks = GAYA.kertas === 'gelap' ? '#FFFAF2' : '#141210'; return t < x.at - 0.3 ? null : <React.Fragment key={i}><div style={{position: 'absolute', left: M - 20, top: y - L * 0.5, width: LZ + 40, height: L * 0.86, background: i % 2 ? '#FBFAF6' : campur(RED, '#FFFFFF', 0.78), boxShadow: '0 14px 30px rgba(0,0,0,.16)', transform: `translateX(${((1 - k) * (i % 2 ? 1 : -1) * (VW + 80)).toFixed(1)}px) rotate(${(i % 2 ? 0.7 : -0.8) + (1 - k) * 4}deg)`}} /><Nomor n={i + 1} at={x.at + 0.05} x={M + z * 0.75} y={y - L * 0.07} z={z * 1.16} warna={YEL} /><Kata c={x.c} at={x.at + 0.08} x={M + z * 1.75} y={y + z * 0.28} z={z} w={780} al="l" maks={1e5} warna={RED} akhir="#141210" />{F[i] && !F[i].utuh ? <Benda f={{...F[i], at: x.at + 0.1}} x={VW - M - L * 0.36} y={y - L * 0.08} w={L * 0.8} h={L * 0.8} r={i % 2 ? -7 : 7} dari="pop" /> : null}{teks ? null : null}</React.Fragment>; })}</Geser></AbsoluteFill>;
};
const ABanding: React.FC<Q> = ({q}) => {
  const t = useT(), ada = kataDari(q.bait).length > 0, {kiri, kanan} = q.d as {kiri: {judul: string; sub?: string; at: number; ok?: boolean}; kanan: {judul: string; sub?: string; at: number; ok?: boolean}}, F = q.foto ?? [];
  if (q.v === 'kartu') return <Kartu a={q.a} kiri={kiri} kanan={kanan}><Syair bait={q.bait} zona={[M, VH * 0.08, LZ, VH * (V ? 0.2 : 0.1)]} /></Kartu>;
  const cip = (s: {judul: string; ok?: boolean}, i: number) => F[i] && !F[i].utuh ? <div style={{width: VW * (V ? 0.34 : 0.16), height: VH * (V ? 0.17 : 0.24), display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}><Img src={`${HOST}/gambar/${F[i].src}`} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}} /></div> : <div style={{padding: '18px 26px 24px', background: '#FBFAF6', color: '#141210', fontFamily: 'IT', fontWeight: 820, fontSize: Math.min(68, (VW * 0.31 * 100) / lebar(s.judul, 100, 'sans', 820)), letterSpacing: '-.05em', whiteSpace: 'nowrap', boxShadow: '0 14px 26px rgba(0,0,0,.25)'}}>{s.judul}</div>;
  if (q.v === 'timbang') { const nm = (s: {judul: string; at: number}, i: number) => F[i] && !F[i].utuh ? <Selotip c={s.judul} at={s.at + 0.1} x={VW * (i ? 0.55 : 0.05)} y={VH * 0.8} z={Math.min(84, (VW * 0.36 * 100) / lebar(s.judul, 100, 'sans', 860))} r={i ? 2 : -2} bg={i ? YEL : WHITE} /> : null; return <Timbangan a={q.a} warna={RED} kiri={{isi: cip(kiri, 0), at: kiri.at - 0.2}} kanan={[{isi: cip(kanan, 1), at: kanan.at - 0.2}]} miring={[[kiri.at + 0.1, -9], [kanan.at + 0.1, 9]]}><Syair bait={q.bait} zona={[M, VH * 0.07, LZ, VH * 0.2]} nada="kertas" />{nm(kiri, 0)}{nm(kanan, 1)}</Timbangan>; }
  const k1 = masuk(t, kiri.at), k2 = masuk(t, kanan.at), sisi = (s: typeof kiri, i: number) => { const k = i ? k2 : k1, [x, y, w, h] = V ? [0, i * VH * 0.5, VW, VH * 0.5] : [i * VW * 0.5, 0, VW * 0.5, VH], warna = i ? RED : '', f = F[i]; return t < s.at - 0.32 ? null : <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', transform: V ? `translateX(${((1 - k) * (i ? 1 : -1) * VW).toFixed(1)}px)` : `translateY(${((1 - k) * (i ? 1 : -1) * VH).toFixed(1)}px)`, filter: !i ? `brightness(${(1 - 0.42 * p(t, kanan.at, kanan.at + 0.4, SOFT)).toFixed(3)})` : undefined}}>{i ? <AbsoluteFill style={{background: `linear-gradient(160deg, ${campur(warna, '#ffffff', 0.1)}, ${campur(warna, '#000000', 0.14)})`}} /> : <AlasKertas warna={RED} />}
    {f ? <Benda f={{...f, at: s.at + 0.06}} x={w / 2} y={h * (V ? (i ? 0.62 : ada ? 0.53 : 0.44) : 0.42)} w={w * (V ? 0.5 : 0.56)} h={h * (V ? (i || !ada ? 0.5 : 0.36) : 0.48)} r={i ? 4 : -4} dari="pop" /> : <Coret j={s.ok === false ? 'silang' : 'lingkar'} at={s.at + 0.25} x={w / 2} y={h * (V ? (i ? 0.66 : 0.34) : 0.3)} s={U * 0.2} col={i ? YEL : RED} tebal={20} />}</div>; };
  const ty = (i: number) => V ? (i ? VH * 0.66 : VH * 0.41) : VH * 0.78; // judul di dekat garis tengah
  return <AbsoluteFill style={{background: INK}}>{sisi(kiri, 0)}{sisi(kanan, 1)}{[kiri, kanan].map((s, i) => <Selotip key={i} c={s.judul} at={s.at + 0.1} x={V ? (VW - Math.min(LZ, lebar(s.judul, U * 0.13, 'sans', 860, -0.032) + U * 0.078)) / 2 : VW * (i ? 0.54 : 0.06)} y={V ? (i ? VH * 0.605 : VH * 0.475) : ty(i)} z={Math.min(U * 0.13, ((V ? LZ : VW * 0.4) * 100) / (lebar(s.judul, 100, 'sans', 860, -0.032) + 60))} r={i ? 1.5 : -1.5} bg={i ? YEL : RED} col={i ? '#111111' : tinta(RED)} />)}<Syair bait={q.bait} zona={V ? [M, VH * 0.065, LZ, VH * 0.1] : [M, VH * 0.05, LZ, VH * 0.1]} nada="kertas" /></AbsoluteFill>;
};
const AAngka: React.FC<Q> = ({q}) => {
  const d = q.d as {ke: number; dari?: number; awal?: string; akhir?: string; desimal?: number; at: number}, teks = `${d.awal ?? ''}${d.ke.toLocaleString('id-ID', {minimumFractionDigits: d.desimal ?? 0, maximumFractionDigits: d.desimal ?? 0})}${d.akhir ?? ''}`, z = Math.min(U * 0.36, (LZ * 100) / (lebar(teks, 100, 'sans', 840) * 1.04));
  const A = (y: number, zz = z) => <Angka at={d.at} dari={d.dari ?? 0} ke={d.ke} awal={d.awal} akhir={d.akhir} desimal={d.desimal} y={y} z={zz} glow={q.v !== 'blok'} />;
  if (q.v === 'orang' && CLIPS.length && V) { const id = klipDi(q.a + 0.02).id, k = {tingkat: 0, x: 0.5, y: 0.52}, B = daerahMuka(id, k), z1 = Math.min(z, (B.t - VH * 0.05) / 0.55); if (z1 > U * 0.17) return <Orang a={q.a} b={q.b} k={k} atas={0.55} bawah={0.8} behind={A(B.t + z1 * 0.2, z1)}><Syair bait={q.bait} zona={zonaDada(B) ?? [M, VH * 0.74, LZ, AMAN - VH * 0.74]} /></Orang>; }
  const isi = <>{A(VH * (V ? 0.45 : 0.52))}<Syair bait={q.bait} zona={V ? [M, VH * 0.54, LZ, VH * 0.26] : [M, VH * 0.62, LZ, VH * 0.26]} nada={q.v === 'blok' ? 'warna' : 'gelap'} jangkar="atas" /></>;
  return q.v === 'mesh' ? <Latar warna={[RED, campur(RED, YEL, 0.35), campur(RED, INK, 0.5)]} grid><AbsoluteFill style={{background: hex(INK, 0.35)}} />{isi}</Latar> : q.v === 'blok' ? <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 38%, ${campur(RED, '#000000', 0.1)}, ${campur(RED, '#000000', 0.42)})`}}>{A(VH * (V ? 0.45 : 0.52))}<Syair bait={q.bait} zona={V ? [M, VH * 0.54, LZ, VH * 0.26] : [M, VH * 0.62, LZ, VH * 0.26]} jangkar="atas" /></AbsoluteFill> : <Panggung a={q.a} warna={RED} seed={`n${q.a.toFixed(1)}`}>{isi}</Panggung>;
};
const AGrafik: React.FC<Q> = ({q}) => {
  const naik = q.d?.arah !== 'turun', n = 15, data = Array.from({length: n}).map((_, i) => { const k = i / (n - 1), e = (naik ? k * k * 78 : 78 - Math.pow(k, 1.6) * 74) + (random(`g${q.a}${i}`) - 0.5) * 15; return Math.max(2, e); }); data[n - 1] = naik ? 96 : 2;
  return <Latar warna={[campur(naik ? RED : INK, INK, 0.45), campur(RED, INK, 0.6)]} grid><Syair bait={q.bait} zona={V ? [M, VH * 0.08, LZ, VH * 0.3] : [M, VH * 0.07, LZ, VH * 0.26]} /><Grafik data={data} at={q.a + 0.15} len={Math.min(1.6, (q.b - q.a) * 0.6)} x={M} w={LZ} y={VH * (V ? 0.44 : 0.4)} h={VH * (V ? 0.34 : 0.42)} lilin={q.v === 'lilin'} />
    <W c="ilustrasi" at={q.a + 0.3} x={VW - M} y={VH * (V ? 0.835 : 0.9)} z={34} w={480} al="r" style={{opacity: 0.55}} /></Latar>;
};
const ATahap: React.FC<Q> = ({q}) => { const s = (q.d?.naik ?? []) as number[], f = (q.foto ?? [])[0]; return <Tangga a={q.a} naik={s} tutup={q.d?.tutup} warna={RED} kertas={GAYA.kertas === 'gelap' ? 'warna' : undefined} benda={f && !f.utuh ? <div style={{width: VW * (V ? 0.26 : 0.13), height: VH * (V ? 0.14 : 0.24), display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}><Img src={`${HOST}/gambar/${f.src}`} style={{maxWidth: '100%', maxHeight: '100%'}} /></div> : <div style={{width: 150, height: 150, borderRadius: 75, background: YEL, border: `12px solid ${INK}`, boxSizing: 'border-box'}} />}><Syair bait={q.bait} zona={V ? [M, VH * 0.075, LZ, VH * 0.24] : [M, VH * 0.07, VW * 0.55, VH * 0.34]} nada="kertas" jangkar="tengah" /></Tangga>; };
const ARamai: React.FC<Q> = ({q}) => <Kerumunan a={q.a} b={q.b} warna={RED} langit={[campur(RED, INK, 0.72), campur(RED, '#FFFFFF', 0.6)]}><AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0.55)}, ${hex(INK, 0)} 45%)`}} /><Syair bait={q.bait} zona={V ? [M, VH * 0.08, LZ, VH * 0.28] : [M, VH * 0.07, LZ, VH * 0.3]} /></Kerumunan>;
const AChat: React.FC<Q> = ({q}) => { const P0 = (q.d?.pesan ?? []) as {dari: 'aku' | 'dia'; t: string; at: number}[]; return <Chat a={q.a} b={q.b + 0.6} nama={q.d?.nama} redup={0.2} latar={[campur(RED, INK, 0.35), campur(RED, INK, 0.85)]} pesan={P0.map((m, i) => ({k: m.dari === 'aku' ? 'me' as const : 'dia' as const, t: m.t, h: `09.4${i + 1}`, at: m.at}))}><Syair bait={q.bait} zona={V ? [M, VH * 0.055, LZ, VH * 0.145] : [M, VH * 0.2, VW * 0.42, VH * 0.6]} al={V ? undefined : 'l'} /></Chat>; };
const AMeja: React.FC<Q> = ({q}) => { const F = (q.foto ?? []).filter((f) => f.utuh), T = (q.d?.benda ?? []) as string[], P1 = (q.foto ?? []).filter((f) => !f.utuh), isi = CLIPS.length ? <Orang a={q.a} b={q.b} k={{tingkat: 1, y: 0.46}} bawah={0} /> : <Latar warna={[RED, YEL]} />; return <Meja a={q.a} b={q.b} sebar={Math.min(q.a + 0.9, (q.a + q.b) / 2)} geser={V ? VH * 0.09 : 0} isi={isi} benda={[...F.map((f) => ({j: 'polaroid' as const, foto: f.src})), ...P1.map((f) => ({j: 'benda' as const, foto: f.src})), ...T.map((teks, i) => ({j: (['catatan', 'folder', 'pesan'] as const)[i % 3], teks}))].slice(0, 9)}><AbsoluteFill style={{background: `linear-gradient(${V ? 180 : 90}deg, ${hex(INK, 0.7)}, ${hex(INK, 0)} 32%)`}} /><Syair bait={q.bait} zona={V ? [M, VH * 0.065, LZ, VH * 0.17] : [M, VH * 0.25, VW * 0.325 - M, VH * 0.5]} al={V ? undefined : 'l'} jangkar={V ? undefined : 'tengah'} /></Meja>; };
const ASiluet: React.FC<Q> = ({q}) => { const id = klipDi(q.a + 0.02).id, k = bidik(id, 1, 0.5, 0.38, 1.1), c = klipDi(useT()).id; return <Siluet a={q.a} cam={c === id ? k.cam : bidik(c, 1, 0.5, 0.38, 1.1).cam} warna={RED}><AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0)} 55%, ${hex(INK, 0.7)} 90%)`}} /><Syair bait={q.bait} zona={zonaDada(k.kotak) ?? [M, VH * 0.66, LZ, AMAN - VH * 0.66]} /></Siluet>; };
const ADulu: React.FC<Q> = ({q}) => { const t = useT(), c = klipDi(t).id, Z = teksOrang(klipDi(q.a + 0.02).id, 'dada', 0, q.arah ?? 1); return <FilmLama a={q.a} cam={(({cam}) => ({...cam, s: cam.s * (1 + 0.05 * p(t, q.a, q.b, LIN))}))(bidik(c, 0, Z.k.x, Z.k.y))}><AbsoluteFill style={{background: `linear-gradient(180deg, ${hex(INK, 0)} 50%, ${hex(INK, 0.75)} 84%)`}} /><Syair bait={q.bait} zona={Z.zona} al={Z.al} /></FilmLama>; };
const AWaktu: React.FC<Q> = ({q}) => <Seharian a={q.a} b={q.b} isi={q.d.isi}>{null}</Seharian>;
const APeta: React.FC<Q> = ({q}) => <Peta a={q.a} b={q.b} rute={q.d.rute} sorot={q.d.sorot}><Syair bait={q.bait} zona={ATAS} nada="kertas" /></Peta>;
/** kartu penutup tidak pernah diam: terus mendekat pelan */
const Rayap: React.FC<{a: number; children: React.ReactNode}> = ({a, children}) => <AbsoluteFill style={{transform: `scale(${(1 + 0.035 * Math.max(0, useT() - a)).toFixed(5)})`}}>{children}</AbsoluteFill>;
const APenutup: React.FC<Q> = ({q}) => {
  const {miring, tebal, sub} = q.d as {miring?: string; tebal: string; sub?: string}, K = (c: string, at: number, k?: number) => c.split(' ').map((x, i) => ({c: x, at: at + i * 0.09, k})), b: Bait1[] = [{gaya: 'selotip', kata: [...(miring ? K(miring, q.a + 0.1) : []), {c: tebal, at: q.a + 0.35, k: 1}]}];
  const f = (q.foto ?? [])[0], kaki = sub ? <Kata c={sub} at={q.a + 0.7} x={VW / 2} y={VH * (V ? 0.855 : 0.93)} z={U * 0.05} w={560} warna={RED} akhir={GAYA.kertas === 'gelap' ? '#FFFAF2' : '#141210'} /> : null;
  if (q.v === 'benda' && f) return <><ASorot q={{...q, v: 'kertas', bait: b, foto: [{...f, at: q.a + 0.05}]}} />{kaki}</>;
  if (q.v === 'kolase' && CLIPS.length) return <AKolase q={{...q, susunan: 'penuh', bait: [{gaya: 'serif', kata: [...(miring ? K(miring, q.a + 0.1) : []), {c: tebal, at: q.a + 0.3, k: 1}, ...(sub ? [{c: sub, at: q.a + 0.7}] : [])]}], foto: []}} />;
  return <Rayap a={q.a}><Penutup a={q.a} miring={miring} tebal={tebal} sub={sub} /></Rayap>;
};
const AKhusus: React.FC<Q> = ({q}) => { const K = KHUSUS[q.v]; if (!K) throw new Error(`Adegan khusus "${q.v}" tidak ada di src/khusus.tsx`); return <K a={q.a} b={q.b} bait={q.bait} />; };
const JENIS: Record<string, React.FC<Q>> = {wajah: AWajah, 'wajah+foto': AWajahFoto, kolase: AKolase, foto: AFoto, sorot: ASorot, teks: ATeks, daftar: ADaftar, banding: ABanding, angka: AAngka, grafik: AGrafik, tahap: ATahap, ramai: ARamai, chat: AChat, meja: AMeja, siluet: ASiluet, dulu: ADulu, waktu: AWaktu, peta: APeta, penutup: APenutup, khusus: AKhusus};

export const Sutradara: React.FC<{adegan: Adegan1[]; akhir: number}> = ({adegan, akhir}) => <Kanvas><Rangkai akhir={akhir} adegan={adegan.map((q) => { const A = JENIS[q.j]; if (!A) throw new Error(`Jenis adegan "${q.j}" tidak dikenal`); return {a: q.a, isi: <A q={q} />, lewat: q.lewat, warna: [YEL, RED, WHITE][q.warna ?? 0], kotak: q.lewat === 'raster' ? {x: VW / 2, y: VH * 0.4, w: VW * 0.5, h: VH * 0.3} : undefined}; })} /></Kanvas>;
void Bait;
