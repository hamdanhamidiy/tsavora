"""PNG hitam -> WebP dengan hitam = warna halaman persis. python kemas.py <masuk> <keluar> <#warna> <mutu>"""
import sys,glob,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
a,b,c,q=sys.argv[1:5];os.makedirs(b,exist_ok=True);bg=np.array([int(c[i:i+2],16) for i in (1,3,5)],float)/255
def f(p):
    x=np.asarray(Image.open(p).convert('RGB'),float)/255;x=np.clip((x-.004)/.996,0,1)
    y=1-(1-x)*(1-bg);Image.fromarray((y*255+.5).astype('uint8')).save(f"{b}/{os.path.basename(p)[:-4]}.webp",quality=int(q),method=6)
P=sorted(glob.glob(a+'/*.png'))
with ThreadPoolExecutor(2) as e:list(e.map(f,P))
print(len(P),sum(os.path.getsize(p) for p in glob.glob(b+'/*.webp'))//1024,'KB')
