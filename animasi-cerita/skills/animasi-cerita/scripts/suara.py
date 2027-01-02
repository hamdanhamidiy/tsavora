"""naskah.json -> out/suara.wav + waktu.json (waktu tiap kalimat dan kata, keras suara untuk gerak bibir).
  python3 suara.py             semua kalimat (kalimat yang tidak berubah tidak dibuat ulang)
  python3 suara.py --contoh    satu kalimat dibacakan semua penutur -> out/contoh-suara/*.mp3
"suara" di naskah.json:
  {"mesin":"gratis","penutur":5,"tempo":1.12,"tokoh":{"kaisar":{"penutur":8,"tempo":1.0}}}   narator bawaan, jalan di mesin ini
  {"mesin":"berkas","berkas":"audio/narasi.mp3"}                                               satu rekaman utuh (suara user, ElevenLabs)
  {"mesin":"gemini","tokoh":{"bayu":{"suara":"Puck","arahan":"…"}}}                           jalankan gemini.py dulu; ia mengisi "berkas" tiap kalimat
  kalimat juga boleh punya "berkas":"audio/s3.mp3" sendiri (suara per kalimat)
Tulisan di layar beda dengan ucapan: tulis {132|seratus tiga puluh dua} -> layar 132, diucapkan seratus tiga puluh dua."""
import sys,json,os,re,hashlib,difflib,subprocess as sp,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000;BERKAS='sherpa-onnx-supertonic-3-tts-int8-2026-05-11';CTC='sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12'
GUDANG=os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/animasi-cerita'));LAIN=[GUDANG,os.path.expanduser('~/.cache/edit-video-pro')]
def model(n,jenis):
    for g in LAIN:
        if os.path.isdir(f'{g}/{n}'):return f'{g}/{n}'
    os.makedirs(GUDANG,exist_ok=True);print('mengunduh',n,'(sekali saja)',flush=True)
    sp.run(f'set -o pipefail; curl -sSfL --retry 3 https://github.com/k2-fsa/sherpa-onnx/releases/download/{jenis}-models/{n}.tar.bz2 | tar xj -C {GUDANG}',shell=True,check=True,executable='/bin/bash');return f'{GUDANG}/{n}'
import sherpa_onnx as so
if '--siapkan' in sys.argv:model(BERKAS,'tts');model(CTC,'asr');print('model suara siap');sys.exit()
from bentuk import pastikan
N=pastikan();S=N.get('suara',{});BHS=N.get('bahasa','id');os.makedirs('out/kalimat',exist_ok=True)
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def urai(teks):
    """-> [(tulisan di layar, ucapan)]"""
    o=[]
    for m in re.finditer(r'\{([^|}]*)\|([^}]*)\}([^\s{]*)|(\S+)',teks):
        if m[4]:o.append((m[4],m[4]))
        else:
            L=m[1].split();U=m[2].strip()
            if len(L)>1 and len(L)==len(U.split()):o+=[(a+(m[3] if i==len(L)-1 else ''),b) for i,(a,b) in enumerate(zip(L,U.split()))]
            else:o.append((m[1]+m[3],U+m[3]))
    return [q for q in o if q[0] or q[1]]
_t=_c=None
def tts():
    global _t
    if _t is None:
        d=model(BERKAS,'tts')+'/';_t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=max(1,os.cpu_count() or 2),supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'))))
    return _t
def ctc():
    global _c
    if _c is None:d=model(CTC,'asr');_c=so.OfflineRecognizer.from_omnilingual_asr_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=max(1,os.cpu_count() or 2))
    return _c
def ffbaca(f,sr=SR):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype('f8')
def fftulis(f,x,sr=SR):sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-',f],input=x.astype('<f4').tobytes(),check=True)
def ubah(x,a,b):return np.frombuffer(sp.run(['ffmpeg','-v','error','-f','f32le','-ar',str(a),'-ac','1','-i','-','-ar',str(b),'-f','f32le','-'],input=x.astype('<f4').tobytes(),capture_output=True,check=True).stdout,'<f4').astype('f8')
def pangkas(x,sr=SR,lantai=.02):
    e=np.sqrt(np.convolve(x**2,np.ones(int(sr*.012))/int(sr*.012),'same'));k=np.where(e>max(e.max()*lantai,1e-4))[0]
    return x if not len(k) else x[max(0,k[0]-int(.02*sr)):k[-1]+int(.07*sr)]
def jajar(x,ucap):
    """waktu mulai dan selesai tiap kata ucapan pada suara x (48 kHz), plus kecocokan 0..1"""
    a=ubah(x,SR,16000);e=np.sqrt(np.convolve(a**2,np.ones(1600)/1600,'same')+1e-7);a=np.clip(a*np.clip(.09/e,.5,9),-1,1).astype('f4');h=e[::160];cut=[0]
    while len(h)-cut[-1]>1400:s=cut[-1]+600;cut.append(s+int(np.argmin(np.convolve(h[s:s+800],np.ones(20)/20,'same'))))
    cut.append(len(h));B='';tb=[]
    for p,q in zip(cut,cut[1:]):
        y=a[p*160:q*160]
        if len(y)<1600:continue
        s=ctc().create_stream();s.accept_waveform(16000,np.concatenate([np.zeros(3200,'f4'),y,np.zeros(4800,'f4')]));ctc().decode_stream(s)
        for k,t in zip(s.result.tokens,s.result.timestamps):
            for c in cl(k):B+=c;tb.append(max(0,p/100+t-.2))
    A=''.join(cl(w) for w in ucap);pos=[None]*(len(A)+1);cocok=0
    for m in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        cocok+=m.size
        for j in range(m.size):pos[m.a+j]=tb[m.b+j]
    R=[];c=0
    for w in ucap:
        L=len(cl(w));z=[(j,v) for j,v in enumerate(pos[c:c+L]) if v is not None];c+=L;R.append([None if not z else max(0,z[0][1]-.07*z[0][0]),z[-1][1] if z else None])
    d=len(x)/SR
    for j,r in enumerate(R):
        if r[0] is None:
            lo=next((R[k][1] for k in range(j-1,-1,-1) if R[k][1] is not None),0);hi=next((R[k][0] for k in range(j+1,len(R)) if R[k][0] is not None),d);r[0]=lo+(hi-lo)*.3;r[1]=lo+(hi-lo)*.8
    for j in range(1,len(R)):
        if R[j][0]<=R[j-1][0]:R[j][0]=R[j-1][0]+.04
        R[j-1][1]=min(max(R[j-1][1]+.08,R[j-1][0]+.06),R[j][0])
    if R:R[-1][1]=min(d,max(R[-1][1]+.1,R[-1][0]+.1))
    return R,2*cocok/max(1,len(A)+len(B)),B
def bicara(teks,penutur,tempo,langkah=12):
    g=so.GenerationConfig();g.sid=int(penutur);g.num_steps=langkah;g.speed=float(tempo);g.extra={'lang':BHS};r=tts().generate(teks,g);return ubah(np.array(r.samples,dtype='f8'),r.sample_rate,SR)
def olah(x,alami=False):
    """alami: rekaman orang atau Gemini; bisikan tetap pelan, teriakan tetap keras"""
    x=sosfiltfilt(butter(2,80,'high',fs=SR,output='sos'),x);e=np.sqrt(np.maximum(sosfiltfilt(butter(2,4,'low',fs=SR,output='sos'),x**2),1e-10));k=e>e.max()*.08
    if k.any():g=np.where(k,np.clip((.12/e)**(.25 if alami else .6),.5 if alami else .4,2 if alami else 4),np.nan)[::240];i=np.arange(len(g));ok=~np.isnan(g);g=np.interp(i,i[ok],g[ok]);x=x*np.interp(np.arange(len(x)),i*240,g)
    y=x+(.06 if alami else .22)*sosfiltfilt(butter(2,[2600,6500],'band',fs=SR,output='sos'),x);y*=.11/np.sqrt((y[np.abs(y)>.01]**2).mean()+1e-9);return np.tanh(y*(.8 if alami else 1.25))/(.8 if alami else 1.25)
def utama():
    if '--contoh' in sys.argv:
        os.makedirs('out/contoh-suara',exist_ok=True);q=N['kalimat'][0]['teks'];u=' '.join(b for _,b in urai(q))
        for s in range(tts().num_speakers):fftulis(f'out/contoh-suara/{s}.mp3',olah(pangkas(bicara(u,s,S.get('tempo',1.12)))));print('out/contoh-suara/%d.mp3'%s,'perempuan' if s<5 else 'laki-laki')
        sys.exit()
    K={};W=[];buruk=[]
    if S.get('mesin')=='berkas' and S.get('berkas'):
        v=olah(ffbaca(S['berkas']),True);p=np.where(np.abs(v)>.02)[0];v=v[max(0,p[0]-int(.06*SR)):];semua=[(k,u) for k in N['kalimat'] for u in urai(k['teks'])];uc=[w for _,(_,b) in semua for w in (b.split() or [''])];R,skor,B=jajar(v,uc);i=0
        for k,(a,b) in semua:
            n=max(1,len(b.split()));t,e=R[i][0],R[i+n-1][1];i+=n
            if a:W.append({'t':round(t,3),'e':round(e,3),'w':a,'k':k['id']})
            q=K.setdefault(k['id'],{'a':t,'b':e});q['b']=e
        print(f'kecocokan rekaman dengan naskah {skor:.0%}'+('' if skor>.8 else '  PERIKSA: naskah tidak sama dengan rekaman'))
    else:
        L=[];t=S.get('awal',.06);kosong=[k['id'] for k in N['kalimat'] if not k.get('berkas')]
        if S.get('mesin')=='gemini' and kosong:print(f'PERHATIAN: {len(kosong)} kalimat belum punya suara Gemini, sementara memakai penutur gratis yang terdengar buatan. Jalankan gemini.py.')
        for n,k in enumerate(N['kalimat']):
            u=urai(k['teks']);uc=[w for _,b in u for w in (b.split() or [''])];o={**{'penutur':S.get('penutur',5),'tempo':S.get('tempo',1.12)},**S.get('tokoh',{}).get(k.get('tokoh',''),{}),**{a:k[a] for a in('penutur','tempo') if a in k}}
            f=k.get('berkas') or S.get('folder') and f"{S['folder']}/{k['id']}.mp3";h=hashlib.md5(json.dumps([uc,o,f,f and os.path.getmtime(f),6]).encode()).hexdigest()[:12];c=f'out/kalimat/{k["id"]}-{h}'
            if os.path.exists(c+'.json'):x=np.load(c+'.npy');R,skor=json.load(open(c+'.json'))
            else:
                best=None
                for coba in range(1 if f else 4):
                    x=olah(pangkas(ffbaca(f) if f else bicara(' '.join(uc),o['penutur'],o['tempo']*(1,.97,1.03,.94)[coba],(12,16,10,20)[coba])),bool(f));R,skor,B=jajar(x,uc)
                    if best is None or skor>best[2]:best=(x,R,skor,B)
                    if skor>.9:break
                x,R,skor,B=best
                if skor<.82:buruk.append((k['id'],skor,' '.join(uc),B))
                for z in os.listdir('out/kalimat'):
                    if z.startswith(k['id']+'-'):os.remove('out/kalimat/'+z)
                np.save(c+'.npy',x);json.dump([R,skor],open(c+'.json','w'))
            d=len(x)/SR;K[k['id']]={'a':t,'b':t+d};i=0
            for a,b in u:
                m=max(1,len(b.split()))
                if a:W.append({'t':round(t+R[i][0],3),'e':round(t+R[i+m-1][1],3),'w':a,'k':k['id']})
                i+=m
            L.append((t,x));t+=d+k.get('jeda',.34 if re.search(r'[?…]["”]?$',k['teks'].strip()) else .16);print(f"{k['id']:>5} {K[k['id']]['a']:6.2f}-{K[k['id']]['b']:6.2f}  cocok {skor:.0%}  {' '.join(a for a,_ in u)}",flush=True)
        v=np.zeros(int((t+.1)*SR))
        for a,x in L:i=int(a*SR);f=int(.006*SR);x=x.copy();x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);v[i:i+len(x)]+=x
    akhir=max(q['b'] for q in K.values());dur=round(akhir+S.get('ekor',N.get('ekor',.7)),3);v=np.pad(v,(0,max(0,int(dur*SR)-len(v))))[:int(dur*SR)];fftulis('out/suara.wav',v)
    e=np.sqrt(np.convolve(v**2,np.ones(1440)/1440,'same'))[::SR//50];e=np.clip(e/(np.percentile(e[e>.01],90) if (e>.01).any() else 1),0,1)
    json.dump({'dur':dur,'kalimat':{a:{c:round(d,3) for c,d in b.items()} for a,b in K.items()},'kata':W,'kerasFps':50,'keras':[round(float(q),2) for q in e]},open('waktu.json','w'),ensure_ascii=False)
    nk=sum(len(urai(k['teks'])) for k in N['kalimat']);print(f'\n{dur:.1f} dtk, {nk} kata, {nk/akhir*60:.0f} kata/menit -> out/suara.wav, waktu.json')
    for i,s,a,b in buruk:print(f'PERIKSA {i}: pengucapan kurang jelas ({s:.0%}).\n   naskah : {a}\n   terdengar: {b}\n   perbaiki dengan ejaan ucapan: {{tulisan|ucapan}}')

if '--pustaka' not in sys.argv:utama()
