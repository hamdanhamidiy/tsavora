/* lensa.js - satu kanvas WebGL di belakang halaman yang memutar foto seperti lensa sinema: tepi melar dan kabur, warna diseragamkan,
   pergantian lewat kilat negatif lalu warna panas (paling banyak satu kilat per 0,95 detik). Tanpa pustaka.
   Pasang: <canvas class="lensa"></canvas> lalu di tiap bagian <img class="latar" data-lensa="fx fy terang jenuh putar" src="...">.
   fx fy = titik fokus 0..1, terang dan jenuh 0..1.2, putar dalam radian. Bagian yang dilihat menentukan foto yang tampil. Contoh jadi: kerangka/sinematik.html */
(() => {
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 uR,rAB;uniform vec4 fAB,gA,gB;uniform float T,W,uS,Z;uniform vec2 K;
float acak(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec2 tutup(vec2 u,float ar,vec2 f,float z,float putar){float s=uR.x/uR.y;float c=cos(putar),n=sin(putar);u-=.5;u.x*=s;u=mat2(c,n,-n,c)*u;u.x/=s;u+=.5;
 vec2 k=(s>ar?vec2(1.,ar/s):vec2(s/ar,1.))/z;return clamp(f-k*.5,vec2(0.),1.-k)+u*k;}
vec3 bidik(sampler2D t,float ar,vec2 f,vec4 g,float z,float sapu){vec2 d=v-.5;vec2 e=d*vec2(min(uR.x/uR.y,1.5),max(1.,min(uR.y/uR.x,1.35)));float r=length(e);float k=smoothstep(.4,.9,r);
 vec3 c=vec3(0.),b=vec3(0.);float h=acak(gl_FragCoord.xy);
 for(int i=0;i<14;i++){float q=(float(i)+h)/14.-.5;vec2 u=.5+d*(1.-k*.16+q*k*.3)+vec2(q*sapu,0.)+K*(.006+.012*k);
  vec3 w=vec3(1.+q*1.5,1.,1.-q*1.5);c+=texture2D(t,tutup(u,ar,f,z,g.z)).rgb*w;b+=w;}
 c/=b;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,g.y);c=pow(c,vec3(1.28))*g.x;l=dot(c,vec3(.3,.59,.11));
 c=mix(c*vec3(.78,1.04,1.1),c*vec3(1.05,1.,.93),smoothstep(.05,.6,l));return c;}
vec3 panas(float l){l=clamp(l*1.35,0.,1.);return vec3(smoothstep(0.,.42,l),smoothstep(.34,.86,l)*.86,smoothstep(.82,1.,l)*.6)*.94;}
void main(){vec3 c;float kil=0.;
 if(T<.2){c=bidik(A,rAB.x,fAB.xy,gA,1.08+Z,.02+T*1.6);kil=smoothstep(.02,.06,T);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(.93-l*.95),kil);}
 else{float s=1.-smoothstep(.2,1.,T);c=bidik(B,rAB.y,fAB.zw,gB,1.08+Z+s*s*.22,s*s*.34);float l=dot(c,vec3(.3,.59,.11));c=mix(c,panas(l*1.25),1.-smoothstep(.44,.6,T));}
 vec2 d=v-.5;c*=1.-(1.-kil)*(.5*smoothstep(.3,.95,length(d*vec2(1.2,1.)))+uS*(1.-smoothstep(.0,.62,v.y)));
 c+=(1.-kil)*vec3(.004,.016,.018);c+=(acak(gl_FragCoord.xy+fract(W)*61.)-.5)*.042;gl_FragColor=vec4(c,1.);}`;

function lensa({ kanvas, foto, kilat }) {
  const diam = matchMedia('(prefers-reduced-motion:reduce)').matches, gl = kanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const prog = gl.createProgram(); for (const [j, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(j); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } gl.attachShader(prog, o); }
  gl.linkProgram(prog); gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n), u = Object.fromEntries(['A', 'B', 'uR', 'rAB', 'fAB', 'gA', 'gB', 'T', 'W', 'uS', 'Z', 'K'].map(n => [n, U(n)])); gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1);
  const kecil = matchMedia('(pointer:coarse),(max-width:760px)').matches, maks = kecil ? 1200 : 1680;
  const S = foto.map(el => { const [fx = .5, fy = .5, terang = 1, jenuh = .9, putar = 0] = (el.dataset.lensa || '').split(' ').filter(Boolean).map(Number); return { el, f: [fx, 1 - fy], g: [terang, jenuh, putar, 0], t: null, r: 1.5 }; });
  const muat = i => { const s = S[i]; return s.janji ||= (async () => { const im = new Image(); im.src = s.el.src; await im.decode(); let b = im; const k = Math.min(1, maks / Math.max(im.naturalWidth, im.naturalHeight));
    if (k < 1) { b = document.createElement('canvas'); b.width = im.naturalWidth * k; b.height = im.naturalHeight * k; b.getContext('2d').drawImage(im, 0, 0, b.width, b.height); }
    s.r = im.naturalWidth / im.naturalHeight; s.t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, s.t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, b);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return s; })().catch(e => { s.janji = null; throw e; }); };
  let A = -1, B = -1, T = 1, tuju = -1, aktif = true, raf = 0, akhir = 0, lahir = 0, terakhirKilat = -1e4, neg = false, k = [0, 0], ks = [0, 0], teduh = .55, ts = .55, ganjil = 0;
  const ukur = () => { const d = Math.min(devicePixelRatio, kecil ? 1.25 : 1.4), w = kanvas.clientWidth, h = kanvas.clientHeight, q = Math.min(1, 1500 / Math.max(w * d, h * d)); kanvas.width = w * d * q; kanvas.height = h * d * q; gl.viewport(0, 0, kanvas.width, kanvas.height); bangun(); };
  const gambar = now => {
    raf = 0; if (!aktif || B < 0) return; const dt = akhir ? Math.min(.05, (now - akhir) / 1000) : .016; if (kecil && T >= 1 && (ganjil ^= 1)) { raf = requestAnimationFrame(gambar); return; } akhir = now; lahir += dt;
    if (T < 1) T = Math.min(1, T + dt / .95); const n = T > .02 && T < .2; if (n !== neg) kilat?.(neg = n);
    for (const i of [0, 1]) ks[i] += (k[i] - ks[i]) * (1 - Math.exp(-4 * dt)); ts += (teduh - ts) * (1 - Math.exp(-5 * dt));
    const a = S[A < 0 ? B : A], b = S[B]; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b.t);
    gl.uniform2f(u.uR, kanvas.width, kanvas.height); gl.uniform2f(u.rAB, a.r, b.r); gl.uniform4f(u.fAB, ...a.f, ...b.f); gl.uniform4f(u.gA, ...a.g); gl.uniform4f(u.gB, ...b.g); gl.uniform1f(u.T, T); gl.uniform1f(u.W, diam ? 0 : now / 1000 % 10); gl.uniform1f(u.uS, ts); gl.uniform1f(u.Z, diam ? 0 : .05 - .05 * Math.cos(lahir * .22)); gl.uniform2f(u.K, ...ks); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!diam) raf = requestAnimationFrame(gambar); else akhir = 0;
  };
  function bangun() { raf ||= requestAnimationFrame(gambar); }
  new ResizeObserver(ukur).observe(kanvas);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') k = [e.clientX / innerWidth - .5, .5 - e.clientY / innerHeight]; }, { passive: true });
  kanvas.addEventListener('webglcontextlost', () => { delete document.documentElement.dataset.lensa; aktif = false; });
  return {
    muat, jumlah: S.length,
    /** Ganti foto. Paling banyak satu kilat per 0,95 detik; gulir lebih cepat dari itu memotong langsung. */
    async ke(i, { teduh: t = .55 } = {}) { teduh = t; if (i === tuju) return bangun(); tuju = i; try { await muat(i); } catch { return; } if (tuju !== i || B === i) return; const now = performance.now(), boleh = !diam && B >= 0 && aktif && now - terakhirKilat > 950; A = B; B = i; T = boleh ? 0 : 1; if (boleh) terakhirKilat = now; if (diam) ts = teduh; document.documentElement.dataset.lensa = 'siap'; bangun(); muat((i + 1) % S.length).catch(() => {}); },
    jalan(v) { if (v === aktif) return; aktif = v; akhir = 0; if (v) bangun(); else if (neg) kilat?.(neg = false); },
  };
}
  const kanvas = document.querySelector('canvas.lensa'), foto = [...document.querySelectorAll('img[data-lensa]')]; if (!kanvas || !foto.length || new URLSearchParams(location.search).has('foto')) return;
  const akar = document.documentElement, mesin = lensa({ kanvas, foto, kilat: v => akar.classList.toggle('neg', v) }); if (!mesin) return;
  const pilih = () => { const t = innerHeight * .5; let i = -1; foto.forEach((f, n) => { const w = f.parentElement, adegan = w.closest('[data-gulir=adegan]'), r = w.getBoundingClientRect(); if (r.top <= t && r.bottom >= t && (!adegan || !akar.classList.contains('gerak') || w.classList.contains('on'))) i = n; }); mesin.jalan(i >= 0); if (i >= 0) mesin.ke(i, { teduh: +(foto[i].dataset.teduh || .55) }); };
  addEventListener('scroll', pilih, { passive: true }); addEventListener('resize', pilih); addEventListener('adegan', pilih); pilih(); window.studioLensa = mesin;
})();
