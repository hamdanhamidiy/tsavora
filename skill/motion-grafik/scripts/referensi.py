"""Pelajari video contoh dari user: python3 referensi.py contoh.mp4 [--rapat 3.2-4.4] [--ke folder]
Tanpa --rapat: ukuran, warna, titik potong, hentakan gerak, tempo, dan lembar gambar seluruh video. Dengan --rapat: tiap frame di rentang itu."""
import sys,subprocess as sp,numpy as np,json,os
A=sys.argv[1:];p=A[0];ke=A[A.index('--ke')+1] if '--ke' in A else 'out';os.makedirs(ke,exist_ok=True);nm=os.path.splitext(os.path.basename(p))[0]
i=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,r_frame_rate:format=duration','-of','json',p]));v=next(s for s in i['streams'] if s['codec_type']=='video');a,b=map(int,v['r_frame_rate'].split('/'));fps=a/b;dur=float(i['format']['duration']);tg=v['height']>v['width'];kol=8 if tg else 5;lb=230 if tg else 380
def lembar(o,ss,t,f,jml):
    vf=f"fps={f:.5f},scale={lb}:-2:out_color_matrix=bt601:out_range=pc,"
    lab=f"drawtext=text='%{{pts\\:flt\\:{ss:.3f}}}':x=6:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=4,"
    for l in(lab,''):
        if sp.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(t),'-i',p,'-vf',vf+l+f'tile={kol}x{int(np.ceil(jml/kol))}:padding=4:color=gray','-frames:v','1','-q:v','3',o],stderr=sp.DEVNULL).returncode==0:return o
if '--rapat' in A:
    x,y=map(float,A[A.index('--rapat')+1].split('-'));n=int((y-x)*fps)
    for k in range(0,n,kol*5):print(lembar(f'{ke}/{nm}-rapat-{x+k/fps:.2f}.jpg',x+k/fps,min(kol*5,n-k)/fps,fps,min(kol*5,n-k)))
    sys.exit()
w,h=96,round(96*v['height']/v['width']/2)*2;F=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-vf',f'scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(-1,h,w,3).astype(np.int16);d=np.abs(np.diff(F,axis=0)).mean((1,2,3))
pt=[j for j in range(1,len(d)-1) if d[j]>12 and d[j]>2.5*max(d[j-1],d[j+1])];hal=np.convolve(d,np.ones(5)/5,'same');hn=[j for j in range(6,len(d)-6) if hal[j]==hal[max(0,j-12):j+13].max() and hal[j]>hal.mean()*1.5]
q=(F[::max(1,len(F)//60)].reshape(-1,3)//24*24+12);u,c=np.unique(q,axis=0,return_counts=True);o=np.argsort(-c)[:6]
print(f"{nm}: {v['width']}x{v['height']}, {fps:g} fps, {dur:.1f} dtk");print('warna terbanyak:',', '.join('#%02X%02X%02X %d%%'%(*u[k],100*c[k]/c.sum()) for k in o));print('potongan keras:',', '.join(f'{(j+1)/fps:.2f}' for j in pt) or 'tidak ada');print('hentakan gerak:',', '.join(f'{j/fps:.2f}' for j in hn[:40]))
x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','11025','-f','f32le','-'],capture_output=True).stdout,np.float32)
if len(x)>11025*4:
    H=128;S=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x,512)[::H]*np.hanning(512),axis=1));e=np.maximum(0,np.diff(np.log1p(S*20),axis=0)).sum(1);e-=np.convolve(e,np.ones(40)/40,'same');r=np.correlate(e,e,'full')[len(e)-1:];L=np.arange(len(r))*H/11025;k=[(r[j]*np.exp(-.5*(np.log2(60/L[j]/118)/.7)**2),60/L[j]) for j in range(1,len(r)) if .33<L[j]<1];s=sorted(k)[-1];print(f'tempo kira-kira {s[1]:.0f} BPM (yakin {r[int(round(60/s[1]*11025/H))]/r[0]:.2f}; di bawah 0,15 tidak bisa dipercaya)')
n=min(60,max(20,int(dur*2)));print('lembar:',lembar(f'{ke}/{nm}.jpg',0,dur,n/dur,n),f'(tiap {dur/n:.2f} dtk). Lanjutkan dengan --rapat di tiap hentakan.')
