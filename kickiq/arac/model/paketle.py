"""python3 paketle.py <resim klasörü>: ../../g/*.webp üretir"""
import sys,os
from PIL import Image,ImageFilter,ImageChops,ImageEnhance
d=sys.argv[1];o=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../g/')
for f in os.listdir(d):
    a=Image.open(d+'/'+f)
    if f=='sahne.png':
        a=a.convert('RGB');b=a.filter(ImageFilter.GaussianBlur(1.6));k=Image.new('L',a.size);k.paste(255,(0,300,720,950));a=Image.composite(b,a,k.filter(ImageFilter.GaussianBlur(8)))
        p=a.point(lambda v:max(0,v-205)*5);
        for q,g in((14,.5),(60,.75)):a=ImageChops.screen(a,ImageEnhance.Brightness(p.filter(ImageFilter.GaussianBlur(q))).enhance(g))
        a.save(o+'sahne.webp',quality=80,method=6)
    elif f=='simge.png':a.resize((500,500),Image.LANCZOS).save(o+'simge.webp',quality=86,method=6)
    elif f!='duduk.png':a.resize((256,256),Image.LANCZOS).save(o+f[:-3]+'webp',quality=84,method=6)
