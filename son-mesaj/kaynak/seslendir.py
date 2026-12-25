"""Aramaları ve sesli mesajları üretir: fx.py efektleri + piper (fahrettin, fettah; veri kümeleri CC0).
Kullanım: python seslendir.py <son-mesaj klasörü>   Çıktı: m/s/*.mp3 ve sesler.js"""
import re,sys,json,os,subprocess
from fx import *
B=sys.argv[1]+'/';h=open(B+'hikayeler.js').read();L=[]
for part in h.split('\n@story ')[1:]:
    id=part.split('|')[0]
    for l in part.split('\n'):
        if l.startswith('call '):L+=[(id,'call',x) for x in l[5:].split('|')[1:-2]]
        if l.startswith('! sesli '):L.append((id,l[8],l[10:].split('|')[-1]))
for l in re.findall(r"call:\{who:'[^']*',lines:\[([^\]]*)\]",open(B+'index.html').read()):
    q=re.findall(r"'([^']*)'",l);L+=[('son','gizli' if '(fısıltı)' in q[0] else 'volkan',x) for x in q]
def make(id,who,t,slow=1,mix=.0):
    w=t.startswith('(fısıltı)') or who=='gizli';x=re.sub(r'^\([^)]*\) ','',t).replace('…',',')
    n,p,rm,cr={'asansor':('fahrettin',.97,0,1),'otel':('fettah',.92,1,0),'fener':('fahrettin',.88,1,1),'okul':('fettah',.88,1,1),'baba':('fahrettin',.93,0,1),'ayna':('fettah',1,0,0),'son':('fahrettin',.9,0,0)}.get(id,('fettah',1,0,0))
    if w:p={'bodrum':.95,'asansor':.92,'fener':.92,'ayna':1,'okul':1.2}.get(id,1.12);n='fettah'
    if id=='okul' and who=='g' and not w:p=1.32
    a=pitch(tts(x,n,slow*(1.25 if w else 1.18*max(1,p))),p)
    if w:
        v=whisper(a);a=v+mix*a*np.sqrt((v**2).mean()/(a**2).mean())
    if w or rm:a=room(a,t=.7 if rm else .4)
    return norm(phone(a,noise=.003,crackle=cr))
if __name__=='__main__':
    os.makedirs(B+'m/s',exist_ok=True);out={};k=0
    for id,who,t in L:
        if t=='…' or t in out:continue
        k+=1;f=f'{id}{k}';y=make(id,who,t);sf.write('tmp.wav',y,22050);subprocess.run(['ffmpeg','-y','-v','error','-i','tmp.wav','-c:a','libmp3lame','-b:a','56k',B+f'm/s/{f}.mp3'],check=True);out[t]=[f,round(len(y)/22050,2)]
    open(B+'sesler.js','w').write('/* kaynak/seslendir.py üretir */\nwindow.SES='+json.dumps(out,ensure_ascii=False,indent=0)+';\n');print(len(out),'ses',round(sum(v[1] for v in out.values())),'sn')
