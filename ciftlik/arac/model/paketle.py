"""Render edilen PNG'leri kırpar, sayfalara dizer: python paketle.py <png klasörü> <oyun klasörü> -> g/sayfaN.webp, g/zemin_*.webp, resimler.js"""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
import numpy as np,nesne
d,o=sys.argv[1:3];os.makedirs(o+'/g',exist_ok=True);B=2048;P=[];z={}
for a,(f,w,h,ax,ay,S,gl) in nesne.L.items():
    im=Image.open(f'{d}/{a}.png').convert('RGBA')
    if a[:2]=='z_':im.convert('RGB').save(f'{o}/g/zemin_{a[2:]}.webp',quality=82,method=6);z[a[2:]]=[w,h];continue
    q=np.array(im).astype(float)
    if gl:# gölge yakalayıcının belli belirsiz tül kısmını temizle
        ko=q[...,:3].max(-1)<40;A=q[...,3];q[...,3]=np.where(ko,np.clip((A-14)*255/241,0,255),A)
    im=Image.fromarray(q.astype('uint8'));b=Image.fromarray((q[...,3]>5).astype('uint8')*255).getbbox();im=im.crop(b);P.append([a,im,round(ax-b[0]/S,2),round(ay-b[1]/S,2),S])
P.sort(key=lambda p:-p[1].height);S_=[];K={}
for a,im,ax,ay,S in P:
    w,h=im.width+4,im.height+4
    for i,s in enumerate(S_):
        for r in s['r']:
            if r[2]>=h and r[1]+w<=B:x,y=r[1],r[0];r[1]+=w;break
        else:
            if s['y']+h<=B:x,y=0,s['y'];s['r'].append([y,w,h]);s['y']+=h
            else:continue
        break
    else:i=len(S_);S_.append({'im':Image.new('RGBA',(B,B)),'y':h,'r':[[0,w,h]]});s=S_[i];x=y=0
    s['im'].paste(im,(x+2,y+2));K[a]=[i,x+2,y+2,im.width,im.height,ax,ay,S]
for i,s in enumerate(S_):s['im'].crop((0,0,B,s['y'])).save(f'{o}/g/sayfa{i}.webp',quality=86,method=6,alpha_quality=92)
open(o+'/resimler.js','w').write('/* arac/model/paketle.py üretir: ad -> [sayfa,x,y,en,boy,çapaX,çapaY,ölçek] */\nconst Resimler='+json.dumps(dict(sayfa=len(S_),kare=K,zemin=z),separators=(',',':'))+';\n')
print(len(S_),'sayfa',[s['y'] for s in S_],sum(os.path.getsize(f'{o}/g/{f}') for f in os.listdir(o+'/g'))//1024,'KB')
