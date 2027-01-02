/* mesin3d.js - mesin web 3D untuk skill uiux-web. Satu kanvas tetap di belakang halaman, DOM tetap HTML biasa.
   Butuh three >= 0.180 lewat import map. Cara pakai lengkap: references/3d.md */
import * as THREE from 'three';

export const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const campur = (a, b, t) => a + (b - a) * t;
export const halus = t => t * t * (3 - 2 * t);
/** Kejar target tanpa bergantung pada laju gambar. k besar = lebih lengket. */
export const kejar = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
/** Angka berskala besar yang terasa rata saat digulir: skalaLog(300, 786000, t) dari 300 m sampai 786 km. */
export const skalaLog = (a, b, t) => a * Math.pow(b / a, t);
export const tenang = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const hp = () => matchMedia('(max-width:760px),(pointer:coarse)').matches;

/* ---------- CAHAYA STUDIO: pantulan realistis tanpa berkas HDRI ---------- */
export function cahayaStudio(renderer, { hangat = '#fff1dc', dingin = '#dce9ff', kuat = 1, dinding = '#8d8d8d' } = {}) {
  const s = new THREE.Scene();
  const kotak = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(dinding).multiplyScalar(.55 * kuat), side: THREE.BackSide }));
  s.add(kotak);
  const lampu = (w, h, x, y, z, warna, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(warna).multiplyScalar(k * kuat), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  lampu(3.2, 9, -8, 1, 3, hangat, 9);      // softbox utama, menjadi garis pantul panjang di sisi kiri
  lampu(1.2, 9, 8, 0, 2, dingin, 11);      // strip tipis di kanan, memisahkan benda dari latar
  lampu(8, 3, 0, 5.8, 0, '#ffffff', 5);    // lampu atas
  lampu(5, 5, 2, 1, -9, hangat, 3);        // dari belakang, menyalakan kaca dan cairan
  lampu(9, 5, 2.5, 2.5, 9.5, '#ffffff', 1.1); // depan, supaya bidang rata tidak gelap mati
  lampu(12, 4, 0, -5.8, 2, hangat, .6);    // pantulan lantai
  const p = new THREE.PMREMGenerator(renderer), rt = p.fromScene(s, .035);
  p.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
  return rt.texture;
}

/* ---------- BAHAN: nilai awal yang masuk akal secara fisik ---------- */
let peta;
function kasar() { // noise halus untuk roughness, supaya permukaan tidak terlihat plastik sempurna
  if (peta) return peta;
  const n = 256, d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { const v = 176 + Math.random() * 79; d.set([v, v, v, 255], i * 4); }
  peta = new THREE.DataTexture(d, n, n); peta.wrapS = peta.wrapT = THREE.RepeatWrapping; peta.repeat.set(3, 3);
  peta.magFilter = THREE.LinearFilter; peta.minFilter = THREE.LinearMipmapLinearFilter; peta.generateMipmaps = true; peta.needsUpdate = true;
  return peta;
}
const P = o => new THREE.MeshPhysicalMaterial(o);
export const bahan = {
  /** Kaca sungguhan (transmission) menggambar adegan dua kali. Di HP otomatis memakai kaca tipuan yang murah. */
  kaca: (warna = '#ffffff', o = {}) => hp()
    ? P({ color: warna, transparent: true, opacity: .13, roughness: .05, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false, ...o })
    : P({ color: warna, transmission: 1, thickness: .25, ior: 1.5, roughness: .03, envMapIntensity: 1.3, ...o }),
  cairan: (warna, o = {}) => P({ color: warna, roughness: .12, clearcoat: .6, clearcoatRoughness: .1, emissive: warna, emissiveIntensity: .16, ...o }),
  logam: (warna = '#d9dadd', o = {}) => P({ color: warna, metalness: 1, roughness: .3, roughnessMap: kasar(), ...o }),
  logamPoles: (warna = '#f2f2f2', o = {}) => P({ color: warna, metalness: 1, roughness: .07, ...o }),
  cat: (warna, o = {}) => P({ color: warna, metalness: .25, roughness: .42, clearcoat: 1, clearcoatRoughness: .06, ...o }),
  doff: (warna, o = {}) => P({ color: warna, roughness: .72, roughnessMap: kasar(), sheen: .3, sheenRoughness: .6, ...o }),
  keramik: (warna = '#f3eee6', o = {}) => P({ color: warna, roughness: .28, clearcoat: .7, clearcoatRoughness: .16, ...o }),
  kertas: (map, o = {}) => P({ map, roughness: .82, roughnessMap: kasar(), ...o }),
  kain: (warna, o = {}) => P({ color: warna, roughness: 1, sheen: 1, sheenRoughness: .45, sheenColor: new THREE.Color(warna).lerp(new THREE.Color('#fff'), .5), ...o }),
};

/* ---------- BENTUK: benda produk tanpa berkas model ---------- */
/** Profil putar. titik = [[jari-jari, tinggi, bulat?]]; sudut otomatis dibulatkan sebesar r supaya menangkap cahaya. */
export function putar(titik, { r = .03, ruas = 96 } = {}) {
  const v = titik.map(([x, y, b]) => ({ x, y, b: b ?? r })), jalur = [];
  v.forEach((p, i) => {
    const a = v[i - 1], c = v[i + 1];
    if (!a || !c || !p.b) { jalur.push(new THREE.Vector2(p.x, p.y)); return; }
    const la = Math.hypot(a.x - p.x, a.y - p.y), lc = Math.hypot(c.x - p.x, c.y - p.y), q = Math.min(p.b, la * .48, lc * .48);
    const A = { x: p.x + (a.x - p.x) / la * q, y: p.y + (a.y - p.y) / la * q }, C = { x: p.x + (c.x - p.x) / lc * q, y: p.y + (c.y - p.y) / lc * q };
    for (let k = 0; k <= 7; k++) { const t = k / 7, u = 1 - t; jalur.push(new THREE.Vector2(u * u * A.x + 2 * u * t * p.x + t * t * C.x, u * u * A.y + 2 * u * t * p.y + t * t * C.y)); }
  });
  return new THREE.LatheGeometry(jalur, ruas);
}
export const profil = {
  kaleng: [[0, -1.02, 0], [.4, -1.02], [.46, -.96], [.53, -.84], [.53, .84], [.45, .99], [.45, 1.04], [.42, 1.04], [.41, .99], [0, .99, 0]],
  botol: [[0, -1.3, 0], [.5, -1.3, .09], [.5, .3, .32], [.19, .78, .2], [.19, 1.22, .03], [.23, 1.22, .02], [.23, 1.34, .03], [.15, 1.34, .02]],
  stoples: [[0, -.8, 0], [.62, -.8, .12], [.62, .55, .14], [.5, .68, .05], [.5, .82, .02], [.46, .82, .02]],
  cangkir: [[0, -.5, 0], [.34, -.5, .06], [.56, .5, .02], [.51, .5, .02], [.3, -.42, .08], [0, -.42, 0]],
};
/** Kotak bersudut lembut: kemasan, sabun, ponsel, kartu. r boleh lebih besar dari tebalnya (ponsel). Label menutup sisi depan penuh. */
export function kotak(w, h, d, r = .06, ruas = 8) {
  if (r <= d / 2) {
    const g = new THREE.BoxGeometry(1, 1, 1, ruas * 2 + 1, ruas * 2 + 1, ruas * 2 + 1), p = g.attributes.position, m = g.attributes.normal, e = .5 / (ruas * 2 + 1), n = new THREE.Vector3(), t = [];
    for (let i = 0; i < p.count; i++) {
      const s = ['getX', 'getY', 'getZ'].map(k => Math.sign(p[k](i)));
      n.set(p.getX(i) - s[0] * e, p.getY(i) - s[1] * e, p.getZ(i) - s[2] * e).normalize(); m.setXYZ(i, n.x, n.y, n.z);
      p.setXYZ(i, s[0] * (w / 2 - r) + n.x * r, s[1] * (h / 2 - r) + n.y * r, s[2] * (d / 2 - r) + n.z * r);
    }
    const uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const k = Math.floor(i / (p.count / 6)); // sisi: +x -x +y -y +z -z
      const x = p.getX(i) / w, y = p.getY(i) / h, z = p.getZ(i) / d; uv.setXY(i, .5 + [-z, z, x, x, x, -x][k], .5 + [y, y, -z, z, y, y][k]); }
    return g;
  }
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r, b = d * .3, q = r - b;
  s.absarc(x, y, q, 0, Math.PI / 2); s.absarc(-x, y, q, Math.PI / 2, Math.PI); s.absarc(-x, -y, q, Math.PI, Math.PI * 1.5); s.absarc(x, -y, q, Math.PI * 1.5, Math.PI * 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: ruas, curveSegments: ruas * 2 });
  g.translate(0, 0, b - d / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g;
}
/** Tekstur dari kanvas 2D: label, layar, stiker. gambar(ctx, w, h). Tunggu document.fonts.load(...) dulu supaya hurufnya benar. */
export function label(w, h, gambar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; gambar(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** Bayangan kontak lembut. Tanpa ini benda terlihat melayang dan palsu. */
export function bayangan(lebar = 3, dalam = lebar * .5, gelap = .5) {
  const map = label(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, 1], [.25, .72], [.5, .3], [.75, .07], [1, 0]].forEach(([s, a]) => g.addColorStop(s, `rgba(0,0,0,${a})`)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(lebar, dalam), new THREE.MeshBasicMaterial({ map, transparent: true, opacity: gelap, depthWrite: false, toneMapped: false }));
  m.rotation.x = -1.3; m.renderOrder = -1; return m;
}
/** Muat .glb (Draco dan Meshopt didukung), pusatkan, dan paskan ke dalam batas tinggi serta lebar (benda pipih dibatasi lebarnya). */
export async function muatModel(url, { tinggi = 2.6, lebar = 3.2, cdn = 'https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/draco/gltf/' } = {}) {
  const [{ GLTFLoader }, { DRACOLoader }, { MeshoptDecoder }] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/loaders/DRACOLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
  const d = new DRACOLoader().setDecoderPath(cdn);
  try {
    const { scene: isi, animations } = await new GLTFLoader().setDRACOLoader(d).setMeshoptDecoder(MeshoptDecoder).loadAsync(url);
    const b = new THREE.Box3().setFromObject(isi), u = b.getSize(new THREE.Vector3()), t = b.getCenter(new THREE.Vector3()), k = Math.min(tinggi / u.y, lebar / Math.max(u.x, u.z));
    isi.scale.setScalar(k); isi.position.copy(t).multiplyScalar(-k);
    const g = new THREE.Group(); g.add(isi); g.userData.animasi = animations; return g;
  } finally { d.dispose(); }
}

/* ---------- LATAR DAN PENUTUP: transisi antarbagian di dalam shader ---------- */
const NOISE = `float acak(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(acak(i),acak(i+vec2(1,0)),f.x),mix(acak(i+vec2(0,1)),acak(i+1.),f.x),f.y);}
float bayer(vec2 q){ivec2 c=ivec2(q)&3;int m=c.x^c.y;return float(((m&1)<<3)|((c.y&1)<<2)|(m&2)|((c.y&2)>>1))/16.;}`;
const POLA = { // t 0..1 -> 1 bila warna baru sudah menutup piksel ini. q = uv dari kiri bawah, a = rasio layar
  cairan: `float gel=(ns(vec2(q.x*a*2.2,uW*.25+uT*2.))-.5)*.34+sin(q.x*a*5.+uW*.6)*.025;return smoothstep(-.003,.003,uT*1.4-.2-q.y+gel);`,
  lingkaran: `vec2 d=(q-uP)*vec2(a,1.);float R=length(max(uP,1.-uP)*vec2(a,1.))*1.1;float s=(ns(d*3.+uW*.2)-.5)*.12*sin(uT*3.14159);return smoothstep(-.003,.003,uT*R-length(d)+s*step(.001,uT));`,
  petak: `vec2 g=vec2(max(6.,floor(12.*min(1.,a))),0.);g.y=ceil(g.x/a);vec2 id=floor(q*g);float s=clamp((uT*(g.x+g.y+5.)-id.x-id.y)/5.,0.,1.);return step(bayer(floor(fract(q*g)*4.))+.001,s);`,
  larut: `float n=ns(q*vec2(a,1.)*4.)*.6+ns(q*vec2(a,1.)*11.)*.3+ns(q*vec2(a,1.)*34.)*.1;return smoothstep(-.02,.02,uT*1.1-.05-n);`,
  bilah: `float i=floor(q.x*9.);return step(q.y,clamp(uT*1.8-i*.09,0.,1.));`,
};
const LAYAR = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`;

/* ---------- PANGGUNG ---------- */
/**
 * buatPanggung({ kanvas, bagian:'[data-adegan]', adegan:{nama:{latar,pos,rot,skala,kamera,fov,...}}, transisi, bangun, tiap })
 * bangun({THREE,scene,camera,utama,renderer}) boleh async. tiap(dt, status) dipanggil tiap gambar.
 * Pada HP nilai adegan.hp menimpa nilai desktop. Properti angka/array bebas lain ikut dicampur ke status.nilai.
 */
export async function buatPanggung({ kanvas, bagian = '[data-adegan]', adegan, transisi = 'cairan', bangun, tiap, studio = {}, paparan = 1, jejak = 1, tarikan = .16, miring = .28 }) {
  const root = document.documentElement;
  const gagal = e => { if (e) console.warn('3D dimatikan:', e.message || e); root.dataset.tiga = 'diam'; root.style.setProperty('--latar', ''); return null; };
  root.dataset.tiga = 'muat';
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return gagal(e); }
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = paparan;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 60), utama = new THREE.Group();
  scene.add(utama); scene.environment = cahayaStudio(renderer, studio);
  const matahari = new THREE.DirectionalLight('#fff4e4', 1.1); matahari.position.set(-3, 4, 5); scene.add(matahari);

  const uLatar = { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uT: { value: 0 }, uW: { value: 0 }, uR: { value: new THREE.Vector2(1, 1) }, uP: { value: new THREE.Vector2(.5, .5) }, uM: { value: new THREE.Vector2(.5, .5) } };
  const latar = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: uLatar, depthWrite: false, depthTest: false, toneMapped: false, vertexShader: LAYAR,
    fragmentShader: `uniform vec3 uA,uB;uniform float uT,uW;uniform vec2 uR,uP,uM;${NOISE}
    float pola(vec2 q,float a){${POLA[transisi] || POLA.cairan}}
    void main(){vec2 q=gl_FragCoord.xy/uR;float a=uR.x/uR.y;float k=uT<=0.?0.:uT>=1.?1.:pola(q,a);vec3 c=mix(uA,uB,k);
    float s=1.-smoothstep(0.,.75,length((q-uM)*vec2(a,1.)));c*=1.+.07*s;c+=(acak(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` }));
  latar.frustumCulled = false; latar.renderOrder = -10; scene.add(latar);

  // Jejak kursor: tekstur kecil yang mengingat arah gerak, lalu membelokkan gambar akhir. Lebih murah daripada simulasi cairan penuh.
  const pakaiJejak = jejak > 0 && !hp() && !tenang();
  const opsi = { type: THREE.HalfFloatType, depthBuffer: false };
  let jA = pakaiJejak && new THREE.WebGLRenderTarget(128, 128, opsi), jB = pakaiJejak && new THREE.WebGLRenderTarget(128, 128, opsi);
  const rt = pakaiJejak && new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const kLayar = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sLayar = new THREE.Scene(), bidang = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  bidang.frustumCulled = false; sLayar.add(bidang);
  const mJejak = new THREE.ShaderMaterial({ depthTest: false, uniforms: { tL: { value: null }, uM: { value: new THREE.Vector2() }, uV: { value: new THREE.Vector2() }, uA: { value: 1 }, uD: { value: .95 } }, vertexShader: LAYAR,
    fragmentShader: `varying vec2 vUv;uniform sampler2D tL;uniform vec2 uM,uV;uniform float uA,uD;void main(){vec2 v=texture2D(tL,vUv).xy;v=texture2D(tL,vUv-v*.012).xy*uD;
    vec2 d=(vUv-uM)*vec2(uA,1.);v+=uV*exp(-dot(d,d)*90.);gl_FragColor=vec4(clamp(v,-1.,1.),0.,1.);}` });
  const mAkhir = new THREE.ShaderMaterial({ depthTest: false, toneMapped: false, uniforms: { tG: { value: rt?.texture }, tJ: { value: null }, uK: { value: jejak } }, vertexShader: LAYAR,
    fragmentShader: `varying vec2 vUv;uniform sampler2D tG,tJ;uniform float uK;void main(){vec2 j=texture2D(tJ,vUv).xy*uK;vec2 o=j*.035;
    vec3 c=vec3(texture2D(tG,vUv-o*1.25).r,texture2D(tG,vUv-o).g,texture2D(tG,vUv-o*.75).b);gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` });
  // three hanya memetakan nada saat menggambar ke layar. Penanda ini membuatnya berlaku juga di tekstur, tanpa menyentuh warna latar.
  if (rt) { rt.isXRRenderTarget = true; rt.texture.colorSpace = THREE.LinearSRGBColorSpace; }

  try { await bangun({ THREE, scene, camera, utama, renderer, bahan, matahari }); } catch (e) { renderer.dispose(); return gagal(e); }

  const el = [...document.querySelectorAll(bagian)], bawaan = { pos: [0, 0, 0], rot: [0, 0, 0], skala: 1, kamera: [0, 0, 8], fov: 30 };
  let titik = [], L = 1, T = 1, mutu = 1, lambat = 0, raf = 0, akhir = 0, waktu = 0, hidup = true, sibuk = 2;
  const susun = () => {
    L = kanvas.clientWidth || innerWidth; T = kanvas.clientHeight || innerHeight;
    const kecil = L / T < .85, batas = kecil ? 1.3e6 : 2.6e6;
    const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(batas / (L * T))) * mutu;
    renderer.setPixelRatio(dpr); renderer.setSize(L, T, false);
    const u = renderer.getDrawingBufferSize(new THREE.Vector2()); uLatar.uR.value.copy(u); rt && rt.setSize(u.x, u.y);
    camera.aspect = L / T; mJejak.uniforms.uA.value = L / T;
    titik = el.map(e => { const a = adegan[e.dataset.adegan] || {}, b = e.getBoundingClientRect(); return { e, atas: b.top + scrollY, tinggi: b.height, d: { ...bawaan, ...a, ...(kecil ? a.hp : {}) } }; });
    titik.forEach(t => { t.warna = new THREE.Color(t.d.latar || '#ffffff'); }); sibuk = 2;
  };
  // Posisi gulir -> pasangan adegan. Tiap adegan diam dulu selama bagiannya tinggi, lalu berpindah saat bagian berikutnya masuk.
  const cari = () => {
    let i = 0; while (i < titik.length - 1 && scrollY >= titik[i + 1].atas - T) i++;
    if (i && scrollY < titik[i].atas) return { a: i - 1, b: i, t: jepit((scrollY - titik[i].atas + T) / T) };
    return { a: i, b: i, t: 0 };
  };
  const nilai = {}, target = {}, kursor = { x: 0, y: 0, hx: 0, hy: 0, vx: 0, vy: 0 }, status = { nilai, kursor, a: 0, b: 0, t: 0, waktu: 0 };
  const isi = (o, A, B, t) => { for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) { const p = A[k] ?? B[k], q = B[k] ?? A[k];
    if (typeof p === 'number') o[k] = campur(p, q, t); else if (Array.isArray(p) && typeof p[0] === 'number') o[k] = p.map((v, n) => campur(v, q[n], t)); } };
  let mulai = true;
  const langkah = dt => {
    waktu += dt; const s = cari(), A = titik[s.a].d, B = titik[s.b].d; isi(target, A, B, halus(s.t));
    let beda = 0;
    for (const k in target) { const v = target[k]; if (Array.isArray(v)) nilai[k] = v.map((x, n) => { const y = mulai ? x : kejar(nilai[k]?.[n] ?? x, x, 7, dt); beda = Math.max(beda, Math.abs(x - y)); return y; }); else { const y = mulai ? v : kejar(nilai[k] ?? v, v, 7, dt); beda = Math.max(beda, Math.abs(v - y)); nilai[k] = y; } }
    mulai = false;
    const lx = kursor.hx, ly = kursor.hy; kursor.hx = kejar(kursor.hx, kursor.x, 6, dt); kursor.hy = kejar(kursor.hy, kursor.y, 6, dt);
    beda = Math.max(beda, Math.abs(kursor.hx - lx) * 8, Math.abs(kursor.hy - ly) * 8);
    const { pos, rot, skala, kamera, fov } = nilai;
    utama.position.set(...pos); utama.rotation.set(rot[0] + kursor.hy * miring * .55, rot[1] + kursor.hx * miring, rot[2]); utama.scale.setScalar(skala);
    camera.position.set(kamera[0] + kursor.hx * tarikan, kamera[1] - kursor.hy * tarikan * .7, kamera[2]); camera.lookAt(0, kamera[1] * .5, 0); camera.fov = fov; camera.updateProjectionMatrix();
    matahari.position.set(-3 + kursor.hx * 4, 4 - kursor.hy * 2.5, 5);
    uLatar.uA.value.copy(titik[s.a].warna); uLatar.uB.value.copy(titik[s.b].warna); uLatar.uT.value = s.t; uLatar.uW.value = waktu; uLatar.uM.value.set(kursor.hx * .5 + .5, .5 - kursor.hy * .5);
    Object.assign(status, { a: s.a, b: s.b, t: s.t, waktu, namaA: titik[s.a].e.dataset.adegan, namaB: titik[s.b].e.dataset.adegan });
    titik.forEach((t, i) => { const k = i < s.b ? (i === s.a ? s.t : 1) : 0; if (t.k !== k) t.e.style.setProperty('--keluar', (t.k = k).toFixed(3)); });
    const tampil = s.t > (transisi === 'cairan' ? .82 : transisi === 'bilah' ? .8 : .55) ? s.b : s.a, nada = titik[tampil].e.dataset.nada || 'terang'; if (root.dataset.nada !== nada) root.dataset.nada = nada;
    if (tiap?.(dt, status) === true) beda = 1;
    return beda;
  };
  const gambar = () => {
    if (!pakaiJejak) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    mJejak.uniforms.tL.value = jA.texture; mJejak.uniforms.uM.value.set(kursor.x * .5 + .5, .5 - kursor.y * .5); mJejak.uniforms.uV.value.set(jepit(kursor.vx * .35, -.5, .5), jepit(-kursor.vy * .35, -.5, .5));
    bidang.material = mJejak; renderer.setRenderTarget(jB); renderer.render(sLayar, kLayar); [jA, jB] = [jB, jA]; kursor.vx *= .6; kursor.vy *= .6;
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    mAkhir.uniforms.tJ.value = jA.texture; bidang.material = mAkhir; renderer.setRenderTarget(null); renderer.render(sLayar, kLayar);
  };
  const bingkai = now => {
    raf = requestAnimationFrame(bingkai); const dt = akhir ? Math.min(.05, (now - akhir) / 1000) : 1 / 60, asli = akhir ? now - akhir : 16; akhir = now;
    const beda = langkah(dt); if (beda > .0004) sibuk = 40; if (sibuk <= 0) return; sibuk--; // diam total = tidak menggambar, baterai hemat
    gambar();
    lambat = asli > 30 && asli < 250 ? lambat + 1 : Math.max(0, lambat - .5); if (lambat > 28 && mutu > .5 && root.dataset.mutu !== 'penuh') { mutu *= .8; lambat = 0; susun(); }
  };
  const nyala = () => { cancelAnimationFrame(raf); akhir = 0; if (hidup && !document.hidden) { sibuk = 40; raf = requestAnimationFrame(bingkai); } };

  susun(); new ResizeObserver(susun).observe(document.body); addEventListener('resize', susun);
  kanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); hidup = false; cancelAnimationFrame(raf); gagal(); });
  renderer.compile(scene, camera); langkah(0); gambar(); root.dataset.tiga = 'siap';
  if (tenang()) { let j; const sekali = () => { cancelAnimationFrame(j); j = requestAnimationFrame(() => { mulai = true; langkah(0); gambar(); }); }; addEventListener('scroll', sekali, { passive: true }); addEventListener('resize', sekali); }
  else {
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1; kursor.vx += x - kursor.x; kursor.vy += y - kursor.y; kursor.x = x; kursor.y = y; }, { passive: true });
    root.addEventListener('pointerleave', () => { kursor.x = kursor.y = 0; }); document.addEventListener('visibilitychange', nyala); nyala();
  }
  return { THREE, scene, camera, utama, renderer, status, gambarUlang: () => { sibuk = 40; }, susun, mutu: () => mutu };
}

/* ---------- KURSOR: titik + cincin yang mengunci tombol, magnet, label ---------- */
export function kursor({ target = 'a,button,summary,[data-kursor]', magnet = '[data-magnet]', tarik = .28 } = {}) {
  if (tenang() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const k = document.createElement('div'); k.className = 'kursor'; k.setAttribute('aria-hidden', 'true'); k.innerHTML = '<i></i><b></b>'; document.body.append(k);
  const cincin = k.firstChild, teks = k.lastChild, m = { x: 0, y: 0 }, now = { x: 0, y: 0, w: 36, h: 36, r: 18 }; let kena = null, mag = null, raf = 0, last = 0, tekan = 0, awal = true;
  const jalan = t => {
    const dt = last ? Math.min(.05, (t - last) / 1000) : 1 / 60; last = t; if (kena && !kena.isConnected) kena = null;
    let g = { x: m.x, y: m.y, w: 36, h: 36, r: 18 }; const lab = kena?.dataset.kursor;
    if (lab) g = { x: m.x, y: m.y, w: 84, h: 84, r: 42 };
    else if (kena) { const b = kena.getBoundingClientRect(); if (b.width < 420 && b.height < 120) g = { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width + 12, h: b.height + 12, r: Math.min((parseFloat(getComputedStyle(kena).borderRadius) || 4) + 6, b.height / 2 + 6) }; }
    if (tekan) { g.w *= .92; g.h *= .92; }
    let sisa = 0; for (const p in g) { if (awal) now[p] = g[p]; const d = g[p] - now[p]; sisa = Math.max(sisa, Math.abs(d)); now[p] = kejar(now[p], g[p], kena ? 16 : 22, dt); } awal = false;
    cincin.style.cssText = `transform:translate3d(${now.x - now.w / 2}px,${now.y - now.h / 2}px,0);width:${now.w}px;height:${now.h}px;border-radius:${now.r}px`;
    teks.style.transform = `translate3d(${now.x}px,${now.y}px,0) translate(-50%,-50%)`;
    if (sisa > .1) raf = requestAnimationFrame(jalan); else { raf = 0; last = 0; }
  };
  const bangunkan = () => { raf ||= requestAnimationFrame(jalan); }, lepas = () => { if (mag) mag.style.translate = ''; mag = null; };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return; m.x = e.clientX; m.y = e.clientY; const di = e.target instanceof Element ? e.target : null, n = di?.closest(target) || null;
    if (n !== kena) { kena = n; teks.textContent = n?.dataset.kursor || ''; k.dataset.mode = n ? (n.dataset.kursor ? 'label' : 'kunci') : 'bebas'; }
    const g = di?.closest(magnet) || null; if (g !== mag) lepas(); mag = g; if (g) { const b = g.getBoundingClientRect(); g.style.translate = `${jepit((m.x - b.left - b.width / 2) * tarik, -10, 10)}px ${jepit((m.y - b.top - b.height / 2) * tarik, -10, 10)}px`; }
    k.dataset.on = '1'; bangunkan();
  }, { passive: true });
  addEventListener('pointerdown', () => { tekan = 1; bangunkan(); }); addEventListener('pointerup', () => { tekan = 0; bangunkan(); }); addEventListener('scroll', bangunkan, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { lepas(); k.dataset.on = ''; });
}

/* ---------- LOMPAT: tautan jauh ditutup tirai petak, bukan digulir melewati semua isi ---------- */
export function lompat({ jauh = 2.5, warna = '#111' } = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none;visibility:hidden'; document.body.append(c);
  const by = (i, j) => { const m = i ^ j; return (((m & 1) << 3) | ((j & 1) << 2) | (m & 2) | ((j & 2) >> 1)) / 16; }; let jalan = false;
  const lukis = (p, buka, naik) => { const W = c.width, H = c.height, s = Math.max(56, Math.ceil(W / 12)), n = Math.ceil(W / s), r = Math.ceil(H / s), q = s / 4; x.clearRect(0, 0, W, H);
    for (let b = 0; b < r; b++) for (let a = 0; a < n; a++) { const u = naik ? n - 1 - a + b : a + r - 1 - b, g = jepit((p * (n + r + 3) - u) / 5), k = buka ? 1 - g : g; if (k <= 0) continue; if (k >= 1) { x.fillRect(a * s, b * s, s, s); continue; }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (by(i, j) < k) x.fillRect(a * s + i * q, b * s + j * q, Math.ceil(q), Math.ceil(q)); } };
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return; const t = a.hash.length > 1 && document.getElementById(decodeURIComponent(a.hash.slice(1))); if (!t) return;
    const y = () => t.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0), j = Math.abs(y() - scrollY) / innerHeight, naik = y() < scrollY;
    e.preventDefault(); history.pushState(null, '', a.hash); const fokus = () => { if (!t.hasAttribute('tabindex')) t.tabIndex = -1; t.focus({ preventScroll: true }); };
    const ke = () => { scrollTo({ top: y(), behavior: 'instant' }); fokus(); };
    if (tenang()) return ke(); if (j < jauh) { scrollTo({ top: y(), behavior: 'smooth' }); return fokus(); } if (jalan) return; jalan = true;
    c.width = innerWidth; c.height = innerHeight; c.style.visibility = 'visible'; x.fillStyle = t.dataset.tirai || warna; let m = 0, tahap = 0;
    const f = n => { m ||= n; const p = jepit((n - m) / 440), h = halus(p); if (!tahap) { lukis(h, false, naik); if (p === 1) { ke(); tahap = 1; m = n + 60; } } else { lukis(halus(jepit(p)), true, naik); if (p >= 1) { c.style.visibility = 'hidden'; jalan = false; return; } } requestAnimationFrame(f); }; requestAnimationFrame(f);
  });
}

/* ---------- URUTAN GAMBAR: 3D pra-render yang digerakkan gulir ---------- */
/** urutan(kanvas, { url:i=>`/f/${i}.webp`, jumlah:120, wadah }) : wadah tinggi (mis. 300vh), kanvas di dalam elemen sticky. */
export function urutan(kanvas, { url, jumlah, wadah = kanvas.closest('section') }) {
  const x = kanvas.getContext('2d'), G = []; let kini = 0, raf = 0, jalan = false, last = 0, terakhir = null;
  const muat = i => G[i] ||= Object.assign(new Image(), { decoding: 'async', src: url(i), onload() { terakhir = null; bangun(); } });
  const dekat = i => { for (let d = 0; d < jumlah; d++) for (const n of [i - d, i + d]) if (G[n]?.complete && G[n].naturalWidth) return G[n]; };
  const tujuan = () => { const b = wadah.getBoundingClientRect(); return jepit(-b.top / Math.max(1, b.height - innerHeight)) * (jumlah - 1); };
  const f = t => { const dt = last ? Math.min(.05, (t - last) / 1000) : 1 / 60, g = tujuan(); last = t; kini = tenang() ? g : kejar(kini, g, 10, dt); const im = dekat(Math.round(kini));
    if (im && im !== terakhir) { terakhir = im; const d = Math.min(devicePixelRatio, 2), W = kanvas.width = kanvas.clientWidth * d, H = kanvas.height = kanvas.clientHeight * d, s = Math.max(W / im.naturalWidth, H / im.naturalHeight); x.drawImage(im, (W - im.naturalWidth * s) / 2, (H - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s); }
    if (Math.abs(g - kini) > .2) raf = requestAnimationFrame(f); else { raf = 0; last = 0; } };
  const bangun = () => { raf ||= requestAnimationFrame(f); };
  muat(0); new IntersectionObserver(([e], o) => { if (!e.isIntersecting || jalan) return; jalan = true; o.disconnect(); // gambar kasar dulu (tiap 8), lalu sisanya
    for (const l of [8, 4, 2, 1]) for (let i = 0; i < jumlah; i += l) muat(i); }, { rootMargin: '120%' }).observe(wadah);
  addEventListener('scroll', bangun, { passive: true }); new ResizeObserver(() => { terakhir = null; bangun(); }).observe(kanvas);
}
