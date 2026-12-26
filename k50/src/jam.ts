import {campur} from './kit';
/** warna langit menurut jam (0..24, boleh lebih) */
const L: [number, string][] = [[0, '#0B1230'], [3.5, '#141E48'], [4.8, '#27336E'], [6, '#E59A84'], [7, '#8FC4EE'], [12, '#B9D9F0'], [15.5, '#F3B06E'], [17.5, '#E2744F'], [19, '#2A2558'], [20, '#0B1230'], [24, '#0B1230']];
export const bantuJam = (j: number) => { const h = ((j % 24) + 24) % 24; let i = 0; while (h > L[i + 1][0]) i++; return campur(L[i][1], L[i + 1][1], (h - L[i][0]) / (L[i + 1][0] - L[i][0])); };
