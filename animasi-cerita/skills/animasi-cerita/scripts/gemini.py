"""Suara tokoh lewat Gemini (kunci gratis dari aistudio.google.com/apikey). Jauh lebih hidup daripada penutur bawaan.
  python3 gemini.py                 semua tokoh: satu permintaan per tokoh, dipotong per kalimat -> audio/<id>.wav, lalu dicatat di naskah.json
  python3 gemini.py bayu salim      tokoh ini saja (ulang)
  python3 gemini.py --uji           periksa kunci dan daftar model, tanpa memakai kuota suara
Kuncinya TIDAK ditulis di berkas mana pun. Di sesi cloud: simpan di pengaturan environment > Network secrets, host generativelanguage.googleapis.com,
header x-goog-api-key, tanpa awalan; penghubung jaringan menambahkannya sendiri. Di komputer sendiri: variabel GEMINI_API_KEY.
Di naskah.json:
  "suara": {"mesin":"gemini","model":"gemini-3.8-flash-tts","tokoh":{"bayu":{"suara":"Puck","arahan":"24-year-old Jakarta guy telling a close friend about his rotten morning"}}}
  kalimat boleh punya "nada": cara mengucapkannya ("panicked, cutting him off"), dan "ucap": teks yang sama ditambah tanda
  <sigh> <laugh> <chuckle> <gasp> <short pause> <long pause>. JANGAN menaruh arahan lain di dalam teks: Gemini 3.8 membacakannya keras-keras.
  "diam": jeda terlama di dalam kalimat itu (bawaan 0,38 detik); beri 0,6 sampai 0,8 sebelum punchline.
  Jatah habis (429)? "model":"gemini-3.8-flash-lite-tts" punya jatah terpisah."""
import sys,os,json,base64,re,time,hashlib,urllib.request,urllib.error,wave,io
from concurrent.futures import ThreadPoolExecutor
argv=[a for a in sys.argv[1:] if a!='--pustaka'];sys.argv=[sys.argv[0],'--pustaka'];sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
HOST='https://generativelanguage.googleapis.com/v1beta/';KUNCI=os.environ.get('GEMINI_API_KEY','')
def kirim(jalan,isi=None):
    h={'Content-Type':'application/json'}
    if KUNCI:h['x-goog-api-key']=KUNCI
    return json.load(urllib.request.urlopen(urllib.request.Request(HOST+jalan,None if isi is None else json.dumps(isi).encode(),h),timeout=280))
def gagal(e):
    s=e.read().decode(errors='replace')
    try:d=json.loads(s);d=d[0] if isinstance(d,list) else d;s=d['error']['message']
    except Exception:pass
    if e.code in(401,403):return f'kunci belum terbaca ({e.code}). Simpan sebagai header x-goog-api-key untuk host generativelanguage.googleapis.com.'
    if e.code==429:return 'kuota habis atau terlalu cepat (429): '+s[:300]
    return f'{e.code}: {s[:400]}'
GAYA='Real casual conversation in everyday Indonesian with a natural local accent, uneven pace, relaxed but every word easy to understand; not reading aloud, never like an announcer, advert or documentary narrator'
def minta(o,kal,model):
    """satu permintaan untuk satu tokoh. Gemini 3.8 membacakan "text" APA ADANYA, jadi arahan hanya boleh di speechMetadata.style"""
    P=[]
    for k in kal:
        t=k.get('ucap') or ' '.join(re.sub(r'\{[^|}]*\|([^}]*)\}',r'\1',k['teks']).split())
        P.append({'text':t+' <long pause>','speechMetadata':{'style':'. '.join(q.strip().rstrip('.') for q in(o.get('arahan',''),GAYA,k.get('nada') and 'This line: '+k['nada']) if q)}})
    d=kirim(f'models/{model}:generateContent',{'contents':[{'role':'user','parts':P}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':o.get('suara','Puck')}}}}})
    pcm=b'';hz=24000
    for q in d.get('candidates',[{}])[0].get('content',{}).get('parts',[]):
        if 'inlineData' not in q:continue
        b=base64.b64decode(q['inlineData']['data']);r=re.search(r'rate=(\d+)',q['inlineData'].get('mimeType',''))
        if b[:4]==b'RIFF':
            w=wave.open(io.BytesIO(b));hz=w.getframerate();b=w.readframes(w.getnframes())
        elif r:hz=int(r[1])
        pcm+=b
    if not pcm:raise SystemExit('Gemini tidak mengembalikan suara: '+json.dumps(d)[:400])
    f=io.BytesIO();w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(hz);w.writeframes(pcm);w.close();return f.getvalue()
def rapat(x,maks=.38,sr=48000):
    """jeda di dalam kalimat paling lama maks detik; Gemini sering diam lebih dari satu detik dan ritmenya jadi lambat"""
    import numpy as np
    e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'));d=np.flatnonzero(np.diff(np.r_[0,(e<e.max()*.03).astype(int),0]));n=int(maks*sr);f=int(.01*sr);o=[];a=0
    for i,j in zip(d[::2],d[1::2]):
        if i<sr*.05 or j>len(x)-sr*.05 or j-i<=n:continue
        p=i+n//2;q=j-n//2;y=x[a:p].copy();y[-f:]*=np.linspace(1,0,f);o.append(y);x=x.copy();x[q:q+f]*=np.linspace(0,1,f);a=q
    return np.concatenate(o+[x[a:]])
def potong(f,kal):
    """satu rekaman berisi beberapa kalimat -> audio/<id>.wav, dipotong di hening terpanjang antara dua kalimat"""
    import numpy as np,suara as s
    x=s.ffbaca(f);uc=[[w for _,b in s.urai(k['teks']) for w in(b.split() or [''])] for k in kal];R,skor,B=s.jajar(x,[w for u in uc for w in u]);n=0;bt=[0.]
    e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'))[::480];
    for u in uc[:-1]:
        n+=len(u);a,b=R[n-1][0],R[n][0]+.05;i,j=int(a*100),max(int(a*100)+5,int(b*100));h=e[i:j];d=h<max(.004,e.max()*.018);best=(0,i+int(np.argmin(h)));m=0
        for q in range(len(d)+1):
            if q<len(d) and d[q]:m+=1
            else:
                if m>best[0]:best=(m,i+q-m//2)
                m=0
        bt.append(best[1]/100)
    bt.append(len(x)/s.SR);os.makedirs('audio',exist_ok=True);hasil=[]
    for k,a,b,u in zip(kal,bt,bt[1:],uc):
        y=rapat(s.pangkas(x[int(a*s.SR):int(b*s.SR)]),k.get('diam',.38));r,sk,_=s.jajar(y,u);s.fftulis(f"audio/{k['id']}.wav",y);hasil.append((k['id'],len(y)/s.SR,sk));print(f"{k['id']:>5} {len(y)/s.SR:5.2f} dtk  cocok {sk:.0%}"+('' if sk>.82 else '   PERIKSA, terdengar: '+_),flush=True)
    return skor,hasil
def utama():
    if '--uji' in argv:
        try:print('kunci terbaca. Model suara:',', '.join(m['name'][7:] for m in kirim('models?pageSize=200').get('models',[]) if 'tts' in m['name']))
        except urllib.error.HTTPError as e:raise SystemExit(gagal(e))
        return
    from atur_suara import atur
    N=atur('gemini');S=N['suara'];model=S.get('model','gemini-3.8-flash-tts');urut=[]
    for k in N['kalimat']:
        if k['tokoh'] not in urut:urut.append(k['tokoh'])
    os.makedirs('audio/mentah',exist_ok=True);urut=[t for t in urut if not argv or t in argv];kal={t:[k for k in N['kalimat'] if k['tokoh']==t] for t in urut}
    def ambil(t):
        o=S.get('tokoh',{}).get(t,{});f=f'audio/mentah/{t}.wav';c=f'audio/mentah/{t}.txt';sidik=hashlib.md5(json.dumps([o.get('suara'),o.get('arahan'),[[k['teks'],k.get('ucap'),k.get('nada')] for k in kal[t]],model]).encode()).hexdigest()
        if not argv and os.path.exists(f) and os.path.exists(c) and open(c).read()==sidik:return None
        for coba in range(3):
            try:b=minta(o,kal[t],model);open(f,'wb').write(b);open(c,'w').write(sidik);return None
            except urllib.error.HTTPError as e:
                g=gagal(e)
                if e.code in(429,500,503) and coba<2:print(t,g[:200],'-> coba lagi 35 dtk',flush=True);time.sleep(35);continue
                return f'{t}: {g}'
    with ThreadPoolExecutor(2) as x:G=dict(zip(urut,x.map(ambil,urut)))
    for t in urut:
        if G[t]:print('GAGAL',G[t]);continue
        print(f'{t} ({S.get("tokoh",{}).get(t,{}).get("suara","Puck")})');skor,_=potong(f'audio/mentah/{t}.wav',kal[t])
        if skor<.8:print(f'  PERIKSA {t}: rekaman tidak sama dengan naskah ({skor:.0%}); ulangi: python3 gemini.py {t}')
        for k in kal[t]:k['berkas']=f"audio/{k['id']}.wav"
        json.dump(N,open('naskah.json','w'),ensure_ascii=False,indent=1)
    if any(G.values()):raise SystemExit('belum lengkap; jalankan lagi nanti, yang sudah jadi tidak diminta ulang')
    print('\nlanjut: python3 suara.py')
if __name__=='__main__':utama()
