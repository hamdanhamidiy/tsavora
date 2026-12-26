# potong narasi di titik hening, lalu tulis narasi, musik, dan efek ke video.json. Jalankan: python3 narasi.py
import subprocess,json,os
P=[('1a','n1',0,2.26,.75),('1b','n1',2.26,3.97,3.35),('2','n2',0,7.16,5.75),
('3a','n3',0,2.2,13.05),('3b','n3',2.46,3.28,15.5),('3c','n3',3.28,4.45,17.2),('3d','n3',4.45,5.88,19.0),('3e','n3',5.93,6.66,20.9),('3f','n3',6.66,7.63,22.65),
('4a','n4',0,1.5,24.5),('4b','n4',1.5,2.95,26.65),('4c','n4',2.95,4.99,29.0),
('6a','n6',0,4.4,41.2),('6b','n6',4.4,5.62,45.95),('6c','n6',5.66,7.5,47.3),('6d','n6',7.5,9.48,49.65),('7a','n7',0,1.5,54.6),('7b','n7',1.5,3.71,56.4)]
N=[]
for n,f,a,b,t in P:
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'audio/{f}.mp3','-af',f'atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-.04:.3f}:d=0.04',f'audio/p{n}.wav'],check=True)
    N.append({'file':f'audio/p{n}.wav','t':t})
if os.path.exists('audio/n5.mp3'): N.append({'file':'audio/n5.mp3','t':32.7})
v=json.load(open('video.json'))
v['musik']={'gaya':'cerah','kunci':2,'drum':11,'sela':[96,101],'akhir':107}
v['narasi']=N
S=[(.35,'pop',{}),(2.8,'sapu',{'pan':-.3}),(4.0,'klik',{}),(4.08,'jatuh',{'g':.8}),(5.4,'wus',{'d':.7}),(5.95,'dum',{'g':.7}),(6.9,'klik',{'g':.6}),(8.25,'sapu',{'g':.6}),(13.0,'wus',{'d':.6,'g':.8}),(13.55,'duk',{'g':.6}),(14.8,'sapu',{'g':.7})]
for t in (17.0,18.85,20.7,22.5): S+=[(t,'balik',{}),(t+.3,'duk',{'g':.4})]
S+=[(24.2,'wus',{'d':.6,'g':.8}),(24.7,'duk',{'g':.6}),(26.8,'pop',{'g':.6}),(27.85,'klik',{'g':1.2}),(27.95,'kilau',{'g':.6}),(29.15,'balik',{}),(30.15,'sapu',{'g':.7}),(32.35,'wus',{'d':.6,'g':.8})]
S+=[(32.75+i*.07,'detak',{'g':.7,'pan':round(-.4+i*.09,2)}) for i in range(9)]+[(35.2,'sapu',{})]
S+=[(t,'pop',{'g':.8,'pan':-.5+i*.25}) for i,t in enumerate((35.75,36.65,37.3,38.0,38.75))]
S+=[(41.0,'wus',{'d':.6,'g':.8}),(41.9,'naik',{'d':1.4,'g':.7}),(43.3,'duk',{}),(43.35,'kilau',{}),(45.85,'sapu',{'g':.6}),(47.1,'balik',{}),(48.05,'pop',{}),(49.5,'wus',{'d':.6,'g':.8}),(50.35,'klik',{}),(50.55,'kilau',{'g':.7}),(52.65,'wus',{'d':.7}),(53.85,'klik',{'g':1.2}),(53.95,'kilau',{}),(54.2,'sapu',{'g':.8}),(54.7,'naik',{'d':1.0,'g':.6}),(55.7,'dum',{'g':.9}),(56.0,'riak',{'g':.7})]
v['sfx']=[{'t':round(t,3),'s':s,**o} for t,s,o in S]
json.dump(v,open('video.json','w'),indent=1)
