"""Periksa video jadi: python3 qc.py hasil/nama.mp4   -> frame, layar kosong, loncatan, macet, frame gelap, suara, lembar out/qc.jpg"""
import sys,subprocess as sp,numpy as np,json,re,os
p=sys.argv[1];i=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,r_frame_rate,nb_frames:format=duration,size','-of','json',p]));v=next(s for s in i['streams'] if s['codec_type']=='video');a,b=map(int,v['r_frame_rate'].split('/'));fps=a/b;dur=float(i['format']['duration'])
w,h=(160,round(160*v['height']/v['width']/2)*2) if v['width']>=v['height'] else (90,round(90*v['height']/v['width']/2)*2)
F=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-vf',f'scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(-1,h,w,3).astype(np.int16);n=len(F)
d=np.abs(np.diff(F,axis=0)).mean((1,2,3));M=[]
def rentang(k,minimal):
    o=[];s=None
    for j,q in enumerate(list(k)+[False]):
        if q and s is None:s=j
        if not q and s is not None:
            if (j-s)/fps>=minimal:o.append(f'{s/fps:.2f}-{j/fps:.2f}')
            s=None
    return o
datar=np.array([(np.abs(f-np.median(f.reshape(-1,3),0)).max(2)>16).mean()<.0035 for f in F]);k=rentang(datar,.2)
if k:M.append('layar hampir kosong lebih dari 0,2 dtk: '+', '.join(k))
lum=F.mean((1,2,3));g=[j for j in range(1,n-1) if lum[j]<.6*min(lum[j-1],lum[j+1]) and min(d[j-1],d[j])>3*np.abs(F[j+1]-F[j-1]).mean()+1.5]
if g:M.append('frame gelap sesaat (render ulang dengan --ulang): '+', '.join(f'{j/fps:.2f}' for j in g))
l=[j for j in range(3,n-3) if d[j]>5 and d[j]>3.2*max(d[j-1],d[j+1]) ];C=[]
if l:C.append('potongan keras atau loncatan (wajar kalau memang disengaja): '+', '.join(f'{(j+1)/fps:.2f}' for j in l))
m=rentang(d<.012,.5)
if m:C.append('diam total lebih dari 0,5 dtk (wajar di akhir): '+', '.join(m))
e=[f'{x*2:.0f}-{x*2+2:.0f}' for x in range(int(dur//2)) if d[int(x*2*fps):int((x*2+2)*fps)].mean()<.06]
if e:C.append('bagian yang sangat sepi gerak (dtk): '+', '.join(e))
if abs(n/fps-dur)>.1:M.append(f'jumlah frame {n} tidak cocok dengan durasi {dur:.2f}')
s=''
if any(q['codec_type']=='audio' for q in i['streams']):
    t=sp.run(['ffmpeg','-hide_banner','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;t=t[t.rfind('Summary'):];I=float(re.search(r'I:\s+(-?[\d.]+)',t)[1]);pk=float(re.search(r'Peak:\s+(-?[\d.]+)',t)[1]);s=f', {I:.1f} LUFS, puncak {pk:.1f} dB'
    if not -17<I<-12:M.append(f'keras suara {I:.1f} LUFS (sasaran -14)')
    if pk>-.3:M.append(f'puncak suara {pk:.1f} dB, terlalu dekat batas')
else:M.append('tidak ada suara')
os.makedirs('out',exist_ok=True);jml=24;kol=6 if w<h else 4;sp.run(['ffmpeg','-v','error','-y','-i',p,'-vf',f"fps={jml/dur:.6f},scale={300 if w<h else 480}:-2:in_color_matrix=bt709:out_color_matrix=bt601:out_range=pc,tile={kol}x{jml//kol}:padding=6:color=gray",'-frames:v','1','-q:v','3','out/qc.jpg'])
print(f"{p}: {v['width']}x{v['height']}, {fps:g} fps, {n} frame, {dur:.2f} dtk, {int(i['format']['size'])/1e6:.1f} MB{s}");print('MASALAH\n- '+'\n- '.join(M) if M else 'LOLOS')
if C:print('CATATAN\n- '+'\n- '.join(C))
print(f'lembar: out/qc.jpg (tiap {dur/jml:.2f} dtk)')
