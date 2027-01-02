// Tahap akhir gambar: garis tinta dari kedalaman, fokus lensa, pendar, warna film, sudut gelap, butir kertas.
import * as THREE from 'three';
const V = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const layar = (f, un) => { const s = new THREE.Scene(), m = new THREE.ShaderMaterial({vertexShader: V, fragmentShader: f, uniforms: un, depthTest: false, depthWrite: false}); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); return [s, m.uniforms]; };
export const pasca = (R, W, H, sk) => {
  const w = Math.round(W * sk), h = Math.round(H * sk), o = {type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter};
  const A = new THREE.WebGLRenderTarget(w, h, {...o, samples: 4}); A.depthTexture = new THREE.DepthTexture(w, h, THREE.FloatType); A.depthTexture.format = THREE.DepthFormat;
  const q = [4, 8].map((k) => [0, 1].map(() => new THREE.WebGLRenderTarget(Math.round(w / k), Math.round(h / k), {...o, depthBuffer: false}))), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const [sT, uT] = layar('varying vec2 u; uniform sampler2D a; uniform float b; uniform vec2 p; void main(){ vec3 c = vec3(0.); for (int i=0;i<4;i++){ vec2 o = vec2(i==0||i==2?-1.:1., i<2?-1.:1.); vec3 s = min(texture2D(a, u+o*p).rgb, 6.); float l = max(s.r, max(s.g, s.b)); c += s * smoothstep(b, b+.5, l); } gl_FragColor = vec4(c*.25, 1.); }', {a: {value: null}, b: {value: 0.9}, p: {value: new THREE.Vector2(1 / w, 1 / h)}});
  const [sB, uB] = layar('varying vec2 u; uniform sampler2D a; uniform vec2 p; void main(){ vec3 c = texture2D(a,u).rgb*.204; c += (texture2D(a,u+p*1.41).rgb+texture2D(a,u-p*1.41).rgb)*.304; c += (texture2D(a,u+p*3.29).rgb+texture2D(a,u-p*3.29).rgb)*.094; gl_FragColor = vec4(c,1.); }', {a: {value: null}, p: {value: new THREE.Vector2()}});
  const un = {a: {value: A.texture}, z: {value: A.depthTexture}, b1: {value: q[0][0].texture}, b2: {value: q[1][0].texture}, px: {value: new THREE.Vector2(1 / w, 1 / h)}, nf: {value: new THREE.Vector2(0.3, 160)}, fokus: {value: 6}, buka: {value: 0}, pendar: {value: 0.5}, tinta: {value: 1}, paparan: {value: 1}, kontras: {value: 1.06}, warna: {value: 1.08}, bayang: {value: new THREE.Color('#2a3a66')}, sorot: {value: new THREE.Color('#ffe2b0')}, belah: {value: 0.12}, sudut: {value: 0.34}, abu: {value: 0}, t: {value: 0}, kilat: {value: 0}, tebal: {value: 1.5 * sk}, asp: {value: W / H}, inv: {value: new THREE.Matrix4()}, lama: {value: new THREE.Matrix4()}, putih: {value: 0}, gelap: {value: 0}, celah: {value: 1}, skl: {value: 1}};
  const [sF, uF] = layar(`varying vec2 u; uniform sampler2D a, z, b1, b2; uniform vec2 px, nf; uniform float fokus, buka, pendar, tinta, paparan, kontras, warna, belah, sudut, abu, t, kilat, tebal, asp; uniform vec3 bayang, sorot; uniform mat4 inv, lama; uniform float putih, gelap, celah, skl;
float D(vec2 p){ return texture2D(z, p).r; } float J(float d){ return nf.x*nf.y/(nf.y - d*(nf.y-nf.x)); }
float hs(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float coc(float j){ return clamp(buka*(abs(j-fokus)-fokus*.12)/j, 0., 1.); }
void main(){
  float d = D(u), j = J(d); vec3 c = texture2D(a, u).rgb; float k = coc(j);
  float e = 0.; if (d < .99999) { vec2 o = px*tebal; float l = D(u-vec2(o.x,0.)), r = D(u+vec2(o.x,0.)), b = D(u-vec2(0.,o.y)), v = D(u+vec2(0.,o.y)); float s = 1.-d; e = max(abs(l+r-2.*d), abs(b+v-2.*d))/max(s, 1e-5); e = smoothstep(.012, .05, e)*(1.-smoothstep(26., 70., j)); }
  // bayangan celah: sudut lantai dan dinding, bawah meja, sela papan. Membandingkan pasangan titik berseberangan, jadi bidang rata tidak ikut gelap
  if (d < .99999 && j < 45.) { float ao = 0., wj = 1./j, g = hs(gl_FragCoord.xy)*1.57; for (int i=0;i<5;i++) { float q = float(i), th = q*.6283+g*.4, R = i%2==0 ? .16 : .42; vec2 o = vec2(cos(th)/asp, sin(th))*R*skl/j; float a1 = 1./J(D(u+o)), a2 = 1./J(D(u-o)), m = R*.9; float q1 = (a1-wj)*j*j, q2 = (a2-wj)*j*j, s = q1+q2; ao += clamp(s/(R*.9)-.06, 0., 1.)*step(-m*3., min(q1,q2))*(1.-smoothstep(m*.7, m*1.5, max(q1,q2))); } c *= 1.-min(.62, ao*.2*celah)*(1.-k*.6); }
  c = mix(c, c*.10, e*tinta*(1.-k));
  if (k > .04) { vec3 s = c; float n = 1.; float g = hs(gl_FragCoord.xy)*6.283; for (int i=0;i<10;i++){ float q = float(i)+.5, r = sqrt(q/10.)*k*13., th = q*2.39996+g*.12; vec2 p = u+vec2(cos(th), sin(th))*r*px*${(1).toFixed(1)}; float jj = J(D(p)), w = (jj > j-.35*j*.5) ? 1. : coc(jj); s += texture2D(a,p).rgb*w; n += w; } c = s/n; }
  { vec4 w = inv*vec4(u*2.-1., d*2.-1., 1.); w /= w.w; vec4 q = lama*w; vec2 v = (u - (q.xy/q.w*.5+.5)); float l = length(v/px); if (l > 1.6) { v *= min(1., 90./l); vec3 s = c; float g = hs(gl_FragCoord.xy+3.1)-.5; for (int i=0;i<9;i++) s += texture2D(a, u + v*((float(i)+g)/9.-.5)).rgb; c = s/10.; } }
  c += (texture2D(b1,u).rgb*.55 + texture2D(b2,u).rgb*.75)*pendar; c *= paparan; c += kilat*vec3(.55,.62,.8);
  float L = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(L), c, warna); c += (bayang*(1.-smoothstep(0.,.35,L)) *.10 + (sorot-1.)*.35*smoothstep(.3,1.,L))*belah*4.;
  c = max(c, 0.); c = c*(1.+c*.12)/(1.+c*.30); c = mix(c*12.92, 1.055*pow(c, vec3(1./2.4))-.055, step(.0031308, c));
  c = (c-.5)*kontras+.5; float y = dot(c, vec3(.299,.587,.114)); c = mix(c, vec3(y)*vec3(1.02,1.,.95), abu);
  vec2 q = (u-.5)*vec2(asp*1.25,1.); c *= 1.-sudut*smoothstep(.28,.78,length(q)); c += (hs(gl_FragCoord.xy+floor(t*12.)*7.1)-.5)*.022;
  c = mix(c, vec3(1.,.985,.95), putih); c *= 1.-gelap;
  gl_FragColor = vec4(c, 1.); }`, un);
  return {
    un: uF, A,
    gambar(sc, c) {
      un.nf.value.set(c.near, c.far); un.skl.value = 0.5 / Math.tan((c.fov * Math.PI) / 360); R.setRenderTarget(A); R.render(sc, c);
      if (un.pendar.value > 0) { uT.a.value = A.texture; R.setRenderTarget(q[0][0]); R.render(sT, cam); for (const [i, [x, y]] of q.entries()) { if (i) { uB.a.value = q[0][0].texture; uB.p.value.set(0, 0); R.setRenderTarget(x); R.render(sB, cam); } uB.a.value = x.texture; uB.p.value.set(1 / x.width, 0); R.setRenderTarget(y); R.render(sB, cam); uB.a.value = y.texture; uB.p.value.set(0, 1 / x.height); R.setRenderTarget(x); R.render(sB, cam); } }
      R.setRenderTarget(null); R.render(sF, cam);
    },
  };
};
