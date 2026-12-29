"""Kilatan cahaya, lampu sorot, asap, goresan film, lampu neon. Sekali per proyek: python3 fx.py"""
import cv2,numpy as np,os
import json,sys
O='media/fx';os.makedirs(O,exist_ok=True)
rng=np.random.default_rng(7);W,H=540,960
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u=xx/W;v=yy/H
def blob(cx,cy,sx,sy,a=0):
    dx=u-cx;dy=(v-cy)*1.78;c,s=np.cos(a),np.sin(a);X=dx*c+dy*s;Y=-dx*s+dy*c;return np.exp(-(X/sx)**2-(Y/sy)**2)
def leak(name,cols,n=34,flash=True,seed=0):
    r=np.random.default_rng(seed);P=[(r.uniform(-.3,1.3),r.uniform(0,1),r.uniform(-1.3,1.3),r.uniform(-.7,.7),r.uniform(.22,.6),r.uniform(.5,1.4),r.uniform(-.6,.6)) for _ in range(len(cols))]
    os.makedirs(f'{O}/{name}',exist_ok=True)
    for i in range(n):
        t=i/(n-1);im=np.zeros((H,W,3),np.float32);env=np.sin(np.pi*t)**1.15
        for k,(c,p) in enumerate(zip(cols,P)):
            e=np.clip(np.sin(np.pi*np.clip((t-.04*k)/.92,0,1)),0,1)**1.3
            im+=blob(p[0]+p[2]*(t-.5),p[1]+p[3]*(t-.5),p[4]*(.7+.8*e),p[5]*(.7+.6*e),p[6])[...,None]*np.array(c,np.float32)*e*1.25
        sx=.5+1.5*(t-.5);st=np.exp(-((u-sx-(v-.5)*.35)/.05)**2)*env*.55+np.exp(-((u-sx+.23-(v-.5)*.30)/.018)**2)*env*.35
        im+=st[...,None]*np.array([.75,.9,1.],np.float32)
        if flash:
            f=np.exp(-((t-.5)/.115)**2);im+=f*np.array([.86,.97,1.05],np.float32)*(1.15*blob(.5,.45,1.1,1.6)[...,None]+.35)
        im=1-np.exp(-im*1.25);im+=(rng.random((H,W,1),dtype=np.float32)-.5)*.012
        cv2.imwrite(f'{O}/{name}/{i+1:02d}.jpg',(np.clip(im,0,1)*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93])
# colours are BGR
leak('warm',[(.05,.45,1.),(.15,.75,1.),(.30,.25,.95),(.02,.30,.85),(.55,.55,1.)],seed=3)
leak('pink',[(.45,.30,1.),(.12,.70,1.),(.75,.25,.70),(.10,.35,1.)],seed=11)
leak('red',[(.05,.06,1.),(.02,.18,.9),(.10,.02,.75),(.05,.35,1.)],seed=21,flash=False)
h=json.load(open('project.json'))['tema']['aksen'].lstrip('#');q=[int(h[i:i+2],16)/255 for i in (4,2,0)]
leak('aksen',[tuple(q),tuple(min(1,x*.6+.35) for x in q),(q[0]*.6,q[1]*.8,min(1,q[2]*1.1)),tuple(x*.7 for x in q)],seed=5)
# overhead light cone with haze
def noise(sc,seed):
    r=np.random.default_rng(seed);out=np.zeros((1920,1080),np.float32);a=1
    for o in range(5):
        g=r.random((int(1920/sc)+3,int(1080/sc)+3),dtype=np.float32);out+=a*cv2.resize(g,(1080,1920),interpolation=cv2.INTER_CUBIC);a*=.5;sc=max(4,sc/2)
    return (out-out.min())/(out.max()-out.min())
Y,X=np.mgrid[0:1920,0:1080].astype(np.float32)
y=(Y+260)/1900;half=60+430*y;d=np.abs(X-540)/half;cone=1/(1+np.exp((d-1)*9))*np.exp(-y*1.15)*np.clip(y*3,0,1)
cone=cone*(.62+.6*noise(380,5));cv2.imwrite(f'{O}/cone.jpg',(np.clip(cone[...,None]*np.array([.90,.97,1.])*.62+(rng.random((1920,1080,1))-.5)*.008,0,1)*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
# smoke plate
sm=noise(520,9)*noise(260,10);sm=np.clip((sm-.18)*1.9,0,1);cv2.imwrite(f'{O}/smoke.jpg',(sm*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,94])
# dust and scratches
for i in range(8):
    im=np.zeros((960,540),np.float32)
    for _ in range(rng.integers(5,14)):cv2.circle(im,(int(rng.integers(540)),int(rng.integers(960))),int(rng.integers(1,3)),float(rng.uniform(.3,.9)),-1,cv2.LINE_AA)
    for _ in range(rng.integers(1,4)):
        x=int(rng.integers(540));cv2.line(im,(x,0),(x+int(rng.integers(-6,6)),960),float(rng.uniform(.10,.35)),1,cv2.LINE_AA)
    for _ in range(2):
        p=np.cumsum(np.vstack([[rng.integers(540),rng.integers(960)],rng.integers(-9,10,(9,2))]),0).astype(np.int32);cv2.polylines(im,[p],False,.7,1,cv2.LINE_AA)
    cv2.imwrite(f'{O}/film{i}.jpg',(np.clip(im,0,1)*255).astype(np.uint8))
# neon question mark lamp: tube + halo, black background for screen blending
S=1100;k=np.zeros((S,S),np.float32);pts=[]
c=(550,400);R=178
for a in np.linspace(np.radians(188),np.radians(188+226),90):pts.append((c[0]+R*np.cos(a),c[1]+R*np.sin(a)))
x0,y0=pts[-1]
def bez(p0,p1,p2,p3,n=40):
    t=np.linspace(0,1,n)[:,None];return (1-t)**3*np.array(p0)+3*(1-t)**2*t*np.array(p1)+3*(1-t)*t*t*np.array(p2)+t**3*np.array(p3)
ang=np.radians(188+226);tx,ty=-np.sin(ang),np.cos(ang)
pts+=list(bez((x0,y0),(x0+tx*70,y0+ty*70),(550,600),(550,712)))
P=(np.array(pts)*16).astype(np.int32)
def tube(w):
    im=np.zeros((S,S),np.float32);cv2.polylines(im,[P],False,1.,w,cv2.LINE_AA,4);cv2.circle(im,(550,826),max(1,int(w*.72)),1.,-1,cv2.LINE_AA);return im
core=cv2.GaussianBlur(tube(15),(0,0),2.2);mid=tube(30)
g=lambda im,s:cv2.GaussianBlur(im,(0,0),s)
warm=np.array([.42,.80,1.],np.float32);yel=np.array([.16,.66,1.],np.float32)
im=core[...,None]*np.array([.92,.985,1.])*1.05+g(mid,7)[...,None]*yel*.85+g(mid,26)[...,None]*yel*1.15+g(mid,70)[...,None]*warm*1.35+g(mid,150)[...,None]*warm*1.3
im=1-np.exp(-im*1.35);e=np.minimum.reduce([np.arange(S)[None,:].repeat(S,0),np.arange(S)[:,None].repeat(S,1),S-1-np.arange(S)[None,:].repeat(S,0),S-1-np.arange(S)[:,None].repeat(S,1)])/170;im*=np.clip(e,0,1)[...,None]**1.4
cv2.imwrite(f'{O}/neon.jpg',(np.clip(im,0,1)*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,96])
off=g(tube(13),1.2);o=off[...,None]*np.array([.20,.22,.23]);cv2.imwrite(f'{O}/neon_off.jpg',(np.clip(o,0,1)*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
