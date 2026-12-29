# python3 susun.py  -> hasil/: siap pakai (latar gelap), tembus pandang (.mov), latar hijau
import json,glob,re,subprocess as sp,numpy as np;from PIL import Image;from multiprocessing import Pool
N=json.load(open('out/N.json'));F=sorted(glob.glob('out/png/*.png'),key=lambda f:int(re.findall(r'\d+',f)[-1]));assert len(F)==sum(N),(len(F),sum(N));aw=np.cumsum([0]+N);W,H,fps=1080,1920,60
yy,xx=np.mgrid[:H,:W].astype(np.float32);d=np.hypot((xx-540)/760,(yy-900)/900);GL=np.clip(1-d,0,1)**1.7
rng=np.random.default_rng(7);BUTIR=rng.normal(0,1.1,(H,W,1)).astype(np.float32)
def hal(x):x=min(1,max(0,x));return x*x*(3-2*x)
def bingkai(i):
    s=np.zeros((H,W,4),np.float32)
    for f in F[aw[i]:aw[i+1]]:
        a=np.asarray(Image.open(f).convert('RGBA'),np.float32);A=a[...,3:]/255;s[...,:3]+=a[...,:3]*A;s[...,3:]+=A
    s/=N[i];t=i/fps;al=s[...,3:]
    k=.35+.65*hal(t/.9);k*=1-.65*hal((t-2.3)/.4)
    lat=np.array([18,10,7],np.float32)+GL[...,None]*k*np.array([62,30,17],np.float32)+BUTIR
    u8=lambda x:np.clip(x+.5,0,255).astype(np.uint8)
    lurus=np.where(al>1e-4,s[...,:3]/np.maximum(al,1e-4),0)
    return u8(s[...,:3]+lat*(1-al)).tobytes(),u8(np.dstack([lurus,al*255])).tobytes(),u8(s[...,:3]+np.array([0,255,0],np.float32)*(1-al)).tobytes(),float(al.max())
def ff(nama,pf,*o):return sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt',pf,'-s',f'{W}x{H}','-r','60','-i','-','-i','audio/campur.wav','-map','0:v','-map','1:a','-af','volume=-5dB',*o,'-t','2.7','hasil/outro-tsavora-'+nama],stdin=sp.PIPE)
w709=['-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709'];h=['-c:v','libx264','-preset','medium','-crf','12','-pix_fmt','yuv420p',*w709,'-c:a','aac','-b:a','256k','-movflags','+faststart']
if __name__=='__main__':K=[ff('siap-pakai.mp4','rgb24',*h),ff('tembus-pandang.mov','rgba','-c:v','prores_ks','-profile:v','4444','-pix_fmt','yuva444p10le','-qscale:v','9',*w709,'-c:a','pcm_s16le'),ff('latar-hijau.mp4','rgb24',*h)]
if __name__=='__main__':
    with Pool(3) as p:
        A=[]
        for r in p.imap(bingkai,range(len(N))):
            for q,b in zip(K,r):q.stdin.write(b)
            A.append(r[3])
    for q in K:q.stdin.close()
    assert not any(q.wait() for q in K);print(len(N),'frame; isi frame pertama/terakhir',A[0],A[-1])
