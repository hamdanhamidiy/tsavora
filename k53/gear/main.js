import * as THREE from 'three';
const W=1080,H=1500;
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.25;R.setClearColor(0,0);document.body.appendChild(R.domElement);
const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(32,W/H,.1,100);cam.position.set(-4.2,-5.6,20.5);cam.lookAt(0.15,-.35,0);
// studio environment made of soft boxes
const env=new THREE.Scene();env.background=new THREE.Color(.012,.016,.022);const box=(x,y,z,w,h,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)};
box(-7,6,6,7,3,'#fff1d6',11);box(8,2,5,1.6,9,'#cfe4ff',9);box(0,9,-1,10,1.2,'#ffffff',9);box(-9,-4,2,1.2,7,'#ffb45a',7);box(3,-8,4,8,1.5,'#3f6f96',3);box(2,4,11,3,.8,'#ffffff',4);
const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(env,.018).texture;
const key=new THREE.DirectionalLight('#ffe7c2',2.0);key.position.set(-5,7,7);scene.add(key);
const M=.30; // module
function gear(N,o){const g=new THREE.Group(),r=M*N/2,ro=r+M*.92,ri=r-M*1.12,s=new THREE.Shape();const st=2*Math.PI/N;
 for(let i=0;i<N;i++){const a=i*st;const pts=[[ri,-.50],[ri,-.31],[r,-.235],[ro,-.135],[ro,.135],[r,.235],[ri,.31]];pts.forEach(([q,f],j)=>{const x=q*Math.cos(a+f*st),y=q*Math.sin(a+f*st);(i||j)?s.lineTo(x,y):s.moveTo(x,y)})}s.closePath();
 const hub=r*.24;const h=new THREE.Path();h.absarc(0,0,hub*.52,0,Math.PI*2,true);s.holes.push(h);
 if(o.sp){for(let k=0;k<o.sp;k++){const c=k*2*Math.PI/o.sp,w=Math.PI/o.sp*.70,r1=r*.40,r2=r*.74;const p=new THREE.Path();p.absarc(0,0,r2,c-w,c+w,false);p.absarc(0,0,r1,c+w*.80,c-w*.80,true);p.closePath();s.holes.push(p)}}
 const mat=new THREE.MeshPhysicalMaterial({color:o.c,metalness:1,roughness:o.ro??.26,clearcoat:.25,clearcoatRoughness:.3,envMapIntensity:o.e??1.25});
 const T=o.t??.55;const ge=new THREE.ExtrudeGeometry(s,{depth:T,bevelEnabled:true,bevelThickness:.05,bevelSize:.045,bevelSegments:3,curveSegments:36});ge.translate(0,0,-T/2);g.add(new THREE.Mesh(ge,mat));
 // raised rim and hub
 const ring=(a,b,d,z)=>{const q=new THREE.Shape();q.absarc(0,0,b,0,Math.PI*2,false);const hh=new THREE.Path();hh.absarc(0,0,a,0,Math.PI*2,true);q.holes.push(hh);const G=new THREE.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:48});G.translate(0,0,z);g.add(new THREE.Mesh(G,mat))};
 ring(r*.77,r*.835,.09,T/2);ring(hub*.52,hub*.95,.16,T/2);
 const nb=o.sp||6;for(let k=0;k<nb;k++){const a=(k+.5)*2*Math.PI/nb;const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.030+.03,r*.030+.03,.10,18),mat);b.rotation.x=Math.PI/2;b.position.set(Math.cos(a)*hub*1.32,Math.sin(a)*hub*1.32,T/2+.05);g.add(b)}
 scene.add(g);g.userData={N,r};return g}
const G=[];const root=gear(26,{c:'#E9A93A',sp:6,ro:.24});root.position.set(0,1.05,-.6);G.push({g:root,p:null});
function mesh(p,N,phi,o,dz=0){const g=gear(N,o),d=p.g.userData.r+g.userData.r+.02;g.position.set(p.g.position.x+Math.cos(phi)*d,p.g.position.y+Math.sin(phi)*d,p.g.position.z+dz);const e={g,p,phi};G.push(e);return e}
const D=Math.PI/180;
const a=mesh(G[0],14,-28*D,{c:'#C9D0D6',sp:5,ro:.22});
const b=mesh(G[0],12,205*D,{c:'#C9D0D6',sp:4,ro:.22});
const c=mesh(b,18,-72*D,{c:'#8A5A3A',sp:5,ro:.32,e:1.1});
const d=mesh(a,11,-95*D,{c:'#E2B04A',sp:0,ro:.24});
const e_=mesh(G[0],10,62*D,{c:'#7E8790',sp:0,ro:.3});
const f_=mesh(G[0],13,128*D,{c:'#5E676F',sp:4,ro:.34});
const h_=mesh(d,16,-150*D,{c:'#AEB7BE',sp:5,ro:.24});
window.draw=(u)=>{const Na=26;G.forEach((q,i)=>{const N=q.g.userData.N;if(!q.p){q.th=u*2*Math.PI/Na}else{const P=q.p,NA=P.g.userData.N;let x=((q.phi-P.th)*NA/(2*Math.PI));q.th=q.phi+Math.PI-(.5-x)*2*Math.PI/N}q.g.rotation.z=q.th});R.render(scene,cam);return R.domElement.toDataURL('image/png')};
window.ready=1;
