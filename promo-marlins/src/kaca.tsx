import React, {useLayoutEffect, useRef} from 'react'; import {clamp, rgb} from './gerak';
type P5 = [number, number, number, number, number];
const buat = (P: P5[]) => { const o = new Float32Array(1025 * 4); for (let i = 0; i <= 1024; i++) { const x = i / 1024; let k = 1; while (k < P.length - 1 && P[k][0] < x) k++; const a = P[k - 1], b = P[k], p = clamp((x - a[0]) / (b[0] - a[0])), s = p * p * (3 - 2 * p) * .5 + p * .5; for (let c = 0; c < 4; c++) o[i * 4 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * s; } return o; };
/** Bahan warna merek dari pusat ke tepi. Warna pertama harus cukup gelap kalau ada huruf putih di atasnya. Tepi menjadi tembus sendiri.
 *  const BAHAN = bahan(['#2A2ADE', '#1B80F8', '#46DC96', '#CFF76B']) */
export const bahan = (L: string[]) => { const n = L.length, P: P5[] = L.map((h, i) => { const [r, g, b] = rgb(h); return [i / n * .82, r, g, b, i === n - 1 ? .94 : 1]; }), [r, g, b] = rgb(L[n - 1]), t = (v: number, q: number) => v + (255 - v) * q; P.push([.9, t(r, .55), t(g, .55), t(b, .55), .4], [1, 255, 255, 255, 0]); return buat(P); };
/** Awan gradasi di balik kaca bergaris: lajur ganjil dan genap melengkung berlawanan arah.
 *  rx, ry = jari-jari awan; L = lebar lajur; A = kuat lengkung (0 = tanpa kaca); geser = gerakkan lajur. Letakkan dalam wadah overflow hidden. */
export const Awan: React.FC<{w: number; h: number; rx: number; ry: number; bahan: Float32Array; L?: number; A?: number; geser?: number; ox?: number; oy?: number; res?: number; style?: React.CSSProperties}> = ({w, h, rx, ry, bahan: B, L = 133, A = 60, geser = 0, ox = 0, oy = 0, res = w * h > 1.2e6 ? .75 : 1, style}) => {
  const r = useRef<HTMLCanvasElement>(null), cw = Math.max(1, Math.round(w * res)), ch = Math.max(1, Math.round(h * res));
  useLayoutEffect(() => { const g = r.current!.getContext('2d')!, im = g.createImageData(cw, ch), d = im.data;
    for (let i = 0; i < cw; i++) { const X = i / res - w / 2 - ox, q = (X + geser) / L + .5, n = Math.floor(q), u = (q - n) * 2 - 1, s = ((n % 2) + 2) % 2 ? -1 : 1, dy = s * A * (1 - 2 * u * u) + oy, ex = (X / rx) ** 2;
      for (let j = 0; j < ch; j++) { const Y = j / res - h / 2 - dy, D = Math.min(1, Math.sqrt(ex + (Y / ry) ** 2)), k = (D * 1024 | 0) * 4, o = (j * cw + i) * 4; d[o] = B[k]; d[o + 1] = B[k + 1]; d[o + 2] = B[k + 2]; d[o + 3] = B[k + 3] * 255; } }
    g.putImageData(im, 0, 0); });
  return <canvas ref={r} width={cw} height={ch} style={{position: 'absolute', left: 0, top: 0, width: w, height: h, ...style}} />;
};
