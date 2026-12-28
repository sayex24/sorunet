"""Plum Hollow nesneleri. Her işlev nesneyi (0,0)-(en,boy) karelerine kurar. Kullanım: python nesne.py <çıktı klasörü> ad ad ..."""
import sys,time,json;sys.path.insert(0,__file__.rsplit('/',1)[0] if '/' in __file__ else '.')
from ortak import *
def G():
    """ortak gereçler"""
    class g:pass
    g.siva=mat('#fff1d2',.9,'gurultu','#f3dcae',5,.2);g.tas=mat('#cfc3b4',.9,'gurultu','#b3a598',5,.5,ada=.12);g.kir=mat('#f0603f',.6,'gurultu','#dd4a30',6,.2,ada=.12);g.tah=mat('#c98a4e',.72,'tahta','#a96c36',5,.45,ada=.14);g.koyu=mat('#94603a',.75,'tahta','#744726',5,.45,ada=.12);g.bey=mat('#fffaf0',.5,'tahta','#f0e4d0',5,.2);g.cam=mat('#7fd0ee',.12);g.kapi=mat('#35b3a4',.5,'tahta','#23968a',5,.3)
    g.yes=mat('#8ccb3f',.55,ada=.35);g.cali=mat('#7cc142',.6,ada=.35);g.top=mat('#a2673f',.95,'gurultu','#80492a',7,.7);g.met=mat('#9aa0a4',.35,metal=.85);g.sar=mat('#ffc93a',.6,ada=.2);g.kum=mat('#f0d9a8',.95,'gurultu','#e2c48a',5,.4)
    return g
def pen(g,x,y,z,yz,w=.3,h=.38,cic=1,dog=None):
    dog=dog or g.bey;par=mat('#ffffff',.3,isik=.35);w*=1.12
    if yz=='y':
        kutu(x-.06,y,z-.06,w+.12,.06,h+.12,dog,.025);kutu(x,y+.05,z,w,.015,h,g.cam,0);kutu(x+w/2-.018,y+.055,z,.036,.025,h,dog,.008);kutu(x,y+.055,z+h/2-.018,w,.025,.036,dog,.008);kutu(x+.03,y+.066,z+h*.62,w*.2,.004,h*.24,par,.01)
        if cic:
            kutu(x-.08,y+.03,z-.17,w+.16,.17,.13,g.tah,.03);yapraklar([(x+w*(i+.5)/3,y+.13,z-.02,.085) for i in range(3)],110,.075,g.cali,7);R=random.Random(int(x*99));cicekler([(x+(i+.5)*w/5,y+.17+R.random()*.05,z+.05+(i%2)*.05) for i in range(5)],mat(['#ff6f91','#ffb03a','#ff8fd0'][cic%3],.5,ada=.1),.06)
    else:kutu(x,y-.06,z-.06,.06,w+.12,h+.12,dog,.025);kutu(x+.05,y,z,.015,w,h,g.cam,0);kutu(x+.055,y+w/2-.018,z,.025,.036,h,dog,.008);kutu(x+.055,y,z+h/2-.018,.025,w,.036,dog,.008);kutu(x+.066,y+w*.68,z+h*.62,.004,w*.2,h*.24,par,.01)
def kapi(g,x,y,w=.34,h=.66,m=None,z=.1):
    m=m or g.kapi;kutu(x-.06,y,z,w+.12,.06,h*.8,g.bey,.02);silindir(x+w/2,y,z+h*.78,w/2+.06,.06,g.bey,eksen='Y',n=28,pah=.015);kutu(x,y+.05,z,w,.035,h*.78,m,.01);silindir(x+w/2,y+.05,z+h*.77,w/2,.035,m,eksen='Y',n=28);kure(x+w-.07,y+.1,z+h*.42,.03,.03,.03,g.sar,12);kutu(x-.14,y+.07,0,w+.28,.24,.09,g.tas,.035)
    for q in(1,-1):kure(x+w/2+q*.035,y+.085,z+h*.82,.045,.012,.045,g.cam,12)
    kure(x+w/2,y+.085,z+h*.775,.05,.012,.05,g.cam,12)
def kap(g,x,y,z,r,h,m=None):silindir(x,y,z,r,h,m or g.tah,r*1.08)
def calilar(g,L):
    for a,b,r in L:
        T=[(a,b,r*.9,r),(a+r*.75,b-.05,r*.7,r*.75)];[kure(*t[:3],t[3]*.88,t[3]*.88,t[3]*.85,mat('#5fae34',.8),16) for t in T];yapraklar(T,int(900*r),.115,g.cali,int(a*97),.3,.9)
def ev(g):
    kutu(.18,.13,0,2.44,1.64,.1,g.tas,.03);govde(.3,.25,.1,2.15,1.4,.95,.85,g.siva);besik(.3,.25,1.05,2.15,1.4,.85,g.kir,kenar=g.bey);pen(g,.52,1.65,.5,'y');pen(g,1.88,1.65,.5,'y',cic=2);pen(g,2.45,.8,.5,'x');kapi(g,1.17,1.65);kutu(.78,.62,1.4,.24,.24,.85,mat('#f08a6a',.85,'tugla','#e07454',6),.01);kutu(.75,.59,2.22,.3,.3,.07,g.tas);calilar(g,[(.25,1.86,.16),(2.62,1.82,.17),(2.72,1.4,.13)])
    tombul(1.4,-.95+1.9,2.6,1.9)
def ambar(g):
    k=mat('#e8473a',.7,'tahta','#d0362c',5,.45,ada=.16);kutu(.1,.1,0,1.75,1.75,.08,g.tas,.03);govde(.2,.2,.08,1.5,1.5,1.0,.85,k,1);besik(.2,.2,1.08,1.5,1.5,.85,mat('#a8806a',.8,'gurultu','#8f6853',12,.4,ada=.18),e=.13,kenar=g.bey)
    x=1.73;kutu(x,.5,.08,.03,.9,.8,g.bey);
    for y in(.54,.97):
        kutu(x+.02,y,.1,.03,.39,.74,mat('#f2604f',.7,'tahta','#dd4a3c',5,.45,ada=.1));cubuk((x+.06,y+.02,.12),(x+.06,y+.37,.82),.026,g.bey);cubuk((x+.06,y+.37,.12),(x+.06,y+.02,.82),.026,g.bey);kutu(x+.03,y,.1,.03,.39,.05,g.bey);kutu(x+.03,y,.79,.03,.39,.05,g.bey)
    kutu(x,.8,1.2,.03,.3,.32,g.bey);kutu(x+.02,.84,1.24,.02,.22,.24,mat('#2a1a12',.9));pen(g,.5,1.72,.5,'y',cic=0);pen(g,1.12,1.72,.5,'y',cic=0);saman_(g,.18,1.86,0,.5)
    tombul(.95,.95,1.7,1.9)
def saman_(g,x,y,z,s=1,ek=0):
    m=mat('#ffd566',.9,'gurultu','#eeb83e',22,.9);c=mat('#e8c668',.8,ada=.3);R=random.Random(int(x*50+z*9));w,d,h=.68*s,.5*s,.38*s;kutu(x,y-d,z,w,d,h,m,.05*s);P=[];
    for i in range(int(420*s)):
        t=R.random();P.append((x+R.random()*w,y,z+R.random()*h) if t<.4 else (x+w,y-R.random()*d,z+R.random()*h) if t<.65 else (x+R.random()*w,y-R.random()*d,z+h))
    coklu(([(-.5,-.03,0),(.5,-.03,0),(.5,.03,.03),(-.5,.03,.03)],[(0,1,2,3)]),[(*p,yon((.4,.5,.6),R,.9),.12*s) for p in P],c)
    for q in(.25,.75):kutu(x+w*q-.012,y-d-.008,z-.002,.024,d+.016,h+.01,mat('#8a5a2a',.8),.003)
def saman(g):saman_(g,.14,.86,0,1);saman_(g,.2,.6,0,.9);saman_(g,.2,.76,.38,.85)
def pano(g):
    for a in(.3,1.62):kutu(a,.5,0,.1,.1,1.24,g.koyu,.015)
    kutu(.18,.55,.45,1.66,.06,.78,g.koyu);kutu(.25,.6,.51,1.52,.025,.66,mat('#c99a63',.95,'gurultu','#ab7c48',22,.5));R=random.Random(4);K=mat('#f5eedd',.9,'gurultu','#e6dcc4',5,.1);I=mat('#9a8d78',.9)
    for i,(a,z,c) in enumerate([(.34,.62,'#c0392b'),(.72,.68,'#2f78a8'),(1.08,.6,'#e0a92c'),(1.42,.7,'#3f8a4a')]):
        q=R.uniform(-.09,.09);M=((a+.13,.63,z+.18),'Y',q);kutu(a,.625,z,.27,.008,.36,K,0,dn=M);kure(a+.135,.645,z+.33,.024,.024,.024,mat(c,.3),12)
        for j in range(4):kutu(a+.04,.634,z+.24-j*.055,.19-.05*(j==3),.004,.014,I,0,dn=M)
    besik(.12,.36,1.22,1.76,.44,.22,mat('#4cc4b4',.75,'gurultu','#34a698',12,.3,ada=.18),e=.08,b=.1)
    tombul(1,.6,1.9,1.4)
def urun(g,ad,x,y,z,s,R):
    c={'elma':'#ff4a48','portakal':'#ff9a30','misir':'#ffd23a','domates':'#ff4a36','yesil':'#7cd048','mor':'#a868d8'}[ad];kure(x,y,z,s,s,s*.94,mat(c,.35,ada=.12),14)
def kasa(g,x,y,z,w,d,h,ad,s=.055,tohum=1):
    s*=1.45
    R=random.Random(tohum);t=.02
    for q in(0,.5):
        for a in((x,y+d-t,w,t),(x,y,w,t),(x,y,t,d),(x+w-t,y,t,d)):kutu(a[0],a[1],z+q*h+.01,a[2],a[3],h*.42,g.tah,.005)
    kutu(x+t,y+t,z,w-2*t,d-2*t,h*.6,g.koyu,0);n,m=int((w-2*t)/(s*1.8)),int((d-2*t)/(s*1.8))
    for i in range(n):
        for j in range(m):urun(g,ad,x+t+(i+.5)*(w-2*t)/n+R.uniform(-.01,.01),y+t+(j+.5)*(d-2*t)/m,z+h*.75+R.uniform(-.01,.02),s,R)
    for _ in range(3):urun(g,ad,x+R.uniform(.3,.7)*w,y+R.uniform(.3,.7)*d,z+h*.75+s*1.35,s,R)
def tezgah(g):
    n=12
    for i in range(n):kutu(.15+i*1.7/n+.004,.76,0,1.7/n-.008,.03,.46,g.tah,.006)
    for i in range(4):kutu(1.83,.3+i*.12,0,.03,.112,.46,g.tah,.006)
    kutu(.1,.28,.46,1.8,.54,.05,g.koyu,.01)
    for i,a in enumerate(['elma','portakal','misir']):kasa(g,.2+i*.56,.4,.51,.48,.38,.14,a,.05,i)
    for a in(.14,1.8):
        for b in(.24,.76):kutu(a,b,0,.06,.06,1.55-(b-.24)*.55,g.koyu,.01)
    R=random.Random(1);w=1.92/10
    for i in range(10):
        m=mat('#4cc48a',.85,'gurultu','#38b077',9,.15) if i%2==0 else mat('#fffaf0',.85,'gurultu','#f6ead4',9,.15);V=[];F=[];S=[(.14,1.66),(.34,1.6),(.6,1.47),(.84,1.34),(1.0,1.26),(1.02,1.13)]
        for k,(b,z) in enumerate(S):
            for q in range(5):
                u=q/4;V.append((.04+i*w+u*w,b,z+(-.03*math.sin(u*math.pi) if 0<k<5 else 0)-(math.sin(u*math.pi)*.07 if k==5 else 0)))
        for k in range(5):
            for q in range(4):F.append((k*5+q,k*5+q+1,k*5+q+6,k*5+q+5))
        o=ag(V,F,m,duz=True);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.015
    tombul(1,.6,1.9,1.6,.08,.03,.03)
def degirmen(g):
    x,y=1,1;silindir(x,y,0,.84,.1,g.tas,.82,n=40);silindir(x,y,.1,.66,.32,mat('#ddd2c6',.9,'tugla','#c8bab0',4),.63,n=40);silindir(x,y,.42,.62,1.35,g.siva,.45,n=40)
    for z in(.42,1.74):silindir(x,y,z,.64 if z<1 else .48,.05,g.koyu,.64 if z<1 else .5,n=40)
    m=mat('#5aaeea',.7,'gurultu','#3f95d6',12,.3,ada=.18);n=14
    for i in range(n):
        a,b=i/n*TAU,(i+1)/n*TAU;P=lambda t,r,z:(x+math.cos(t)*r,y+math.sin(t)*r,z);yuzey(P(a,.58,1.74),P(b,.58,1.74),P(b,.05,2.4),P(a,.05,2.4),m,.13,ns=6,tohum=i)
    kure(x,y,2.42,.05,.05,.07,g.sar);kapi(g,.8,1.6,.32,.62);
    for t,z in((.35,.9),(1.95,1.25)):
        a=t;c=Vector((math.cos(a),math.sin(a)));r=.56 if z<1 else .53;q=(x+c.x*r,y+c.y*r);silindir(q[0]-c.x*.05,q[1]-c.y*.05,z,.001,.001,g.bey);kure(q[0],q[1],z,.12,.12,.17,g.bey);kure(q[0]+c.x*.03,q[1]+c.y*.03,z,.1,.1,.145,g.cam)
    cuval=mat('#d9c49a',.95,'gurultu','#bda478',25,.4)
    for a,b,s in((1.62,1.5,.17),(1.42,1.74,.15)):kure(a,b,s*.95,s,s*.85,s*1.05,cuval);silindir(a,b,s*1.7,s*.35,s*.35,cuval,s*.55)
    tombul(1,1,1.8,2.4,.08,.08,0)
def degirmen_kol(g,k):
    hx,hy,hz=1,1.72,1.72;M=lambda v,a:tuple(Matrix.Rotation(a,3,'Y')@Vector(v));bez=mat('#f0e6cf',.9,'gurultu','#dccfae',6,.2);cubuk((hx,1.4,hz),(hx,1.8,hz),.05,g.koyu)
    for i in range(4):
        a=k/8*TAU/4+i*TAU/4+.35;t=lambda v:tuple(Vector(M(v,a))+Vector((hx,hy,hz)));cubuk(t((0,0,0)),t((0,0,1.12)),.026,g.koyu,.018);cubuk(t((.2,.02,.25)),t((.2,.02,1.08)),.012,g.tah)
        for j in range(8):cubuk(t((-.015,.02,.27+j*.115)),t((.21,.02,.27+j*.115)),.009,g.tah)
        o=ag([t((.02,.0,.28)),t((.19,.03,.28)),t((.19,.03,1.05)),t((.02,0,1.05))],[(0,1,2,3)],bez);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.01
    kure(hx,1.8,hz,.085,.07,.085,mat('#a83226',.5))
    tombul(1,1,1.8,2.4,.08,.08,0)
def temelt(g):kutu(.06,.06,0,1.86,1.86,.07,g.kum,.04)
def firin(g):
    temelt(g);t=mat('#f2a878',.9,'tugla','#e89262',4.5);govde(.2,.2,.07,1.5,1.3,.82,.68,t);besik(.2,.2,.89,1.5,1.3,.68,mat('#c4774a',.8,'gurultu','#a96038',12,.35,ada=.18),e=.12,kenar=g.bey);kapi(g,.32,1.5,.32,.6,mat('#c07a48',.6,'tahta','#a66234',5,.3),.07);pen(g,1.7,.6,.42,'x',.34,.34)
    kutu(.44,.42,1.1,.3,.3,.92,t,.01);kutu(.4,.38,2,.38,.38,.07,g.tas)
    kure(1.32,1.55,.2,.36,.26,.5,t,28);kutu(.98,1.52,.07,.68,.32,.14,g.tas,.02);kure(1.32,1.73,.36,.17,.12,.2,mat('#1c0f08',1));kure(1.32,1.76,.3,.12,.1,.12,mat('#ff7a1c',1,isik=5))
    for i in range(3):kure(1.12+i*.2,1.82,.26,.085,.055,.05,mat('#c98438',.7,'gurultu','#9a5a20',12,.3))
    tombul(.95,.85,1.7,1.6)
def mandira(g):
    temelt(g);w=mat('#eef1ee',.65,'tahta','#d3dad8',5,.3,ada=.05);govde(.2,.2,.07,1.5,1.3,.82,.68,w,1);besik(.2,.2,.89,1.5,1.3,.68,mat('#5cb8f0',.7,'gurultu','#42a0dc',12,.3,ada=.17),e=.12,kenar=g.bey);kapi(g,.32,1.52,.32,.6,mat('#5cb8f0',.5,'tahta','#42a0dc',5,.3),.07);pen(g,1.05,1.52,.42,'y',.36,.34,2);pen(g,1.72,.6,.42,'x',.34,.34)
    for a,b in((1.2,1.82),(1.44,1.84)):silindir(a,b,.07,.1,.24,g.met,n=24);silindir(a,b,.31,.1,.08,g.met,.06);silindir(a,b,.39,.065,.06,g.met)
    pey=mat('#e9b93a',.55,'gurultu','#d7a02a',6,.1);silindir(.92,1.8,.07,.13,.1,pey,n=30);silindir(.93,1.79,.17,.11,.09,pey,n=30)
    tombul(.95,.85,1.7,1.6)
def mutfak(g):
    temelt(g);govde(.2,.2,.07,1.5,1.3,.82,.68,mat('#ffe2e4',.9,'gurultu','#f8cdd2',8,.2));besik(.2,.2,.89,1.5,1.3,.68,mat('#c778d8',.7,'gurultu','#ae5fc2',12,.3,ada=.18),e=.12,kenar=g.bey);kapi(g,.32,1.5,.32,.6,mat('#ff6f91',.5,'tahta','#ee5a7e',5,.3),.07);pen(g,.98,1.5,.42,'y',.34,.34,1);pen(g,1.7,.6,.42,'x',.34,.34);kutu(.44,.42,1.1,.26,.26,.8,mat('#f08a6a',.85,'tugla','#e07454',6),.01);kutu(.41,.39,1.88,.32,.32,.06,g.tas)
    bak=mat('#b8693a',.3,metal=.9);
    for i in range(5):cubuk((1.42+math.cos(i*1.25)*.17,1.74+math.sin(i*1.25)*.13,.09),(1.42-math.cos(i*1.25)*.1,1.74-math.sin(i*1.25)*.1,.14),.03,g.koyu)
    silindir(1.42,1.74,.14,.15,.24,bak,.2,n=32);silindir(1.42,1.74,.375,.185,.012,mat('#8f1230',.15),n=32);R=random.Random(2);[kure(1.42+R.uniform(-.11,.11),1.74+R.uniform(-.1,.1),.39,.03,.03,.025,mat('#b01c38',.2),10) for _ in range(9)]
    tombul(.95,.85,1.7,1.6)
def dokuma(g):
    temelt(g);govde(.2,.2,.07,1.5,1.3,.84,.68,g.siva);
    for a in(.2,.68,1.16,1.64):kutu(a,1.5,.07,.06,.025,.84,g.koyu,.006)
    for z in(.07,.5,.85):kutu(.2,1.5,z,1.5,.03,.06,g.koyu,.006);kutu(1.7,.2,z,.03,1.3,.06,g.koyu,.006)
    for b in(.2,.82,1.44):kutu(1.7,b,.07,.025,.06,.84+(.6 if b==.82 else 0),g.koyu,.006)
    besik(.2,.2,.91,1.5,1.3,.68,mat('#ffbe48',.85,'gurultu','#f0a52e',12,.4,ada=.2),e=.13,kenar=g.koyu);kapi(g,.3,1.52,.32,.58,mat('#a884ea',.5,'tahta','#906ad4',5,.3),.07);pen(g,1.26,1.52,.55,'y',.28,.28,0);pen(g,1.72,.98,.55,'x',.28,.28)
    o=(1.32,1.84,.36);t=20
    for i in range(t):
        a,b=i/t*TAU,(i+1)/t*TAU;cubuk((o[0]+math.cos(a)*.27,o[1],o[2]+math.sin(a)*.27),(o[0]+math.cos(b)*.27,o[1],o[2]+math.sin(b)*.27),.022,g.tah)
        if i%2==0:cubuk(o,(o[0]+math.cos(a)*.27,o[1],o[2]+math.sin(a)*.27),.01,g.tah)
    kutu(1.0,1.8,.07,.66,.08,.05,g.koyu)
    for a,b,c in((.82,1.82,'#c0392b'),(.96,1.7,'#2f78a8'),(.72,1.7,'#e0a92c')):kure(a,b,.17,.11,.11,.1,mat(c,.95,'gurultu',c,40,.9))
    tombul(.95,.85,1.7,1.6)
def citp(g,a,b,m=None,adim=.25,atla=()):
    a,b=Vector((*a,0)),Vector((*b,0));L=(b-a).length;n=max(1,round(L/.333));m=m or g.bey
    for z in(.13,.27):cubuk(a+Vector((0,0,z)),b+Vector((0,0,z)),.026,m,n=8)
    for i in range(n+1):
        if i in atla:continue
        p=a.lerp(b,i/n);silindir(p.x,p.y,0,.052,.36,m,.05,n=12,pah=.0);kure(p.x,p.y,.36,.052,.052,.05,m,12)
def agilb(g,zem,cat,duv,tahta):
    govde(.28,.26,.05,.95,.95,.52,.52,duv,tahta);besik(.28,.26,.57,.95,.95,.52,cat,e=.13,b=.18,kenar=g.bey);ko=mat('#7a4a30',.95);kutu(.5,1.22,.05,.46,.03,.18,ko);silindir(.73,1.22,.22,.23,.03,ko,eksen='Y',n=26);kutu(.44,1.22,.05,.06,.05,.2,g.bey,.02);kutu(.96,1.22,.05,.06,.05,.2,g.bey,.02)
    P=[(.73-math.cos(i/10*math.pi)*.26,1.245,.23+math.sin(i/10*math.pi)*.25) for i in range(11)];[cubuk(P[i],P[i+1],.03,g.bey) for i in range(10)];tombul(.75,.73,1,1.1,.12,.06,.08)
    kutu(.03,.03,0,2.94,1.94,.06,mat(*zem),.03);citp(g,(.12,.12),(2.88,.12));citp(g,(.12,.12),(.12,1.88),atla=(0,));R=random.Random(8);c=mat('#ffd566',.9,ada=.2);coklu(([(-.5,-.06,0),(.5,-.06,0),(.5,.06,.03),(-.5,.06,.03)],[(0,1,2,3)]),[(R.uniform(1.3,2.8),R.uniform(.2,1.8),.065,Matrix.Rotation(R.random()*6,3,'Z'),R.uniform(.07,.12)) for i in range(50)],c)
def cimli(g,n,x0,y0,x1,y1,boy=.07,z=.05,c='#a4dc50'):
    R=random.Random(n)
    for _ in range(26):
        x,y=R.uniform(x0+.1,x1-.1),R.uniform(y0+.1,y1-.1)
        if x>1.4 or y>1.5:cimen([(x+R.gauss(0,.04),y+R.gauss(0,.04),z) for _ in range(9)],mat(c,.6,ada=.2),.13,.26,int(x*99))
def kumes(g):agilb(g,('#ffe2a6',.95,'gurultu','#f4cf88',6,.5),mat('#ff7a5c',.7,'gurultu','#ee6446',6,.2,ada=.12),g.siva,0)
def ahir(g):agilb(g,('#b4d86a',.95,'gurultu','#c8d47a',4,.6),mat('#5cb8f0',.7,'gurultu','#42a0dc',12,.3,ada=.17),mat('#f0a868',.7,'tahta','#de9050',5,.4,ada=.15),1);cimli(g,2600,.1,.1,2.9,1.9)
def agil(g):agilb(g,('#b4e070',.95,'gurultu','#c8dc80',4,.6),mat('#b48cf0',.7,'gurultu','#9a70dc',12,.3,ada=.18),mat('#fff0da',.7,'tahta','#f0d8b4',5,.4,ada=.1),1);cimli(g,3400,.1,.1,2.9,1.9,.08,c='#94b84e')
def agil_on(g):
    citp(g,(2.88,.12),(2.88,1.88));citp(g,(.12,1.88),(2.88,1.88),atla=(8,));kutu(1.45,1.5,.13,.8,.24,.16,g.tah,.015);kutu(1.5,1.54,.2,.7,.16,.1,mat('#d9b45a',.9,'gurultu','#a87c24',25,.8),.02)
    for a in(1.5,2.14):kutu(a,1.53,0,.06,.18,.14,g.koyu)
def cicek(g):
    kutu(.1,.1,0,.8,.8,.15,mat('#fffaf0',.6),.045);kutu(.18,.18,.1,.64,.64,.07,g.top);yapraklar([(.5+.2*math.cos(i*1.57),.5+.2*math.sin(i*1.57),.2,.15) for i in range(4)]+[(.5,.5,.25,.16)],170,.14,g.cali,3)
    for i,c in enumerate(['#ff6f91','#ffd23a','#ffffff','#b48cf0','#ff9a50']):
        for j in range(2):a=i*1.257+j*.63;r=.27 if j else .13;cicekler([(.5+math.cos(a)*r,.5+math.sin(a)*r,.39-.06*j)],mat(c,.5),.12,i+j)
def korkuluk(g):
    x,y=.5,.5;cubuk((x,y,0),(x,y,1.05),.032,g.koyu);cubuk((x-.45,y+.02,.76),(x+.45,y-.02,.72),.026,g.koyu);mv=mat('#58a8ea',.95,'gurultu','#4696da',8,.4)
    silindir(x,y,.34,.2,.5,mv,.14,n=20);
    for s in(1,-1):cubuk((x+s*.08,y,.76),(x+s*.36,y,.72),.075,mv,.085,n=14)
    kutu(x-.02,y+.15,.5,.11,.04,.11,mat('#d9a92c',.9),.01,dn=((x,y+.15,.5),'Y',.2));bz=mat('#ffe6b0',.95,'gurultu','#f2d08c',25,.4);kure(x,y,.98,.15,.15,.16,bz);
    for s in(1,-1):kure(x+s*.055+.02,y+.135,1.01,.02,.015,.026,mat('#1a120c',.3),10)
    cubuk((x-.05,y+.15,.93),(x+.09,y+.14,.94),.01,mat('#4a2c1d',.9));hs=mat('#ffd27a',.9,'gurultu','#eeb450',20,.6);silindir(x,y,1.08,.29,.025,hs,n=26);silindir(x,y,1.1,.16,.2,hs,.06,n=20);silindir(x,y,1.1,.165,.045,mat('#a83226',.8),.155,n=20);R=random.Random(6);Z=[]
    for s in(1,-1):
        for _ in range(26):Z.append((x+s*.43,y,.735,yon((s*1.2,.2,-.25),R,.45),.17))
    for _ in range(30):a=R.random()*TAU;Z.append((x+math.cos(a)*.17,y+math.sin(a)*.17,.38,yon((math.cos(a)*.5,math.sin(a)*.5,-1),R,.25),.16))
    coklu(([(p[0]*.12,p[1],p[2]) for p in BICAK[0]],BICAK[1]),Z,mat('#e0b94e',.85,ada=.25))
def govdeA(g,x,y,h,r):
    m=mat('#b27a4c',.9,'gurultu','#935c34',12,.8);cubuk((x,y,0),(x,y,h),r*1.15,m,r*.75,12)
    for a in(.4,2.3,4.1):cubuk((x,y,h*.72),(x+math.cos(a)*.26,y+math.sin(a)*.26,h*1.3),r*.5,m,r*.3)
def agac(g,c='#8fd442',ic='#5fae34',n=2600,tohum=2,elma=0,s=1,x=.5,y=.5,yb=.17):
    """ponpon ağaç"""
    R=random.Random(tohum);govdeA(g,x,y,.6*s,.13*s);T=[]
    for a,b,c_,r in((0,0,1.12,.5),(-.3,.12,.88,.32),(.3,-.08,.9,.33),(.06,.3,.84,.32),(-.1,-.2,1.3,.3),(.12,.08,1.46,.3)):T.append((x+a*s,y+b*s,c_*s,r*s))
    for t in T:kure(*t[:3],t[3]*.9,t[3]*.9,t[3]*.86,mat(ic,.8),20)
    yapraklar(T,n,yb*s,mat(c,.5,ada=.22),tohum,.3,.9)
    if elma:
        rk,rr,sy=elma if type(elma)==tuple else ('#ff4a48',.085,13)
        for i in range(sy):
            t=T[i%6];a=i*2.4;v=Vector((.35+math.cos(a)*.75,.35+math.sin(a)*.75,math.sin(i*1.7)*.45)).normalized()*t[3]*1.17;p=Vector(t[:3])+v
            if rr<.08:
                for q in(-1,1):kure(p.x+q*.05,p.y-q*.05,p.z-.03*q,rr,rr,rr,mat(rk,.18),14);cubuk((p.x+q*.05,p.y-q*.05,p.z-.03*q+rr*.8),(p.x,p.y,p.z+.13),.009,mat('#6cb03e',.6))
            else:kure(*p,rr,rr,rr*.94,mat(rk,.2),16);cubuk((p.x,p.y,p.z+.07),(p.x+.01,p.y,p.z+.12),.012,g.koyu)
def elma(g):agac(g,elma=1,s=.9,tohum=5)
def elma0(g):agac(g,s=.9,tohum=5)
def kiraz(g):agac(g,'#a0dc48','#6cb838',tohum=31,s=.9,elma=('#e8284e',.072,15))
def kiraz0(g):
    agac(g,'#a0dc48','#6cb838',tohum=31,s=.9);R=random.Random(4);P=[]
    for i in range(34):a=R.uniform(-.9,2.5);h=R.uniform(-.5,1);v=Vector((math.cos(a),math.sin(a),h)).normalized();P.append((.5+v.x*.53,.5+v.y*.53,1.02+v.z*.6))
    cicekler(P,mat('#ffc4dc',.5),.07)
def cam_(g,s=1,tohum=1):
    """kat kat yumuşak çam"""
    x=y=.5;cubuk((x,y,0),(x,y,.5*s),.1*s,mat('#b27a4c',.9),.09*s);R=random.Random(tohum)
    for k,(z,r,h,c) in enumerate(((.3,.56,.62,'#3fae72'),(.66,.46,.58,'#4bbc7c'),(1.0,.35,.5,'#58c988'),(1.3,.23,.42,'#68d696'))):
        n=11-k;V=[];m=n*6
        for q,(rr,zz) in enumerate(((.0,.05),(.8,-.02),(1,.02),(.93,.16),(.6,.5),(.28,.82),(.0,1))):
            for i in range(m):a=i/m*TAU+k;d=1+(.09*math.cos(a*n) if 0<q<4 else .03*math.cos(a*n));V.append((x+math.cos(a)*rr*r*s*d,y+math.sin(a)*rr*r*s*d,(z+zz*h-(.05*(math.cos(a*n)+1)/2 if 0<q<4 else 0))*s))
        ag(V,[(j*m+i,j*m+(i+1)%m,(j+1)*m+(i+1)%m,(j+1)*m+i) for j in range(6) for i in range(m)],mat(c,.6,'gurultu',c,9,.5),duz=True)
def agac1(g):agac(g)
def agac2(g):agac(g,'#b6e04a','#86bc34',tohum=9,s=.92)
def agac3(g):agac(g,'#66c84c','#3f9e3a',tohum=14,s=1.06)
def agac4(g):agac(g,'#ffb3d4','#f287b4',tohum=21,s=.96,yb=.14,n=3200)
def cam1(g):cam_(g)
def cam2(g):cam_(g,.84,4)
def golet(g):
    su=mat('#3cb4e4',.25,'gurultu','#5cc8f0',3,.15);silindir(1,1,-.0,.86,.035,su,n=48);R=random.Random(3)
    for i in range(34):
        a=i/34*TAU+R.uniform(-.04,.04);r=.86+R.uniform(-.03,.03);s=R.uniform(.07,.12);kure(1+math.cos(a)*r,1+math.sin(a)*r,s*.3,s*1.15,s*.95,s*.62,g.tas,12,girinti=.03,tohum=i)
    for a,b in((1.45,1.05),(1.3,.72),(.62,1.35),(.75,.62)):silindir(a,b,.038,.1,.008,mat('#5a9440',.5,ada=.2),n=18)
    cicekler([(1.45,1.05,.07),(.62,1.35,.07)],mat('#ee9ab4',.5),.07);cimen([(1+math.cos(t)*.83+R.uniform(-.06,.06),1+math.sin(t)*.83+R.uniform(-.06,.06),0) for t in[R.uniform(3.5,4.9) for _ in range(70)]],mat('#7cc83e',.7,ada=.2),.42,.08,3,.18)
    for t in(3.8,4.15,4.5):x,y=1+math.cos(t)*.84,1+math.sin(t)*.84;cubuk((x,y,.3),(x,y,.44),.025,mat('#6a4326',.9))
def ordek(g):
    b=mat('#ffe27a',.5,ss=.1);t=mat('#ff9a2e',.4);kure(0,0,.09,.19,.15,.12,b,26);kure(-.17,0,.15,.06,.06,.06,b,14);kure(.1,0,.25,.115,.115,.11,b,24);kure(.215,0,.235,.055,.05,.02,t,14)
    for s in(1,-1):goz((.185,s*.06,.275),.03,(1,s*.4,.1));kure(-.02,s*.14,.11,.1,.03,.06,mat('#ffd24e',.5),14);kure(.17,s*.09,.225,.018,.018,.015,mat(YANAK,.6),10)
def tarla(g):
    kutu(.02,.02,0,.96,.96,.055,g.top,.03);R=random.Random(4)
    for i in range(5):
        o=kure(.5,.12+i*.19,.05,.46,.075,.06,g.top,30,girinti=.06,tohum=i)
    for _ in range(26):s=R.uniform(.01,.024);kure(R.uniform(.08,.92),R.uniform(.08,.92),.08,s,s,s*.7,mat('#8d7a66',.9,ada=.2),6)
Z0=.09
def fide(g):
    Y=[];R=random.Random(1)
    for i in range(4):
        for j in range(4):
            x,y=.14+j*.24,.14+i*.24
            for k in range(4):Y.append((x,y,Z0,yon((math.cos(k*1.57+i),math.sin(k*1.57+i),1.1),R,.15),.15*R.uniform(.9,1.1)))
    coklu(YAPRAK,Y,mat('#8fdc48',.6,ada=.25))
def sapT(r):return([(r,0,0),(-r/2,r*.86,0),(-r/2,-r*.86,0),(r*.7,0,1),(-r*.35,r*.6,1),(-r*.35,-r*.6,1)],[(0,1,4,3),(1,2,5,4),(2,0,3,5)])
def bugday(g,e):
    R=random.Random(7);Y=[];Z=[];K=[];ren={1:('#8fd648','#8fd648'),2:('#c4d850','#e2d858'),3:('#eec250','#ffc53a')}[e];hh={1:.26,2:.46,3:.55}[e]
    for i in range(78 if e>1 else 0):
        a,b=.06+R.random()*.88,.06+R.random()*.88;h=hh+R.random()*.14;m=Matrix.Rotation(R.gauss(0,.11),3,'X')@Matrix.Rotation(R.gauss(0,.11),3,'Y');Y.append((a,b,Z0-.02,m,h));p=m@Vector((0,0,h))
        for q in range(10 if e>2 else 7):
            u=m@Matrix.Rotation(q*2.4,3,'Z')@Matrix.Rotation(.42,3,'X');o=m@Vector((0,0,q*.021));Z.append((a+p.x+o.x,b+p.y+o.y,Z0-.05+p.z+o.z,u,.105 if e>2 else .07))
    coklu(sapT(.026),Y,mat(ren[0],.7,ada=.2));coklu(YAPRAK,Z,mat(ren[1],.6,ada=.25))if Z else 0
    cimen([(.06+R.random()*.88,.06+R.random()*.88,Z0-.02) for _ in range(150 if e==1 else 50)],mat(ren[0],.7,ada=.25),hh*(.95 if e==1 else .62),.16,3,.22)
def bitkiYer(n,s=.02,t=1):
    R=random.Random(t);return[(( j+.5)/n+R.uniform(-s,s),(i+.5)/n+R.uniform(-s,s),R) for i in range(n) for j in range(n)]
def misir(g,e):
    h={1:.34,2:.75,3:.95}[e];Y=[];K=[];P=[];D=[];sut=mat('#7cc142',.6,ada=.2);yp=mat('#74c63e',.55,ada=.25);UZ=([(-.06,0,0),(.06,0,0),(.075,.18,.42),(-.075,.18,.42),(.05,.5,.62),(-.05,.5,.62),(0,.86,.5)],[(0,1,2,3),(3,2,4,5),(5,4,6)])
    for x,y,R in bitkiYer(3,.03,3):
        hh=h*R.uniform(.9,1.1);cubuk((x,y,Z0-.03),(x+R.uniform(-.03,.03),y,Z0+hh),.02,sut,.011,6)
        for k in range(8 if e>1 else 5):K.append((x,y,Z0+hh*(.08+k*.1),Matrix.Rotation(k*2.6+R.random(),3,'Z'),.5*h/.95+.08))
        if e>1:
            for q in range(9):P.append((x,y,Z0+hh-.02,yon((math.cos(q*.7),math.sin(q*.7),1.6),R,.1),.15))
        if e>2:
            for t in(R.uniform(.4,1.3),):
                d=Vector((math.cos(t),math.sin(t),0));o=Vector((x,y,Z0+hh*R.uniform(.42,.6)))+d*.045;ucu=o+d*.09+Vector((0,0,.24));cubuk(o,ucu,.085,mat('#ffd23a',.4),.05,14);kure(*ucu,.05,.05,.06,mat('#ffd23a',.4),12);[D.append((*o,yon((d.x*.5+math.cos(a)*.35,d.y*.5+math.sin(a)*.35,1),R,.05),.27)) for a in(0,2.1,4.2)]
    coklu(UZ,K,yp,duz=True);coklu(([(p[0]*.1,p[1],p[2]) for p in BICAK[0]],BICAK[1]),P,mat('#d9b45a',.8,ada=.2)) if P else 0;coklu(YAPRAK,D,mat('#a4e05a',.6,ada=.15)) if D else 0
def havuc(g,e):
    Y=[];S=[];o=mat('#ff8c2e',.45);n=3
    for x,y,R in bitkiYer(n,.02,5):
        h={1:.17,2:.3,3:.36}[e]
        for k in range(9 if e>1 else 6):
            d=Vector((math.cos(k*2.4)*R.uniform(.2,.75),math.sin(k*2.4)*R.uniform(.2,.75),1)).normalized();M=d.to_track_quat('Z','Y').to_matrix();S.append((x,y,Z0,M,h))
            for q in range(8):
                p=d*h*(.35+q*.085)
                for sg in(1,-1):Y.append((x+p.x,y+p.y,Z0+p.z,M@Matrix.Rotation(q*1.3,3,'Z')@Matrix.Rotation(sg*1.0,3,'X'),h*.36))
        if e>2:kure(x,y,Z0+.02,.1,.1,.085,o,18);[cubuk((x+math.cos(a)*.05,y+math.sin(a)*.05,Z0+.012),(x+math.cos(a+.6)*.058,y+math.sin(a+.6)*.058,Z0+.0),.004,mat('#a84a0e',.8),n=4) for a in(.4,1.6)]
    coklu(sapT(.022),S,mat('#8fd648',.6));coklu(([(p[0]*.7,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),Y,mat('#7ccc44',.6,ada=.3))
def cilekM(x,y,z,s,ad=None,R=None):
    m=mat('#ff3f4c',.25);V=[(0,0,-1.15)];n=14;k=8;pr=[(.32,-.95),(.62,-.6),(.86,-.15),(.95,.2),(.85,.5),(.5,.68)]
    for r,h in pr:V+=[(math.cos(i/n*TAU)*r,math.sin(i/n*TAU)*r,h) for i in range(n)]
    V.append((0,0,.7));F=[(0,1+(i+1)%n,1+i) for i in range(n)]
    for j in range(len(pr)-1):F+=[(1+j*n+i,1+j*n+(i+1)%n,1+(j+1)*n+(i+1)%n,1+(j+1)*n+i) for i in range(n)]
    F+=[(1+(len(pr)-1)*n+i,1+(len(pr)-1)*n+(i+1)%n,len(V)-1) for i in range(n)];ag([(x+v[0]*s,y+v[1]*s,z+v[2]*s) for v in V],F,m,duz=True)
    if ad:
        T=[];R=R or random.Random(1)
        for j in range(5):
            for i in range(9):a=(i+(j%2)*.5)/9*TAU;r,h=[(.5,-.75),(.76,-.38),(.92,.02),(.95,.3),(.75,.57)][j];T.append((x+math.cos(a)*r*s*1.0,y+math.sin(a)*r*s*1.0,z+h*s,BIR,s*.05))
        coklu(([(1,0,0),(0,1,0),(-1,0,0),(0,-1,0),(0,0,1.6),(0,0,-1.6)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(1,0,5),(2,1,5),(3,2,5),(0,3,5)]),T,mat('#f0cf6a',.5))
    coklu(YAPRAK,[(x,y,z+.66*s,Matrix.Rotation(i*.9,3,'Z')@Matrix.Rotation(1.25,3,'X'),s*.85) for i in range(7)],mat('#5f9e36',.6,ada=.2))
def cilek(g,e):
    Y=[];C=[];R=random.Random(4)
    for x,y,_ in bitkiYer(3,.02,6):
        r={1:.09,2:.13,3:.14}[e];yapraklar([(x,y,Z0+r*.55,r),(x+.05,y+.03,Z0+r*.4,r*.8)],26 if e<2 else 40,.17 if e>1 else .13,mat('#6cc444',.55,ada=.3),int(x*90+y*31),.4,.8)
        if e==2:C+=[(x+R.uniform(-.13,.13),y+R.uniform(-.13,.13),Z0+r*1.3) for _ in range(5)]
        if e==3:
            for k in range(3):a=k*1.7-.3+R.random()*.4;cilekM(x+math.cos(a)*.13,y+math.sin(a)*.13,Z0+.1+k*.03,.078)
    if C:cicekler(C,mat('#ffffff',.5),.055)
def domates(g,e):
    m=mat('#66c044',.55,ada=.2)
    for x,y,R in bitkiYer(2 if e>1 else 3,.02,8):
        h={1:.26,2:.6,3:.72}[e];cubuk((x,y,0),(x,y,Z0+h+.08),.014,g.tah);T=[(x+R.uniform(-.05,.05),y+R.uniform(-.05,.05),Z0+h*(.2+.2*k),(.16-.015*k) if e>1 else .08) for k in range(5 if e>1 else 2)];yapraklar(T,130 if e>1 else 26,.15,m,int(x*70+y*10),.5,.45)
        if e==3:
            for k in range(7):
                t=R.choice(T);a=R.uniform(-.9,2.4);kure(t[0]+math.cos(a)*t[3]*1.0,t[1]+math.sin(a)*t[3]*1.0,t[2]+R.uniform(-.07,.05),.095,.095,.085,mat('#ff4a36',.2),18)
        if e==2:cicekler([(x+R.uniform(-.13,.13),y+R.uniform(-.13,.15),Z0+R.uniform(.2,h)) for _ in range(7)],mat('#f0cf3a',.5),.03)
def kabakM(x,y,z,s,g,sap=1):
    m=mat('#ff9430',.4,'gurultu','#f57e1c',3,.1);n=60;k=16;V=[]
    for j in range(k+1):
        p=math.pi*j/k
        for i in range(n):a=i/n*TAU;d=1-.13*abs(math.cos(a*5))**6-.0;r=math.sin(p)**.75*d;V.append((x+math.cos(a)*r*s,y+math.sin(a)*r*s,z+s*.74*(math.cos(p)*(1-.22*math.exp(-(math.sin(p)/.3)**2)))+s*.72))
    ag(V,[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(k) for i in range(n)],m,duz=True)
    if sap:cubuk((x,y,z+s*1.2),(x+s*.12,y,z+s*1.72),s*.13,mat('#6a8a3a',.8,'gurultu','#4f6a26',12,.5),s*.09)
def kabak(g,e):
    m=mat('#6cc444',.6,ada=.2);R=random.Random(9);YY=([(0,0,0),(.45,-.05,.25),(.6,.05,.6),(.25,.08,.95),(0,.0,.8),(-.25,.08,.95),(-.6,.05,.6),(-.45,-.05,.25)],[(0,1,2,3,4),(0,4,5,6,7)]);n={1:14,2:34,3:30}[e];Y=[]
    for i in range(n):
        a=R.random()*TAU;r=R.uniform(.1,.42 if e>1 else .28);x,y=.5+math.cos(a)*r,.5+math.sin(a)*r;h=R.uniform(.06,.13 if e>2 else .18);Y.append((x,y,Z0+h,yon((math.cos(a),math.sin(a),.25),R,.25),.2 if e>1 else .15));cubuk((x,y,Z0-.03),(x,y,Z0+h),.008,m,n=5)
    coklu(YY,Y,m)
    if e==2:cicekler([(.36,.6,Z0+.24),(.66,.5,Z0+.25),(.5,.76,Z0+.22)],mat('#f0b52c',.5),.08);kabakM(.55,.62,Z0,.07,g)
    if e==3:kabakM(.36,.6,Z0-.02,.3,g);kabakM(.74,.32,Z0-.02,.2,g);kabakM(.8,.8,Z0-.02,.17,g)
def goz(p,r,yon_,bak=(.35,.35,1)):
    """kocaman parlak göz: yon_ = baktığı yön"""
    d=Vector(yon_).normalized();p=Vector(p);q=d.to_track_quat('Z','Y').to_matrix();kure(*p,r*.62+abs(d.x)*0,r*.62,r,mat('#2a1a1e',.08),20)
    k=(d+Vector(bak).normalized()*.95).normalized();u=p+Vector((k.x*r*.6,k.y*r*.6,k.z*r*.82));kure(*u,r*.3,r*.3,r*.32,mat('#ffffff',.2,isik=1.2),12);k=(d-Vector(bak).normalized()*.5).normalized();u=p+Vector((k.x*r*.62,k.y*r*.62,k.z*r*.86));kure(*u,r*.15,r*.15,r*.15,mat('#ffffff',.2,isik=.9),10)
YANAK='#ff9aa8'
KCAM=lambda:mat('#0a0808',.08)
def yatir(a,o,dz=0):
    """yem yerken öne eğilme (+x yönüne)"""
    o=Vector((o[0],-o[1],o[2]));M=Matrix.Translation(o+Vector((0,0,dz)))@Matrix.Rotation(a,4,'Y')@Matrix.Translation(-o)
    for q in bpy.context.scene.objects:
        if q.type in('MESH','META') and not q.is_shadow_catcher and (q.matrix_world@Vector(q.bound_box[0])).z>.05:q.matrix_world=M@q.matrix_world
def tavuk(g,k=0):
    b=mat('#fffdf6',.6,ss=.1);t=mat('#ffa62e',.4);r=mat('#ff4f58',.4);z=.27-(.012 if k==1 else 0);kure(0,0,z,.215,.2,.215 if k!=1 else .2,b,30);kure(.05,0,z+.13,.155,.15,.15,b,26)
    for i in range(3):kure(-.21,(i-1)*.055,z+.08+(.04 if i==1 else 0),.07,.04,.075,b,14)
    for i,q in enumerate((.055,.065,.05)):kure(.005+i*.05,0,z+.285+(.012 if i==1 else 0),.036,.024,q*.8,r,12)
    for s in(1,-1):goz((.165,s*.075,z+.16),.036,(1,s*.45,.1));kure(.172,s*.115,z+.095,.02,.022,.018,mat(YANAK,.6),12);kure(-.02,s*.19,z-.01,.1,.035,.075,mat('#f6ecd8',.6),18);cubuk((.01,s*.07,.1),(.01+(.03*s if k==1 else 0),s*.07,.012),.017,t);kure(.035+(.03*s if k==1 else 0),s*.07,.014,.045,.036,.014,t,12)
    kure(.21,0,z+.115,.05,.034,.026,t,14);kure(.195,0,z+.065,.018,.018,.028,r,10)
    if k==2:yatir(.62,(0,0,.1),.02)
def leke(o,b,d,a,m):
    """elipsoit yüzeyine yapışık yuvarlak benek"""
    d=Vector(d).normalized();q=d.to_track_quat('Z','Y').to_matrix();V=[];n=22
    for j in range(7):
        t=a*j/6
        for i in range(n):w=1+.1*math.sin(i/n*TAU*3);v=q@Vector((math.sin(t*w)*math.cos(i/n*TAU),math.sin(t*w)*math.sin(i/n*TAU),math.cos(t*w)));k=1.018 if j<6 else .99;V.append(tuple(o[e]+v[e]*b[e]*k for e in range(3)))
    ag(V,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(6) for i in range(n)],m,duz=True)
def inek(g,k=0):
    b=mat('#fffaf2',.55,ss=.08);ky=mat('#9a6242',.6);p=mat('#ffb4b4',.5);t=mat('#7a4c34',.6);q=.03 if k==1 else 0
    O,B=(0,0,.42),(.37,.25,.245);kure(*O,*B,b,36);[silindir(a,c,.08,.1,.24,b,.12,n=18) for a,c in((-.21,.13),(-.21,-.13),(.21,.13),(.21,-.13))]
    for a,c,d in((-.21,.13,q),(-.21,-.13,-q),(.21,.13,-q),(.21,-.13,q)):silindir(a+d,c,0,.075,.1,t,.07,n=18,pah=.02)
    for d,q_ in(((-.55,.8,.35),.42),((.35,.95,-.1),.3),((-.75,-.2,.7),.36),((.15,.25,1),.34),((-.2,.95,-.45),.2)):leke(O,B,d,q_,ky)
    kure(-.1,.07,.2,.1,.09,.07,p);cubuk((-.42,0,.5),(-.5,0,.34),.022,b);kure(-.51,0,.31,.05,.05,.065,ky,14)
    hx,hz=(.5,.34) if k==2 else (.42,.72-(.012 if k==1 else 0));kure(hx,0,hz,.2,.215,.2,b,32);kure(hx+.1,0,hz-.1,.13,.165,.105,p,28);leke((hx,0,hz),(.2,.215,.2),(.62,.75,.45),.5,ky)
    for s in(1,-1):
        goz((hx+.17,s*.105,hz+.045),.05,(1,s*.4,.1));kure(hx+.205,s*.05,hz-.085,.016,.02,.022,mat('#d87a80',.6),10);kure(hx-.03,s*.24,hz+.09,.05,.1,.05,ky if s>0 else b,18);kure(hx-.01,s*.25,hz+.085,.035,.07,.03,p,14);cubuk((hx-.03,s*.09,hz+.17),(hx-.02,s*.125,hz+.26),.036,mat('#ffe2a0',.4),.02);kure(hx-.02,s*.125,hz+.26,.022,.022,.022,mat('#ffe2a0',.4),10);kure(hx+.13,s*.17,hz-.04,.03,.028,.025,mat(YANAK,.6),12)
    for i in(-1,0,1):kure(hx+.05,i*.04,hz+.2,.05,.035,.045,b,12)
    kure(hx-.1,.0,hz-.22 if k!=2 else hz-.12,.06,.06,.06,g.sar,16)
def koyun(g,k=0):
    y=mat('#fffaf0',.7,ss=.1);f=mat('#ffdcc0',.55,ss=.1);t=mat('#8a5e48',.6);R=random.Random(3);q=.025 if k==1 else 0
    for i in range(46):
        a=i*2.4;h=1-2*(i+.5)/46;r=math.sqrt(1-h*h);kure(math.cos(a)*r*.24-.04,math.sin(a)*r*.2,.38+h*.17,.105,.105,.1,y,16)
    kure(-.04,0,.38,.26,.22,.2,y)
    for a,c,d in((-.17,.1,q),(-.17,-.1,-q),(.1,.1,-q),(.1,-.1,q)):silindir(a+d,c,0,.05,.22,t,.045,n=16,pah=.015)
    hx,hz=(.32,.24) if k==2 else (.27,.5-(.01 if k==1 else 0));kure(hx,0,hz,.15,.155,.15,f,28);kure(hx+.13,0,hz-.045,.035,.045,.03,mat('#ff9aa0',.5),14)
    for s in(1,-1):goz((hx+.125,s*.075,hz+.025),.042,(1,s*.4,.1));kure(hx+.1,s*.115,hz-.045,.026,.026,.022,mat(YANAK,.6),12);kure(hx-.03,s*.185,hz+.04,.04,.075,.032,f,16)
    for i in range(9):a=i/9*TAU;kure(hx-.03+math.cos(a)*.06*(i>0),math.sin(a)*.09,hz+.13+.015*(i%2),.065,.065,.06,y,14)
    kure(hx-.02,0,hz+.17,.075,.075,.06,y,14)
def kopek(g,k=0):
    b=mat('#f0a45c',.6);w=mat('#fff6e6',.6);d=.08 if k else -.05;meta([(-.05,0,.24,.17,1.15,.85,.85),(.08,0,.25,.15)],b,.016);kure(.13,0,.2,.08,.09,.09,w)
    for a,c,q in((-.14,.075,d),(-.14,-.075,-d),(.11,.075,-d),(.11,-.075,d)):cubuk((a,c,.18),(a+q*.8,c,.05),.042,b,.038,12);kure(a+q*.8+.012,c,.035,.052,.045,.035,w,14)
    hx,hz=.17,.44;kure(hx,0,hz,.165,.17,.155,b,30);kure(hx+.1,0,hz-.055,.09,.1,.07,w,22);kure(hx+.185,0,hz-.02,.028,.034,.024,mat('#3a2224',.2),14);kure(hx+.15,0,hz-.115,.03,.03,.012,mat('#ff7f8e',.5),12)
    for s in(1,-1):goz((hx+.13,s*.078,hz+.035),.04,(1,s*.4,.1));kure(hx-.03,s*.175,hz+.015,.06,.035,.125,mat('#b06a34',.6),18);kure(hx+.1,s*.13,hz-.045,.026,.024,.022,mat(YANAK,.6),12)
    cubuk((-.2,0,.28),(-.29,0,.4),.036,b,.03);kure(-.3,0,.42,.045,.042,.05,w,14);silindir(.13,0,.3,.115,.035,mat('#4aa8f0',.4),.115,n=24);kure(.235,0,.29,.028,.028,.03,g.sar,12)
INSAN=[dict(t='#ffd6b4',s='#f07a3c',g='#4cc48a'),dict(t='#f2c394',s='#4a3440',g='#58a8ea'),dict(t='#a86c48',s='#46302a',g='#ffa03c'),dict(t='#ffd2ae',s='#ffd35a',g='#a884ea')]
def kafa(g,i,x,y,z,s,on=(1,0)):
    """yüzü 'on' yönüne bakan baş; s yarıçap"""
    I=INSAN[i];t=mat(I['t'],.55,ss=.15);hr=mat(I['s'],.7,'gurultu',I['s'],16,.6,ada=.0);f=Vector((*on,0)).normalized();r=Vector((-f.y,f.x,0));u=Vector((0,0,1));o=Vector((x,y,z));N=lambda a,b,c:o+(f*a+r*b+u*c)*s
    def k(a,b,c,R,m,n=18,sx=1,sz=1):p=N(a,b,c);kure(p.x,p.y,p.z,R*s,R*s*sx,R*s*sz,m,n)
    kure(x,y,z,s*.95,s*.95,s*1.05,t,30);k(.95,0,-.2,.09,mat('#ff9f8a' if i!=2 else '#8f5636',.6));
    for q in(1,-1):
        k(.03,q*.95,-.08,.2,t);e=N(.86,q*.38,-.02);goz(e,.2*s,f*.93+r*q*.38,tuple(u+r*.3+f*.2));k(.77,q*.6,-.33,.15,mat('#ff9a96' if i!=2 else '#e0705c',.7),14,sz=.75);cubuk(N(.86,q*.28,.33),N(.8,q*.5,.32),.04*s,hr)
    P=[N(.93-abs(a)*.3,a*.62,-.4+a*a*1.3) for a in(-.3,-.2,-.1,0,.1,.2,.3)];[cubuk(P[j],P[j+1],.028*s,mat('#8a3a32',.5)) for j in range(6)]
    R=random.Random(i)
    if i==0:
        for a in range(70):
            v=Vector((R.gauss(0,1),R.gauss(0,1),abs(R.gauss(0,1)))).normalized()
            if v.x>.55 and v.z<.62:continue
            k(v.x*.86-.06,v.y*.9,v.z*.95+.06,.27,hr,10)
        for q in(1,-1):
            for j in range(7):k(-.05+.04*j,q*(1.0+.08*math.sin(j)),-.25-j*.26,.27-j*.012,hr,12)
            k(.2,q*1.05,-1.95,.13,mat('#c0392b',.5),12)
    if i==1:
        for a in range(40):
            v=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized()
            if v.x>.45 or v.z<-.35:continue
            k(v.x*.85-.06,v.y*.9,v.z*.9+.05,.24,hr,10)
        hs=mat('#cfa75c',.9,'gurultu','#a57c34',18,.6);silindir(x,y,z+.72*s,1.5*s,.09*s,hs,n=36);silindir(x,y,z+.76*s,.98*s,.62*s,hs,.74*s,n=30);silindir(x,y,z+.8*s,1.0*s,.18*s,mat('#a83226',.8),.95*s,n=30)
    if i==2:
        for a in range(150):
            v=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized()
            if v.x>.35 and v.z<.6 or v.z<-.45:continue
            k(v.x*1.15-.2,v.y*1.2,v.z*1.15+.32,.3,hr,10)
        for a in range(24):q=a/24*math.pi*1.1-1.73;k(math.cos(q)*.99,math.sin(q)*1.02,.62,.13,mat('#e0a92c',.8),10)
    if i==3:
        for a in range(60):
            v=Vector((R.gauss(0,1),R.gauss(0,1),abs(R.gauss(0,1)))).normalized()
            if v.x>.5 and v.z<.7:continue
            k(v.x*.86-.05,v.y*.9,v.z*.92+.08,.25,hr,10)
        for q in(1,-1):
            for j in range(4):k(.97-.05*j,q*(.08+j*.11),-.24-.02*j*j,.1-.012*j,hr,10)
def kisi(g,i,k):
    I=INSAN[i];a=[0,.09,0,-.09][k];pn=mat('#6a8fd8',.7);b=mat(I['g'],.6);t=mat(I['t'],.55,ss=.15)
    for s in(1,-1):cubuk((0,s*.06,.24),(a*s,s*.06,.06),.062,pn,.056,14);kure(a*s+.02,s*.06,.045,.078,.058,.045,mat('#c06a48',.5),16);cubuk((0,s*.125,.43),(-a*s*.9,s*.185,.29),.045,b,.042,12);kure(-a*s,s*.19,.265,.044,.044,.046,t,14)
    kure(0,0,.35,.14,.145,.17,b,24);kure(0,0,.27,.142,.147,.1,pn,24);[cubuk((.125,s*.055,.28),(.1,s*.06,.47),.02,mat('#fff6e6',.6)) for s in(1,-1)];kafa(g,i,0,0,.66,.2)
def portre(g,i):
    I=INSAN[i];b=mat(I['g'],.85,'gurultu',I['g'],14,.2);d=(1,1);kafa(g,i,0,0,1,.5,d);kure(0,0,.02,.62,.62,.52,b,30);silindir(0,0,.4,.17,.3,mat(I['t'],.55,ss=.15));v=Vector((1,1,0)).normalized();r=Vector((-v.y,v.x,0))
    for s in(1,-1):P=[v*q[0]+r*s*q[1]+Vector((0,0,q[2])) for q in((.36,.26,.45),(.53,.27,.25),(.62,.27,0),(.6,.27,-.3))];[cubuk(P[j],P[j+1],.055,mat('#efe4d0',.8,'gurultu','#d9cbb0',14,.2)) for j in range(3)]
    c=Vector((0,0,1));T=Matrix.Translation(c)@Matrix.Rotation(-.44,4,Vector((1,1,0)).normalized())@Matrix.Translation(-c)   # yüz kameraya baksın
    for q in bpy.context.scene.objects:
        if q.type=='MESH':q.matrix_world=T@q.matrix_world
def kamyon(g,dolu=1,yon=1):
    y=mat('#4fcf9c',.3,'gurultu','#46c492',2,.02);kr=mat('#d9dcdc',.15,metal=.95);tek=mat('#1f1d1e',.85);
    for a in(.38,1.58):
        for b in(.1,.86):silindir(a,b-.06,.16,.16,.12,tek,eksen='Y',n=28);silindir(a,b-(.075 if b<.5 else -.05),.16,.085,.03,kr,eksen='Y',n=20)
    kutu(.02,.14,.18,1.95,.7,.1,mat('#2a2a2c',.7));kutu(.0,.1,.28,1.08,.78,.05,g.tah,.01)
    for z in(.35,.45,.55):kutu(0,.86,z,1.08,.03,.08,g.tah,.008);kutu(0,.1,z,1.08,.03,.08,g.tah,.008);kutu(0,.1,z,.03,.79,.08,g.tah,.008)
    for a in(.0,.5,1.02):kutu(a,.88,.3,.05,.03,.36,g.koyu,.006)
    def yum(x,yy,z,w,d,h,m,p):kutu(x,yy,z,w,d,h,m,p)
    yum(1.1,.12,.26,.46,.74,.42,y,.05);yum(1.13,.15,.62,.38,.68,.36,y,.07);yum(1.5,.18,.26,.48,.62,.34,y,.08)
    kutu(1.17,.2,.68,.3,.64,.2,g.cam,.02);kutu(1.2,.21,.68,.325,.56,.2,g.cam,.02)
    for b in(.14,.84):kure(1.6,b,.24,.24,.09,.16,y);kure(1.95,b+(.09 if b<.5 else -.09),.44,.05,.065,.065,mat('#fff3cc',.1,isik=.6))
    kutu(1.96,.32,.3,.02,.34,.24,kr,.01);kutu(1.98,.12,.2,.04,.74,.07,kr,.015);kutu(1.12,.855,.55,.3,.012,.02,kr,0)
    if dolu:
        for i,(a,b,ad) in enumerate([(.06,.14,'elma'),(.4,.14,'misir'),(.73,.14,'yesil'),(.06,.5,'portakal'),(.4,.5,'elma'),(.73,.5,'misir')]):kasa(g,a,b,.33,.31,.34,.2,ad,.048,i)
    if yon<0:dondur(math.pi,(1,.5))
def cesme(g):
    x,y=1.5,1;su=mat('#48bdec',.25,'gurultu','#6cd0f4',4,.12)
    def ln(r,z,h,k=.07):
        n=48;V=[];F=[]
        for rr,zz in((r,z),(r*1.03,z+h),(r*1.03-k,z+h),(r-k,z+h*.3)):V+=[(x+math.cos(i/n*TAU)*rr,y+math.sin(i/n*TAU)*rr,zz) for i in range(n)]
        for j in range(3):F+=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for i in range(n)]
        ag(V,F,g.tas,pah=.01)
    silindir(x,y,0,1.02,.06,g.tas,n=48);ln(.92,.05,.25,.09);silindir(x,y,.06,.84,.17,su,n=48);silindir(x,y,.05,.2,.62,g.tas,.12,n=24);ln(.46,.6,.13,.06);silindir(x,y,.6,.4,.08,su,n=40);silindir(x,y,.62,.1,.42,g.tas,.07,n=20);ln(.22,1.0,.09,.04);silindir(x,y,1.0,.18,.05,su,n=30);kure(x,y,1.15,.06,.06,.09,g.tas)
def degirmenk(g):
    kutu(.08,.08,0,2.84,1.84,.07,g.kum,.04);govde(.35,.3,.07,2,1.3,.9,.78,mat('#ddd2c6',.9,'tugla','#c8bab0',3.5));besik(.35,.3,.97,2,1.3,.78,mat('#8fd05c',.75,'gurultu','#74b842',12,.3,ada=.2),e=.13,kenar=g.bey);kapi(g,.6,1.6,.36,.64,g.koyu,.07);pen(g,1.15,1.6,.5,'y',.26,.32,1);pen(g,2.35,.75,.5,'x');kutu(1.45,1.62,.07,1.1,.34,.02,mat('#3cb4e4',.25,'gurultu','#5cc8f0',4,.2))
    tombul(1.35,.95,2.2,1.8)
def carkk(g,k):
    o=Vector((1.98,1.76,.6));n=12
    for d in(0,.16):
        for i in range(24):a,b=i/24*TAU,(i+1)/24*TAU;cubuk(o+Vector((math.cos(a)*.56,d,math.sin(a)*.56)),o+Vector((math.cos(b)*.56,d,math.sin(b)*.56)),.03,g.koyu)
        for i in range(6):a=(i+k/6)/6*TAU;cubuk(o+Vector((0,d,0)),o+Vector((math.cos(a)*.56,d,math.sin(a)*.56)),.022,g.tah)
    for i in range(n):a=(i+k/3)/n*TAU;c=Vector((math.cos(a),0,math.sin(a)));p=o+c*.5;q=o+c*.66;ag([tuple(p),tuple(q),tuple(q+Vector((0,.17,0))),tuple(p+Vector((0,.17,0)))],[(0,1,2,3)],g.tah).modifiers.new('s','SOLIDIFY').thickness=.02
    cubuk(o-Vector((0,.15,0)),o+Vector((0,.24,0)),.05,g.met)
    tombul(1.35,.95,2.2,1.8)
def saat(g):
    x,y=1.5,1;kutu(.86,.36,0,1.28,1.28,.1,g.tas,.03);kutu(1.0,.5,.1,1,1,.4,mat('#ddd2c6',.9,'tugla','#c8bab0',4),.02);kutu(1.05,.55,.5,.9,.9,1.75,g.siva,.02)
    for z in(.5,1.35,2.2):kutu(1.02,.52,z,.96,.96,.07,g.tas,.015)
    kapi(g,1.33,1.45,.34,.66,g.kapi);pen(g,1.38,1.45,.98,'y',.24,.3,2);pen(g,1.95,.88,.98,'x',.24,.3);be=mat('#f6f0e0',.4);ko=mat('#2a1a12',.5)
    silindir(1.5,1.45,1.82,.34,.05,g.koyu,eksen='Y',n=36);silindir(1.5,1.47,1.82,.29,.05,be,eksen='Y',n=36);silindir(1.95,1.0,1.82,.34,.05,g.koyu,eksen='X',n=36);silindir(1.97,1.0,1.82,.29,.05,be,eksen='X',n=36)
    for i in range(12):a=i/12*TAU;c,s=math.cos(a)*.24,math.sin(a)*.24;kure(1.5+c,1.525,1.82+s,.016,.01,.016,ko,8);kure(2.025,1+c,1.82+s,.01,.016,.016,ko,8)
    cubuk((1.5,1.53,1.82),(1.5,1.53,2.02),.013,ko);cubuk((1.5,1.53,1.82),(1.62,1.53,1.76),.016,ko);cubuk((2.03,1,1.82),(2.03,1,2.02),.013,ko);cubuk((2.03,1,1.82),(2.03,.88,1.76),.016,ko)
    m=mat('#4cc4b4',.7,'gurultu','#34a698',12,.3,ada=.18);a,b,c,d=.92,2.08,.42,1.58;z=2.24;T=(1.5,1,3.15);K=[(a,d,z),(b,d,z),(b,c,z),(a,c,z)]
    for i in range(4):yuzey(K[i],K[(i+1)%4],T,T,m,.13,tohum=i)
    cubuk((1.5,1,3.1),(1.5,1,3.42),.018,g.sar);kure(1.5,1,3.42,.05,.05,.05,g.sar)
    tombul(1.5,1,1.3,3.2,.12,.03,0)
def sahne(g):
    x,y=1.5,1;silindir(x,y,0,1.02,.28,g.tah,1.0,n=8,duz=False,ac=.39);silindir(x,y,.28,1.05,.04,g.koyu,n=8,duz=False,ac=.39);n=8
    for i in range(n):
        a=i/n*TAU+.39;p=(x+math.cos(a)*.92,y+math.sin(a)*.92);cubuk((*p,.3),(*p,1.5),.035,g.bey);b=a+TAU/n;q=(x+math.cos(b)*.92,y+math.sin(b)*.92)
        if i not in(0,1):cubuk((*p,.62),(*q,.62),.02,g.bey);[cubuk((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.32),(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.62),.012,g.bey) for t in(.25,.5,.75)]
        for t in(0,.25,.5,.75):kure(p[0]*(1-t)+q[0]*t,p[1]*(1-t)+q[1]*t,1.44-.09*math.sin(t*math.pi),.03,.03,.035,mat('#ffd98a',.2,isik=1.6),10)
        P=lambda t,r,z:(x+math.cos(t)*r,y+math.sin(t)*r,z)
        for h in(0,1):
            m=mat('#ff6a6a',.8,'gurultu','#f05656',8,.15) if h else mat('#fffaf0',.8,'gurultu','#f6ead4',8,.15);u,v=a+h*TAU/16,a+(h+1)*TAU/16;ag([P(u,1.12,1.48),P(v,1.12,1.48),P(v,.5,1.95),P(v,.03,2.35),P(u,.03,2.35),P(u,.5,1.95)],[(0,1,2,5),(5,2,3,4)],m).modifiers.new('s','SOLIDIFY').thickness=.03
    kure(x,y,2.4,.07,.07,.09,g.sar);silindir(1.35,.75,.32,.16,.24,mat('#b8362a',.4));silindir(1.35,.75,.55,.165,.02,mat('#f1e8d4',.5));cubuk((1.75,1.1,.32),(1.75,1.1,.85),.012,g.met);kure(1.75,1.1,.87,.03,.03,.04,mat('#222222',.4));kure(1.3,1.2,.48,.1,.05,.14,g.tah);cubuk((1.3,1.2,.6),(1.3,1.2,.95),.018,g.koyu)
    tombul(1.5,1,2,2.3,.05,.05,0)
def temel(g):
    kutu(.15,.15,0,2.7,1.7,.03,mat('#f0d49c',.95,'gurultu','#dcb878',5,.9),.02);t=mat('#eab06c',.8,'tahta','#d4934c',5,.4,ada=.18)
    for i in range(3):
        for j in range(4):kutu(.45+(j*.02),.5+j*.15,.03+i*.07,1.25,.12,.06,t,.008)
    for i in range(3):
        for j in range(3-i):kutu(2.0+j*.24+i*.12,.6,.03+i*.13,.22,.4,.12,mat('#b0603c',.9,'gurultu','#8f4526',14,.4,ada=.2),.012)
    kutu(.62,1.4,0,.07,.07,.95,g.koyu,.01);kutu(.38,1.46,.55,.62,.04,.42,g.bey,.012);[kutu(.46,1.5,.84-i*.1,.46-.12*(i==2),.008,.03,mat('#9a8d78',.9),0) for i in range(3)];kutu(1.55,1.35,.03,.4,.3,.22,g.tah,.02);cubuk((1.4,1.5,.2),(1.0,1.5,.25),.018,g.tah);silindir(2.05,1.44,.13,.13,.06,mat('#1f1d1e',.85),eksen='Y',n=20)
def citx(g):citp(g,(0,0),(1,0),adim=.25)
def city(g):citp(g,(0,0),(0,1),adim=.25)
def kopru(g):
    n=26
    for i in range(n):x=i*.15;z=.05+.16*math.sin(i/(n-1)*math.pi);kutu(x+.005,-.12,z,.14,2.04,.05,g.tah,.01)
    for y in(-.1,1.88):
        P=[(q*3.9,y,.05+.16*math.sin(q*math.pi)) for q in[i/8 for i in range(9)]];[cubuk((a[0],a[1],a[2]),(a[0],a[1],a[2]+.42),.035,g.koyu) for a in P];[cubuk((P[i][0],y,P[i][2]+h),(P[i+1][0],y,P[i+1][2]+h),.026,g.tah) for i in range(8) for h in(.2,.4)]
def ot(g,k):
    R=random.Random(k);cimen([(.5+R.gauss(0,.06),.5+R.gauss(0,.06),0) for _ in range(11)],mat('#9ade4c',.6,ada=.15),.2,.26,k,.3)
    if k%2:cicekler([(.5+R.gauss(0,.14),.5+R.gauss(0,.14),.12+R.random()*.05) for _ in range(3)],mat(['#ffffff','#ffd23a','#d8a0ff','#ff9ab8'][k//2%4],.5),.085,k)
def tasl(g,k):
    R=random.Random(k*7+1)
    for i in range(1+k%3):s=R.uniform(.12,.18);kure(.5+R.gauss(0,.14),.5+R.gauss(0,.12),s*.4,s*1.15,s,s*.8,g.tas,18,girinti=.0,tohum=k+i)
    cimen([(.5+R.gauss(0,.2),.55+R.gauss(0,.14),0) for _ in range(9)],mat('#9ade4c',.6,ada=.15),.15,.24,k)
def cali(g):calilar(g,[(.5,.5,.24),(.68,.42,.18),(.34,.62,.17)])
def patates(g,e):
    m=mat('#74c84a',.55,ada=.2);P=mat('#e8b870',.6,'gurultu','#d8a254',8,.2)
    for x,y,R in bitkiYer(3 if e<3 else 2,.02,12):
        r_={1:.1,2:.15,3:.2}[e];yapraklar([(x,y,Z0+r_*.8,r_),(x+.05,y+.04,Z0+r_*.5,r_*.8)],{1:16,2:34,3:46}[e],.15,m,int(x*80+y*9),.35,.85)
        if e==2:cicekler([(x+R.uniform(-.1,.1),y+R.uniform(-.06,.12),Z0+r_*1.9) for _ in range(2)],mat('#f4ecff',.5),.06)
        if e==3:
            for a in(.1,.8,1.5,2.3):kure(x+math.cos(a)*.2,y+math.sin(a)*.2,Z0+.035,.095,.075,.065,P,16,don_=('Z',a*2))
def aycicek(g,e):
    st=mat('#6cc044',.6);yp=mat('#7ccc48',.55,ada=.15);h={1:.24,2:.6,3:.82}[e];Y=[]
    for x,y,R in bitkiYer(3 if e<3 else 2,.02,14):
        hh=h*R.uniform(.92,1.08);cubuk((x,y,Z0-.02),(x,y,Z0+hh),.026,st,.02,8)
        for k in range(4 if e>1 else 3):a=k*1.9+R.random();Y.append((x,y,Z0+hh*(.25+k*.17),yon((math.cos(a),math.sin(a),.5),R,.05),.24 if e>1 else .16))
        if e==2:kure(x,y,Z0+hh+.03,.07,.07,.08,yp,14)
        if e==3:
            d=Vector((.62,.62,.5)).normalized();M=d.to_track_quat('Z','Y').to_matrix();c=Vector((x,y,Z0+hh+.04));kure(*(c+d*.02),.115,.115,.1,mat('#8a5230',.8,'gurultu','#6e3e22',20,.5),20)
            coklu(([(p[0]*.95,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),[(*(c+M@Vector((math.cos(a)*.085,math.sin(a)*.085,0))),M@Matrix.Rotation(a-math.pi/2,3,'Z')@Matrix.Rotation(-math.pi/2+.25+(q%2)*.2,3,'X'),.17) for q in range(14) for a in[q/14*TAU]],mat('#ffd02e',.45,ada=.1))
    coklu(YAPRAK,Y,yp)
def lavanta(g,e):
    R=random.Random(5);h={1:.16,2:.3,3:.38}[e];S=[];K=mat('#a87cf0' if e>2 else '#b4d49a',.6,ada=.15);T=[]
    for x,y,_ in bitkiYer(3,.015,15):
        cimen([(x+R.gauss(0,.03),y+R.gauss(0,.03),Z0) for _ in range(12)],mat('#8fcf6a',.6,ada=.15),h*.7,.16,int(x*50+y*9),.3)
        if e>1:
            for k in range(8):
                M=Matrix.Rotation(R.gauss(0,.24),3,'X')@Matrix.Rotation(R.gauss(0,.24),3,'Y');S.append((x,y,Z0,M,h));
                for q in range(5):p=M@Vector((0,0,h+q*.034));kure(x+p.x,y+p.y,Z0+p.z,.03-.0035*q,.03-.0035*q,.028,K,8)
    if S:coklu(sapT(.02),S,mat('#8fcf6a',.6))
def kovan(g):
    kutu(.2,.24,.18,.6,.54,.06,g.tah,.02);[cubuk((a,b,0),(a,b,.2),.035,g.koyu) for a in(.27,.73) for b in(.3,.72)];s=mat('#ffcf5a',.8,'gurultu','#eeb23a',16,.8)
    for k,(r_,z) in enumerate(((.25,.29),(.27,.37),(.265,.45),(.24,.53),(.2,.605),(.14,.67),(.07,.72))):kure(.5,.5,z,r_,r_,.052,s,30)
    kure(.62,.7,.35,.07,.06,.06,mat('#7a4a28',.9));kure(.5,.5,.77,.035,.035,.03,s)
    for x,y,z in((.95,.62,.62),(.2,.95,.5),(.75,.98,.82)):
        kure(x,y,z,.055,.045,.045,mat('#ffd02e',.4),14);kure(x-.012,y+.008,z,.018,.05,.048,mat('#4a3020',.5),12);[kure(x+q*.03,y-q*.03,z+.055,.03,.018,.035,mat('#eef8ff',.2),10) for q in(1,-1)]
def tente(x,y,w,d,z0,z1,m1,n=8):
    b=w/n
    for i in range(n):
        m=m1 if i%2==0 else mat('#fffaf0',.8);V=[];F=[];S=[(0,z1),(d*.5,(z0+z1)/2+.03),(d,z0),(d+.02,z0-.1)]
        for k,(q,z) in enumerate(S):
            for u in range(5):t=u/4;V.append((x+(i+t)*b,y+q,z-(math.sin(t*math.pi)*.05 if k==3 else 0)))
        F=[(k*5+q,k*5+q+1,k*5+q+6,k*5+q+5) for k in range(3) for q in range(4)];ag(V,F,m,duz=True).modifiers.new('s','SOLIDIFY').thickness=.02
def kafe(g):
    temelt(g);govde(.2,.2,.07,1.5,1.2,.86,.66,mat('#c4f0dc',.9,'gurultu','#aee6cc',5,.2));besik(.2,.2,.93,1.5,1.2,.66,mat('#ff9a5a',.7,'gurultu','#f28444',6,.2,ada=.1),e=.14,kenar=g.bey);kapi(g,.32,1.4,.32,.62,mat('#ff7f66',.5),.07);pen(g,.9,1.4,.4,'y',.6,.36,0);pen(g,1.7,.55,.42,'x',.34,.34)
    tente(.78,1.42,.92,.3,.78,.96,mat('#ff7f66',.8))
    # fincan tabelası
    c=mat('#ffffff',.3);cubuk((1.75,.3,1.0),(2.0,.3,1.0),.02,g.koyu);cevir([(.06,-.1),(.11,-.06),(.13,.06),(.12,.07)],c,1.93,.3,.84);kure(1.93,.3,.9,.115,.115,.02,mat('#9a5a34',.4))
    # masa, şemsiye
    silindir(1.42,1.76,.07,.09,.03,g.koyu);cubuk((1.42,1.76,.07),(1.42,1.76,.92),.018,g.bey);silindir(1.42,1.76,.32,.2,.03,g.bey,n=26)
    for i in range(8):
        a,b=i/8*TAU,(i+1)/8*TAU;P=lambda t,q,z:(1.42+math.cos(t)*q,1.76+math.sin(t)*q,z);ag([P(a,.36,.74),P(b,.36,.74),P(b,.2,.88),P(b,.01,.94),P(a,.01,.94),P(a,.2,.88)],[(0,1,2,5),(5,2,3,4)],mat('#ffd24a',.7) if i%2 else mat('#fffaf0',.7),duz=True).modifiers.new('s','SOLIDIFY').thickness=.015
    for a in(.6,3.5):silindir(1.42+math.cos(a)*.29,1.76+math.sin(a)*.29*.8,.07,.075,.16,mat('#ff7f66',.5),.085,n=18)
    tombul(.95,.85,1.7,1.7,.1,.04,.08)
def tatlici(g):
    temelt(g);govde(.2,.2,.07,1.5,1.2,.86,.7,mat('#ffd0e0',.9,'gurultu','#ffbcd2',5,.2));kr=mat('#fffaf4',.35,ss=.1);besik(.2,.2,.93,1.5,1.2,.7,mat('#ff8fb8',.55,'gurultu','#ff7aa8',6,.15,ada=.06),e=.14,kenar=kr)
    e=.14;z=.93-e*.7/.6
    for i in range(12):x=.1+i*.155;kure(x,1.54,z+.02-.03*(i%3),.085,.06,.1+.035*(i%3),kr,14)
    for i,c in enumerate(['#ffd24a','#7ad0ff','#a8e06a','#c89aff','#ff6a6a']*3):t=.15+(i*37%80)/100;x=.2+(i*53%150)/100;cubuk((x,1.54-t*.72,z+.07+t*.84),(x+.07,1.54-t*.72-.02,z+.09+t*.84),.018,mat(c,.4))
    kapi(g,.32,1.4,.32,.62,mat('#8fd8ff',.5),.07);pen(g,.95,1.4,.4,'y',.5,.38,2);pen(g,1.7,.55,.42,'x',.34,.34)
    kl=mat('#f0b05a',.7,'gurultu','#dc9440',22,.8);cevir([(.03,-.02),(.17,.42),(.175,.44)],kl,1.5,1.72,.1)
    for x,y,zz,q,c in((1.44,1.77,.62,.15,'#ff8fb8'),(1.57,1.68,.64,.15,'#fff0b0'),(1.5,1.72,.83,.145,'#a8e8d0')):kure(x,y,zz,q,q,q*.95,mat(c,.5,'gurultu',c,10,.3),22)
    kure(1.5,1.72,1.0,.05,.05,.05,mat('#ff3f4c',.2));tombul(.95,.85,1.7,1.7,.1,.04,.08)
def keciagil(g):agilb(g,('#b4d86a',.95,'gurultu','#c8d47a',4,.6),mat('#ffc04a',.7,'gurultu','#f0a832',6,.2,ada=.12),mat('#f4d0b0',.7,'tahta','#e4b48c',5,.4,ada=.1),1);cimli(g,3300,.1,.1,2.9,1.9)
def keci(g,k=0):
    b=mat('#fbeedc',.6,ss=.08);d=mat('#c89a78',.6);t=mat('#7a5844',.6);q=.025 if k==1 else 0;kure(-.04,0,.4,.29,.18,.185,b,30);leke((-.04,0,.4),(.29,.18,.185),(-.5,.8,.4),.5,d);leke((-.04,0,.4),(.29,.18,.185),(-.2,-.1,1),.4,d)
    for a,c,e in((-.2,.1,q),(-.2,-.1,-q),(.12,.1,-q),(.12,-.1,q)):silindir(a+e,c,.05,.042,.26,b,.05,n=14);silindir(a+e,c,0,.05,.09,t,.046,n=14,pah=.012)
    cubuk((-.3,0,.48),(-.38,0,.56),.035,b,.02);hx,hz=(.36,.27) if k==2 else (.3,.6-(.01 if k==1 else 0));cubuk((.16,0,.46),(hx-.04,0,hz-.04),.11,b,.1,16);kure(hx,0,hz,.145,.14,.145,b,28);kure(hx+.1,0,hz-.055,.09,.095,.075,mat('#fff8ee',.6),22);kure(hx+.18,0,hz-.03,.022,.035,.018,mat('#ff9aa0',.5),12)
    for s_ in(1,-1):
        goz((hx+.115,s_*.072,hz+.035),.04,(1,s_*.4,.1));kure(hx+.09,s_*.115,hz-.04,.024,.022,.02,mat(YANAK,.6),12);kure(hx-.03,s_*.19,hz+.03,.035,.085,.03,d,16)
        P=[(hx-.02,s_*.05,hz+.12),(hx-.05,s_*.065,hz+.21),(hx-.12,s_*.08,hz+.27),(hx-.2,s_*.09,hz+.27)];[cubuk(P[i],P[i+1],.032-.008*i,mat('#d8b48a',.4),.024-.008*i,10) for i in range(3)]
    cubuk((hx+.1,0,hz-.11),(hx+.085,0,hz-.2),.032,b,.004);kure(hx-.02,0,hz+.135,.06,.05,.04,b,12)
def iskele(g):
    for i in range(13):kutu(i*.155,.12,.14,.145,.78,.05,g.tah,.012)
    for a in(.08,1.0,1.92):
        for b in(.1,.92):silindir(a,b,-.12,.055,.5,g.koyu,n=14);kure(a,b,.38,.06,.06,.03,g.bey,12)
    P=[(1.62+t*.5,.3-t*.12,.2+t*1.05-t*t*.25) for t in[i/7 for i in range(8)]];[cubuk(P[i],P[i+1],.022-.0018*i,mat('#e8a04a',.5)) for i in range(7)];cubuk(P[-1],(P[-1][0]+.12,P[-1][1],.0),.004,g.bey);kure(P[-1][0]+.12,P[-1][1],.02,.04,.04,.045,mat('#ff5a4a',.3),14)
    silindir(1.2,.68,.19,.12,.2,mat('#58a8ea',.4),.14,n=22);silindir(1.2,.68,.37,.13,.01,mat('#48bdec',.25),n=22);kure(1.22,.7,.4,.05,.09,.04,mat('#ff9a50',.4),14);kutu(.3,.3,.19,.34,.42,.18,g.tah,.03)
def gemi(g):
    # gövde y boyunca, burun +y
    n=22;V=[];hu=mat('#ff7f66',.35);PR=[]
    for i in range(n+1):
        t=i/n;w=.62*min(1,(t+.12)*3)**.5*max(0.02,1-max(0,(t-.45)/.55)**2.2);ust=.42+.2*max(0,(t-.5)/.5)**2+.06*max(0,(.2-t)/.2);PR.append((t*2.7+.1,w,ust))
        for q,z in((-1,ust),(-.82,.1),(-.4,-.02),(.4,-.02),(.82,.1),(1,ust)):V.append((1+q*w*(1 if abs(q)==1 else .9),t*2.7+.1,z))
    F=[(i*6+q,(i+1)*6+q,(i+1)*6+q+1,i*6+q+1) for i in range(n) for q in range(5)]+[(0,1,2,3,4,5)];o=ag(V,F,hu,duz=True);o.modifiers.new('s','SOLIDIFY').thickness=.03
    dk=[(1-w*.96,y,.32) for y,w,u in PR]+[(1+w*.96,y,.32) for y,w,u in reversed(PR)];ag(dk,[tuple(range(len(dk)))],g.tah)
    for s_ in(1,-1):[cubuk((1+s_*PR[i][1],PR[i][0],PR[i][2]+.01),(1+s_*PR[i+1][1],PR[i+1][0],PR[i+1][2]+.01),.035,g.bey,n=10) for i in range(n)];[cubuk((1+s_*PR[i][1]*.985,PR[i][0],PR[i][2]*.55),(1+s_*PR[i+1][1]*.985,PR[i+1][0],PR[i+1][2]*.55),.025,mat('#fffaf0',.5),n=8) for i in range(n)]
    kutu(.62,.35,.32,.76,.7,.5,mat('#fffaf0',.5),.06);kutu(.54,.27,.82,.92,.86,.08,mat('#58b4ee',.5),.035);[silindir(1.38,y,.6,.1,.03,g.bey,eksen='X',n=22) or silindir(1.395,y,.6,.075,.03,g.cam,eksen='X',n=22) for y in(.54,.86)];pen(g,.86,1.05,.48,'y',.26,.24,0)
    silindir(1,.52,.9,.13,.32,mat('#ff7f66',.4),.12,n=24);silindir(1,.52,1.1,.128,.07,g.bey,.126,n=24)
    for i,(x,y,ad) in enumerate(((.66,1.35,'elma'),(1.04,1.35,'portakal'),(.68,1.75,'misir'),(1.04,1.75,'yesil'))):kasa(g,x,y,.32,.32,.36,.2,ad,.045,i)
    cubuk((1,2.3,.35),(1,2.3,1.05),.02,g.koyu);ag([(1.02,2.3,1.03),(1.34,2.3,.93),(1.02,2.3,.82)],[(0,1,2)],mat('#ffd24a',.6)).modifiers.new('s','SOLIDIFY').thickness=.015
    for y in(.7,1.6):kure(1.6 if y<1 else 1.58,y,.2,.035,.12,.12,mat('#4a4a58',.7),18)
# ---------- ürün simgeleri: merkez (0,0,0), ölçü ~1 birim ----------
def basakD(g,x,y,z,M,s):
    R=random.Random(int(x*99+y*7));cubuk((x,y,z),tuple(Vector((x,y,z))+M@Vector((0,0,.75*s))),.014*s,mat('#c9a24a',.7));Z=[]
    for q in range(20):
        u=M@Matrix.Rotation(q*2.4,3,'Z')@Matrix.Rotation(.38,3,'X');o=Vector((x,y,z))+M@Vector((0,0,(.68+q*.022)*s));kure(o.x+(u@Vector((0,0,.05*s))).x,o.y+(u@Vector((0,0,.05*s))).y,o.z+(u@Vector((0,0,.05*s))).z,.034*s,.034*s,.06*s,mat('#dba035',.5,'gurultu','#c08622',14,.2),10);Z.append((*o,u,.24*s))
    coklu(([(p[0]*.05,p[1],p[2]) for p in BICAK[0]],BICAK[1]),Z,mat('#e6bd5a',.7))
def i_bugday(g):
    for i in range(9):a=(i-4)*.13;basakD(g,(i-4)*.012,(4-i)*.012+(i%2)*.05,-.62,Matrix.Rotation(a*.7,3,'Y')@Matrix.Rotation(a*.7,3,'X'),1.05+.05*(i%2))
    silindir(0,0,-.32,.12,.09,mat('#a83226',.7))
def i_misir(g):
    dn=Matrix.Rotation(.32,3,'Y')@Matrix.Rotation(.2,3,'X');n=0
    for j in range(17):
        t=j/16;r=.2*math.sqrt(max(0,1-(t-.25)**2/.62)) if t>.25 else .2;z=-.42+j*.063
        for i in range(12):a=(i+.5*(j%2))/12*TAU;v=dn@Vector((math.cos(a)*r,math.sin(a)*r,z));kure(v.x,v.y,v.z,.05,.05,.038,mat('#eeb92c',.35,ada=.1),10)
    o=dn@Vector((0,0,0));cubuk(tuple(dn@Vector((0,0,-.45))),tuple(dn@Vector((0,0,.55))),.17,mat('#e2ac24',.6),.06)
    U=([(-.02,0,0),(.02,0,0),(.3,.07,.35),(-.3,.07,.35),(.26,.12,.7),(-.26,.12,.7),(0,.34,1.05)],[(0,1,2,3),(3,2,4,5),(5,4,6)])
    for a,s in((.6,.9),(2.5,.95),(4.4,.9),(-.5,.8)):M=dn@Matrix.Rotation(a,3,'Z');p=dn@Vector((0,0,-.55));oo=ag([tuple(p+M@Vector((v[0],v[1]+.12,v[2]))*s) for v in U[0]],U[1],mat('#7faa3c',.6,ada=.15),duz=True,alt=2);oo.modifiers.new('s','SOLIDIFY').thickness=.015
    cubuk(tuple(dn@Vector((0,0,-.72))),tuple(dn@Vector((0,0,-.5))),.05,mat('#8fae4c',.7))
def i_havuc(g):
    dn=Matrix.Rotation(.45,3,'Y')@Matrix.Rotation(-.35,3,'X');m=mat('#e8741c',.45,'gurultu','#cf5e12',9,.3)
    for k,(sx,sy) in enumerate(((0,0),(.26,-.26))):
        S=Vector((sx,sy,-.02*k));pr=[(.03,-.62),(.07,-.5),(.12,-.25),(.155,0),(.175,.15),(.15,.24),(.04,.26)];n=20;V=[]
        for r,z in pr:V+=[tuple(S+dn@Vector((math.cos(i/n*TAU)*r,math.sin(i/n*TAU)*r,z))) for i in range(n)]
        ag(V,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(6) for i in range(n)],m,duz=True);R=random.Random(k);Y=[]
        for q in range(9):
            d=dn@(Vector((R.gauss(0,.3),R.gauss(0,.3),1)).normalized());o=S+dn@Vector((0,0,.24));cubuk(tuple(o),tuple(o+d*.42),.014,mat('#7fae3c',.6))
            for w in range(9):p=o+d*(.14+w*.035);Y+=[(p.x,p.y,p.z,d.to_track_quat('Z','Y').to_matrix()@Matrix.Rotation(w*1.7,3,'Z')@Matrix.Rotation(sg*.9,3,'X'),.13) for sg in(1,-1)]
        coklu(([(p[0]*.6,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),Y,mat('#5f9e36',.6,ada=.3))
def i_cilek(g):cilekM(-.18,.18,-.02,.4,1);cilekM(.26,-.2,.0,.36,1)
def domM(x,y,z,s):
    kure(x,y,z,s,s,s*.86,mat('#ff4a36',.18),36);coklu(([(p[0]*.55,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),[(x,y,z+s*.84,Matrix.Rotation(i*1.257,3,'Z')@Matrix.Rotation(1.3,3,'X'),s*.75) for i in range(5)],mat('#5f9438',.6,ada=.15));cubuk((x,y,z+s*.8),(x+.03,y,z+s*1.12),s*.07,mat('#6a8a3a',.7))
def i_domates(g):domM(-.16,.16,-.02,.42);domM(.34,-.24,-.08,.34)
def i_kabak(g):kabakM(0,0,-.5,.58,g)
def yumM(x,y,z,s,c,M):
    n=28;k=18;V=[]
    for j in range(k+1):
        p=math.pi*j/k
        for i in range(n):r=math.sin(p)*(1-.16*math.cos(p));v=M@Vector((math.cos(i/n*TAU)*r*.76,math.sin(i/n*TAU)*r*.76,math.cos(p)))*s;V.append((x+v.x,y+v.y,z+v.z))
    ag(V,[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(k) for i in range(n)],mat(c,.45,'gurultu',c,14,.06,ss=.1),duz=True)
def i_yumurta(g):yumM(-.24,.2,-.05,.42,'#e8c4a0',Matrix.Rotation(-.25,3,'Y'));yumM(.24,-.05,-.03,.44,'#f4ead9',Matrix.Rotation(.2,3,'Y'));yumM(.12,.42,-.2,.36,'#dba97e',Matrix.Rotation(1.2,3,'X'))
def cevir(pr,m,x=0,y=0,z=0,n=36):
    V=[]
    for r,h in pr:V+=[(x+math.cos(i/n*TAU)*r,y+math.sin(i/n*TAU)*r,z+h) for i in range(n)]
    return ag(V,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(pr)-1) for i in range(n)]+[tuple(range(n-1,-1,-1)),tuple((len(pr)-1)*n+i for i in range(n))],m,duz=True)
def i_sut(g):cevir([(.27,-.62),(.3,-.58),(.3,.1),(.26,.24),(.14,.4),(.13,.55)],mat('#f8f4ea',.12,ss=.1));cevir([(.15,.52),(.16,.54),(.16,.68),(.14,.7)],mat('#3b7fb0',.35));cevir([(.306,-.3),(.306,-.05)],mat('#3b7fb0',.5));[kure(.21+a,.21-a,-.17+b,.05,.05,.07,mat('#f8f4ea',.5),12) for a,b in((0,0),(.07,.02),(-.07,-.02))]
def i_yun(g):
    R=random.Random(2);m=mat('#efe5d0',.95,'gurultu','#d5c7a8',30,1.2);kure(0,0,-.03,.5,.5,.46,m)
    for k in range(34):
        ax=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized();q=ax.to_track_quat('Z','Y').to_matrix();h=R.uniform(-.28,.28);r=math.sqrt(.51**2-h*h);P=[Vector((0,0,-.03))+q@Vector((math.cos(i/22*TAU)*r,math.sin(i/22*TAU)*r,h)) for i in range(23)];[cubuk(P[i],P[i+1],.024,m,n=6) for i in range(22)]
    for a in(.0,.5):cubuk((-.5+a*.3,.3,.55),(.45,-.1-a,-.35),.02,g.tah);kure(-.5+a*.3,.3,.55,.045,.045,.045,g.koyu)
def i_un(g):
    m=mat('#dcc79c',.95,'gurultu','#c2a975',30,.4);cevir([(.34,-.6),(.44,-.5),(.47,-.2),(.42,.1),(.28,.24),(.24,.28),(.33,.44),(.34,.46),(.26,.42)],m);kure(0,0,.4,.29,.29,.12,mat('#f8f4ea',.95,'gurultu','#ece6d8',18,.3));silindir(0,0,.235,.255,.05,mat('#a83226',.8));
    for i in range(5):a=.785+(i-2)*.09;basakD(g,math.cos(a)*.47,math.sin(a)*.47,-.45,Matrix.Rotation((i-2)*.16,3,Vector((1,1,0)).normalized())@Matrix.Identity(3),.42)
def i_ekmek(g):
    m=mat('#b06a26',.6,'gurultu','#8a4a16',5,.25);ic=mat('#e9c385',.9,'gurultu','#d2a25a',12,.3);un=mat('#f3e6cc',.95)
    for k,(oy,oz) in enumerate(((-.2,.0),(.24,-.16))):
        n=30;V=[];kk=26;d=Vector((1,-1,0)).normalized();e=Vector((1,1,0)).normalized()
        for a in range(kk+1):
            t=a/kk;r=.215*math.sin(math.pi*min(1,max(.02,t)))**.42;c=d*((t-.5)*1.45)+e*oy
            for b in range(n):
                q=b/n*TAU;zz=math.sin(q);y=.0
                for w in range(4):
                    u=(t-.5)*6.2-(w-1.5)*1.15-math.cos(q)*.5;y+=(-.03 if zz>.25 else 0)*math.exp(-(u/.13)**2)+(.025 if zz>.2 else 0)*math.exp(-((abs(u)-.26)/.12)**2)
                rr=r+y*min(1,r/.15);p=c+e*math.cos(q)*rr+Vector((0,0,oz+zz*rr*.82));V.append(tuple(p))
        ag(V,[(a*n+b,a*n+(b+1)%n,(a+1)*n+(b+1)%n,(a+1)*n+b) for a in range(kk) for b in range(n)]+[tuple(range(n)),tuple(kk*n+b for b in range(n))],m,duz=True)
        for w in range(4):
            c=d*((w-1.5)*.27)+e*oy+Vector((0,0,oz+.168));o=kure(0,0,0,.15,.034,.016,ic,14);o.matrix_world=Matrix.Translation((c.x,-c.y,c.z))@Matrix.Rotation(.2,4,'Z')
def i_misirek(g):
    m=mat('#e0a63a',.85,'gurultu','#c98a22',20,.4);u=mat('#c07e24',.8,'gurultu','#a5661a',14,.3)
    for x,y,z in((-.5,-.2,-.42),(-.12,.18,-.42),(-.32,-.05,-.08)):kutu(x,y,z,.56,.5,.3,m,.04);kutu(x+.005,y+.005,z+.27,.55,.49,.05,u,.03)
    kutu(-.12,.12,.25,.2,.16,.08,mat('#f3df8a',.4,ss=.2),.02)
def i_kek(g):
    k=mat('#e6b96c',.9,'gurultu','#d19c4a',22,.4);kr=mat('#fbf5ea',.5,ss=.1);silindir(0,0,-.5,.52,.2,k,n=40);silindir(0,0,-.31,.535,.07,kr,n=40,pah=.03);silindir(0,0,-.29,.5,.05,mat('#c22a3c',.3));silindir(0,0,-.24,.52,.2,k,n=40);silindir(0,0,-.05,.55,.1,kr,.53,n=40,pah=.04)
    for i in range(12):a=i/12*TAU;kure(math.cos(a)*.47,math.sin(a)*.47,.07,.085,.085,.07,kr,14);kure(math.cos(a+.2)*.54,math.sin(a+.2)*.54,-.07-.05*(i%3),.05,.05,.1,kr,12)
    for i in range(5):a=i*1.257;cilekM(math.cos(a)*.24,math.sin(a)*.24,.17,.13,1)
    cilekM(0,0,.24,.15,1);silindir(0,0,-.55,.66,.05,mat('#dfe7ea',.2),n=44)
def i_yag(g):
    t=mat('#f0d06a',.4,'gurultu','#e6c04e',4,.05,ss=.2);silindir(0,0,-.42,.72,.05,mat('#e9eef0',.2),n=44);kutu(-.42,-.26,-.36,.84,.52,.36,t,.03);kutu(.1,.28,-.36,.12,.26,.3,t,.02,dn=((.1,.3,-.36),'X',-.35));kutu(-.18,-.12,.0,.3,.22,.06,t,.02)
def i_peynir(g):
    m=mat('#e9b93a',.45,'gurultu','#dba628',4,.06,ss=.15);A=.62;V=[(-.62,.3,-.35),(.42,.62,-.35),(.45,-.42,-.35)];V+=[(v[0],v[1],.18) for v in V];o=ag(V,[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],m,pah=.03);d=mat('#b98718',.7)
    for t,z,r in((.25,-.12,.075),(.55,.02,.1),(.78,-.2,.07),(.45,-.24,.055)):kure(-.62+1.04*t,.3+.32*t+.02,z,r,.035,r,d)
    for y,z,r in((.35,-.05,.09),(-.05,-.2,.075),(-.2,.03,.06)):kure(.435,y,z,.035,r,r,d)
    for a,b,r in((-.1,.2,.09),(.2,.0,.07)):kure(a,b,.185,r,r,.02,d)
def kavanoz(g,c,kp,mey):
    cevir([(.36,-.55),(.42,-.5),(.42,.18),(.34,.3),(.33,.34)],mat(c,.12,'gurultu',c,3,.02));cevir([(.35,.32),(.37,.34),(.37,.46),(.33,.49)],mat('#d9b45a',.3,metal=.8));b=mat(kp,.9,'gurultu',kp,20,.25);V=[];n=44
    for r,z in((0.001,.53),(.3,.52),(.39,.47),(.5,.36)):V+=[(math.cos(i/n*TAU)*r*(1+(.06*math.sin(i/n*TAU*11) if z<.4 else 0)),math.sin(i/n*TAU)*r*(1+(.06*math.sin(i/n*TAU*11) if z<.4 else 0)),z) for i in range(n)]
    ag(V,[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(3) for i in range(n)],b,duz=True).modifiers.new('s','SOLIDIFY').thickness=.012;silindir(0,0,.38,.385,.03,mat('#96643c',.9))
    E=[];n=16
    for i in range(n+1):a=.785+(i/n-.5)*1.25;E+=[(math.cos(a)*.428,math.sin(a)*.428,-.38),(math.cos(a)*.428,math.sin(a)*.428,.08)]
    ag(E,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],mat('#f5eedd',.85),duz=True);v=.785;mey(math.cos(v)*.45,math.sin(v)*.45,-.13)
def i_recel(g):kavanoz(g,'#9f1730','#c8545e',lambda x,y,z:cilekM(x,y,z,.13,1))
def i_sos(g):kavanoz(g,'#c23a1a','#6f9a48',lambda x,y,z:domM(x,y,z,.13))
def i_kazak(g):
    v=Vector((1,1,0)).normalized();r=Vector((1,-1,0)).normalized();m=mat('#3f6f96',.95,'gurultu','#305a7c',34,1.2);w=mat('#efe4d0',.95,'gurultu','#d9cbb0',34,1.2);q=lambda a,z,o=0:tuple(r*a+v*o+Vector((0,0,z)))
    L=[(0,0,-.1,.62)];V=[]
    def kap(a,b,ra,rb,mm):
        a,b=Vector(a),Vector(b);d=(b-a).to_track_quat('Z','Y').to_matrix();n=26;V=[]
        for t in[i/6 for i in range(7)]:
            c=a.lerp(b,t);R=ra+(rb-ra)*t
            for i in range(n):
                e=r*math.cos(i/n*TAU)*R[0]+v*math.sin(i/n*TAU)*R[1]+Vector((0,0,0));u=(b-a).normalized();rr=(r-u*r.dot(u)).normalized() if abs(u.z)>.4 else Vector((0,0,1));e=rr*math.cos(i/n*TAU)*R[0]+v*math.sin(i/n*TAU)*R[1];V.append(tuple(c+e))
        return ag(V,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(6) for i in range(n)]+[tuple(range(n)),tuple(6*n+i for i in range(n))],mm,duz=True)
    A=lambda a,b:np.array((a,b));kap(q(0,-.55),q(0,.38),A(.4,.17),A(.43,.18),m);kap(q(0,-.62),q(0,-.52),A(.41,.19),A(.41,.19),w)
    for s in(1,-1):kap(q(s*.3,.28),q(s*.72,-.28),A(.17,.14),A(.12,.11),m);kap(q(s*.7,-.25),q(s*.77,-.35),A(.135,.125),A(.135,.125),w)
    kap(q(0,.34),q(0,.5),A(.2,.15),A(.17,.13),w);kap(q(0,.08),q(0,.2),A(.424,.183),A(.427,.184),w)
    for i in range(9):a=(i-4)*.088;p=Vector(q(a,-.1,.16*math.sqrt(max(0,1-(a/.42)**2))+.015));kure(p.x,p.y,p.z,.03,.03,.045,w,10)
def i_para(g):
    al=mat('#e2a92a',.28,'gurultu','#c98e1a',5,.05,metal=.75);v=Vector((1,1,.35)).normalized();M=v.to_track_quat('Z','Y').to_matrix()
    def p(o,rr,h0,h1,m):
        n=48;V=[]
        for r_,h in((rr*.96,h0),(rr,h0+.02),(rr,h1-.02),(rr*.96,h1)):V+=[tuple(Vector(o)+M@Vector((math.cos(i/n*TAU)*r_,math.sin(i/n*TAU)*r_,h))) for i in range(n)]
        ag(V,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(3) for i in range(n)]+[tuple(range(n)),tuple(3*n+i for i in range(n))],m,duz=False)
    p((0,0,0),.6,-.07,.07,al);p((0,0,0),.48,.0,.085,mat('#f2c84e',.3,metal=.6));Y=[(*(M@Vector((0,-.3+q*.11,.1))),M@Matrix.Rotation(-math.pi/2,3,'X')@Matrix.Rotation(s*.75,3,'Y'),.26) for q in range(5) for s in(1,-1)];o=coklu(YAPRAK,Y,al);o.modifiers.new('s','SOLIDIFY').thickness=.04
def i_hediye(g):
    k=mat('#b8302a',.6);s=mat('#e8b838',.4);kutu(-.4,-.4,-.55,.8,.8,.62,k,.02);kutu(-.44,-.44,.05,.88,.88,.18,mat('#c93a32',.6),.02);kutu(-.09,-.405,-.55,.18,.81,.6,s,0);kutu(-.405,-.09,-.55,.81,.18,.6,s,0);kutu(-.09,-.45,.05,.18,.9,.19,s,0);kutu(-.45,-.09,.05,.9,.18,.19,s,0)
    for a in(.3,1.9,3.4,5.0):P=[(math.cos(a)*t*.36,math.sin(a)*t*.36,.24+math.sin(u)*.22) for t,u in((0,0),(.5,1),(1,1.6),(1.1,2.4),(.7,2.9),(.1,3.1))];[cubuk(P[i],P[i+1],.05,s) for i in range(5)]
    kure(0,0,.27,.09,.09,.07,s)
def i_su(g):
    m=mat('#4f8fb0',.35,'gurultu','#3f7a99',3,.05,metal=.4);silindir(-.12,.12,-.5,.36,.66,m,.33,n=36);d=Vector((1,-1,0)).normalized();o=Vector((-.12,.12,-.3))+d*.3;u=o+d*.42+Vector((0,0,.62));cubuk(o,u,.09,m,.045,16);cubuk(u-Vector((0,0,.0)),u+d*.1+Vector((0,0,.09)),.07,m,.15,20)
    P=[Vector((-.12,.12,.12))-d*.28+Vector((0,0,0))]+[Vector((-.12,.12,.12))+d*(math.cos(a)*-.3)+Vector((0,0,math.sin(a)*.42)) for a in[i/10*math.pi for i in range(1,11)]];[cubuk(P[i],P[i+1],.035,m) for i in range(10)]
def i_elma(g):
    def e(x,y,z,s,c):
        n=36;k=18;V=[]
        for j in range(k+1):
            p=math.pi*j/k
            for i in range(n):q=i/n*TAU;w=math.sin(p)**.8*(1+.05*math.cos(5*q)*(p>2));V.append((x+math.cos(q)*w*s,y+math.sin(q)*w*s,z+s*.95*(math.cos(p)*(1-.3*math.exp(-(math.sin(p)/.35)**2)))))
        ag(V,[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(k) for i in range(n)],mat(c,.18),duz=True);cubuk((x,y,z+s*.6),(x+.05,y,z+s*1.15),s*.07,g.koyu);coklu(YAPRAK,[(x+.03,y,z+s*.95,Matrix.Rotation(1.0,3,'Y'),s*.75)],mat('#7ccc44',.5))
    e(.3,-.22,-.02,.34,'#b4e04a');e(-.16,.18,-.08,.44,'#ff4a48')
def i_turta(g):
    h=mat('#e8a04a',.6,'gurultu','#cf8230',6,.2);cevir([(.5,-.32),(.66,-.02),(.7,.02),(.62,.05)],mat('#e9f0f4',.3));kure(0,0,-.02,.6,.6,.2,mat('#ffb84a',.5),36)
    for i in range(-3,4):
        for y in(0,1):
            w=math.sqrt(max(.02,.58**2-(i*.16)**2));P=[(t*w,i*.16) for t in(-1,-.6,-.2,.2,.6,1)];P=[(b,a) if y else (a,b) for a,b in P];z=lambda a,b:.2*math.sqrt(max(0,1-(a*a+b*b)/.36))+.0;[cubuk((*P[j],z(*P[j])+.015*y),(*P[j+1],z(*P[j+1])+.015*y),.042,h,n=8) for j in range(5)]
    for i in range(26):a=i/26*TAU;kure(math.cos(a)*.63,math.sin(a)*.63,.04,.095,.095,.075,h,14)
def i_patates(g):
    m=mat('#e8b870',.6,'gurultu','#d49c50',5,.2);n=mat('#c08a48',.7)
    for x,y,z,a in((-.22,.22,-.08,.5),(.28,-.1,-.12,-.4),(.0,.0,.22,.1)):
        kure(x,y,z,.36,.27,.26,m,30,don_=('Z',a),girinti=.03)
        for q in(.3,1.1,-.4):kure(x+math.cos(q)*.27,y+math.sin(q+.4)*.22,z+.08*math.sin(q*3),.03,.03,.02,n,8)
def i_aycicek(g):
    d=Vector((1,1,.5)).normalized();M=d.to_track_quat('Z','Y').to_matrix();c=Vector((0,0,.12));kure(*(c+d*.05),.24,.24,.22,mat('#8a5230',.8,'gurultu','#6e3e22',16,.6),28)
    for k in(0,1):coklu(YAPRAK,[(*(c-d*.03*k+M@Vector((math.cos(a)*.18,math.sin(a)*.18,0))),M@Matrix.Rotation(a-math.pi/2,3,'Z')@Matrix.Rotation(-math.pi/2+.2+.1*k,3,'X'),.42) for q in range(13) for a in[(q+k*.5)/13*TAU]],mat(['#ffd02e','#ffb820'][k],.45,ada=.06),duz=True).modifiers.new('s','SOLIDIFY').thickness=.015
    cubuk(c-d*.1,(0,0,-.68),.045,mat('#6cc044',.6));coklu(YAPRAK,[(0,0,-.4,yon((1,-1,.5),random.Random(1),0),.36),(0,0,-.48,yon((-1,1,.4),random.Random(2),0),.36)],mat('#7ccc48',.5))
def i_lavanta(g):
    R=random.Random(2)
    for i in range(9):
        a=(i-4)*.12;M=Matrix.Rotation(a*.75,3,'Y')@Matrix.Rotation(a*.75,3,'X');cubuk(tuple(M@Vector((0,0,-.65))),tuple(M@Vector((0,0,.2))),.016,mat('#7cc058',.6))
        for q in range(8):
            for w in range(3):v=M@Vector((math.cos(w*2.1+q)*.045,math.sin(w*2.1+q)*.045,.12+q*.065));kure(v.x,v.y,v.z,.045,.045,.04,mat('#a87cf0' if (q+w)%2 else '#c09cff',.5),8)
    silindir(0,0,-.3,.12,.09,mat('#ffd24a',.5))
def i_kiraz(g):
    m=mat('#e0224e',.14);y=mat('#6cb03e',.5)
    for x,yy,z in((-.26,.2,-.2),(.26,-.2,-.28)):kure(x,yy,z,.3,.3,.28,m,30);P=[Vector((x,yy,z+.25)).lerp(Vector((.05,-.05,.62)),t)+Vector((0,0,.0)) +Vector((x,yy,0))*.35*math.sin(t*math.pi) for t in[i/7 for i in range(8)]];[cubuk(P[i],P[i+1],.025,y) for i in range(7)]
    coklu(YAPRAK,[(.05,-.05,.6,yon((1,-1,.25),random.Random(1),0),.45)],y,duz=True)
def i_bal(g):
    kavanoz(g,'#ffa81e','#ffe08a',lambda x,y,z:[kure(x+q*.0,y,z+q*.05,.05,.05,.03,mat('#ffb82e',.4),14) for q in(-1,0,1)])
def i_kecisut(g):i_sut(g);cubuk((-.2,.0,.62),(-.32,.12,.78),.03,mat('#d8b48a',.4),.01);cubuk((.0,-.2,.62),(.12,-.32,.78),.03,mat('#d8b48a',.4),.01)
def i_balik(g):
    b=mat('#58b4ee',.25,'gurultu','#48a0de',4,.05);d=Vector((1,-1,0)).normalized();e=Vector((1,1,0)).normalized();n=30;V=[]
    for i in range(23):
        t=i/22;w=.3*math.sin(math.pi*min(1,t*.94+.03))**.75*(1-.35*t);c=-d*(t-.42)*1.25
        for q in range(n):a=q/n*TAU;V.append(tuple(c+e*math.cos(a)*w*.6+Vector((0,0,math.sin(a)*w*1.05))))
    ag(V,[(i*n+q,i*n+(q+1)%n,(i+1)*n+(q+1)%n,(i+1)*n+q) for i in range(22) for q in range(n)]+[tuple(range(n)),tuple(22*n+q for q in range(n))],b,duz=True);f=mat('#ffb03a',.4)
    for z in(1,-1):kure(*(-d*.76+Vector((0,0,z*.13))),.05,.05,.18,f,16,don_=(Vector((-1,-1,0)),z*.7))
    kure(0,0,.3,.13,.13,.12,f,16,don_=None);p=d*.02+e*.19;kure(p.x,p.y,-.05,.12,.12,.07,f,14);goz(d*.3+e*.135+Vector((0,0,.07)),.085,e+d*.4,(.2,.2,1));kure(*(d*.36+e*.09+Vector((0,0,-.05))),.045,.045,.035,mat(YANAK,.6),12)
def i_cips(g):
    k=mat('#ff6a5a',.5);d=Vector((1,-1,0)).normalized();e=Vector((1,1,0)).normalized();V=[]
    for z,w,t in((-.6,.3,.16),(.1,.42,.22)):V+=[tuple(d*a*w+e*b*t+Vector((0,0,z))) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
    ag(V,[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],k,pah=.02).modifiers.new('s','SOLIDIFY').thickness=.03;R=random.Random(4)
    for i in range(20):o=d*R.uniform(-.34,.34)+e*R.uniform(-.14,.14);u=o*1.25+Vector((0,0,.38+R.random()*.34));cubuk(o+Vector((0,0,-.2)),u,.05,mat('#ffcf4a',.6,ada=.08),n=4)
    kure(*(e*.23+Vector((0,0,-.22))),.13,.13,.15,mat('#ffd24a',.5),20)
def kase(c,z=-.2):cevir([(.2,-.5),(.24,-.5),(.5,-.28),(.62,.0),(.6,.02),(.55,.0)],mat(c,.3));silindir(0,0,-.54,.24,.05,mat(c,.3),n=36)
def i_corba(g):
    kase('#58b4ee');silindir(0,0,-.03,.575,.045,mat('#ff9a30',.35),n=44);P=[(math.cos(a*.5)*(.06+a*.028),math.sin(a*.5)*(.06+a*.028),.02) for a in range(13)];[cubuk(P[i],P[i+1],.026,mat('#fffaf0',.4)) for i in range(12)];coklu(YAPRAK,[(.25,.1,0,yon((1,.3,.5),random.Random(1),0),.2),(.22,.12,0,yon((.2,1,.5),random.Random(1),0),.18)],mat('#7ccc48',.5))
def i_pizza(g):
    silindir(0,0,-.1,.66,.08,mat('#e8a04a',.7,'gurultu','#d08430',7,.3),n=48);silindir(0,0,-.03,.58,.03,mat('#ff6a3a',.5),n=48);kure(0,0,-.02,.54,.54,.06,mat('#ffd86a',.45,'gurultu','#ffca4a',5,.3),40)
    for i in range(26):a=i/26*TAU;kure(math.cos(a)*.62,math.sin(a)*.62,.0,.09,.09,.075,mat('#e8a04a',.7),12)
    for i in range(7):a=i*2.4;q=.12+i*.055;silindir(math.cos(a)*q,math.sin(a)*q,.02,.095,.03,mat('#e8443a',.4),n=20)
    coklu(YAPRAK,[(math.cos(a)*.3,math.sin(a)*.3,.05,yon((math.cos(a),math.sin(a),.4),random.Random(1),0),.15) for a in(1,2.6,4.4,5.6)],mat('#6cc044',.5))
def i_balikek(g):
    e=mat('#e8a55a',.7,'gurultu','#d08c3e',6,.2);kure(0,0,-.2,.62,.36,.17,e,34,don_=('Z',-.78));kure(0,0,.17,.62,.36,.2,e,34,don_=('Z',-.78));d=Vector((1,-1,0)).normalized();v=Vector((1,1,0)).normalized();yapraklar([(d.x*t+v.x*.16,d.y*t+v.y*.16,-.04,.13) for t in(-.45,-.2,.05,.3,.48)],60,.17,mat('#8fdc48',.5,ada=.15),3);b=mat('#8fd0f4',.35)
    for t in(-.32,.02,.36):kure(*(d*t+v*.2+Vector((0,0,.0))),.2,.2,.07,b,20)
    for t in(-.15,.22):kure(*(d*t+v*.32+Vector((0,0,-.06))),.1,.1,.03,mat('#ff5a46',.3),16)
def i_dondurma(g):
    cevir([(.02,-.75),(.3,-.02),(.31,.02)],mat('#f0b05a',.7,'gurultu','#d8903a',14,1));[kure(x,y,z,.29,.29,.27,mat(c,.5,'gurultu',c,8,.3),28) for x,y,z,c in((-.16,.16,.16,'#ff8fb0'),(.17,-.17,.16,'#fff2c4'),(0,0,.46,'#ff6f8e'))];kure(0,0,.74,.075,.075,.07,mat('#ff3f4c',.15),16)
def i_kurabiye(g):
    m=mat('#e8ac58',.75,'gurultu','#d4923c',8,.4);b=mat('#ffb82e',.2)
    for x,y,z in((-.2,.12,-.22),(.2,-.16,-.12),(.02,.06,.06)):kure(x,y,z,.42,.42,.11,m,34);[kure(x+math.cos(a)*q,y+math.sin(a)*q,z+.095,.06,.06,.035,b,12) for a,q in((0,.0),(1,.22),(2.3,.24),(3.6,.2),(4.9,.24))]
def i_buket(g):
    R=random.Random(3);P=[(R.uniform(-.34,.34),R.uniform(-.34,.34)) for _ in range(9)];st=mat('#6cc044',.6)
    for i,(x,y) in enumerate(P):
        z=.28+.16*(1-(x*x+y*y)*4);cubuk((x*.25,y*.25,-.45),(x,y,z),.018,st)
        if i%3==0:cicekler([(x,y,z)],mat('#ffd02e',.4),.2,i)
        else:[kure(x+math.cos(k*2.1)*.035,y+math.sin(k*2.1)*.035,z-.12+k*.045,.055,.055,.05,mat('#a87cf0',.5),10) for k in range(8)]
    cevir([(.08,-.68),(.42,.12),(.45,.14)],mat('#ffc4dc',.6),0,0,0,20).modifiers.new('s','SOLIDIFY').thickness=.015;silindir(0,0,-.36,.215,.09,mat('#ff6f91',.4),.255,n=24);yapraklar([(0,0,.1,.32)],40,.24,mat('#7ccc48',.5,ada=.15),4)
def i_elmas(g):
    m=mat('#4cc8ff',.08,metal=.1);n=8;R=[(.36,.34),(.6,.12),(.0,-.62)];V=[]
    for rr,z in R[:2]:V+=[(math.cos((i+.5)/n*TAU)*rr,math.sin((i+.5)/n*TAU)*rr,z) for i in range(n)]
    V+=[(0,0,.34),(0,0,-.62)];K=[('#8fe4ff',[(i,(i+1)%n,2*n) for i in range(n)]),('#5cd0ff',[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(0,n,2)]),('#a8ecff',[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(1,n,2)]),('#38b0f4',[(n+i,2*n+1,n+(i+1)%n) for i in range(0,n,2)]),('#6cd4ff',[(n+i,2*n+1,n+(i+1)%n) for i in range(1,n,2)])]
    for c,F in K:ag(V,F,mat(c,.12,isik=.12))
    kure(.2,.12,.36,.05,.05,.02,mat('#ffffff',.2,isik=1.2),10)
def i_kese(g):
    m=mat('#e8a45a',.8,'gurultu','#d48c42',12,.4);kure(0,0,-.2,.5,.5,.42,m,34);cevir([(.3,.1),(.17,.24),(.2,.3),(.34,.46),(.3,.48)],m);silindir(0,0,.22,.185,.07,mat('#ff6a5a',.5),n=24);v=.785
    for x,y,z in((math.cos(v)*.5,math.sin(v)*.5,-.2),):o=silindir(0,0,-.02,.22,.05,mat('#ffcf3a',.25),n=30);M=Vector((1,1,.2)).normalized().to_track_quat('Z','Y').to_matrix().to_4x4();N=Matrix.Diagonal((1,-1,1,1));o.matrix_world=Matrix.Translation((x,-y,z))@N@M@N
    for x,y,z in((.42,-.3,-.55),(-.34,.46,-.55),(.1,.56,-.57)):silindir(x,y,z,.17,.06,mat('#ffcf3a',.25,ada=.05),n=28)
def i_kart(g):
    v=Vector((1,1,.35)).normalized();u=Vector((1,-1,0)).normalized();w=v.cross(u);w=w if w.z>0 else -w;P=lambda a,b,c=0:tuple(u*a+w*b+v*c)
    def lev(a,b,A,B,c0,c1,m,p):ag([P(a,b,c0),P(A,b,c0),P(A,B,c0),P(a,B,c0),P(a,b,c1),P(A,b,c1),P(A,B,c1),P(a,B,c1)],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,pah=p)
    lev(-.62,-.42,.62,.42,-.05,.05,mat('#4cc48a',.4),.04);lev(-.55,-.35,.55,.35,.05,.07,mat('#fff6d8',.5),.01);lev(-.55,.14,.55,.35,.07,.085,mat('#ffcf3a',.35),.005);S=[]
    for i in range(10):a=i/10*TAU+math.pi/2;q=.17 if i%2==0 else .08;S.append(P(-.28+math.cos(a)*q,-.1+math.sin(a)*q,.09))
    ag(S+[P(-.28,-.1,.13)],[(i,(i+1)%10,10) for i in range(10)],mat('#ff9a3a',.3));[lev(.0,b,.45,b+.055,.07,.085,mat('#d8c49a',.7),0) for b in(-.02,-.14,-.26)]
def i_orak(g):
    m=mat('#c9d6de',.2,metal=.7);d=Vector((1,-1,0)).normalized();u=Vector((0,0,1));o=Vector((0,0,.12));V=[];n=26
    for i in range(n+1):
        t=i/n;a=-.6+t*3.6;R=.46;w=.13*math.sin(math.pi*min(1,t*.9+.1))**.6*(1-t*.55);c=d*math.cos(a)+u*math.sin(a)
        for q in(R-w,R):p=o+c*q;V+=[tuple(p+Vector((.02,.02,0))),tuple(p-Vector((.02,.02,0)))]
    F=[]
    for i in range(n):k=i*4;F+=[(k,k+4,k+6,k+2),(k+1,k+3,k+7,k+5),(k+2,k+6,k+7,k+3),(k,k+1,k+5,k+4)]
    ag(V,F,m,duz=False);p=o+d*math.cos(-.6)*.43+u*math.sin(-.6)*.43;cubuk(p,p-d*.12-u*.5,.075,mat('#ff7a5c',.4),.085,16);cubuk(p+u*.04,p-d*.02-u*.07,.085,g.sar,.085,16)
def i_yildiz(g):
    """seviye rozeti: dört yapraklı yonca"""
    v=Vector((1,1,.35)).normalized();r=Vector((1,-1,0)).normalized();u=v.cross(r);u=u if u.z>0 else -u;yp=mat('#5cc05a',.3,'gurultu','#48ae4c',3,.05);ic=mat('#8fe07e',.4)
    P=[r*.05-u*.1+v*-.05,r*.12-u*.4,r*.26-u*.68];[cubuk(P[i],P[i+1],.055,yp,.05,12) for i in range(2)]
    for q in range(4):
        a=q*math.pi/2+math.pi/4;d=r*math.cos(a)+u*math.sin(a);e=-r*math.sin(a)+u*math.cos(a);V=[];n=40
        for k,(o,z) in enumerate(((.02,-.06),(1,-.05),(1.04,.02),(.92,.1),(.45,.13),(.02,.1))):
            for i in range(n):
                t=i/n*TAU;R=.5*(1-.0)*(abs(math.sin(t))*math.sqrt(abs(math.cos(t)))/(math.sin(t)+1.4)-math.sin(t)*.9+1.0) if 0 else 1
                hx=16*math.sin(t)**3/17;hy=(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17;c=d*(.33+.31*hy*o)+e*.31*hx*o+v*z;V.append(tuple(c))
        ag(V,[(k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i) for k in range(5) for i in range(n)]+[tuple(range(n)),tuple(5*n+i for i in range(n))],yp,duz=True);cubuk(d*.12+v*.12,d*.42+v*.135,.018,ic,.006,8)
# ---------- kayan zeminler: 6x6 karelik desen, kenarları birleşir ----------
NP=6
def dose(o,k=2):
    for a in range(-k,k+1):
        for b in range(-k,k+1):
            if a or b:q=o.copy();kos(q);q.location=(a*NP,b*NP,0)
def z_cim(g,c='#93c957',c2='#8ac04f',boy=.05,n=30000,yap=0):
    R=random.Random(11);dose(ag([(0,0,0),(NP,0,0),(NP,NP,0),(0,NP,0)],[(0,1,2,3)],mat('#84b84a',.95)));dal=[(R.uniform(0,NP),R.uniform(0,NP),R.uniform(.3,.8)) for _ in range(26)];P=[(R.uniform(0,NP),R.uniform(0,NP),0) for _ in range(n)]
    a=n//2;import ortak;o=None
    for m,L,t in((mat(c,.75,ada=.22),P[:a],1),(mat(c2,.75,ada=.22),P[a:],2)):R2=random.Random(t);dose(coklu(([(p[0]*.17,p[1],p[2]) for p in BICAK[0]],BICAK[1]),[(*p,Matrix.Rotation(R2.random()*TAU,3,'Z')@Matrix.Rotation(R2.gauss(0,.45),3,'X'),boy*R2.uniform(.6,1.3)) for p in L],m))
    if yap:dose(coklu(YAPRAK,[(R.uniform(0,NP),R.uniform(0,NP),boy*.8,yon((0,0,1),R,1.5),R.uniform(.07,.12)) for _ in range(260)],mat('#7cbc52',.7,ada=.2)))
def z_orman(g):z_cim(g,'#70b04a','#66a543',.07,26000,1)
def dalga(kat,R,boy,adim=96):
    K=[(R.randint(-kat,kat),R.randint(-kat,kat),R.random()*TAU,R.uniform(.4,1)) for _ in range(26)];K=[k for k in K if k[0] or k[1]];n=adim;xs=np.linspace(0,NP,n+1);X,Y=np.meshgrid(xs,xs);Z=sum(a/math.hypot(p,q)*np.sin(TAU*(p*X+q*Y)/NP+f) for p,q,f,a in K)*boy
    return np.stack([X.ravel(),Y.ravel(),Z.ravel()],1).tolist(),[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]
def z_toprak(g):
    R=random.Random(5);V,F=dalga(16,R,.016,140);dose(ag(V,F,mat('#f6d99c',.95),duz=True));T=([(1,0,0),(.3,.95,0),(-.8,.6,0),(-.8,-.6,0),(.3,-.95,0),(.1,0,.7)],[(0,1,5),(1,2,5),(2,3,5),(3,4,5),(4,0,5)])
    for m,n,s in((mat('#e2c490',.9,ada=.12),120,.035),(mat('#ffe8b8',.95,ada=.1),260,.024),(mat('#e4bf80',.95,ada=.1),220,.02)):dose(coklu(T,[(R.uniform(0,NP),R.uniform(0,NP),.01,Matrix.Rotation(R.random()*6,3,'Z'),s*R.uniform(.5,1.5)) for _ in range(n)],m))
def z_meydan(g):
    R=random.Random(8);dose(ag([(0,0,0),(NP,0,0),(NP,NP,0),(0,NP,0)],[(0,1,2,3)],mat('#dcc08c',.95)));m=mat('#fdeac4',.7,'gurultu','#f2d8a6',5,.3,ada=.09);n=13;b=NP/n;VV=[];FF=[]
    for j in range(n):
        for i in range(9):
            w=NP/9;x=i*w+(j%2)*w/2+R.uniform(-.015,.015);y=j*b+R.uniform(-.01,.01);w2,d2,h=w-.045+R.uniform(-.02,.01),b-.04,R.uniform(.035,.06);k=len(VV);p=.035
            VV+=[(x,y,0),(x+w2,y,0),(x+w2,y+d2,0),(x,y+d2,0),(x+p,y+p,h),(x+w2-p,y+p,h),(x+w2-p,y+d2-p,h),(x+p,y+d2-p,h)];FF+=[tuple(k+q for q in f) for f in[(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]]
    dose(ag(VV,FF,m,pah=.03))
    cim=coklu(([(p[0]*.2,p[1],p[2]) for p in BICAK[0]],BICAK[1]),[(R.uniform(0,NP),(R.randint(0,n))*b-.02,0,Matrix.Rotation(R.random()*6,3,'Z')@Matrix.Rotation(R.gauss(0,.4),3,'X'),.06) for _ in range(500)],mat('#a4dc50',.8,ada=.2));dose(cim)
def z_su(g):
    R=random.Random(6);V,F=dalga(7,R,.02,120);m=mat('#35aee2',.28);dose(ag(V,F,m,duz=True))
# ---------- liste: ad -> (kur, w,h, ax,ay, ölçek, gölge) ----------
def boyut(en,boy,h,p=26):return((en+boy)*32+2*p+22,(en+boy)*16+h+p+10,boy*32+p,h+p)
L={}
def ekle(ad,f,en,boy,h,S=2,golge=1,p=26):L[ad]=(f,*boyut(en,boy,h,p),S,golge)
for a,en,boy,h in(('ev',3,2,96),('ambar',2,2,84),('pano',2,1,66),('tezgah',2,1,70),('degirmen',2,2,100),('firin',2,2,88),('mandira',2,2,74),('mutfak',2,2,80),('dokuma',2,2,76),('kumes',3,2,46),('ahir',3,2,46),('agil',3,2,46),('cicek',1,1,20),('saman',1,1,34),('korkuluk',1,1,58),('elma',1,1,72),('elma0',1,1,72),('kiraz',1,1,72),('kiraz0',1,1,72),('kovan',1,1,46),('kafe',2,2,76),('tatlici',2,2,80),('keciagil',3,2,46),('iskele',2,1,56),('gemi',2,3,62),('golet',2,2,24),('cesme',3,2,52),('degirmenk',3,2,78),('saat',3,2,142),('sahne',3,2,104),('temel',3,2,44),('tarla',1,1,8),('agac1',1,1,84),('agac2',1,1,78),('agac3',1,1,90),('agac4',1,1,80),('cam1',1,1,90),('cam2',1,1,78),('cali',1,1,24)):ekle(a,globals()[a],en,boy,h,p=44 if a[:3] in('aga','cam','elm','kir') else 26)
ekle('agil_on',agil_on,3,2,24,golge=0)
for k in range(8):ekle(f'degirmen_kol{k}',lambda g,k=k:degirmen_kol(g,k),2,2,130,golge=0)
for k in range(4):ekle(f'cark{k}',lambda g,k=k:carkk(g,k),3,2,60,golge=0)
ekle('fide',fide,1,1,14)
for a,h in(('bugday',34),('misir',50),('havuc',22),('cilek',18),('domates',40),('kabak',22),('patates',26),('aycicek',48),('lavanta',28)):
    for e in(1,2,3):ekle(f'{a}{e}',lambda g,a=a,e=e:globals()[a](g,e),1,1,h)
for a in('tavuk','inek','koyun','keci','kopek'):
    for k in range(3 if a!='kopek' else 2):
        for y,n in(('r',0),('l',1)):L[f'{a}{k}{y}']=(lambda g,a=a,k=k,n=n:(globals()[a](g,k),dondur(-math.pi/2) if n else 0),*((52,48,26,34) if a=='tavuk' else (104,84,52,58)),2.4,1)
L['ordek']=(ordek,40,30,20,20,2.4,0)
for i in range(4):
    for k in range(4):L[f'kisi{i}{k}']=(lambda g,i=i,k=k:kisi(g,i,k),64,64,28,50,2.4,1)
    L[f'portre{i}']=(lambda g,i=i:portre(g,i),108,108,54,87,1.6,0)
L['kamyon_dolu']=(lambda g:kamyon(g,1),150,120,56,54,2,1);L['kamyon_bos']=(lambda g:kamyon(g,0),150,120,56,54,2,1);L['kamyon_don']=(lambda g:kamyon(g,0,-1),150,120,56,54,2,1)
L['citx']=(citx,60,60,12,34,2,1);L['city']=(city,60,60,42,34,2,1);L['kopru']=(kopru,260,160,80,34,2,1)
for k in range(8):L[f'ot{k}']=(lambda g,k=k:ot(g,k),40,40,20,14,2,1)
for k in range(3):L[f'tas{k}']=(lambda g,k=k:tasl(g,k),56,44,28,12,2,1)
for a in('bugday','misir','havuc','cilek','domates','kabak','yumurta','sut','yun','patates','aycicek','lavanta','kiraz','bal','kecisut','balik','cips','corba','pizza','balikek','dondurma','kurabiye','buket','elma','turta','elmas','kese','kart','orak','yildiz','un','ekmek','misirek','kek','yag','peynir','recel','sos','kazak','para','hediye','su'):L['i_'+a]=(globals()['i_'+a],72,72,36,36,2,0)
for a in('cim','orman','toprak','meydan','su'):L['z_'+a]=(globals()['z_'+a],NP*64,NP*32,NP*32,0,1.5,0)
if __name__=='__main__':
    cik=sys.argv[1];ad=sys.argv[2:] or list(L);bilgi={}
    for a in ad:
        t=time.time();f,w,h,ax,ay,S,gl=L[a];sifir();g=G()
        if gl:zemin_yakala()
        f(g)
        if a[:2]=='i_' or a[:3]=='por':bpy.context.scene.view_settings.exposure=-.1
        kamera(w,h,ax,ay,S,f'{cik}/{a}.png');print(a,round(time.time()-t,1),'sn',flush=True)
