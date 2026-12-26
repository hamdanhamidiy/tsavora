# ukur kehalusan per frame: python3 ukur.py video.mp4  -> frame diam dan loncatan
import subprocess,sys,numpy as np
W,H=480,270; p=subprocess.Popen(['ffmpeg','-v','error','-i',sys.argv[1],'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE)
d=[];a=None
while len(b:=p.stdout.read(W*H))==W*H:
    f=np.frombuffer(b,np.uint8).astype(np.int16)
    if a is not None:d.append(np.abs(f-a).mean())
    a=f
d=np.array(d); m=d<.02; print('frame',len(d)+1,'diam',int(m.sum()),f'({m.mean()*100:.1f}%)')
i=0
while i<len(m):
    j=i
    while j<len(m) and m[j]:j+=1
    if j-i>=5:print(f'  beku {(i+1)/60:.2f}-{(j+1)/60:.2f}')
    i=j+1
for i in range(3,len(d)-3):
    t=np.median(np.r_[d[i-3:i],d[i+1:i+4]])
    if d[i]>2.5 and d[i]>2.6*t+1: print(f'  loncat {(i+1)/60:.2f} dtk  {d[i]:.1f} vs {t:.1f}')
    if t>1.2 and d[i]<.12*t: print(f'  frame dobel {(i+1)/60:.2f}')
