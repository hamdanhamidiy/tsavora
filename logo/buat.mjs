// Lima logo karakter Tsavora. node buat.mjs -> svg/, png/, lembar.png
import {createRequire} from 'module'; import fs from 'fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const bulat = (P, r) => P.map((p, i) => { const a = P.at(i - 1), b = P[(i + 1) % P.length], R = Array.isArray(r) ? r[i] : r, k = (q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * R / d, p[1] + (q[1] - p[1]) * R / d].map((v) => v.toFixed(1)); }; return `${i ? 'L' : 'M'}${k(a)}Q${p} ${k(b)}`; }).join('') + 'Z';
const mata = (x, y, w, h, c, r = 0) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${w / 2}" fill="${c}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`;
const permata = bulat([[172, 128], [340, 128], [426, 226], [256, 416], [86, 226]], 30);
const L = {
  '1-savo': ['#052318', `<defs><clipPath id="p"><path d="${permata}"/></clipPath></defs><g clip-path="url(#p)"><rect width="512" height="512" fill="#1FCB7C"/><path d="M60 100H172L166 226H60Z" fill="#17B56C"/><path d="M172 100H340L346 226H166Z" fill="#8CF5C0"/><path d="M340 100H450V226H346Z" fill="#4BE39B"/><path d="M60 226H166L256 430Z" fill="#0E9458"/><path d="M346 226H450L256 430Z" fill="#12A864"/></g>${mata(224, 278, 28, 56, '#052318')}${mata(288, 278, 28, 56, '#052318')}`],
  '2-tee': ['#F4F1EA', `<path d="M150 126H362A66 66 0 0 1 362 258H352Q334 258 334 276V372A31 31 0 0 1 272 372V340A16 16 0 0 0 240 340V372A31 31 0 0 1 178 372V276Q178 258 160 258H150A66 66 0 0 1 150 126Z" fill="#111"/><circle cx="222" cy="192" r="19" fill="#F4F1EA"/><circle cx="306" cy="192" r="19" fill="#F4F1EA"/>`],
  '3-jeda': ['#FF5533', `<g transform="translate(-19 0)"><rect x="146" y="118" width="94" height="276" rx="47" fill="#FFF6EE"/><rect x="272" y="118" width="94" height="276" rx="47" fill="#FFF6EE" transform="rotate(9 319 394)"/><circle cx="200" cy="186" r="19" fill="#2A0B05"/><circle cx="352" cy="190" r="19" fill="#2A0B05"/></g>`],
  '4-kode': ['#24130C', `<g fill="none" stroke="#FFE9D3" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"><path d="M142 194L80 256L142 318"/><path d="M370 194L432 256L370 318"/></g><g transform="rotate(12 256 256)"><rect x="200" y="122" width="112" height="268" rx="56" fill="#FF9B45"/><rect x="220" y="176" width="24" height="46" rx="12" fill="#24130C"/><rect x="268" y="176" width="24" height="46" rx="12" fill="#24130C"/></g>`],
};
const svg = (k, bg = true) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${bg ? `<rect width="512" height="512" fill="${L[k][0]}"/>` : ''}${L[k][1]}</svg>`;
// ---- karakter 3D: segitiga play yang empuk, dihitung per titik ----
const FS = `precision highp float;uniform vec2 R;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float tri(vec2 p){p.y+=.02;const float k=1.7320508;float r=.46;p.x=abs(p.x)-r;p.y=p.y+r/k;if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float bdn(vec3 p){vec2 w=vec2(tri(p.xy),abs(p.z)-.04);float d=min(max(w.x,w.y),0.)+length(max(w,0.))-.50;
 vec3 q=vec3(abs(p.x),p.yz);d=sm(d,cap(q,vec3(.27,-.66,.04),vec3(.28,-.88,.08),.185),.10);
 d=sm(d,cap(p,vec3(-.74,-.26,.1),vec3(-.98,-.48,.20),.14),.14);d=sm(d,cap(p,vec3(.72,-.20,.1),vec3(1.04,.14,.20),.14),.14);return d;}
float mt(vec3 p){vec3 q=vec3(abs(p.x)-.175,p.y+.0,p.z-.52);q.y-=clamp(q.y,-.095,.095);return length(q*vec3(1.,1.,1.3))-.075;}
float lt(vec3 p){return p.y+1.07;}
float mp(vec3 p){return min(min(bdn(p),mt(p)),lt(p));}
vec3 nr(vec3 p){vec2 e=vec2(.0012,0);return normalize(vec3(mp(p+e.xyy)-mp(p-e.xyy),mp(p+e.yxy)-mp(p-e.yxy),mp(p+e.yyx)-mp(p-e.yyx)));}
float sh(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<60;i++){float h=mp(o+d*t);r=min(r,7.*h/t);t+=clamp(h,.015,.15);if(r<.001||t>5.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<6;i++){float h=.05*float(i);o+=(h-mp(p+n*h))*s;s*=.75;}return clamp(1.-1.7*o,0.,1.);}
vec3 lk(vec2 u){vec3 o=vec3(0.,.35,6.4),d=normalize(vec3(u.x,u.y-.21,-3.75));float t=3.;bool k=false;for(int i=0;i<180;i++){float h=mp(o+d*t);if(h<.0008){k=true;break;}t+=h*.9;if(t>14.)break;}
 vec3 bg=mix(vec3(.80,.77,1.),vec3(.93,.92,1.),smoothstep(-1.,1.,u.y));if(!k)return bg;vec3 p=o+d*t,n=nr(p),L=normalize(vec3(-.55,.95,.75));float s=sh(p+n*.01,L),a=ao(p,n);
 if(lt(p)<.004){float f=smoothstep(3.2,.6,length(p.xz));return bg*mix(1.,mix(.72,1.,s)*mix(.75,1.,a),f);}
 float df=max(dot(n,L),0.)*s,sk=.5+.5*n.y,fr=pow(1.-max(dot(n,-d),0.),3.);vec3 h=normalize(L-d);
 if(mt(p)<.003){return vec3(.07,.05,.16)+pow(max(dot(n,h),0.),90.)*.9;}
 vec3 c=mix(vec3(.33,.22,.96),vec3(.52,.42,1.),smoothstep(-1.,.9,p.y));
 vec3 q=c*(.42+.30*sk)*mix(.55,1.,a)+c*df*.62+vec3(.75,.7,1.)*fr*.32+pow(max(dot(n,h),0.),26.)*.16*s;return q;}
void main(){vec3 c=vec3(0.);for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 u=(gl_FragCoord.xy+vec2(float(i),float(j))*.5-.25-R*.5)/R.y*2.;c+=lk(u);}c/=4.;gl_FragColor=vec4(c,1.);}`;
const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
for (const d of ['svg', 'png']) fs.mkdirSync(d, {recursive: true});
if (!fs.existsSync('png/5-play.png') || process.argv.includes('--3d')) {
  const p = await b.newPage(); p.on('console', (m) => console.log(m.text())); await p.setContent('<canvas id=c width=1080 height=1080></canvas>');
  const u = await p.evaluate((fs_) => { const c = document.getElementById('c'), g = c.getContext('webgl', {preserveDrawingBuffer: true}), s = (t, x) => { const o = g.createShader(t); g.shaderSource(o, x); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.log(g.getShaderInfoLog(o)); return o; }, P = g.createProgram(); g.attachShader(P, s(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); g.attachShader(P, s(g.FRAGMENT_SHADER, fs_)); g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.uniform2f(g.getUniformLocation(P, 'R'), 1080, 1080); g.enable(g.SCISSOR_TEST); for (let y = 0; y < 1080; y += 60) { g.scissor(0, y, 1080, 60); g.drawArrays(g.TRIANGLES, 0, 3); g.finish(); } return c.toDataURL('image/png'); }, FS);
  fs.writeFileSync('png/5-play.png', Buffer.from(u.split(',')[1], 'base64')); await p.close();
}
const pg = await b.newPage({viewport: {width: 1080, height: 1080}});
for (const k in L) { fs.writeFileSync(`svg/${k}.svg`, svg(k)); fs.writeFileSync(`svg/${k}-tanpa-latar.svg`, svg(k, false)); await pg.setContent(`<style>*{margin:0}svg{display:block;width:1080px;height:1080px}</style>${svg(k)}`); await pg.screenshot({path: `png/${k}.png`}); }
const uri = (f, m) => `data:${m};base64,${fs.readFileSync(f).toString('base64')}`, T = [['1-savo', 'Savo', 'Tsavorite, batu permata hijau yang mirip nama Tsavora'], ['2-tee', 'Tee', 'Huruf T yang berdiri dan punya mata'], ['3-jeda', 'Jeda', 'Tanda pause: video yang bikin berhenti scroll'], ['4-kode', 'Kode', 'Simbol </> lama, sekarang jadi orang bertolak pinggang'], ['5-play', 'Play', 'Tombol play yang berdiri, versi maskot 3D']];
await pg.setViewportSize({width: 1080, height: 1920});
await pg.setContent(`<style>@font-face{font-family:H;src:url(${uri('huruf.woff2', 'font/woff2')});font-weight:100 900}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:#fff;font-family:H;color:#111;padding:40px 64px}.r{height:368px;display:flex;align-items:center;gap:52px;border-bottom:2px solid #ececec}.r:last-child{border:0}img{border-radius:50%;display:block}h2{font-size:64px;font-weight:700;letter-spacing:-.035em;line-height:1}p{font-size:31px;line-height:1.3;color:#555;margin:14px 0 26px;text-wrap:balance}.k{display:flex;align-items:center;gap:18px}.k b{font-size:34px;font-weight:650;letter-spacing:-.03em}</style>${T.map(([k, n, d], i) => { const u = uri(`png/${k}.png`, 'image/png'); return `<div class=r><img src="${u}" width=300 height=300><div><h2>${i + 1}. ${n}</h2><p>${d.replace(/</g, '&lt;')}</p><div class=k><img src="${u}" width=72 height=72><b>Tsavora Studio</b><img src="${u}" width=40 height=40></div></div></div>`; }).join('')}`);
await pg.evaluate(() => document.fonts.ready); await pg.screenshot({path: 'lembar.png'}); await b.close();
