"""Periksa video jadi: jumlah frame, frame rusak/hitam, kenyaringan, sinkron bibir terhadap video mentah, lembar kontak.
python3 qc.py ["hasil/Judul - 1080p.mp4"]  -> laporan + out/qc.jpg. Status keluar 1 kalau ada yang perlu dilihat."""
import subprocess as sp,sys,glob,json,numpy as np,re
from scipy.signal import butter,sosfiltfilt,correlate
from waktu import P,CL,DUR
f=sys.argv[1] if len(sys.argv)>1 else (glob.glob('hasil/*1080p.mp4') or glob.glob('hasil/*.mp4'))[0];buruk=0;print(f)
def lapor(ok,s):
    global buruk
    buruk+=not ok;print(' OK  ' if ok else ' !!  ',s)
j=json.loads(sp.run(['ffprobe','-v','error','-count_packets','-show_entries','stream=codec_type,width,height,avg_frame_rate,nb_read_packets,pix_fmt:format=duration,bit_rate','-of','json',f],capture_output=True,text=True).stdout);V=next(s for s in j['streams'] if s['codec_type']=='video');nf=int(V['nb_read_packets']);SK=V['width']/P['w'];lapor(SK in(1,2) and V['height']==P['h']*SK,f"ukuran {V['width']}x{V['height']}"+('' if SK in(1,2) and V['height']==P['h']*SK else f": ini draf, bukan hasil akhir. Harus {P['w']}x{P['h']} atau 2 kalinya: node render.mjs --skala 1 (atau 2), lalu gabung.py"));lapor(nf==round(DUR*P['fps']),f"{V['width']}x{V['height']} {V['avg_frame_rate']} fps, {nf} frame (harus {round(DUR*P['fps'])}), {float(j['format']['duration']):.2f} dtk, {int(j['format']['bit_rate'])/1e6:.0f} Mbps")
r=sp.run(['ffmpeg','-hide_banner','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]);pk=float(re.findall(r'Peak:\s+(-?(?:inf|[\d.]+)) dBFS',r)[-1]);lapor(abs(I-P['audio'].get('lufs',-14))<1.2 and pk<=-.8,f'suara {I} LUFS, puncak {pk} dBFS' if I>-60 else 'video ini HENING: isi "audio" di project.json')
W=108;H=round(W*V['height']/V['width']/2)*2;a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={W}:{H}:flags=area,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,H,W).astype('f4')
d1=np.abs(a[1:-1]-a[:-2]).mean((1,2));d2=np.abs(a[1:-1]-a[2:]).mean((1,2));dn=np.abs(a[2:]-a[:-2]).mean((1,2));g=np.minimum(d1,d2)-dn;q=[f'{(i+1)/P["fps"]:.2f}' for i in np.where(g>1.5)[0]];lapor(len(q)<4,'frame berkedip: '+(', '.join(q[:12]) or 'tidak ada')+(' (lihat apakah itu guncangan/neon yang disengaja)' if q else ''))
r=a.mean((1,2));jatuh=[i+1 for i in range(len(g)) if r[i+1]<.6*min(r[i],r[i+2]) and min(d1[i],d2[i])>3*dn[i]+1.5];lapor(not jatuh,'frame jatuh: '+(f'{len(jatuh)}, perbaiki dengan node render.mjs --ulang '+','.join(f'{i/P["fps"]:.2f}' for i in jatuh[:8]) if jatuh else 'tidak ada'))
h=np.where(a.max((1,2))<14)[0];lapor(len(h)<P['fps']*.4,f'layar gelap: {len(h)} frame'+(f' mulai {h[0]/P["fps"]:.2f}' if len(h) else ''))
diam=np.abs(np.diff(a,axis=0)).mean((1,2));n=0;m=0
for i,x in enumerate(diam):
    n=n+1 if x<.004 else 0
    if n>m:m,akhir=n,i
lapor(m<P['fps']*1.2,f'gambar diam terlama {m/P["fps"]:.1f} dtk'+(f' sampai {akhir/P["fps"]:.1f}' if m else ''))
if P.get('src') and CL:
    rd=lambda s,x,d:np.frombuffer(sp.run(['ffmpeg','-v','error','-ss',f'{x:.4f}','-t',f'{d:.4f}','-i',s,'-vn','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'<f4').astype('f8');s=butter(4,[300,3000],'band',fs=48000,output='sos')
    for c in CL:
        if not c.get('suara',True):continue
        d=min(2.5,c['out']-c['in']-.1);y=rd(P['src'],c['in'],c['out']-c['in'])
        if not len(y):lapor(False,'rekaman sumber tidak punya suara: sinkron bibir tidak bisa diperiksa');break
        e=np.convolve(y**2,np.ones(4800),'same')[::4800];o=min(max(0,np.argmax(e)*.1-d/2),c['out']-c['in']-d);x=rd(f,c['at']+o,d);y=rd(P['src'],max(0,c['in']+o-.1),d+.2);b=min(.1,c['in']+o)
        if len(x)<4800 or np.abs(y).max()<1e-3:continue
        k=correlate(sosfiltfilt(s,y),sosfiltfilt(s,x),'valid');z=int(np.argmax(np.abs(k)));ms=-(z/48-b*1000);lapor(abs(ms)<20,f"sinkron klip {c['id']}: {ms:+.0f} ms")
n=40;sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf',f"select='not(mod(n,{max(1,nf//n)}))',scale={220 if V['height']>V['width'] else 380}:-1,tile={10 if V['height']>V['width'] else 7}x{5 if V['height']>V['width'] else 7}",'-frames:v','1','-q:v','3','out/qc.jpg']);print(f'lembar kontak -> out/qc.jpg (tiap {max(1,nf//n)/P["fps"]:.1f} dtk)');print('LULUS' if not buruk else f'{buruk} HAL PERLU DILIHAT');sys.exit(bool(buruk))
