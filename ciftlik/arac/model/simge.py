"""Uygulama simgesi: python simge.py <klasör> [on|arka|urun] -> u_*.png (ekinler), on.png (hasır şapkalı inek yüzü, saydam) ve arka.png (ahır, tepeler). Kareler 108 birimliktir, ortadaki 72 birim görünür (Android uyarlanabilir simge)
Burada x sağ, +y izleyiciye doğru, z yukarı."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nesne;from nesne import *
def per(yol,goz_,hedef,mm,n):
    s=bpy.context.scene;c=bpy.data.cameras.new('k');c.lens=mm;c.sensor_width=36;o=kos(bpy.data.objects.new('k',c));p=Vector((goz_[0],-goz_[1],goz_[2]));h=Vector((hedef[0],-hedef[1],hedef[2]));o.location=p;o.rotation_euler=(h-p).to_track_quat('-Z','Y').to_euler();s.camera=o;s.render.resolution_x=s.render.resolution_y=n;s.render.filepath=yol;bpy.ops.render.render(write_still=True)
def yama(O,B,P,m,k=1.012,halka=10):
    """(x,z) çokgenini elipsoidin ön yüzüne yapıştırır; ortası hafif kabarık"""
    cx=sum(p[0] for p in P)/len(P);cz=sum(p[1] for p in P)/len(P);V=[(cx,cz,1)];n=len(P)
    for j in range(1,halka+1):t=j/halka;V+=[(cx+(x-cx)*t,cz+(z-cz)*t,1-t**6) for x,z in P]
    W=[]
    for x,z,q in V:
        u=(x-O[0])/B[0];w=(z-O[2])/B[2];r=math.sqrt(max(0,1-u*u-w*w));a=.985+(k-.985)*q;W.append((O[0]+u*B[0]*a,O[1]+r*B[1]*a,O[2]+w*B[2]*a))
    F=[(0,1+i,1+(i+1)%n) for i in range(n)]+[(1+j*n+i,1+(j+1)*n+i,1+(j+1)*n+(i+1)%n,1+j*n+(i+1)%n) for j in range(halka-1) for i in range(n)]
    return ag(W,F,m,duz=True)
def elips(cx,cz,a,b,n=48,d=0,dal=0):
    c,s=math.cos(d),math.sin(d);R=[]
    for i in range(n):
        t=i/n*TAU;r=1+dal*math.sin(3*t+.6)+dal*.6*math.sin(2*t);x,z=math.cos(t)*a*r,math.sin(t)*b*r;R.append((cx+x*c-z*s,cz+x*s+z*c))
    return R
def boru(N,m,n=20):
    """[(x,y,z,r)] noktalarından yumuşak boru"""
    for a,b in zip(N,N[1:]):
        for t in range(6):
            q=[a[i]+(b[i]-a[i])*t/6 for i in range(4)];kure(*q[:3],q[3],q[3],q[3],m,n)
    kure(*N[-1][:3],*[N[-1][3]]*3,m,n)
def sec(es,f):
    """f içinde kurulanları döndürüp taşır"""
    once=set(o.name for o in bpy.context.scene.objects);f();bpy.context.view_layer.update()
    for o in bpy.context.scene.objects:
        if o.name not in once:o.matrix_world=es@o.matrix_world
def isiklar(on):
    s=bpy.context.scene
    for o in list(s.objects):
        if o.type=='LIGHT':bpy.data.objects.remove(o)
    def l(tip,yer,g,r,boy=0):
        d=bpy.data.lights.new('l',tip);d.energy=g;d.color=r;o=kos(bpy.data.objects.new('l',d));v=Vector((yer[0],-yer[1],yer[2]));o.location=v
        if tip=='AREA':d.size=boy
        else:d.angle=.35
        o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    w=s.world.node_tree.nodes['Background'].inputs
    if on:w[0].default_value=(.75,.84,1,1);w[1].default_value=.55;l('AREA',(-3.2,4.6,4.6),430,(1,.93,.8),2.4);l('AREA',(4.5,3,.5),70,(1,.75,.7),3);l('AREA',(2.6,-3.6,3.6),520,(1,.86,.55),2);l('AREA',(-3.4,-3,2),260,(.7,.88,1),2)
    else:w[1].default_value=.8;l('SUN',(-3,4,5),3.6,(1,.9,.7))
def erik(x,y,z,r,yap=1):
    m=mat('#7a35c8',.22,'gurultu','#a04ae0',3,.0);kure(x,y,z,r,r,r*1.06,m,32);cubuk((x,y,z+r),(x+r*.15,y+.02,z+r*1.5),r*.09,mat('#7a5230',.6))
def yaprak(x,y,z,s,a):
    m=mat('#6fcf3a',.4);d=Matrix.Rotation(a,3,'Y');V=[];F=[];n=9
    for i in range(n):
        t=i/(n-1);w=math.sin(t**.8*math.pi)*.34
        for q in(-1,0,1):v=d@Vector((q*w,.12*math.sin(t*math.pi)-.0*abs(q)+(.06 if q==0 else 0)*-1,t));V.append((x+v.x*s,y+v.y*s,z+v.z*s))
    for i in range(n-1):
        for q in(0,1):k=i*3+q;F.append((k,k+1,k+4,k+3))
    o=ag(V,F,m,duz=True);e=o.modifiers.new('k','SOLIDIFY');e.thickness=.02;o.modifiers.new('s','SUBSURF').render_levels=2
def sapka():
    has=mat('#f8c95a',.7,'gurultu','#e8ac3c',9,.5);n=96
    # tepe ve kenar: halka halka örgü
    pr=[];
    for j in range(60):
        t=j/59
        if t<.42:a=t/.42;r=.62*math.sin(a*math.pi/2)**.8;h=.50+.0*a-.10*(1-math.cos(a*math.pi/2)) if a<1 else .4
        elif t<.62:a=(t-.42)/.2;r=.62+.06*a;h=.40-.42*a
        else:a=(t-.62)/.38;r=.68+.62*a;h=-.02-.10*math.sin(a*math.pi*.5)+.10*a*a
        pr.append((r,h,t))
    V=[];F=[]
    for r,h,t in pr:
        for i in range(n):
            u=i/n*TAU;d=.012*math.cos(t*59*math.pi)+.006*math.sin(i*TAU/4);k=max(0,(r-.68)/.62);V.append((math.cos(u)*(r+d),math.sin(u)*(r+d)*.95,h+d+k*(.16*math.cos(2*u)+.03*math.sin(5*u))))
    m=len(pr);F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(m-1) for i in range(n)]+[tuple(range(n))]
    o=ag(V,F,has,duz=True);e=o.modifiers.new('k','SOLIDIFY');e.thickness=.05
    cevir([(.66,.25),(.72,.235),(.755,.14),(.765,.02),(.74,-.03),(.6,-.05)],mat('#ef4a6a',.45),n=64)
def on():
    sifir();isiklar(1);bpy.context.scene.cycles.samples=int(os.environ.get('ORNEK','96'))
    b=mat('#fff8ee',.5,ss=.1);ky=mat('#a8623a',.5);pe=mat('#ffa9ae',.42,ss=.1);boy=mat('#ffe3a4',.35)
    O,B=(0,0,.12),(1.0,.86,.93);kure(*O,*B,b,180)
    kure(0,-.35,-1.15,.98,.6,.72,b,48)                      # omuz
    kure(0,-.35,-2.1,1.25,.7,1.0,b,48)
    yama(O,B,elips(.47,.36,.40,.50,60,-.25,.07),ky,1.012)
    # kulaklar
    for s in(-1,1):
        def ku(s=s):kure(0,0,0,.50,.15,.27,ky if s>0 else b,36);kure(s*.03,.09,-.01,.36,.10,.17,pe,30)
        sec(Matrix.Translation((s*1.22,.05,.30))@Matrix.Rotation(s*.28,4,'Y')@Matrix.Rotation(-s*.25,4,'Z'),ku)
    # burun, ağız
    MO,MB=(0,.50,-.36),(.80,.55,.47)
    kure(*MO,*MB,pe,180)
    # gülen açık ağız: üstü hafif çukur, altı dolgun
    ag_=[];
    for i in range(33):t=i/32;x=-.43+.86*t;ag_.append((x,-.40-.075*(1-(x/.43)**2)))
    for i in range(1,32):a=i/32*math.pi;ag_.append((.43*math.cos(a),-.40-.315*math.sin(a)**.8))
    yama(MO,MB,ag_,mat('#7a1a34',.5),1.008,14)
    yama(MO,MB,elips(0,-.625,.25,.082,40),mat('#ff6480',.3,ss=.1),1.035)
    for s in(-1,1):
        yama(MO,MB,elips(s*.27,-.17,.07,.092,32,s*.35),mat('#d9626f',.5),1.006)
        yama(O,B,elips(s*.80,-.10,.13,.10,32),mat('#ff8f9d',.6),1.01)
    # gözler
    for s in(-1,1):
        E,R=(s*.40,.70,.33),(.25,.17,.315);kure(*E,*R,mat('#2b1512',.06),120)
        yama(E,R,elips(E[0],E[2]-.13,.155,.115,40),mat('#a4542a',.1,isik=.25),1.01)
        yama(E,R,elips(E[0]-.075,E[2]+.125,.072,.085,32),mat('#ffffff',.2,isik=1.6),1.05);yama(E,R,elips(E[0]+.085,E[2]-.10,.042,.048,24),mat('#ffffff',.2,isik=1.3),1.05)
        for k in range(2):  # kirpik
            a=(.75,.35)[k];p=(E[0]+s*math.cos(a)*.22,.72-.03*(1-k),E[2]+math.sin(a)*.285);cubuk(p,(p[0]+s*.12,p[1]+.02,p[2]+.05+.05*(1-k)),.026,mat('#2b1512',.3),.008,10)
    # perçem
    for x,a in((-.16,-.5),(0,-.05),(.15,.45)):boru([(x,.62,.70,.12),(x*.8,.79,.63,.085),(x*.8+a*.06,.86,.55,.035)],b,18)
    # boynuz + şapka
    for s in(-1,1):boru([(s*.66,-.05,.80,.15),(s*.86,-.02,.98,.125),(s*.93,.02,1.17,.085),(s*.90,.04,1.30,.045)],boy,20)
    def sp():
        sapka()
        for x,z,r in((-.17,.10,.155),(.14,.06,.17)):erik(x,.72,z,r)
        yaprak(-.02,.74,.2,.36,-.9);yaprak(0,.72,.2,.38,.75);yaprak(-.02,.70,.2,.34,-.1)
        for i in range(5):a=i/5*TAU+.3;kure(.46+math.cos(a)*.075,.68,.10+math.sin(a)*.075,.062,.04,.062,mat('#ffffff',.5),16)
        kure(.46,.71,.10,.05,.04,.05,mat('#ffc629',.5),16)
    sec(Matrix.Translation((.0,.10,.98))@Matrix.Rotation(.13,4,'Y')@Matrix.Rotation(.10,4,'X')@Matrix.Scale(.98,4),sp)
    # fular
    f=mat('#3f8ff0',.55);kure(0,-.10,-1.0,.98,.72,.20,f,64);kure(0,.52,-1.12,.20,.16,.17,f,32)
    for q in(-1,1):kure(q*.27,.50,-1.22,.24,.10,.13,f,32,('Y',q*.5))
    per(sys.argv[1]+'/on.png',(0,8.2,.75),(0,0,.33),57.3,int(os.environ.get('BOY','1024')))
def arka():
    sifir();isiklar(0);g=G()
    kure(0,-6,-9.0,16,9,9.0,mat('#8fdc4a',.9,'gurultu','#74c83a',.8,.2),96);kure(-10,-20,-6.6,15,8,7.6,mat('#74cc48',.9),80);kure(9,-21,-6.6,15,8,8.0,mat('#66c04a',.9),80)
    def koy(f,x,y,s,a=0,z=0):sec(Matrix.Translation((x,-y,z))@Matrix.Rotation(a,4,'Z')@Matrix.Scale(s,4),lambda:f(g))
    koy(ambar,2.0,-8.2,2.25,-.95,-.1)
    koy(lambda g:(degirmen(g),degirmen_kol(g,1)),-5.25,-9.2,2.0,-.35,.0)
    koy(agac,-7.6,-7.4,1.9);koy(agac4,6.6,-8.6,2.2);koy(agac3,-1.2,-12.5,2.0)
    per(sys.argv[1]+'/arka.png',(0,8.2,1.5),(0,-7,1.55),38.7,int(os.environ.get('BOY','1024')))
URUN=('kabak','misir','domates','aycicek','cilek','bugday')
def urun():
    for a in URUN:
        f,w,h,ax,ay,S,gl=nesne.L['i_'+a];sifir();f(G());bpy.context.scene.view_settings.exposure=-.05;kamera(w,h,ax,ay,6,f'{sys.argv[1]}/u_{a}.png')
for k in sys.argv[2:] or('on','arka','urun'):{'on':on,'arka':arka,'urun':urun}[k]()
