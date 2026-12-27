import React from 'react'; import {AbsoluteFill} from 'remotion'; import {clamp, gepeng, H, K, Kabur, lajuRentang, mix, pantul, useT, W} from './gerak'; import {lebarTeks, Teks} from './teks'; import {Bulat} from './bentuk';
/** Contoh awal, ganti seluruhnya. laju = px per frame saat SELURUH layar melesat (kamera, pergantian adegan). */
export const laju = lajuRentang([]);
const S = Math.min(W, H) * .15, X = W / 2 + lebarTeks('Mulai dari sini', S) / 2 + S * .15, Y = H / 2 + S * .27;
const Bola = () => { const t = useT(), z = t - K(2), p = clamp((t - .6) / .4), y = z < 0 ? mix(-80, Y, p * p) : Y - pantul(z, S * .8), [sx, sy] = gepeng(z); return <Bulat x={X} y={y + (1 - sy) * S * .1} d={S * .2} sx={sx} sy={sy} />; };
export const Video = () => { const t = useT(); return <AbsoluteFill style={{background: '#F5F5F1'}}><Teks teks="Mulai dari sini" y={H / 2} s={S} a={.1} aksen="sini" warnaAksen="#2B4BFF" ubah={(g, q) => { const z = q - K(2), j = Math.abs(g.x - X); return z < 0 ? {} : {dy: -S * .18 * Math.exp(-j / (S * 1.6)) * Math.exp(-z * 7) * Math.sin(z * 24)}; }} />{t > .6 && <Kabur on={t < K(2)}><Bola /></Kabur>}</AbsoluteFill>; };
