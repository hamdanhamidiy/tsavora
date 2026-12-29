"""Ukur kehalusan transisi video jadi (atau video referensi). python3 mulus.py [video.mp4]
Potongan keras = beda antarframe yang melonjak sendirian; transisi mulus = beda yang naik lalu turun bertahap. Hasil: laporan + out/mulus.jpg (frame di sekitar tiap potongan keras)."""
import sys,glob,os,json,subprocess as sp,numpy as np
f=sys.argv[1] if len(sys.argv)>1 else (glob.glob('hasil/*1080p.mp4') or glob.glob('hasil/*.mp4'))[0]
v=json.loads(sp.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,avg_frame_rate','-of','json',f],capture_output=True,text=True,check=True).stdout)['streams'][0]
a,b=map(int,v['avg_frame_rate'].split('/'));fps=a/b;W=96;H=max(2,round(W*v['height']/v['width']/2)*2)
r=sp.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
x=np.frombuffer(r,np.uint8).reshape(-1,H,W,3).astype('f4');d=np.r_[0,np.abs(np.diff(x,axis=0)).mean((1,2,3))]
k=max(2,round(fps*.05));keras=[];halus=[];i=1
while i<len(d):
    lo,hi=max(1,i-k),min(len(d),i+k+1);s=np.r_[d[lo:i],d[i+1:hi]]
    if d[i]>12 and d[i]==d[lo:hi].max() and d[i]>3.2*(np.sort(s)[-1] if len(s) else 0):keras.append(i);i+=k
    else:i+=1
# transisi halus = kelompok gerak besar yang bukan potongan keras
e=np.convolve(d,np.ones(3)/3,'same');besar=e>max(4,np.percentile(e,75));i=0
while i<len(d):
    if besar[i]:
        j=i
        while j<len(d) and besar[max(0,j):j+k*2].any():j+=1
        if (j-i)/fps>=.12 and not any(i-1<=q<=j for q in keras):halus.append((i,j))
        i=j
    else:i+=1
diam=0;m=0;akhir=0
for i,q in enumerate(d[1:],1):
    diam=diam+1 if q<.05 else 0
    if diam>m:m,akhir=diam,i
n=len(keras)+len(halus);print(f"{f}: {len(d)/fps:.1f} dtk, {fps:.0f} fps")
print(f'potongan keras : {len(keras)}  '+', '.join(f'{q/fps:.2f}' for q in keras))
print(f'gerak menyambung: {len(halus)}  '+', '.join(f'{p/fps:.2f}-{q/fps:.2f}' for p,q in halus))
print(f'diam terlama   : {m/fps:.2f} dtk'+(f' sampai {akhir/fps:.2f}' if m else ''))
if keras:
    os.makedirs('out',exist_ok=True);p=[q for s in keras[:8] for q in (s-2,s-1,s,s+1)];sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf','select='+"'"+'+'.join(f'eq(n,{max(0,q)})' for q in p)+"'"+f',scale=200:-2,tile=4x{len(keras[:8])}','-frames:v','1','out/mulus.jpg'],check=True);print('lihat out/mulus.jpg: tiap baris = 2 frame sebelum, 2 frame sesudah')
ok=len(keras)<=max(1,n*.3) and m/fps<.5
print('MULUS' if ok else 'BELUM MULUS: sambungkan potongan keras dengan estafet (references/transisi-mulus.md), beri gerak kecil di bagian diam. Potongan antarkalimat pada orang yang sama boleh dibiarkan.')
