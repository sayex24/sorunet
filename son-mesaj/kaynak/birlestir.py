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
for n in 'bina door gap icerde misafir hole dolap'.split():
    if not os.path.exists(f'out/{n}.png'):print('eksik',n);continue
    im=Image.open(f'out/{n}.png').convert('RGB').filter(ImageFilter.GaussianBlur(.7));a=np.asarray(im).astype(float)
    if n=='hole':
        a=a[200:1160] if 0 else a
        h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w];d=np.hypot(x-w/2,(y-h*.56))/ (w*.49);a=a*np.clip((1-d)*9,0,1)[...,None]
    if n=='bina':
        h=a.shape[0];y=np.linspace(0,1,h)[:,None,None];a=a*(.62+.5*np.clip(y*1.6,0,1))
    Image.fromarray(grade(a,5 if n!='bina' else 3.5,dark={'gap':.9,'door':1.3}.get(n,1))).save(f'{M}/{n}.jpg',quality=80,optimize=True,progressive=True)
for n in 'kol zincir kesinti kos'.split():
    im=Image.open(f'out/{n}/000.png').convert('RGB').resize((540,960),Image.LANCZOS);Image.fromarray(grade(255*(np.asarray(im)/255.)**(1/1.4),4,v=.4)).save(f'{M}/{n}.jpg',quality=78,optimize=True)
    fs=sorted(glob.glob(f'out/{n}/*.png'));step=1 if n=='zincir' else 2;need=[f'out/{n}/{i:03d}.png' for i in range(0,61,step)]
    if not all(map(os.path.exists,need)):print('eksik',n,len(fs));continue
    vf=('minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc,' if n in('kol','kos') else 'minterpolate=fps=30:mi_mode=blend,' if n=='kesinti' else '')+'scale=540:960:flags=lanczos,eq=gamma=1.45:saturation=1.05,noise=alls=9:allf=t,vignette=PI/6'
    if n=='kos':vf+=',fade=out:st=3.4:d=0.45:color=white'
    src=''.join(f"file '{os.path.abspath(f)}'\nduration {step/15}\n" for f in need);open('l.txt','w').write(src)
    for ext,c in(('mp4','-c:v libx264 -crf 27 -maxrate 2500k -bufsize 3000k -preset slow -pix_fmt yuv420p -movflags +faststart'),('webm','-c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 -cpu-used 3 -pix_fmt yuv420p')):
        x=subprocess.run(f'ffmpeg -y -v error -f concat -safe 0 -i l.txt -vf "{vf}" -an {c} {M}/{n}.{ext}',shell=True,capture_output=True,text=True)
        if x.returncode:print(n,ext,x.stderr[-300:])
print(subprocess.run(f'ls -la {M}',shell=True,capture_output=True,text=True).stdout)
