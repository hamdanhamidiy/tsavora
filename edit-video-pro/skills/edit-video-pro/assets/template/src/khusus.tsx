/** Adegan buatan sendiri untuk rencana.json: {"jenis": "khusus", "varian": "NamaAdegan"}.
 *  Tiap adegan menerima a, b (detik mulai dan selesai) dan bait (kata dengan detiknya). Sambungan, suara, dan pemeriksaannya tetap diurus rencana.py. */
import React from 'react';
import {AlasKertas} from './modern';
import {Bait1, M, Syair} from './naskah';
import {VH, VW} from './kit';

export type Khusus = React.FC<{a: number; b: number; bait: Bait1[]}>;
/** CONTOH: kertas polos + teks. Salin, ganti nama, lalu isi dengan adeganmu. */
const Contoh: Khusus = ({bait}) => <><AlasKertas /><Syair bait={bait} zona={[M, VH * 0.25, VW - 2 * M, VH * 0.5]} nada="kertas" /></>;
export const KHUSUS: Record<string, Khusus> = {Contoh};
