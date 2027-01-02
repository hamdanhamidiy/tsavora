"""Mengisi pembagian suara di naskah.json supaya tiap tokoh punya suaranya sendiri.  python3 atur_suara.py gemini|gratis|berkas [audio/narasi.mp3]
Yang sudah diisi tidak diubah. Narasi tanpa "tokoh" memakai tokoh "narator"."""
import json,os,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bentuk import pastikan
TETAP={'bayu':('Puck',5,'24-year-old Jakarta guy telling a close friend what happened, casual, fairly quick, a wry smile in his voice'),'salim':('Charon',8,'Betawi man in his late sixties, retired mechanic, low, slightly hoarse, unhurried, bone-dry humour'),'fikri':('Fenrir',9,'overconfident engineering student, explains things with total certainty'),'ratmi':('Kore',3,'landlady in her sixties, short flat sentences, tired rather than angry'),'guntur':('Umbriel',6,'quiet mechanic in his thirties, slow, soft-spoken'),'tiwi':('Leda',1,'nurse in her late twenties, warm and quick, no-nonsense'),'cici':('Zephyr',4,'nine-year-old girl, blunt and curious'),'rt':('Algieba',7,'neighbourhood head in his fifties, likes to sound official'),'azam':('Achird',9,'cheerful teenage boy')}
PR=['Despina','Aoede','Callirrhoe','Sulafat'];LK=['Orus','Iapetus','Algenib','Rasalgethi','Enceladus'];GP,GL=[1,2,4,0,3],[6,8,7,9,5]
WANITA=r'ibu|noni|ratu|dayang|perempuan|putri|ilmuwati|siswi|santriwati|nenek|kartini|penari|orangMinang|sekretaris|perawat|wisudawati|istri|mbak|bunda|gadis'
def atur(mesin,berkas=None,f='naskah.json'):
    N=pastikan(f);S=N.setdefault('suara',{});S['mesin']='berkas' if mesin=='berkas' else mesin;S.setdefault('ekor',1.2)
    if mesin=='berkas':
        if not berkas or not os.path.exists(berkas):sys.exit(f'rekaman "{berkas}" tidak ada. Taruh di audio/ lalu sebutkan jalurnya')
        S['berkas']=berkas
    else:
        S.pop('berkas',None)
        for k in N['kalimat']:
            if not k.get('tokoh') and mesin=='gemini':k['tokoh']=N.get('pencerita') or 'narator';k['batin']=True
        T=S.setdefault('tokoh',{});p=l=0
        for t in dict.fromkeys(k.get('tokoh') or 'narator' for k in N['kalimat']):
            o=T.setdefault(t,{});j=(N.get('tokoh') or {}).get(t) or t;j=j.get('pemeran',t) if isinstance(j,dict) else j;w=bool(re.search(WANITA,str(j)+' '+t,re.I))
            if t in TETAP:s,g,a=TETAP[t]
            elif t=='narator':s,g,a='Puck',5,'young Indonesian storyteller sharing a surprising true story with a friend, lively, never like a documentary narrator'
            elif w:s,g,a=PR[p%len(PR)],GP[p%5],f'Indonesian woman, {t}, reacting naturally in the middle of the scene';p+=1
            else:s,g,a=LK[l%len(LK)],GL[l%5],f'Indonesian man, {t}, reacting naturally in the middle of the scene';l+=1
            o.setdefault('suara',s);o.setdefault('penutur',g);o.setdefault('arahan',a)
        if 'narator' in T:S.setdefault('penutur',T['narator']['penutur'])
    json.dump(N,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);return N
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1] not in('gemini','gratis','berkas'):sys.exit(__doc__)
    N=atur(*sys.argv[1:3]);print('suara:',', '.join(f"{t} {o.get('suara') if sys.argv[1]=='gemini' else o.get('penutur')}" for t,o in N['suara'].get('tokoh',{}).items()) or N['suara'].get('berkas'))
