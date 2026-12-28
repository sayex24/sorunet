"""python simge-birles.py <on.png, arka.png klasörü>: Android simgeleri + magaza/ciftlik/simge-512.png"""
import sys,os
from PIL import Image,ImageFilter,ImageDraw
import numpy as np
d=sys.argv[1];K=os.path.dirname(os.path.abspath(__file__));R=K+'/../../android/app/src/main/res/';MG=K+'/../../../magaza/ciftlik/'
a=Image.open(d+'/arka.png').convert('RGBA');n=a.width;v=n*2/3
c0,c1=np.array([40,156,242]),np.array([200,240,255]);Y,X=np.mgrid[0:n,0:n];X=(X-n/2)/v;Y=(Y-n/2)/v
g=c0+(c1-c0)*np.clip((Y+.5)/.62,0,1)[...,None];r=np.hypot(X,Y-.05);t=np.arctan2(Y-.05,X)
w=(np.clip(np.sin(t*14)*3,-1,1)*.5+.5)*.24+np.clip(1-r/.6,0,1)*.5;g=g+(np.array([255,250,214])-g)*w[...,None]
s=Image.fromarray(g.clip(0,255).astype('uint8')).convert('RGBA');s.alpha_composite(a);s=s.filter(ImageFilter.GaussianBlur(v/300))
o=Image.open(d+'/on.png').convert('RGBA');gl=Image.new('RGBA',o.size,(24,50,24,0));gl.putalpha(o.split()[3].filter(ImageFilter.GaussianBlur(v/40)).point(lambda q:int(q*.45)))
on=Image.new('RGBA',o.size);on.alpha_composite(gl,(0,int(v/60)));on.alpha_composite(o);tam=s.copy();tam.alpha_composite(on)
L=Image.LANCZOS;m=round(n/6);kes=tam.crop((m,m,n-m,n-m))
s.convert('RGB').resize((432,432),L).save(R+'drawable-nodpi/simge_arka.png');on.resize((432,432),L).save(R+'drawable-nodpi/simge_on.png')
kes.convert('RGB').resize((144,144),L).save(R+'mipmap-xxhdpi/simge.png');kes.resize((512,512),L).save(MG+'simge-512.png')
# önizleme: mağaza, daire maske, küçük boy
p=Image.new('RGB',(1100,512),'white');p.paste(kes.convert('RGB').resize((512,512),L),(0,0));q=kes.convert('RGB').resize((340,340),L);k=Image.new('L',(340,340));ImageDraw.Draw(k).ellipse((0,0,339,339),fill=255);p.paste(q,(540,20),k)
for z,x in((96,900),(48,1020)):p.paste(kes.convert('RGB').resize((z,z),L),(x,60))
p.save(d+'/onizle.png')
