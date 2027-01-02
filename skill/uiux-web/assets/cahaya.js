/* cahaya.js - dua efek WebGL tanpa pustaka. Pasang setelah studio.js: <script src="cahaya.js" defer></script>
   1. Latar hidup:  <canvas data-cahaya="sutra|aurora|berkas|tinta" data-warna="#0b0d10,#ff5a1f,#ffd9b0"></canvas>  (warna 1 = dasar, 2 = utama, 3 = puncak terang)
   2. Riak foto:    <div class="foto" data-riak><img ...></div>  foto beriak seperti air mengikuti kursor; gambar asli tetap ada di bawahnya.
   Tanpa WebGL: kanvas kosong memperlihatkan warna latar CSS, foto tetap foto biasa. Paling banyak satu latar hidup per layar. */
(() => {
  const diam = matchMedia('(prefers-reduced-motion:reduce)').matches || new URLSearchParams(location.search).has('foto'), tikus = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const DASAR = `precision highp float;varying vec2 v;uniform vec2 uR,uK;uniform float T;uniform vec3 A,B,C;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 jadi(vec3 c){c+=(h(gl_FragCoord.xy+fract(T)*9.)-.5)*.035;return c;}`;
  const RUPA = {
    sutra: `void main(){vec2 u=(v-.5)*vec2(uR.x/uR.y,1.)*1.35;u=mat2(.82,.57,-.57,.82)*u+uK*.08;float t=T*.11;vec2 q=u*vec2(1.,2.1);for(int i=1;i<5;i++){float f=float(i);q.x+=.62/f*cos(f*1.55*q.y+t+f*1.3);q.y+=.5/f*cos(f*1.25*q.x-t*.8+f*2.1);}
      float w=q.x*1.15+q.y*.85;float a=.5+.5*sin(w*2.1),e=pow(.5+.5*cos(w*4.2+.7),14.);float k=smoothstep(-1.,1.1,sin(q.y*1.4+1.+t*.5));vec3 c=mix(A,B,pow(a,2.1)*k);c+=(C-c)*e*.42*k;c=mix(c,A,smoothstep(.35,1.25,length(v-vec2(.68,.55))));gl_FragColor=vec4(jadi(c),1.);}`,
    aurora: `void main(){vec2 u=(v-.5)*vec2(uR.x/uR.y,1.)+uK*.05;float t=T*.05;float a=fb(u*1.25+vec2(t,-t*.6)),b=fb(u*1.9+a*1.5-vec2(t*.8,t));float m=smoothstep(.3,.86,b+.18*(.5-v.y));vec3 c=mix(A,B,m);c=mix(c,C,smoothstep(.56,.96,a*b*2.1)*.75);c=mix(c,A,smoothstep(.15,1.,length((v-vec2(.5,.42))*vec2(1.05,1.35))));gl_FragColor=vec4(jadi(c),1.);}`,
    berkas: `void main(){vec2 u=(v-vec2(.5+uK.x*.08,1.12))*vec2(uR.x/uR.y,1.);float a=atan(u.x,-u.y),r=length(u);float s=0.;for(int i=0;i<4;i++){float f=float(i);s+=pow(n(vec2(a*(7.+f*5.)+f*13.,T*(.11+f*.03)+f*4.)),2.6)/(1.+f*.6);}float l=s*exp(-r*1.15)*smoothstep(1.35,.15,abs(a));float d=fb(vec2(u.x*2.2+T*.03,u.y*2.-T*.02));vec3 c=A+B*l*(1.5+d)+C*pow(l,2.)*1.6+B*.16*exp(-r*2.1);gl_FragColor=vec4(jadi(c),1.);}`,
    tinta: `void main(){vec2 u=(v-.5)*vec2(uR.x/uR.y,1.);vec2 k=u-uK*vec2(uR.x/uR.y,1.);float t=T*.06,w=exp(-dot(k,k)*7.)*.5;float a=fb(u*1.6+t),b=fb(u*2.2+a*2.4+w*2.);float m=smoothstep(.46,.5+.1*a,b+w*.35);vec3 c=mix(A,mix(B,C,smoothstep(.5,.9,b+w*.5)),m);gl_FragColor=vec4(jadi(c),1.);}`,
  };
  const RIAK = `precision highp float;varying vec2 v;uniform sampler2D F;uniform vec2 uR,uS;uniform vec3 J[8];uniform float G;
void main(){vec2 k=uR.x/uR.y>uS.x/uS.y?vec2(1.,(uS.x/uS.y)/(uR.x/uR.y)):vec2((uR.x/uR.y)/(uS.x/uS.y),1.);vec2 d=vec2(0.);float t=0.;for(int i=0;i<8;i++){vec2 q=(v-J[i].xy)*vec2(uR.x/uR.y,1.);float r=length(q),u=J[i].z;if(u>0.){float w=sin(r*46.-u*13.)*exp(-r*7.)*exp(-u*2.6)*smoothstep(0.,.1,u);d+=normalize(q+1e-4)*w*.034;t+=w;}}
 vec2 p=(v-.5)*k+.5;vec3 c=vec3(texture2D(F,p+d*1.25).r,texture2D(F,p+d).g,texture2D(F,p+d*.75).b);gl_FragColor=vec4(c+t*.07,1.);}`;
  const rakit = (cv, fs) => { const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return null; const p = gl.createProgram();
    for (const [j, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(j); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('cahaya.js', gl.getShaderInfoLog(o)); return null; } gl.attachShader(p, o); }
    gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = {}; return { gl, u: n => u[n] ??= gl.getUniformLocation(p, n) }; };
  const warna = s => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = s.trim(); c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map(x => x / 255); };

  document.querySelectorAll('canvas[data-cahaya]').forEach(cv => {
    cv.setAttribute('aria-hidden', true); const g = rakit(cv, DASAR + (RUPA[cv.dataset.cahaya] || RUPA.sutra)); if (!g) return; const { gl, u } = g, skala = +cv.dataset.skala || (tikus ? .6 : .45);
    const isi = () => { const w = (cv.dataset.warna || '#0b0d10,#3357ff,#dfe6ff').split(',').map(warna); ['A', 'B', 'C'].forEach((n, i) => gl.uniform3f(u(n), ...(w[i] || w[1] || w[0]))); }; isi(); new MutationObserver(() => { isi(); gambar(); }).observe(cv, { attributes: true, attributeFilter: ['data-warna'] });
    let T = 20 + (+cv.dataset.awal || 0), k = [0, 0], ks = [0, 0], tampak = false, raf = 0, lalu = 0;
    const gambar = () => { gl.uniform1f(u('T'), T); gl.uniform2f(u('uK'), ks[0], ks[1]); gl.uniform2f(u('uR'), cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const ukur = () => { const d = Math.min(devicePixelRatio, 1.5) * skala; cv.width = Math.max(2, cv.clientWidth * d); cv.height = Math.max(2, cv.clientHeight * d); gl.viewport(0, 0, cv.width, cv.height); gambar(); };
    const jalan = t => { raf = tampak && !document.hidden ? requestAnimationFrame(jalan) : 0; const dt = Math.min(.05, (t - lalu) / 1000); if (dt < .015) return; lalu = t; T += dt; for (const i of [0, 1]) ks[i] += (k[i] - ks[i]) * .05; gambar(); };
    new ResizeObserver(ukur).observe(cv); if (diam) return; const nyala = () => { if (tampak && !raf && !document.hidden) raf = requestAnimationFrame(jalan); };
    new IntersectionObserver(m => { tampak = m[0].isIntersecting; nyala(); }).observe(cv); document.addEventListener('visibilitychange', nyala); addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); k = [(e.clientX - r.left) / r.width - .5, .5 - (e.clientY - r.top) / r.height]; }, { passive: true });
  });

  /* Satu kanvas dipakai bergantian oleh semua foto, jadi jumlah konteks WebGL tetap satu */
  const foto = document.querySelectorAll('[data-riak]'); if (foto.length && tikus && !diam) {
    const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .25s;border-radius:inherit'; cv.setAttribute('aria-hidden', true); const g = rakit(cv, RIAK); if (!g) return; const { gl, u } = g; gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const tex = new Map(); let kini = null, J = [], raf = 0, x = 0, y = 0, n = 0;
    const ambil = im => { if (tex.has(im)) return tex.get(im); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); } catch { tex.set(im, null); return null; } for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); tex.set(im, t); return t; };
    const jalan = t => { const a = new Float32Array(24); J = J.filter(j => t - j.t < 1900); J.forEach((j, i) => a.set([j.x, j.y, (t - j.t) / 1000 + .001], i * 3)); gl.uniform3fv(u('J[0]'), a); gl.drawArrays(gl.TRIANGLES, 0, 3); if (J.length) raf = requestAnimationFrame(jalan); else { raf = 0; cv.style.opacity = 0; } };
    foto.forEach(w => { const im = w.querySelector('img'); if (!im) return; w.addEventListener('pointermove', e => { if (!im.complete || !im.naturalWidth) return; const r = w.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = 1 - (e.clientY - r.top) / r.height; if (kini === w && Math.hypot(px - x, (py - y) * r.height / r.width) < .05) return;
        if (kini !== w) { const t = ambil(im); if (!t) return; kini = w; J = []; w.append(cv); cv.width = Math.min(1400, r.width * Math.min(1.5, devicePixelRatio)); cv.height = cv.width * r.height / r.width; gl.viewport(0, 0, cv.width, cv.height); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform2f(u('uR'), cv.width, cv.height); gl.uniform2f(u('uS'), im.naturalWidth, im.naturalHeight); }
        x = px; y = py; J[n++ % 8] = { x, y, t: performance.now() }; J = J.filter(Boolean); cv.style.opacity = 1; raf ||= requestAnimationFrame(jalan); }); });
  }
})();
