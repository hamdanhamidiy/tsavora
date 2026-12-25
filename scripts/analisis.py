"""Kenali video mentah. python3 analisis.py mentah.mp4 -> out/analisis.jpg (cuplikan berlabel waktu), info teknis, potongan kamera, bagian hening."""
import sys,subprocess as sp,json,re,os
f=sys.argv[1];os.makedirs('out',exist_ok=True)
j=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',f],capture_output=True,text=True).stdout)
D=float(j['format']['duration'])
for s in j['streams']:
    if s['codec_type']=='video':print(f"video {s['width']}x{s['height']} {eval(s['avg_frame_rate']):.3f} fps {s['codec_name']} {s.get('pix_fmt')} rotasi {[x.get('rotation') for x in s.get('side_data_list',[])]}  {D:.2f} dtk")
    if s['codec_type']=='video' and abs(eval(s['avg_frame_rate'])/eval(s['r_frame_rate'])-1)>.002:print('  frame rate tidak tetap (rekaman HP): footage.py merapikannya otomatis')
    if s['codec_type']=='audio':print(f"audio {s['sample_rate']} Hz {s['channels']} kanal")
if any(s['codec_type']=='video' for s in j['streams']):
    import numpy as np
    W=96;v=next(s for s in j['streams'] if s['codec_type']=='video');fps=eval(v['avg_frame_rate']);a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-an','-vf',f'scale={W}:54:flags=area,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,54,W).astype('f4')
    d=np.abs(np.diff(a,axis=0)).mean((1,2))/(a.mean()/60+.5);c=[i+1 for i in range(len(d)) if d[i]>5 and d[i]>5*np.median(d[max(0,i-12):i+13])]
    print('pergantian kamera:',' '.join(f'{i/fps:.2f}' for i in c) or 'tidak ada')
    n=min(60,max(12,int(D/1.5)));st=D/n
    font=next((p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/System/Library/Fonts/Helvetica.ttc') if os.path.exists(p)),None)
    lab=f",drawtext=fontfile={font}:text='%{{pts\\:flt}}':fontsize=20:fontcolor=yellow:box=1:boxcolor=black@.6:x=6:y=6" if font else ''
    sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf',f'fps=1/{st:.4f}:round=down,scale=300:-2{lab},tile=8x{-(-n//8)}','-frames:v','1','-q:v','3','out/analisis.jpg'],check=True);print('cuplikan -> out/analisis.jpg')
if any(s['codec_type']=='audio' for s in j['streams']):
    r=sp.run(['ffmpeg','-hide_banner','-i',f,'-vn','-af','silencedetect=n=-38dB:d=0.45,ebur128','-f','null','-'],capture_output=True,text=True).stderr
    a=re.findall(r'silence_start: ([\d.]+)',r);b=re.findall(r'silence_end: ([\d.]+)',r);print('hening:',' '.join(f'{float(x):.1f}-{float(y):.1f}' for x,y in zip(a,b)) or 'tidak ada')
    print('kenyaringan:',re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1],'LUFS')
