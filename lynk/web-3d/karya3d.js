/* Benda dari proyek asli. Tiap pembuat mengembalikan { grup, tiap(dt, waktu, kuat) }.
   kapal: marlint-test-lte (scripts/3d) | emas: antam_malang (batang3d.ts) | lahan: modul-uap-194 (world.ts) | layar: cms-pt-rolas */
import * as THREE from 'three';
import { bahan, kotak, label, bayangan, jepit, campur, halus } from './mesin3d.js';

const kecil = matchMedia('(max-width:760px),(pointer:coarse)').matches;
const M = (g, m, x = 0, y = 0, z = 0, induk) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); induk?.add(o); return o; };
/** Data dari jaringan, atau dari data: URI pada versi satu berkas. */
const ambil = async url => { if (!url.startsWith('data:')) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }
  return Uint8Array.from(atob(url.split(',')[1]), c => c.charCodeAt(0)).buffer; };
const gambar = url => new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => x(new Error('gambar')); i.src = url; });

/* ---------- GARIS KONTUR: peta tanah tipis di belakang benda, bergeser saat didekati kursor ---------- */
export function buatKontur() {
  const u = { uR: { value: new THREE.Vector2(1, 1) }, uW: { value: 0 }, uK: { value: 0 }, uM: { value: new THREE.Vector2() }, uC: { value: new THREE.Color('#000') } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false,
    blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'void main(){gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: `uniform vec2 uR,uM;uniform float uW,uK;uniform vec3 uC;
    vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}
    float gn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+1.),f-1.),u.x),u.y);}
    void main(){vec2 q=(gl_FragCoord.xy/uR-.5)*vec2(uR.x/uR.y,1.);vec2 d=q-uM*vec2(uR.x/uR.y,1.)*.5;
    float n=gn(q*1.15+vec2(uW*.012,3.7))+.28*gn(q*2.6-uW*.01)+.16*exp(-dot(d,d)*9.);float v=n*13.,f=abs(fract(v)-.5),w=fwidth(v);
    float g=1.-smoothstep(w*.55,w*1.35,abs(f-.5));gl_FragColor=vec4(uC,g*uK);
    #include <colorspace_fragment>
    }` }));
  m.frustumCulled = false; m.renderOrder = -9; m.castShadow = false; return { m, u };
}

/* ---------- KAPAL ---------- */
export async function buatKapal(url) {
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { scene: isi } = await new GLTFLoader().parseAsync(await ambil(url), '');
  isi.traverse(n => { if (!n.isMesh) return; n.frustumCulled = false; const t = n.material.map; if (t) { t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; } });
  const b = new THREE.Box3().setFromObject(isi), s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), k = 4.7 / Math.max(s.x, s.z);
  isi.scale.setScalar(k); isi.position.set(-c.x * k, -b.min.y * k, -c.z * k);
  const badan = new THREE.Group(); badan.add(isi); const grup = new THREE.Group(); grup.add(badan); const panjangX = s.x > s.z; if (!panjangX) badan.rotation.y = Math.PI / 2;
  // Laut: cakram yang memudar di tepi, ombaknya dihitung langsung
  const N = kecil ? 26 : 44, g = new THREE.RingGeometry(.001, 4.4, kecil ? 48 : 96, N); g.rotateX(-Math.PI / 2); const p = g.attributes.position, n = g.attributes.normal, asal = p.array.slice();
  const pudar = label(256, 256, x => { const r = x.createRadialGradient(128, 128, 30, 128, 128, 128); [[0, '#fff'], [.45, '#ccc'], [.8, '#333'], [1, '#000']].forEach(([a, w]) => r.addColorStop(a, w)); x.fillStyle = r; x.fillRect(0, 0, 256, 256); }); pudar.colorSpace = THREE.NoColorSpace;
  const laut = M(g, new THREE.MeshPhysicalMaterial({ color: '#0d4fc4', roughness: .34, clearcoat: .35, clearcoatRoughness: .3, envMapIntensity: .3, transparent: true, alphaMap: pudar, depthWrite: false }), 0, .2, 0, grup); laut.userData.tanpaBayangan = true; laut.renderOrder = 1;
  const O = [[1.7, .6, .034, 1.1], [-.9, 2.3, .024, 1.5], [3.4, -2.2, .012, 2.3], [-4.6, -3.1, .007, 3.1]];
  const ombak = t => { for (let i = 0; i < p.count; i++) { const x = asal[i * 3], z = asal[i * 3 + 2]; let y = 0, dx = 0, dz = 0; for (const [a, b, h, v] of O) { const f = x * a + z * b + t * v; y += Math.sin(f) * h; const q = Math.cos(f) * h; dx += q * a; dz += q * b; } p.setY(i, y); const l = 1 / Math.hypot(dx, 1, dz); n.setXYZ(i, -dx * l, l, -dz * l); } p.needsUpdate = n.needsUpdate = true; };
  ombak(0);
  return { grup, laut, tiap(dt, t, w) { laut.material.opacity = halus(jepit(w * 2 - 1)); laut.visible = w > .5; if (laut.visible && dt) ombak(t); badan.rotation.z = Math.sin(t * .8) * .014; badan.rotation.x = Math.sin(t * .62 + 1) * .02; badan.position.y = Math.sin(t * .9) * .025; } };
}

/* ---------- EMAS ---------- */
export function buatEmas() {
  const L = .6, T = .056, b = .012, TW = kecil ? 400 : 640, TH = Math.round(TW * 1.666), S = TW / 640;
  const bidang = (w, h, r) => { const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r; s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI); s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2); return s; };
  const c = document.createElement('canvas'); c.width = TW; c.height = TH; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(S, S); const W = 640, H = 1066;
  const isi = (n, w, r) => { x.fillStyle = w; x.beginPath(); x.roundRect(n, n, W - n * 2, H - n * 2, r); x.fill(); };
  x.fillStyle = '#808080'; x.fillRect(0, 0, W, H); isi(26, '#d8d8d8', 44); isi(40, '#6a6a6a', 32);
  x.save(); x.beginPath(); x.roundRect(40, 40, W - 80, 320, [32, 32, 0, 0]); x.clip(); x.strokeStyle = '#a8a8a8'; x.lineWidth = 7; for (let i = 0; i <= 26; i++) { const a = Math.PI + Math.PI * i / 26; x.beginPath(); x.moveTo(W / 2 + Math.cos(a) * 96, 360 + Math.sin(a) * 96); x.lineTo(W / 2 + Math.cos(a) * 560, 360 + Math.sin(a) * 560); x.stroke(); } x.fillStyle = '#dcdcdc'; x.beginPath(); x.arc(W / 2, 360, 70, Math.PI, 0); x.fill(); x.restore(); x.fillStyle = '#d8d8d8'; x.fillRect(40, 354, W - 80, 10);
  x.fillStyle = '#ececec'; x.textAlign = 'center'; for (const [t, y, u] of [['FINE GOLD', 494, 96], ['999.9', 636, 158], ['10 g', 890, 220]]) { let k = u; do { x.font = `800 ${k}px "Mona Sans",sans-serif`; k -= 4; } while (x.measureText(t).width > W - 130); x.fillText(t, W / 2, y); }
  const d = x.getImageData(0, 0, TW, TH).data; let h = new Float32Array(TW * TH); for (let i = 0; i < h.length; i++) h[i] = d[i * 4] / 255;
  for (let u = 0; u < 2; u++) { const q = new Float32Array(h); for (let j = 1; j < TH - 1; j++) for (let i = 1; i < TW - 1; i++) { const k = j * TW + i; q[k] = (h[k] * 2 + h[k - 1] + h[k + 1] + h[k - TW] + h[k + TW]) / 6; } h = q; }
  const o = new Uint8Array(TW * TH * 4); for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const dx = (h[j * TW + Math.min(TW - 1, i + 1)] - h[j * TW + Math.max(0, i - 1)]) * 4.2 - (i / TW - .5) * .3, dy = (h[Math.min(TH - 1, j + 1) * TW + i] - h[Math.max(0, j - 1) * TW + i]) * 4.2 - (j / TH - .5) * .5, l = 1 / Math.hypot(dx, dy, 1), k = ((TH - 1 - j) * TW + i) * 4; o[k] = (-dx * l * .5 + .5) * 255; o[k + 1] = (dy * l * .5 + .5) * 255; o[k + 2] = (l * .5 + .5) * 255; o[k + 3] = 255; }
  const nm = new THREE.DataTexture(o, TW, TH); nm.generateMipmaps = true; nm.minFilter = THREE.LinearMipmapLinearFilter; nm.magFilter = THREE.LinearFilter; nm.anisotropy = 8; nm.needsUpdate = true;
  const sisi = new THREE.MeshStandardMaterial({ color: '#f0b429', metalness: 1, roughness: .24 }), muka = new THREE.MeshStandardMaterial({ color: '#f0b429', metalness: 1, roughness: .27, normalMap: nm });
  const gb = new THREE.ExtrudeGeometry(bidang(L - b * 2, 1 - b * 2, .04), { depth: T - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 14 }); gb.translate(0, 0, -(T - b * 2) / 2);
  const gm = new THREE.ShapeGeometry(bidang(L - b * 2, 1 - b * 2, .04), 12), q = gm.attributes.position; for (let i = 0; i < q.count; i++) gm.attributes.uv.setXY(i, q.getX(i) / (L - b * 2) + .5, q.getY(i) / (1 - b * 2) + .5);
  const grup = new THREE.Group(), batang = () => { const g = new THREE.Group(); M(gb, sisi, 0, 0, 0, g); M(gm, muka, 0, 0, T / 2 + .0008, g); M(gm, muka, 0, 0, -T / 2 - .0008, g).rotation.y = Math.PI; grup.add(g); return g; };
  const B = [batang(), batang(), batang()]; B.forEach(g => { g.scale.setScalar(2.35); g.rotation.order = 'YXZ'; });
  return { grup, tiap(dt, t, w) { const f = halus(jepit(w * 1.6 - .6)); B.forEach((g, i) => { const k = i === 1 ? -1 : 1, s = i ? f : 1; g.visible = s > .01; g.position.set(i ? k * 1.72 * f : 0, i ? -.12 * f + Math.sin(t * .8 + i) * .03 : Math.sin(t * .8) * .035, i ? -.75 * f : .3); g.rotation.set(-.1 + (i ? .05 : 0), (i ? k * -.55 : -.36) + Math.sin(t * .5 + i * 1.3) * .13, i ? k * -.16 * f : .14); g.scale.setScalar(2.35 * (i ? .5 + .28 * f : 1)); }); } };
}

/* ---------- LAHAN: diorama EuroSAT, cahayanya dipanggang di Blender ---------- */
export async function buatLahan({ data, tanah, cahaya }) {
  const [buf, iTanah, iCahaya] = await Promise.all([ambil(data), gambar(tanah), gambar(cahaya)]), D = JSON.parse(new TextDecoder().decode(buf));
  const PETAK = 64, LANGKAH = 66, KOL = 5, BAR = 3, PW = KOL * LANGKAH - 2, PH = BAR * LANGKAH - 2, SKALA = 4.9 / PW, ARAH = new THREE.Vector3(.567, -.443, .695).normalize(), JALUR = [-4.7, -2.35, 2.35, 4.7];
  const tex = (im, srgb) => { const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.generateMipmaps = srgb; t.minFilter = srgb ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter; t.magFilter = srgb ? THREE.LinearFilter : THREE.NearestFilter; t.anisotropy = srgb ? 8 : 1; t.needsUpdate = true; return t; };
  const petak = Array.from({ length: KOL * BAR }, (_, i) => new THREE.Vector2(-PW / 2 + (i % KOL) * LANGKAH, PH / 2 - PETAK - Math.floor(i / KOL) * LANGKAH)), naik = new Float32Array(KOL * BAR);
  const U = { uTile: { value: petak }, uLift: { value: naik }, uLight: { value: tex(iCahaya, false) }, uMap: { value: tex(iTanah, true) }, uLmax: { value: D.lmax }, uSun: { value: ARAH }, uTime: { value: 0 }, uCloud: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 1, 0)) } };
  const AWAN = `uniform vec4 uCloud[4];uniform float uTime;float awan(vec2 p){float s=0.;for(int i=0;i<4;i++)s+=smoothstep(uCloud[i].z,uCloud[i].z*.35,distance(p,uCloud[i].xy));return 1.-.24*min(s,1.);}`;
  const VB = `${AWAN}uniform float uLift[15];uniform vec2 uTile[15];uniform float uLmax,uSway;uniform highp sampler2D uLight;uniform int uBase,uCount;uniform vec3 uSun;attribute vec3 tint;attribute float mask;attribute vec4 iA,iB;attribute vec3 iC;attribute float iN;varying vec3 vC;
    void main(){int t=int(iA.x+.5);float c=cos(iB.w),s=sin(iB.w);mat2 r=mat2(c,s,-s,c);vec3 q=position*iB.xyz;q.xy=r*q.xy;vec3 w=vec3(uTile[t]+iA.yz,iA.w)+q;
    w.xy+=uSway*position.z*position.z*iB.z*vec2(sin(uTime*1.25+iA.y*.16+iA.z*.11),cos(uTime*1.05+iA.y*.12));
    #ifdef BAYANG
      float k=w.z-iA.w;w.xy-=uSun.xy/uSun.z*k;w.z=iA.w+.09;vC=vec3(.42,.48,.58);
    #else
      vec3 al=mix(tint,iC,mask);
      #ifdef GERAK
        vec3 n=normalize(vec3(r*(normal.xy/iB.xy),normal.z/iB.z));vec3 L=vec3(1.,.93,.83)*.92*max(dot(n,uSun),0.)+vec3(.78,.9,1.)*(.42+.22*n.z);
      #else
        int id=uBase+gl_VertexID*uCount+int(iN+.5);vec3 L=texelFetch(uLight,ivec2(id%512,id/512),0).rgb;L=L*L*uLmax;
      #endif
      vC=al*L*awan(w.xy);
    #endif
    w.z+=uLift[t];gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}`;
  const WARNA = `varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);
    #include <colorspace_fragment>
    }`, BAYANG = `varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}`;
  const VT = `uniform float uLift[15];uniform vec2 uTile[15];attribute float aTile,aKind;varying vec2 vUv,vL,vW;varying float vK;void main(){int t=int(aTile+.5);vUv=uv;vL=position.xy;vK=aKind;vec3 w=vec3(uTile[t]+position.xy,uLift[t]);vW=w.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}`;
  const FT = `${AWAN}uniform sampler2D uMap;varying vec2 vUv,vL,vW;varying float vK;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
    float arus(vec2 p,float b){float Y=p.y+(b-1.)*64.,u=p.x-(32.+9.5*sin(6.28318*(Y-5.)/118.)),m=0.;for(int j=0;j<6;j++){float f=float(j),o=-5.+f*2.05+.6*sin(f*9.),e=15.+5.*sin(f*4.7),ph=fract((Y+uTime*(3.4+.7*sin(f*3.1))+f*17.3)/e),l=.3+.1*sin(f*7.);float d=smoothstep(0.,.07,ph)*smoothstep(l,l-.07,ph),w=max(.17,fwidth(u)*.7);m+=d*smoothstep(w*1.6,w*.5,abs(u-o));}return m*step(abs(u),6.4);}
    float riak(vec2 p){vec2 g=vec2(9.,5.2),id=floor(p/g),f=fract(p/g)*g;float h=hh(id),a=fract(uTime*.11+h),l=1.5+2.*hh(id+3.1);vec2 c=vec2(l+.3+(g.x-2.*l-.6)*hh(id+7.7),1.+2.6*hh(id+1.9));c.x+=(a-.5)*.8;float x=(f.x-c.x)/l,y=f.y-c.y-.75*(1.-x*x),w=max(.16,fwidth(p.y)*.7);return step(abs(x),1.)*(1.-x*x)*smoothstep(w*1.7,w*.5,abs(y))*sin(a*3.14159)*step(.32,h);}
    void main(){vec3 c=texture2D(uMap,vUv).rgb;float a=smoothstep(.08,.2,c.b-c.r*1.25);if(vK>1.5)c+=a*.62*riak(vL);else if(vK>.5)c+=a*.6*arus(vL,floor(vK*10.+.5)-10.);gl_FragColor=vec4(c*awan(vW),1.);
    #include <colorspace_fragment>
    }`;
  const VP = `uniform vec3 uSun;attribute vec4 iA;varying vec3 vC;void main(){float l=.5+.5*dot(normalize(normal),uSun);vC=mix(vec3(.62,.74,.86),vec3(1.),smoothstep(.12,.72,l));gl_Position=projectionMatrix*modelViewMatrix*vec4(iA.xyz+position*iA.w,1.);}`;
  const grup = new THREE.Group(), papan = new THREE.Group(), rinci = new THREE.Group(); papan.rotation.x = -Math.PI / 2; papan.scale.setScalar(SKALA); papan.add(rinci); grup.add(papan);
  const linier = D.pal.map(w => { const c = new THREE.Color(w); return [c.r, c.g, c.b]; });
  const pasang = (g, o, urut, induk = rinci) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ toneMapped: false, ...o })); m.frustumCulled = false; m.renderOrder = urut; m.userData.tanpaBayangan = true; induk.add(m); return m; };
  const dasar = nama => { const { p, n, c, m, i } = D.protos[nama], g = new THREE.InstancedBufferGeometry(), w = new Float32Array(c.length * 3); c.forEach((k, v) => w.set(linier[k], v * 3)); g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(p, v => v / 1000), 3)); g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(n, v => v / 100), 3)); g.setAttribute('tint', new THREE.BufferAttribute(w, 3)); g.setAttribute('mask', new THREE.BufferAttribute(Float32Array.from(m), 1)); g.setIndex(i); return g; };
  { const P = [], uv = [], T = [], K = [], I = [], n = D.ring.length / 2; D.tiles.forEach((jenis, t) => { const kol = t % KOL, bar = Math.floor(t / KOL), a = P.length / 3, k = jenis === 'River' ? 1 + (BAR - 1 - bar) / 10 : jenis === 'SeaLake' ? 2 : 0, titik = (x, y) => { P.push(x, y, 0); uv.push((kol + x / PETAK) / KOL, (bar + 1 - y / PETAK) / BAR); T.push(t); K.push(k); }; titik(32, 32); for (let i = 0; i < n; i++) titik(D.ring[i * 2] / 100, D.ring[i * 2 + 1] / 100); for (let i = 0; i < n; i++) I.push(a, a + 1 + i, a + 1 + (i + 1) % n); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aTile', new THREE.Float32BufferAttribute(T, 1)); g.setAttribute('aKind', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I); pasang(g, { uniforms: U, vertexShader: VT, fragmentShader: FT }, 0, papan); }
  // Potongan tanah di bawah tiap petak
  const s = new THREE.Shape(); for (let i = 0; i < D.ring.length; i += 2) s[i ? 'lineTo' : 'moveTo'](D.ring[i] / 100, D.ring[i + 1] / 100);
  const gs = new THREE.ExtrudeGeometry(s, { depth: 9, bevelEnabled: false }); gs.translate(0, 0, -9.05); const alas = new THREE.InstancedMesh(gs, bahan.doff('#8a6547', { sheen: 0, roughness: .9 }), KOL * BAR); alas.frustumCulled = false; papan.add(alas); const mt = new THREE.Matrix4();
  const LEWAT = kecil ? new Set(['tuft', 'flower', 'rail', 'post', 'plank', 'pole']) : new Set(['tuft']), AYUN = { tree: .022, pine: .03, orange: .02, tuft: .075, bush: .02 };
  for (const [nama, { b, n: semua, d }] of Object.entries(D.inst)) { if (LEWAT.has(nama)) continue; const tipis = kecil && ['tree', 'pine', 'orange', 'bush'].includes(nama), pilih = [...Array(semua).keys()].filter(i => !tipis || i % 2 === 0), n = pilih.length, besar = tipis ? 1.22 : 1; const g = dasar(nama), a = new Float32Array(n * 4), q = new Float32Array(n * 4), c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const o = pilih[i] * 9; a.set([d[o], d[o + 1] / 100, d[o + 2] / 100, d[o + 3] / 100], i * 4); q.set([d[o + 4] / 100 * besar, d[o + 5] / 100 * besar, d[o + 6] / 100 * besar, d[o + 7] / 1000], i * 4); c.set(linier[d[o + 8]], i * 3); }
    g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(q, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(c, 3)); g.setAttribute('iN', new THREE.InstancedBufferAttribute(Float32Array.from(pilih), 1)); g.instanceCount = n; pasang(g, { vertexShader: VB, fragmentShader: WARNA, uniforms: { ...U, uBase: { value: b }, uCount: { value: semua }, uSway: { value: AYUN[nama] || 0 } } }, 2); }
  // Mobil, truk, tongkang, perahu
  const belok = y => 32 + 9.5 * Math.sin(2 * Math.PI * (y - 5) / 118), sudut = y => Math.atan2(.2, belok(y + .1) - belok(y - .1)), G = [], J = [];
  for (const nama of new Set(D.move.map(m => m[1]))) { const R = D.move.filter(m => m[1] === nama), g = dasar(nama), c = new Float32Array(R.length * 3), no = G.length, jalan = nama === 'car' || nama === 'truck';
    R.forEach(([t, , x, y, sx, sz, rz, w], i) => { c.set(linier[w], i * 3); x /= 100; y /= 100; const bar = BAR - 1 - Math.floor(t / KOL), l = y + (bar - 1) * PETAK, r = (x - belok(l)) / Math.sin(sudut(l)), off = jalan ? JALUR.reduce((m, q) => Math.abs(q - r) < Math.abs(m - r) ? q : m) : r, dir = jalan && off > 0 ? 1 : -1; J.push({ no, i, jenis: jalan ? 'jalan' : nama, s: bar * LANGKAH + y, off, dir, v: jalan ? (Math.abs(off) > 3 ? 8.4 : 11.6) : 2.3, t, x, y, sx: sx / 100, sz: sz / 100, rz: rz / 1000 }); });
    const a = new THREE.InstancedBufferAttribute(new Float32Array(R.length * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(R.length * 4), 4); g.setAttribute('iA', a); g.setAttribute('iB', b); g.setAttribute('iC', new THREE.InstancedBufferAttribute(c, 3)); g.instanceCount = R.length; G.push({ a, b });
    const uniforms = { ...U, uBase: { value: 0 }, uCount: { value: 0 }, uSway: { value: 0 } };
    pasang(g, { vertexShader: VB, fragmentShader: BAYANG, uniforms, defines: { BAYANG: '' }, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthFunc: THREE.LessDepth }, 1); pasang(g, { vertexShader: VB, fragmentShader: WARNA, uniforms, defines: { GERAK: '' } }, 2); }
  const gp = dasar('puff'), awan = [[-34, 90, 40, 15, 1.1], [62, 40, 44, 17, .9], [150, 66, 42, 15, 1], [-172, -30, 36, 13, 1.2]], BT = [[0, 0, 0, 1], [.62, .1, -.08, .74], [-.6, -.08, -.1, .7], [.2, .3, .16, .66], [-.26, -.24, .1, .62], [1.02, -.02, -.2, .46], [-.98, .1, -.2, .44]], pa = new THREE.InstancedBufferAttribute(new Float32Array(40 * 4), 4);
  gp.setAttribute('iA', pa); gp.instanceCount = 40; pasang(gp, { vertexShader: VP, fragmentShader: WARNA, uniforms: U }, 3);
  const by = bayangan(6.6, 4.6, .34); by.rotation.x = -Math.PI / 2; by.position.y = -.42; grup.add(by); let waktu = 0;
  return { grup, tiap(dt, t, w) {
    const q = halus(jepit((w - .3) / .7)); rinci.visible = w > .42; by.material.opacity = .34 * q; waktu += dt; U.uTime.value = waktu;
    for (let i = 0; i < 15; i++) { const kol = i % KOL, bar = Math.floor(i / KOL), f = jepit(q * 1.9 - (Math.abs(kol - 2.5) - .5) * .22 - (BAR - 1 - bar) * .14); naik[i] = rinci.visible ? -58 * Math.pow(1 - f, 3) : 0; mt.makeTranslation(petak[i].x, petak[i].y, naik[i]); alas.setMatrixAt(i, mt); } alas.instanceMatrix.needsUpdate = true; if (!rinci.visible) return;
    const P = BAR * LANGKAH - 2;
    for (const m of J) { let { t: k, x, y, rz } = m, z = .05, e = 1; if (m.jenis === 'sail') { const f = waktu * .35 + m.x; if (D.tiles[k] === 'River') { y += Math.sin(f * .6) * 2.2; x += Math.sin(f * .6) * .5; } else { x += Math.cos(f * .5) * 2.2; y += Math.sin(f * .5) * 1.6; } rz += Math.sin(f) * .12; }
      else { m.s += m.dir * m.v * dt; if (m.s > P + 3) m.s = -3; if (m.s < -3) m.s = P + 3; const bar = Math.min(BAR - 1, Math.max(0, Math.floor(m.s / LANGKAH))), ly = m.s - bar * LANGKAH, l = ly + (bar - 1) * PETAK, a = sudut(l); k = (BAR - 1 - bar) * KOL + (m.jenis === 'jalan' ? 3 : 2); x = belok(l) + m.off * Math.sin(a); y = ly - m.off * Math.cos(a); rz = m.dir > 0 ? a : a + Math.PI; e = halus(jepit(Math.min(m.s - .5, P - .5 - m.s) / 4)); }
      G[m.no].a.setXYZW(m.i, k, x, y, z); G[m.no].b.setXYZW(m.i, m.sx * e, m.sx * e, m.sz * e, rz); } for (const g of G) g.a.needsUpdate = g.b.needsUpdate = true;
    let n = 0; awan.forEach((c, i) => { c[0] += c[4] * dt; if (c[0] > PW / 2 + 60) c[0] = -PW / 2 - 60; const r = c[3] * halus(jepit((PW / 2 + 58 - Math.abs(c[0])) / 46)) * q, z = c[2] + Math.sin(waktu * .4 + i * 2) * 1.2; for (const [x, y, h, k] of BT) pa.setXYZW(n++, c[0] + x * r, c[1] + y * r, z + h * r, k * r); U.uCloud.value[i].set(c[0] - ARAH.x / ARAH.z * c[2], c[1] - ARAH.y / ARAH.z * c[2], Math.max(.01, r * 1.15), 0); });
    for (let j = 0; j < 12; j++) { const c = j % 2, f = (waktu * .16 + j / 12) % 1; pa.setXYZW(n++, petak[4].x + 38.8 - f * 9 + Math.sin(f * 9 + j) * .6, petak[4].y + (c ? 41.2 : 47.6) + f * 4, (c ? 15.4 : 19.4) + f * 15 + naik[4], Math.max(0, 3.6 * Math.sin(Math.PI * Math.pow(f, .7)) * q)); } pa.needsUpdate = true;
  } };
}

/* ---------- LAYAR: tiga monitor rumah sakit, isinya berganti menurut jadwal ---------- */
export function buatLayar() {
  const H = '"Mona Sans",sans-serif', hitam = bahan.cat('#141518', { roughness: .3, clearcoat: .5 }), logam = bahan.logam('#b9bcc2', { roughness: .3 }), grup = new THREE.Group();
  const jam = (x, w, t) => { x.font = `600 40px ${H}`; x.textAlign = 'right'; x.fillText(t, w - 64, 92); x.textAlign = 'left'; };
  const lebar = [
    (x, w, h) => { x.fillStyle = '#FFE08A'; x.fillRect(0, 0, w, h); x.fillStyle = '#F27F2C'; x.beginPath(); x.arc(w - 210, h + 40, 330, 0, 7); x.fill(); x.fillStyle = '#26120A'; jam(x, w, '07.30'); x.font = `800 104px ${H}`; x.fillText('Selamat pagi', 64, 250); x.font = `500 44px ${H}`; ['Poli umum, lantai 1', 'Poli anak, lantai 2', 'Poli gigi, lantai 2'].forEach((t, i) => x.fillText(t, 64, 370 + i * 74)); },
    (x, w, h) => { x.fillStyle = '#0E5BD8'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; jam(x, w, '12.10'); x.font = `600 52px ${H}`; x.fillText('Antrean farmasi', 64, 190); x.font = `800 300px ${H}`; x.fillText('A 042', 52, 480); x.font = `500 44px ${H}`; x.fillText('Silakan ke loket 3', 64, 610); },
    (x, w, h) => { x.fillStyle = '#151034'; x.fillRect(0, 0, w, h); x.fillStyle = '#F4E3B2'; x.beginPath(); x.arc(w - 250, 330, 150, 0, 7); x.fill(); x.fillStyle = '#151034'; x.beginPath(); x.arc(w - 190, 290, 132, 0, 7); x.fill(); x.fillStyle = '#fff'; jam(x, w, '21.00'); x.font = `800 104px ${H}`; x.fillText('Jam tenang', 64, 330); x.font = `500 44px ${H}`; x.fillText('IGD tetap buka 24 jam', 64, 430); },
  ].map(f => label(1280, 720, f));
  const tegak = [
    label(720, 1280, (x, w, h) => { x.fillStyle = '#0B7A5B'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = `800 128px ${H}`; x.fillText('Cuci', 60, 190); x.fillText('tangan', 60, 320); x.fillStyle = '#BFF0D8'; x.beginPath(); x.moveTo(360, 480); x.bezierCurveTo(480, 690, 600, 800, 600, 930); x.arc(360, 930, 240, 0, Math.PI); x.bezierCurveTo(120, 800, 240, 690, 360, 480); x.fill(); x.fillStyle = '#0B7A5B'; x.font = `800 170px ${H}`; x.textAlign = 'center'; x.fillText('20', 360, 950); x.font = `600 48px ${H}`; x.fillText('detik', 360, 1015); }),
    label(720, 1280, (x, w, h) => { x.fillStyle = '#F2F4F8'; x.fillRect(0, 0, w, h); x.fillStyle = '#D93A4A'; x.fillRect(0, 0, w, 470); x.fillStyle = '#fff'; x.font = `800 128px ${H}`; x.fillText('Donor', 60, 230); x.fillText('darah', 60, 360); x.fillStyle = '#1d2230'; x.font = `600 56px ${H}`; ['Rabu', '09.00 sampai 14.00', 'Aula lantai 3'].forEach((t, i) => x.fillText(t, 60, 620 + i * 96)); }),
    label(720, 1280, (x, w, h) => { x.fillStyle = '#17181c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a6f7a'; x.lineWidth = 16; x.beginPath(); x.arc(360, 560, 90, 0, 7); x.moveTo(300, 620); x.lineTo(420, 500); x.stroke(); x.fillStyle = '#c4c8d0'; x.textAlign = 'center'; x.font = `600 54px ${H}`; x.fillText('Tidak terhubung', 360, 770); x.font = `400 38px ${H}`; x.fillText('2 menit yang lalu', 360, 834); }),
  ];
  const monitor = (w, h, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; grup.add(g); M(kotak(w + .09, h + .09, .09, .035, 5), hitam, 0, 0, 0, g); const s = M(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ color: '#000', emissive: '#fff', emissiveIntensity: .92, roughness: .3, clearcoat: .25, envMapIntensity: .22 }), 0, 0, .0465, g); s.userData.tanpaBayangan = true;
    const y = -h / 2; M(new THREE.CylinderGeometry(.05, .05, .5, 32), logam, 0, y - .24, -.03, g); const a = M(new THREE.CylinderGeometry(Math.min(.62, w * .34), Math.min(.64, w * .35), .05, 64), logam, 0, y - .5, 0, g); a.scale.z = .62;
    const l = M(new THREE.SphereGeometry(.014, 16, 12), new THREE.MeshBasicMaterial({ color: '#3ee07f', toneMapped: false }), w / 2 - .05, y - .022, .048, g); return { g, s: s.material, l: l.material }; };
  const A = monitor(3.1, 1.744, 0, 0, 0), K = monitor(.98, 1.742, -2.3, .34, .5), N = monitor(.98, 1.742, 2.3, .34, -.5), pasang = (m, t) => { if (m.s.emissiveMap !== t) { const baru = !m.s.emissiveMap; m.s.emissiveMap = t; if (baru) m.s.needsUpdate = true; } };
  const by = bayangan(6.6, 1.9, .42); by.rotation.x = -Math.PI / 2; by.position.y = -1.395; grup.add(by); let kini = -1;
  return { grup, tiap(dt, t, w) { by.material.opacity = .42 * jepit(w * 2 - 1); const f = Math.floor(t / 3.2), ganti = f !== kini; kini = f; pasang(A, lebar[f % 3]); pasang(K, tegak[0]); const putus = f % 3 === 2; pasang(N, tegak[putus ? 2 : 1]); N.l.color.set(putus ? '#ff4b3e' : '#3ee07f'); return ganti; } };
}
