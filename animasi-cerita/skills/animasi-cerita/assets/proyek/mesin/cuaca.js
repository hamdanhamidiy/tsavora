// Waktu dan cuaca: tiap suasana = langit, lampu, kabut, warna film. Semua angka warna di ruang sRGB.
export const SUASANA = {
  pagi: {langit: ['#ffd9a0', '#a9d7e8'], surya: ['#ffdfae', 2.3, [-7, 7, 6]], ambien: ['#bcd6ea', '#a98b66', 1.5], kabut: ['#ffdcae', 20, 75], tokoh: '#fff6e6', paparan: 1.0, bayang: '#3a4a7a', sorot: '#ffe0a8'},
  siang: {langit: ['#dff1ec', '#7fc4d8'], surya: ['#fff3d6', 2.7, [6, 11, 7]], ambien: ['#cfe6f2', '#b49a72', 1.55], kabut: ['#d5ebea', 24, 90], tokoh: '#ffffff', paparan: 1.0, bayang: '#2f4a7a', sorot: '#fff0c8'},
  sore: {langit: ['#ffc58c', '#b9799c'], surya: ['#ffc07c', 2.9, [-8, 5.6, 6]], ambien: ['#b3a5d6', '#96705c', 1.35], kabut: ['#eeb08a', 18, 80], tokoh: '#fff0dc', paparan: 1.0, bayang: '#4a2a6a', sorot: '#ffc98a'},
  malam: {langit: ['#243a78', '#0a1238'], surya: ['#8fb0ff', 0.95, [5, 10, 4]], ambien: ['#4a62b0', '#2c2a52', 0.95], kabut: ['#16214f', 14, 62], tokoh: '#a9bbe8', paparan: 1.06, bayang: '#101a4c', sorot: '#ffdf9a', pendar: 0.85, malam: 1},
  mendung: {langit: ['#aab6bd', '#6f7f8d'], surya: ['#dfe8ee', 1.1, [3, 10, 6]], ambien: ['#b6c3cf', '#7d7468', 1.5], kabut: ['#a3b0b8', 12, 55], tokoh: '#e6edf2', paparan: 0.98, warna: 0.92, bayang: '#26364c', sorot: '#e8eef2'},
  badai: {langit: ['#4b5a78', '#1b2338'], surya: ['#a9bddd', 0.9, [-4, 9, 5]], ambien: ['#5f7397', '#35384a', 1.05], kabut: ['#3a4762', 9, 42], tokoh: '#b9c8e2', paparan: 1.05, bayang: '#0f1a38', sorot: '#d9e6ff', pendar: 0.7, malam: 1},
  lampu: {langit: ['#3b2a22', '#1b1310'], surya: ['#ffe0b0', 1.35, [1.5, 6, 3.5]], ambien: ['#a8949c', '#6e5648', 1.3], kabut: ['#3a281c', 18, 60], tokoh: '#ffe3b8', paparan: 1.05, bayang: '#2a1638', sorot: '#ffd690', pendar: 0.8, dalam: 1},
  ruang: {langit: ['#dfe6e6', '#b9c9cf'], surya: ['#fff4e0', 1.9, [4, 8, 6]], ambien: ['#e6edf0', '#b5a48c', 1.55], kabut: ['#dfe6e4', 24, 80], tokoh: '#ffffff', paparan: 0.98, bayang: '#33486a', sorot: '#fff0d4', dalam: 1},
  gua: {langit: ['#1c1712', '#0a0807'], surya: ['#ffc890', 1.1, [-3, 5, 4]], ambien: ['#6c6684', '#43363a', 1.15], kabut: ['#15100d', 7, 30], tokoh: '#f5cfa0', paparan: 1.08, bayang: '#1a1030', sorot: '#ffca80', pendar: 0.9, dalam: 1},
  laut: {langit: ['#cfeaf0', '#5fa9cc'], surya: ['#fff1cf', 2.5, [-6, 9, 5]], ambien: ['#c2e0ef', '#6f95a6', 1.5], kabut: ['#c5e3ea', 26, 110], tokoh: '#ffffff', paparan: 1.0, bayang: '#1f4a78', sorot: '#fff0c8'},
  bawahlaut: {langit: ['#2f9ab5', '#0b3658'], surya: ['#a9f0ff', 1.6, [0, 12, 3]], ambien: ['#4fb4cc', '#1d4a66', 1.3], kabut: ['#1f7896', 6, 34], tokoh: '#c4f1f5', paparan: 1.03, bayang: '#06284a', sorot: '#c8fbff', pendar: 0.7},
  antariksa: {langit: ['#0b0b1e', '#04040c'], surya: ['#ffffff', 3.1, [8, 6, 6]], ambien: ['#5a628c', '#2a2a44', 0.9], kabut: ['#06060f', 60, 160], tokoh: '#f2f4ff', paparan: 1.0, bayang: '#0c1030', sorot: '#ffffff', malam: 1, bintang: 1},
};
