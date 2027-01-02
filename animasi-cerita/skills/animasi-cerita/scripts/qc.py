"""Periksa hasil akhir: python3 qc.py out/<slug>.mp4   -> laporan + out/qc-*.jpg (1 gambar per 0,8 detik) untuk dilihat."""
import sys,json,os,re,subprocess as sp,numpy as np
from concurrent.futures import ThreadPoolExecutor as TP
f=sys.argv[1];N=json.load(open('naskah.json'));W=json.load(open('waktu.json'));A=json.load(open('out/acara.json'));salah=[];ok=[]
J=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',f],capture_output=True,text=True,check=True).stdout);v=next(s for s in J['streams'] if s['codec_type']=='video');a=next((s for s in J['streams'] if s['codec_type']=='audio'),None)
d=float(J['format']['duration']);a_,b_=map(int,v['avg_frame_rate'].split('/'));fps=a_/b_;cek=lambda k,y,t:(ok if y else salah).append(k+': '+t)
cek('bingkai',(v['width'],v['height'])==(1080,1920),f"{v['width']}x{v['height']}, {fps:g} fps, {v['codec_name']} {v['pix_fmt']}, {int(J['format']['bit_rate'])/1e6:.1f} Mbps");cek('durasi',abs(d-W['dur'])<.2,f"{d:.1f} dtk (suara {W['dur']:.1f})");cek('ada suara',a is not None,a['codec_name'] if a else 'tidak ada jalur suara')
def keras():
    t=sp.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;t=t[t.rindex('Summary'):];g=lambda k:float(re.search(k+r':\s*(-?[\d.]+|-inf)',t)[1]);return g('I'),g('Peak')
def gambar():
    x=sp.run(['ffmpeg','-v','error','-i',f,'-vf','scale=36:64,format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout;return np.frombuffer(x,np.uint8).reshape(-1,64,36).astype('f4')/255
def lembar():
    k=.8;n=int(d/k);per=40
    for z in os.listdir('out'):
        if re.fullmatch(r'qc-\d+\.jpg',z):os.remove('out/'+z)
    sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf',f"fps=1/{k}:start_time=0,scale=180:320,drawtext=text='%{{pts\\:flt}}':x=5:y=5:fontsize=15:fontcolor=white:box=1:boxcolor=black@.6,tile=10x4",'-q:v','4','out/qc-%d.jpg'],check=True);return sorted(z for z in os.listdir('out') if re.fullmatch(r'qc-\d+\.jpg',z))
def ucapan():
    import importlib.util;s=importlib.util.spec_from_file_location('suara',os.path.join(os.path.dirname(os.path.abspath(__file__)),'suara.py'));m=importlib.util.module_from_spec(s);sys.argv=['suara.py','--pustaka'];s.loader.exec_module(m)
    u=[w for k in N['kalimat'] for _,b in m.urai(k['teks']) for w in (b.split() or [''])];return m.jajar(m.ffbaca(f),u)[1]
bisu=bool(W.get('taksiran'))
with TP(4) as p:
    r=[p.submit(q) for q in(keras,gambar,lembar,(lambda:1) if bisu else ucapan)];(I,pk),G,L,sk=[q.result() for q in r]
cek('keras suara',bisu or -15.5<I<-12.5,f'{I:.1f} LUFS (sasaran -14)');cek('puncak',pk<=-.5,f'{pk:.1f} dBTP');cek('ucapan',sk>.8,'video ini TANPA suara orang, hanya efek dan takarir; katakan itu ke user' if bisu else f'{sk:.0%} cocok dengan naskah (suara latar terlalu keras bila rendah)')
t=np.arange(len(G))/fps;r=G.mean((1,2));g=[(x['a'],x['b']) for x in A['bidikan']];gelap=[x for x,q in zip(t,r) if q<.03 and not any(abs(x-p)<.35 for p,_ in g)];cek('gambar hitam',len(gelap)<3,f'{len(gelap)} gambar'+(f' di {gelap[0]:.1f}' if gelap else ''))
D=np.abs(np.diff(G,axis=0)).mean((1,2));beku=[];i=0
while i<len(D):
    j=i
    while j<len(D) and D[j]<2e-4:j+=1
    if j-i>fps*.7:beku.append((t[i],(j-i)/fps))
    i=max(j,i+1)
cek('gambar beku',not beku,'tidak ada' if not beku else ', '.join(f'{b:.1f} dtk di {a:.1f}' for a,b in beku));cek('gerak di 1 detik pertama',D[:int(fps)].mean()>.004,f'{D[:int(fps)].mean():.4f}');cek('suara mulai cepat',W['kata'][0]['t']<.5,f"{W['kata'][0]['t']:.2f} dtk")
import importlib.util as iu
q=iu.spec_from_file_location('ukur_editan',os.path.join(os.path.dirname(os.path.abspath(__file__)),'ukur_editan.py'));U=iu.module_from_spec(q);q.loader.exec_module(U);E=U.ukur(f);eh,es=U.nilai(E);salah+=['editan: '+x for x in eh];ok.append(f"editan: {E['per10']:.1f} potongan per 10 dtk (acuan 3,3), gerak {E['gerak']:.1f} (acuan 5,4), 10 dtk pertama {E['gerak10']:.1f} (acuan 6,7), gambar diam {E['diam']:.0%} (acuan 2%)")
print('BAIK\n- '+'\n- '.join(ok));print(('\nHARUS DIPERBAIKI\n- '+'\n- '.join(salah)) if salah else '\nLolos semua.');print('\nSARAN EDITAN\n- '+'\n- '.join(es) if es else '');print('\nLihat lembar gambar satu per satu: '+', '.join('out/'+z for z in L));sys.exit(1 if salah else 0)
