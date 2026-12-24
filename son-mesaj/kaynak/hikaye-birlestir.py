import numpy as np,subprocess,glob,os,sys
from PIL import Image,ImageFilter
M='/home/user/sorunet/son-mesaj/m';os.makedirs(M,exist_ok=True)
rng=np.random.default_rng(3)
def grade(a,g,v=.55,dark=1):
    h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w];d=np.hypot((x/w-.5)*1.1,(y/h-.5))*1.42
    a=a*(1-v*np.clip(d-.35,0,1)[...,None]**1.4)*dark
    n=rng.normal(0,g,(h//2+1,w//2+1));n=np.kron(n,np.ones((2,2)))[:h,:w]*.6+rng.normal(0,g*.7,(h,w))
    a=a+(n[...,None]*(1-.5*a/255))
    return np.clip(a,0,255).astype('uint8')

from concurrent.futures import ThreadPoolExecutor as T
IDS='asansor bebek otel yol metro bodrum ayna fener okul baba'.split()
G={'yolA':1.5,'yolB':1.5,'yol':1.5,'babaA':1.45,'babaB':1.45,'baba':1.45,'fenerA':1.2,'fenerB':1.3,'fener':1.2,'okulA':1.35,'okulB':1.2,'okul':1.2,'asansorA':1.7,'asansorB':1.1,'otelB':1.15,'ayna':1.0,'aynaA':1.0,'bebek':.9,'bebekA':.85,'bebekB':.8,'metro':1,'metroA':1}
def still(n):
    f=f'out/{n}.png'
    if not os.path.exists(f):return print('eksik',n)
    a=np.asarray(Image.open(f).convert('RGB').filter(ImageFilter.GaussianBlur(.6))).astype(float)
    Image.fromarray(grade(255*(a/255)**(1/G.get(n,1.1)),4,v=.45)).save(f'{M}/{n}.jpg',quality=78,optimize=True,progressive=True)
def vid(n):
    need=[f'out/{n}/{i:03d}.png' for i in range(0,49,2)];miss=[f for f in need if not os.path.exists(f)]
    if miss:return print('eksik video',n,len(miss))
    k={'yol':12,'okul':24,'baba':24}.get(n,0)
    a=np.asarray(Image.open(f'out/{n}/{k:03d}.png').convert('RGB').resize((540,960),Image.LANCZOS))/255.
    Image.fromarray(grade(255*a**(1/G.get(n,1.1)),4,v=.4)).save(f'{M}/{n}.jpg',quality=76,optimize=True)
    mode='mi_mode=blend' if n in('otel','metro','ayna','baba') else 'mi_mode=mci:mc_mode=aobmc'
    vf=f'minterpolate=fps=30:{mode},scale=540:960:flags=lanczos,eq=gamma={G.get(n,1.1)}:saturation=1.05,noise=alls=8:allf=t,vignette=PI/6'
    open(f'l_{n}.txt','w').write(''.join(f"file '{os.path.abspath(f)}'\nduration {2/15}\n" for f in need))
    for ext,c in(('mp4','-c:v libx264 -crf 28 -maxrate 1800k -bufsize 2500k -preset slow -pix_fmt yuv420p -movflags +faststart'),('webm','-c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -cpu-used 4 -pix_fmt yuv420p')):
        x=subprocess.run(f'ffmpeg -y -v error -f concat -safe 0 -i l_{n}.txt -vf "{vf}" -an {c} {M}/{n}.{ext}',shell=True,capture_output=True,text=True)
        if x.returncode:print(n,ext,x.stderr[-300:])
W=sys.argv[1:] or IDS
for n in W:still(n+'A');still(n+'B')
list(T(3).map(vid,W))
