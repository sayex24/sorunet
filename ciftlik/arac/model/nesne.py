"""Plum Hollow nesneleri. Her işlev nesneyi (0,0)-(en,boy) karelerine kurar. Kullanım: python nesne.py <çıktı klasörü> ad ad ..."""
import sys,time,json;sys.path.insert(0,__file__.rsplit('/',1)[0] if '/' in __file__ else '.')
from ortak import *
def G():
    """ortak gereçler"""
    class g:pass
    g.siva=mat('#f1e2c4',.9,'gurultu','#dbc7a2',8,.25);g.tas=mat('#a89e8e',.9,'gurultu','#827a6e',7,.6,ada=.15);g.kir=mat('#a8472a',.75,'gurultu','#80351c',14,.3,ada=.2);g.tah=mat('#96643c',.72,'tahta','#66421f',5,.45,ada=.18);g.koyu=mat('#6a4326',.75,'tahta','#452a16',5,.45,ada=.15);g.bey=mat('#efe8d8',.6,'tahta','#d3c9b3',5,.2);g.cam=mat('#2c4f68',.08);g.kapi=mat('#2f746f',.5,'tahta','#22524f',5,.3)
    g.yes=mat('#6f9e3a',.55,ada=.35);g.cali=mat('#5f9438',.6,ada=.35);g.top=mat('#74492b',.95,'gurultu','#4d2e1a',10,.9);g.met=mat('#9aa0a4',.35,metal=.85);g.sar=mat('#e2b23c',.6,ada=.2);g.kum=mat('#cbb287',.95,'gurultu','#b39a70',6,.5)
    return g
def pen(g,x,y,z,yz,w=.3,h=.38,cic=1,dog=None):
    dog=dog or g.bey
    if yz=='y':
        kutu(x-.04,y,z-.04,w+.08,.05,h+.08,dog);kutu(x,y+.045,z,w,.012,h,g.cam,0);kutu(x+w/2-.01,y+.05,z,.02,.02,h,dog,0);kutu(x,y+.05,z+h/2,w,.02,.02,dog,0)
        if cic:
            R=random.Random(int(x*99));kutu(x-.06,y+.03,z-.13,w+.12,.13,.1,g.tah);yapraklar([(x+w*(i+.5)/4,y+.1,z-.02,.07) for i in range(4)],260,.05,g.cali,7);cicekler([(x+R.random()*w,y+.11+R.random()*.06,z+.03+R.random()*.04) for _ in range(12)],mat(['#e0405a','#f08a2c','#d85aa0'][cic%3],.5,ada=.2),.032)
    else:kutu(x,y-.04,z-.04,.05,w+.08,h+.08,dog);kutu(x+.045,y,z,.012,w,h,g.cam,0);kutu(x+.05,y+w/2-.01,z,.02,.02,h,dog,0);kutu(x+.05,y,z+h/2,.02,w,.02,dog,0)
def kapi(g,x,y,w=.34,h=.66,m=None,z=.1):kutu(x-.05,y,z,w+.1,.05,h+.06,g.bey);kutu(x,y+.04,z,w,.03,h,m or g.kapi);kure(x+w-.06,y+.085,z+h*.48,.018,.018,.018,g.sar,10);kutu(x-.12,y+.07,0,w+.24,.22,.09,g.tas,.03)
def kap(g,x,y,z,r,h,m=None):silindir(x,y,z,r,h,m or g.tah,r*1.08)
def calilar(g,L):
    for a,b,r in L:yapraklar([(a,b,r*.95,r),(a+r*.7,b-.05,r*.75,r*.75)],int(4200*r),.065,g.cali,int(a*97))
def ev(g):
    kutu(.18,.13,0,2.44,1.64,.1,g.tas,.03);govde(.3,.25,.1,2.15,1.4,.95,.85,g.siva);besik(.3,.25,1.05,2.15,1.4,.85,g.kir,kenar=g.bey);pen(g,.52,1.65,.5,'y');pen(g,1.88,1.65,.5,'y',cic=2);pen(g,2.45,.8,.5,'x');kapi(g,1.17,1.65);kutu(.78,.62,1.4,.24,.24,.85,mat('#a5583c',.85,'tugla','#7d3f2a',9),.01);kutu(.75,.59,2.22,.3,.3,.07,g.tas);calilar(g,[(.25,1.86,.16),(2.62,1.82,.17),(2.72,1.4,.13)])
def ambar(g):
    k=mat('#a83226',.7,'tahta','#7d2219',5,.45,ada=.16);kutu(.1,.1,0,1.75,1.75,.08,g.tas,.03);govde(.2,.2,.08,1.5,1.5,1.0,.85,k,1);besik(.2,.2,1.08,1.5,1.5,.85,mat('#6d5a50',.8,'gurultu','#4b3c35',12,.4,ada=.18),e=.13,kenar=g.bey)
    x=1.73;kutu(x,.5,.08,.03,.9,.8,g.bey);
    for y in(.54,.97):
        kutu(x+.02,y,.1,.03,.39,.74,mat('#b8402f',.7,'tahta','#8a2a1f',5,.45,ada=.1));cubuk((x+.06,y+.02,.12),(x+.06,y+.37,.82),.026,g.bey);cubuk((x+.06,y+.37,.12),(x+.06,y+.02,.82),.026,g.bey);kutu(x+.03,y,.1,.03,.39,.05,g.bey);kutu(x+.03,y,.79,.03,.39,.05,g.bey)
    kutu(x,.8,1.2,.03,.3,.32,g.bey);kutu(x+.02,.84,1.24,.02,.22,.24,mat('#2a1a12',.9));pen(g,.5,1.72,.5,'y',cic=0);pen(g,1.12,1.72,.5,'y',cic=0);saman_(g,.18,1.86,0,.5)
def saman_(g,x,y,z,s=1,ek=0):
    m=mat('#d9ae48',.9,'gurultu','#a87c24',22,.9);c=mat('#e8c668',.8,ada=.3);R=random.Random(int(x*50+z*9));w,d,h=.68*s,.5*s,.38*s;kutu(x,y-d,z,w,d,h,m,.05*s);P=[];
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
    besik(.12,.36,1.22,1.76,.44,.22,mat('#3f7f78',.75,'gurultu','#2c5c58',12,.3,ada=.18),e=.08,b=.1)
def urun(g,ad,x,y,z,s,R):
    c={'elma':'#c22f25','portakal':'#e8822a','misir':'#e8bd38','domates':'#d23a24','yesil':'#5f9438','mor':'#6a3a7a'}[ad];kure(x,y,z,s,s,s*.94,mat(c,.35,ada=.12),14)
def kasa(g,x,y,z,w,d,h,ad,s=.055,tohum=1):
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
        m=mat('#2f8a5b',.85,'gurultu','#26744b',9,.15) if i%2==0 else mat('#f3ead6',.85,'gurultu','#ddd2ba',9,.15);V=[];F=[];S=[(.14,1.66),(.34,1.6),(.6,1.47),(.84,1.34),(1.0,1.26),(1.02,1.13)]
        for k,(b,z) in enumerate(S):
            for q in range(5):
                u=q/4;V.append((.04+i*w+u*w,b,z+(-.03*math.sin(u*math.pi) if 0<k<5 else 0)-(math.sin(u*math.pi)*.07 if k==5 else 0)))
        for k in range(5):
            for q in range(4):F.append((k*5+q,k*5+q+1,k*5+q+6,k*5+q+5))
        o=ag(V,F,m,duz=True);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.015
def degirmen(g):
    x,y=1,1;silindir(x,y,0,.84,.1,g.tas,.82,n=40);silindir(x,y,.1,.66,.32,mat('#a89e8e',.9,'tugla','#8a8072',5),.63,n=40);silindir(x,y,.42,.62,1.35,g.siva,.45,n=40)
    for z in(.42,1.74):silindir(x,y,z,.64 if z<1 else .48,.05,g.koyu,.64 if z<1 else .5,n=40)
    m=mat('#4a6f8c',.7,'gurultu','#33516a',12,.3,ada=.18);n=14
    for i in range(n):
        a,b=i/n*TAU,(i+1)/n*TAU;P=lambda t,r,z:(x+math.cos(t)*r,y+math.sin(t)*r,z);yuzey(P(a,.58,1.74),P(b,.58,1.74),P(b,.05,2.4),P(a,.05,2.4),m,.13,ns=6,tohum=i)
    kure(x,y,2.42,.05,.05,.07,g.sar);kapi(g,.8,1.6,.32,.62);
    for t,z in((.35,.9),(1.95,1.25)):
        a=t;c=Vector((math.cos(a),math.sin(a)));r=.56 if z<1 else .53;q=(x+c.x*r,y+c.y*r);silindir(q[0]-c.x*.05,q[1]-c.y*.05,z,.001,.001,g.bey);kure(q[0],q[1],z,.12,.12,.17,g.bey);kure(q[0]+c.x*.03,q[1]+c.y*.03,z,.1,.1,.145,g.cam)
    cuval=mat('#d9c49a',.95,'gurultu','#bda478',25,.4)
    for a,b,s in((1.62,1.5,.17),(1.42,1.74,.15)):kure(a,b,s*.95,s,s*.85,s*1.05,cuval);silindir(a,b,s*1.7,s*.35,s*.35,cuval,s*.55)
def degirmen_kol(g,k):
    hx,hy,hz=1,1.72,1.72;M=lambda v,a:tuple(Matrix.Rotation(a,3,'Y')@Vector(v));bez=mat('#f0e6cf',.9,'gurultu','#dccfae',6,.2);cubuk((hx,1.4,hz),(hx,1.8,hz),.05,g.koyu)
    for i in range(4):
        a=k/8*TAU/4+i*TAU/4+.35;t=lambda v:tuple(Vector(M(v,a))+Vector((hx,hy,hz)));cubuk(t((0,0,0)),t((0,0,1.12)),.026,g.koyu,.018);cubuk(t((.2,.02,.25)),t((.2,.02,1.08)),.012,g.tah)
        for j in range(8):cubuk(t((-.015,.02,.27+j*.115)),t((.21,.02,.27+j*.115)),.009,g.tah)
        o=ag([t((.02,.0,.28)),t((.19,.03,.28)),t((.19,.03,1.05)),t((.02,0,1.05))],[(0,1,2,3)],bez);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.01
    kure(hx,1.8,hz,.085,.07,.085,mat('#a83226',.5))
def temelt(g):kutu(.06,.06,0,1.86,1.86,.07,g.kum,.04)
def firin(g):
    temelt(g);t=mat('#c07a50',.9,'tugla','#a3603c',6.5);govde(.2,.2,.07,1.5,1.3,.82,.68,t);besik(.2,.2,.89,1.5,1.3,.68,mat('#7a5236',.8,'gurultu','#573823',12,.35,ada=.18),e=.12,kenar=g.bey);kapi(g,.32,1.5,.32,.6,mat('#7a4a2a',.6,'tahta','#55311a',5,.3),.07);pen(g,1.7,.6,.42,'x',.34,.34)
    kutu(.44,.42,1.1,.3,.3,.92,t,.01);kutu(.4,.38,2,.38,.38,.07,g.tas)
    kure(1.32,1.55,.2,.36,.26,.5,t,28);kutu(.98,1.52,.07,.68,.32,.14,g.tas,.02);kure(1.32,1.73,.36,.17,.12,.2,mat('#1c0f08',1));kure(1.32,1.76,.3,.12,.1,.12,mat('#ff7a1c',1,isik=5))
    for i in range(3):kure(1.12+i*.2,1.82,.26,.085,.055,.05,mat('#c98438',.7,'gurultu','#9a5a20',12,.3))
def mandira(g):
    temelt(g);w=mat('#eef1ee',.65,'tahta','#d3dad8',5,.3,ada=.05);govde(.2,.2,.07,1.5,1.3,.82,.68,w,1);besik(.2,.2,.89,1.5,1.3,.68,mat('#4f87ab',.7,'gurultu','#386784',12,.3,ada=.17),e=.12,kenar=g.bey);kapi(g,.32,1.52,.32,.6,mat('#3b7196',.5,'tahta','#28536f',5,.3),.07);pen(g,1.05,1.52,.42,'y',.36,.34,2);pen(g,1.72,.6,.42,'x',.34,.34)
    for a,b in((1.2,1.82),(1.44,1.84)):silindir(a,b,.07,.1,.24,g.met,n=24);silindir(a,b,.31,.1,.08,g.met,.06);silindir(a,b,.39,.065,.06,g.met)
    pey=mat('#e9b93a',.55,'gurultu','#d7a02a',6,.1);silindir(.92,1.8,.07,.13,.1,pey,n=30);silindir(.93,1.79,.17,.11,.09,pey,n=30)
def mutfak(g):
    temelt(g);govde(.2,.2,.07,1.5,1.3,.82,.68,mat('#f0d9cf',.9,'gurultu','#dcbfb2',8,.2));besik(.2,.2,.89,1.5,1.3,.68,mat('#7a4470',.7,'gurultu','#5a3053',12,.3,ada=.18),e=.12,kenar=g.bey);kapi(g,.32,1.5,.32,.6,mat('#a83a4c',.5,'tahta','#7f2636',5,.3),.07);pen(g,.98,1.5,.42,'y',.34,.34,1);pen(g,1.7,.6,.42,'x',.34,.34);kutu(.44,.42,1.1,.26,.26,.8,mat('#a5583c',.85,'tugla','#7d3f2a',9),.01);kutu(.41,.39,1.88,.32,.32,.06,g.tas)
    bak=mat('#b8693a',.3,metal=.9);
    for i in range(5):cubuk((1.42+math.cos(i*1.25)*.17,1.74+math.sin(i*1.25)*.13,.09),(1.42-math.cos(i*1.25)*.1,1.74-math.sin(i*1.25)*.1,.14),.03,g.koyu)
    silindir(1.42,1.74,.14,.15,.24,bak,.2,n=32);silindir(1.42,1.74,.375,.185,.012,mat('#8f1230',.15),n=32);R=random.Random(2);[kure(1.42+R.uniform(-.11,.11),1.74+R.uniform(-.1,.1),.39,.03,.03,.025,mat('#b01c38',.2),10) for _ in range(9)]
def dokuma(g):
    temelt(g);govde(.2,.2,.07,1.5,1.3,.84,.68,g.siva);
    for a in(.2,.68,1.16,1.64):kutu(a,1.5,.07,.06,.025,.84,g.koyu,.006)
    for z in(.07,.5,.85):kutu(.2,1.5,z,1.5,.03,.06,g.koyu,.006);kutu(1.7,.2,z,.03,1.3,.06,g.koyu,.006)
    for b in(.2,.82,1.44):kutu(1.7,b,.07,.025,.06,.84+(.6 if b==.82 else 0),g.koyu,.006)
    besik(.2,.2,.91,1.5,1.3,.68,mat('#c08a34',.85,'gurultu','#93651f',12,.4,ada=.2),e=.13,kenar=g.koyu);kapi(g,.3,1.52,.32,.58,mat('#6a4a86',.5,'tahta','#4c3364',5,.3),.07);pen(g,1.26,1.52,.55,'y',.28,.28,0);pen(g,1.72,.98,.55,'x',.28,.28)
    o=(1.32,1.84,.36);t=20
    for i in range(t):
        a,b=i/t*TAU,(i+1)/t*TAU;cubuk((o[0]+math.cos(a)*.27,o[1],o[2]+math.sin(a)*.27),(o[0]+math.cos(b)*.27,o[1],o[2]+math.sin(b)*.27),.022,g.tah)
        if i%2==0:cubuk(o,(o[0]+math.cos(a)*.27,o[1],o[2]+math.sin(a)*.27),.01,g.tah)
    kutu(1.0,1.8,.07,.66,.08,.05,g.koyu)
    for a,b,c in((.82,1.82,'#c0392b'),(.96,1.7,'#2f78a8'),(.72,1.7,'#e0a92c')):kure(a,b,.17,.11,.11,.1,mat(c,.95,'gurultu',c,40,.9))
def citp(g,a,b,m=None,adim=.25,atla=()):
    a,b=Vector((*a,0)),Vector((*b,0));L=(b-a).length;n=round(L/adim);m=m or g.bey;u=(b-a).normalized()
    for z in(.15,.32):cubuk(a+Vector((0,0,z)),b+Vector((0,0,z)),.018,m,n=6)
    for i in range(n+1):
        if i in atla:continue
        p=a.lerp(b,i/n);kutu(p.x-.03,p.y-.022,0,.06,.044,.42 if i%2 else .46,m,.01)
def agilb(g,zem,cat,duv,tahta):
    kutu(.03,.03,0,2.94,1.94,.05,mat(*zem),.03);citp(g,(.12,.12),(2.88,.12));citp(g,(.12,.12),(.12,1.88),atla=(0,));govde(.28,.26,.05,.9,.95,.52,.45,duv,tahta);besik(.28,.26,.57,.9,.95,.45,cat,e=.1,b=.11,kenar=g.bey);kutu(.52,1.22,.05,.42,.03,.42,mat('#2a1a12',.95));kutu(.48,1.22,.05,.04,.05,.46,g.bey);kutu(.94,1.22,.05,.04,.05,.46,g.bey);kutu(.48,1.22,.47,.5,.05,.04,g.bey)
    R=random.Random(8);c=mat('#d9b45a',.9,ada=.3);coklu(([(-.5,-.04,0),(.5,-.04,0),(.5,.04,.03),(-.5,.04,.03)],[(0,1,2,3)]),[(R.uniform(.2,2.8),R.uniform(1.0,1.8) if i%2 else R.uniform(.2,1.8),.055,Matrix.Rotation(R.random()*6,3,'Z'),R.uniform(.05,.1)) for i in range(170)],c)
def cimli(g,n,x0,y0,x1,y1,boy=.07,z=.05,c='#86ab45'):
    R=random.Random(n);cimen([(R.uniform(x0,x1),R.uniform(y0,y1),z) for _ in range(n)],mat(c,.7,ada=.3),boy,.16,n)
def kumes(g):agilb(g,('#d2b483',.95,'gurultu','#b8976a',6,.5),mat('#a8472a',.75,'gurultu','#80351c',14,.3,ada=.2),g.siva,0)
def ahir(g):agilb(g,('#8f9a4c',.95,'gurultu','#a89358',4,.6),mat('#4f87ab',.7,'gurultu','#386784',12,.3,ada=.17),mat('#9a5a3a',.7,'tahta','#6f3d24',5,.4,ada=.15),1);cimli(g,2600,.1,.1,2.9,1.9)
def agil(g):agilb(g,('#8fa650',.95,'gurultu','#a89f5c',4,.6),mat('#7a5a94',.7,'gurultu','#5a4070',12,.3,ada=.18),mat('#d9cbb0',.7,'tahta','#b5a584',5,.4,ada=.1),1);cimli(g,3400,.1,.1,2.9,1.9,.08,c='#94b84e')
def agil_on(g):
    citp(g,(2.88,.12),(2.88,1.88));citp(g,(.12,1.88),(2.88,1.88),atla=(11,));kutu(1.45,1.5,.13,.8,.24,.16,g.tah,.015);kutu(1.5,1.54,.2,.7,.16,.1,mat('#d9b45a',.9,'gurultu','#a87c24',25,.8),.02)
    for a in(1.5,2.14):kutu(a,1.53,0,.06,.18,.14,g.koyu)
def cicek(g):
    kutu(.1,.1,0,.8,.8,.13,g.tas,.03);kutu(.17,.17,.1,.66,.66,.05,g.top);R=random.Random(5);yapraklar([(.5+.24*math.cos(i*1.05),.5+.24*math.sin(i*1.05),.18,.13) for i in range(6)]+[(.5,.5,.22,.16)],1100,.075,g.cali,3)
    for i,c in enumerate(['#d8364f','#f2c230','#f3efe6','#a45ac4']):cicekler([(.5+R.uniform(-.3,.3),.5+R.uniform(-.3,.3),.3+R.uniform(-.02,.08)) for _ in range(9)],mat(c,.5,ada=.12),.062,i)
def korkuluk(g):
    x,y=.5,.5;cubuk((x,y,0),(x,y,1.05),.032,g.koyu);cubuk((x-.45,y+.02,.76),(x+.45,y-.02,.72),.026,g.koyu);mv=mat('#3f6f96',.95,'gurultu','#2f577a',18,.4)
    silindir(x,y,.34,.2,.5,mv,.14,n=20);
    for s in(1,-1):cubuk((x+s*.08,y,.76),(x+s*.36,y,.72),.075,mv,.085,n=14)
    kutu(x-.02,y+.15,.5,.11,.04,.11,mat('#d9a92c',.9),.01,dn=((x,y+.15,.5),'Y',.2));bz=mat('#dcc394',.95,'gurultu','#c2a570',25,.4);kure(x,y,.98,.15,.15,.16,bz);
    for s in(1,-1):kure(x+s*.055+.02,y+.135,1.01,.02,.015,.026,mat('#1a120c',.3),10)
    cubuk((x-.05,y+.15,.93),(x+.09,y+.14,.94),.01,mat('#4a2c1d',.9));hs=mat('#b98a46',.9,'gurultu','#8f642a',20,.6);silindir(x,y,1.08,.29,.025,hs,n=26);silindir(x,y,1.1,.16,.2,hs,.06,n=20);silindir(x,y,1.1,.165,.045,mat('#a83226',.8),.155,n=20);R=random.Random(6);Z=[]
    for s in(1,-1):
        for _ in range(26):Z.append((x+s*.43,y,.735,yon((s*1.2,.2,-.25),R,.45),.17))
    for _ in range(30):a=R.random()*TAU;Z.append((x+math.cos(a)*.17,y+math.sin(a)*.17,.38,yon((math.cos(a)*.5,math.sin(a)*.5,-1),R,.25),.16))
    coklu(([(p[0]*.12,p[1],p[2]) for p in BICAK[0]],BICAK[1]),Z,mat('#e0b94e',.85,ada=.25))
def govdeA(g,x,y,h,r):
    m=mat('#7a5a3c',.9,'gurultu','#4f3823',12,.8);cubuk((x,y,0),(x,y,h),r*1.15,m,r*.75,12)
    for a in(.4,2.3,4.1):cubuk((x,y,h*.72),(x+math.cos(a)*.26,y+math.sin(a)*.26,h*1.3),r*.5,m,r*.3)
def agac(g,c='#6f9e3a',ic='#3f6a24',n=11000,tohum=2,elma=0,s=1,x=.5,y=.5,yb=.085):
    R=random.Random(tohum);govdeA(g,x,y,.72*s,.1*s);T=[]
    for a,b,c_,r in((-.27,.12,.98,.33),(.29,-.04,1.0,.34),(.02,.28,.92,.31),(0,0,1.28,.4),(-.17,-.2,1.22,.31),(.14,.12,1.56,.29),(-.1,.12,1.42,.28)):T.append((x+(a+R.uniform(-.05,.05))*s,y+(b+R.uniform(-.05,.05))*s,(c_+R.uniform(-.06,.06))*s,r*s*R.uniform(.92,1.1)))
    for t in T:kure(*t[:3],t[3]*.8,t[3]*.8,t[3]*.75,mat(ic,.9),14)
    yapraklar(T,n,yb,mat(c,.55,ada=.35),tohum)
    if elma:
        for _ in range(26):
            t=R.choice(T);v=Vector((R.uniform(-.7,1),R.uniform(-.2,1),R.uniform(-.6,.6))).normalized()*t[3]*1.0;kure(t[0]+v.x,t[1]+v.y,t[2]+v.z,.052,.052,.05,mat('#c4281f',.28,ada=.1),12)
def elma(g):agac(g,elma=1,s=.9,tohum=5)
def cam_(g,s=1,tohum=1):
    R=random.Random(tohum);x=y=.5;cubuk((x,y,0),(x,y,2.0*s),.075*s,mat('#5f4530',.9,'gurultu','#3d2b1c',12,.8),.01);Y=[];D=[]
    for k in range(15):
        z=(.35+k*.115)*s;r=(.58-.036*k)*s
        for j in range(int(26-k*1.2)):
            a=R.random()*TAU;ucx,ucy,ucz=x+math.cos(a)*r*R.uniform(.8,1.08),y+math.sin(a)*r*R.uniform(.8,1.08),z-.14*s*(1-k/20);kok=Vector((x,y,z+.07*s));uc=Vector((ucx,ucy,ucz))
            for q in range(9):
                p=kok.lerp(uc,(q+2)/10.5);v=(uc-kok).normalized()
                for sg in(1,-1):
                    yn=Vector((-v.y,v.x,0))*sg*.8+v+Vector((0,0,R.uniform(-.25,.2)));Y.append((p.x,p.y,p.z,yn.to_track_quat('Z','Y').to_matrix(),.12*s*(1.15-q*.07)))
    coklu(([(p[0]*.34,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),Y,mat('#3f7048',.65,ada=.3))
def agac1(g):agac(g)
def agac2(g):agac(g,'#8fb23c','#55761f',tohum=9,s=.92)
def agac3(g):agac(g,'#4f8a3a','#2c5722',tohum=14,s=1.08)
def agac4(g):agac(g,'#e6a3bd','#a86480',tohum=21,s=.95,yb=.07,n=13000)
def cam1(g):cam_(g)
def cam2(g):cam_(g,.84,4)
def golet(g):
    su=mat('#1d7390',.2,'gurultu','#2f8ca6',3,.15);silindir(1,1,-.0,.86,.035,su,n=48);R=random.Random(3)
    for i in range(34):
        a=i/34*TAU+R.uniform(-.04,.04);r=.86+R.uniform(-.03,.03);s=R.uniform(.07,.12);kure(1+math.cos(a)*r,1+math.sin(a)*r,s*.3,s*1.15,s*.95,s*.62,g.tas,12,girinti=.03,tohum=i)
    for a,b in((1.45,1.05),(1.3,.72),(.62,1.35),(.75,.62)):silindir(a,b,.038,.1,.008,mat('#5a9440',.5,ada=.2),n=18)
    cicekler([(1.45,1.05,.07),(.62,1.35,.07)],mat('#ee9ab4',.5),.07);cimen([(1+math.cos(t)*.83+R.uniform(-.06,.06),1+math.sin(t)*.83+R.uniform(-.06,.06),0) for t in[R.uniform(3.5,4.9) for _ in range(70)]],mat('#6a9a3c',.7,ada=.3),.42,.05,3,.18)
    for t in(3.8,4.15,4.5):x,y=1+math.cos(t)*.84,1+math.sin(t)*.84;cubuk((x,y,.3),(x,y,.44),.025,mat('#6a4326',.9))
def ordek(g):
    b=mat('#f4efe2',.8,ss=.1);meta([(0,0,.09,.16,1.2,.8,.62),(-.16,0,.13,.08),(.13,0,.17,.07),(.15,0,.25,.085)],b,.014);kure(.24,0,.24,.05,.03,.014,mat('#e8962a',.4));[kure(.19,s*.05,.28,.011,.011,.013,mat('#0a0808',.1),8) for s in(1,-1)]
def tarla(g):
    kutu(.02,.02,0,.96,.96,.055,g.top,.03);R=random.Random(4)
    for i in range(5):
        o=kure(.5,.12+i*.19,.05,.46,.075,.06,g.top,30,girinti=.06,tohum=i)
    for _ in range(26):s=R.uniform(.01,.024);kure(R.uniform(.08,.92),R.uniform(.08,.92),.08,s,s,s*.7,mat('#8d7a66',.9,ada=.2),6)
Z0=.09
def fide(g):
    Y=[];R=random.Random(1)
    for i in range(5):
        for j in range(5):
            x,y=.12+j*.19,.12+i*.19
            for k in range(4):Y.append((x,y,Z0,yon((math.cos(k*1.57+i),math.sin(k*1.57+i),1.1),R,.15),.11*R.uniform(.8,1.2)))
    coklu(YAPRAK,Y,mat('#79ae3c',.6,ada=.25))
def sapT(r):return([(r,0,0),(-r/2,r*.86,0),(-r/2,-r*.86,0),(r*.7,0,1),(-r*.35,r*.6,1),(-r*.35,-r*.6,1)],[(0,1,4,3),(1,2,5,4),(2,0,3,5)])
def bugday(g,e):
    R=random.Random(7);Y=[];Z=[];K=[];ren={1:('#7fae3c','#7fae3c'),2:('#a9b344','#c4b84a'),3:('#cda54a','#dba235')}[e];hh={1:.26,2:.46,3:.55}[e]
    for i in range(190 if e>1 else 0):
        a,b=.06+R.random()*.88,.06+R.random()*.88;h=hh+R.random()*.14;m=Matrix.Rotation(R.gauss(0,.11),3,'X')@Matrix.Rotation(R.gauss(0,.11),3,'Y');Y.append((a,b,Z0-.02,m,h));p=m@Vector((0,0,h))
        for q in range(10 if e>2 else 7):
            u=m@Matrix.Rotation(q*2.4,3,'Z')@Matrix.Rotation(.42,3,'X');o=m@Vector((0,0,q*.017));Z.append((a+p.x+o.x,b+p.y+o.y,Z0-.05+p.z+o.z,u,.062 if e>2 else .045))
    coklu(sapT(.012),Y,mat(ren[0],.7,ada=.2));coklu(YAPRAK,Z,mat(ren[1],.6,ada=.25))if Z else 0
    cimen([(.06+R.random()*.88,.06+R.random()*.88,Z0-.02) for _ in range(420 if e==1 else 170)],mat(ren[0],.7,ada=.25),hh*(.95 if e==1 else .62),.075,3,.22)
def bitkiYer(n,s=.02,t=1):
    R=random.Random(t);return[(( j+.5)/n+R.uniform(-s,s),(i+.5)/n+R.uniform(-s,s),R) for i in range(n) for j in range(n)]
def misir(g,e):
    h={1:.34,2:.75,3:.95}[e];Y=[];K=[];P=[];D=[];sut=mat('#6e9f3a',.6,ada=.2);yp=mat('#5f9a34',.55,ada=.25);UZ=([(-.06,0,0),(.06,0,0),(.075,.18,.42),(-.075,.18,.42),(.05,.5,.62),(-.05,.5,.62),(0,.86,.5)],[(0,1,2,3),(3,2,4,5),(5,4,6)])
    for x,y,R in bitkiYer(3 if e>1 else 4,.03,3):
        hh=h*R.uniform(.9,1.1);cubuk((x,y,Z0-.03),(x+R.uniform(-.03,.03),y,Z0+hh),.02,sut,.011,6)
        for k in range(8 if e>1 else 5):K.append((x,y,Z0+hh*(.08+k*.1),Matrix.Rotation(k*2.6+R.random(),3,'Z'),.42*h/.95+.06))
        if e>1:
            for q in range(9):P.append((x,y,Z0+hh-.02,yon((math.cos(q*.7),math.sin(q*.7),1.6),R,.1),.15))
        if e>2:
            for t in(R.uniform(.3,1.3),R.uniform(2.2,3)):
                d=Vector((math.cos(t),math.sin(t),0));o=Vector((x,y,Z0+hh*R.uniform(.42,.6)))+d*.045;ucu=o+d*.07+Vector((0,0,.2));cubuk(o,ucu,.045,mat('#eebc34',.45,'gurultu','#d99a1c',60,.8),.022,10);[D.append((*o,yon((d.x*.5+math.cos(a)*.35,d.y*.5+math.sin(a)*.35,1),R,.05),.2)) for a in(0,2.1,4.2)]
    coklu(UZ,K,yp,duz=True);coklu(([(p[0]*.1,p[1],p[2]) for p in BICAK[0]],BICAK[1]),P,mat('#d9b45a',.8,ada=.2)) if P else 0;coklu(YAPRAK,D,mat('#8fb84a',.6,ada=.2)) if D else 0
def havuc(g,e):
    Y=[];S=[];o=mat('#e8741c',.5,'gurultu','#cf5e12',14,.35);n=4
    for x,y,R in bitkiYer(n,.02,5):
        h={1:.15,2:.27,3:.32}[e]
        for k in range(9 if e>1 else 6):
            d=Vector((math.cos(k*2.4)*R.uniform(.2,.75),math.sin(k*2.4)*R.uniform(.2,.75),1)).normalized();M=d.to_track_quat('Z','Y').to_matrix();S.append((x,y,Z0,M,h))
            for q in range(8):
                p=d*h*(.35+q*.085)
                for sg in(1,-1):Y.append((x+p.x,y+p.y,Z0+p.z,M@Matrix.Rotation(q*1.3,3,'Z')@Matrix.Rotation(sg*1.0,3,'X'),h*.24))
        if e>2:kure(x,y,Z0,.062,.062,.055,o,14);[cubuk((x+math.cos(a)*.05,y+math.sin(a)*.05,Z0+.012),(x+math.cos(a+.6)*.058,y+math.sin(a+.6)*.058,Z0+.0),.004,mat('#a84a0e',.8),n=4) for a in(.4,1.6)]
    coklu(sapT(.022),S,mat('#7fae3c',.6));coklu(([(p[0]*.5,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),Y,mat('#5f9e36',.6,ada=.3))
def cilekM(x,y,z,s,ad=None,R=None):
    m=mat('#cf2027',.3,'gurultu','#b3141c',30,.2);V=[(0,0,-1.15)];n=14;k=8;pr=[(.32,-.95),(.62,-.6),(.86,-.15),(.95,.2),(.85,.5),(.5,.68)]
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
        r={1:.09,2:.13,3:.14}[e];yapraklar([(x,y,Z0+r*.55,r),(x+.05,y+.03,Z0+r*.4,r*.8)],70 if e<2 else 110,.1 if e>1 else .08,mat('#558f34',.55,ada=.3),int(x*90+y*31),.4,.8)
        if e==2:C+=[(x+R.uniform(-.13,.13),y+R.uniform(-.13,.13),Z0+r*1.3) for _ in range(5)]
        if e==3:
            for k in range(6):a=k*1.05+R.random()*.5;cilekM(x+math.cos(a)*.13,y+math.sin(a)*.13,Z0+R.uniform(.04,.13),.042)
    if C:cicekler(C,mat('#f6f2ea',.5),.036)
def domates(g,e):
    m=mat('#4f8a30',.55,ada=.28)
    for x,y,R in bitkiYer(2 if e>1 else 3,.02,8):
        h={1:.26,2:.6,3:.72}[e];cubuk((x,y,0),(x,y,Z0+h+.08),.014,g.tah);T=[(x+R.uniform(-.05,.05),y+R.uniform(-.05,.05),Z0+h*(.2+.2*k),(.16-.015*k) if e>1 else .08) for k in range(5 if e>1 else 2)];yapraklar(T,420 if e>1 else 60,.085,m,int(x*70+y*10),.5,.45)
        if e==3:
            for k in range(13):
                t=R.choice(T);a=R.uniform(-.9,2.4);kure(t[0]+math.cos(a)*t[3]*1.0,t[1]+math.sin(a)*t[3]*1.0,t[2]+R.uniform(-.07,.05),.052,.052,.047,mat('#d2301c',.25,ada=.12) if k%5 else mat('#d9872c',.3),14)
        if e==2:cicekler([(x+R.uniform(-.13,.13),y+R.uniform(-.13,.15),Z0+R.uniform(.2,h)) for _ in range(7)],mat('#f0cf3a',.5),.03)
def kabakM(x,y,z,s,g,sap=1):
    m=mat('#dd7a1c',.45,'gurultu','#c4620f',5,.12);n=60;k=16;V=[]
    for j in range(k+1):
        p=math.pi*j/k
        for i in range(n):a=i/n*TAU;d=1-.13*abs(math.cos(a*5))**6-.0;r=math.sin(p)**.75*d;V.append((x+math.cos(a)*r*s,y+math.sin(a)*r*s,z+s*.74*(math.cos(p)*(1-.22*math.exp(-(math.sin(p)/.3)**2)))+s*.72))
    ag(V,[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(k) for i in range(n)],m,duz=True)
    if sap:cubuk((x,y,z+s*1.2),(x+s*.12,y,z+s*1.72),s*.13,mat('#6a8a3a',.8,'gurultu','#4f6a26',12,.5),s*.09)
def kabak(g,e):
    m=mat('#4f8a34',.6,ada=.28);R=random.Random(9);YY=([(0,0,0),(.45,-.05,.25),(.6,.05,.6),(.25,.08,.95),(0,.0,.8),(-.25,.08,.95),(-.6,.05,.6),(-.45,-.05,.25)],[(0,1,2,3,4),(0,4,5,6,7)]);n={1:14,2:34,3:30}[e];Y=[]
    for i in range(n):
        a=R.random()*TAU;r=R.uniform(.1,.42 if e>1 else .28);x,y=.5+math.cos(a)*r,.5+math.sin(a)*r;h=R.uniform(.06,.13 if e>2 else .18);Y.append((x,y,Z0+h,yon((math.cos(a),math.sin(a),.25),R,.25),.2 if e>1 else .15));cubuk((x,y,Z0-.03),(x,y,Z0+h),.008,m,n=5)
    coklu(YY,Y,m)
    if e==2:cicekler([(.36,.6,Z0+.24),(.66,.5,Z0+.25),(.5,.76,Z0+.22)],mat('#f0b52c',.5),.08);kabakM(.55,.62,Z0,.07,g)
    if e==3:kabakM(.36,.62,Z0-.02,.235,g);kabakM(.72,.34,Z0-.02,.2,g);kabakM(.74,.78,Z0-.02,.165,g)
KCAM=lambda:mat('#0a0808',.08)
def tavuk(g,k=0):
    b=mat('#f3ede0',.85,'gurultu','#e2d8c4',14,.35);e=k==2;L=[(0,0,.2,.16,1.15,.88,.95),(-.13,0,.25,.1,1,.7,1),(.1,0,.25,.1)];hx,hz=(.2,.13) if e else (.16,.4);L+=[(.13,0,.31 if not e else .22,.075),(hx,0,hz,.075)];meta(L,b,.014);r=mat('#c62a22',.5)
    for i in range(5):kure(-.25-abs(i-2)*-.012,(i-2)*.025,.36-abs(i-2)*.02,.035,.018,.09,b,10,don_=('Y',.55))
    for i in range(3):kure(hx-.035+i*.035,0,hz+.075,.02,.012,.032,r,8)
    kure(hx+.02,0,hz-.055,.014,.018,.028,r,8)
    cubuk((hx+.05,0,hz),(hx+.125,0,hz-.015),.022,mat('#e59a2a',.4),.003);[kure(hx+.035,s*.045,hz+.015,.01,.01,.012,KCAM(),8) for s in(1,-1)];[kure(-.02,s*.115,.21,.1,.03,.075,mat('#e6dcc8',.85),12) for s in(1,-1)]
    for s in(1,-1):
        q=.03*s*(1 if k==1 else 0);cubuk((.0,s*.045,.09),(q,s*.045,.0),.01,mat('#e59a2a',.5));[cubuk((q,s*.045,.005),(q+.05,s*.045+t,.005),.007,mat('#e59a2a',.5)) for t in(-.02,.02)]
def inek(g,k=0):
    b=mat('#efe9de',.8,'gurultu','#dbd1c1',5,.15);ky=mat('#4c3022',.8,'gurultu','#3a2318',8,.2);p=mat('#d99a92',.6);e=k==2;q=.03 if k==1 else 0
    L=[(0,0,.5,.42,1,.62,.62),(-.22,0,.52,.34,.8,.7,.7),(.24,0,.52,.32,.8,.65,.75)]+([(.44,0,.52,.2,1,.7,.7)] if e else [(.42,0,.66,.2,1,.7,.8)])
    for a,c,d in((-.27,.11,q),(-.24,-.11,-q),(.24,.11,-q),(.27,-.11,q)):L.append((a,c,.3,.13,.75,.75,1.5));cubuk((a,c,.3),(a+d,c,.05),.045,b,.036);cubuk((a+d,c,.06),(a+d,c,0),.043,ky,.048)
    meta(L,b,.025);hx,hz=(.6,.3) if e else (.6,.74);kure(hx,0,hz,.15,.1,.12,b,don_=('Y',.9 if e else .35));kure(hx+(.07 if e else .11),0,hz-(.12 if e else .06),.075,.085,.07,p)
    for s in(1,-1):
        u=.05 if e else 0;kure(hx-.08,s*.13,hz+.06+u,.04,.085,.03,b);cubuk((hx-.1,s*.06,hz+.1+u),(hx-.08,s*.12,hz+.21+u),.017,mat('#cdb98f',.4),.005);kure(hx+.06+(.03 if e else 0),s*.078,hz+.04,.016,.016,.02,KCAM());kure(hx+(.11 if e else .175),s*.035,hz-(.16 if e else .05),.012,.012,.012,mat('#6a3a36',.6),8)
    for a,c,z,r in((-.2,.18,.58,.14),(.12,.172,.48,.12),(-.05,.13,.6,.1),(.32,.13,.62,.09),(-.34,.1,.56,.09),(.1,-.13,.6,.09)):kure(a,c,z,r,.05,r*.8,ky)
    kure(-.12,.06,.27,.11,.09,.07,p);cubuk((-.42,0,.62),(-.5,0,.3),.016,b,.01);kure(-.5,0,.27,.03,.03,.06,ky)
def koyun(g,k=0):
    y=mat('#f1ead9',.95,'gurultu','#ddd2ba',20,.9);f=mat('#4a3a34',.8);R=random.Random(3);e=k==2;q=.025 if k==1 else 0
    for _ in range(150):
        v=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized();kure(v.x*.27,v.y*.17,.4+v.z*.16,.068,.068,.068,y,10)
    kure(0,0,.4,.27,.17,.16,y);
    for a,c,d in((-.16,.09,q),(-.14,-.09,-q),(.15,.09,-q),(.17,-.09,q)):cubuk((a,c,.28),(a+d,c,0),.027,f,.03)
    hx,hz=(.36,.22) if e else (.35,.5);kure(hx,0,hz,.115,.075,.09,f,don_=('Y',.9 if e else .5));[kure(hx-.07,s*.1,hz+.03,.03,.06,.02,f) for s in(1,-1)];[(kure(hx+.045,s*.058,hz+.03,.018,.014,.02,mat('#efe9de',.3),10),kure(hx+.055,s*.066,hz+.03,.009,.009,.012,KCAM(),8)) for s in(1,-1)]
    for i in range(9):kure(hx-.09+R.uniform(-.04,.05),R.uniform(-.06,.06),hz+.08+R.uniform(-.01,.02),.045,.045,.045,y,10)
def kopek(g,k=0):
    b=mat('#b8763a',.85,'gurultu','#955a26',10,.3);w=mat('#efe4d0',.85);d=(.09 if k else -.05);L=[(0,0,.26,.15,1.5,.8,.8),(-.14,0,.26,.11),(.16,0,.28,.12),(.22,0,.37,.08),(.28,0,.44,.115),(.38,0,.41,.06)];meta(L,b,.014);kure(.39,0,.405,.06,.045,.04,w);kure(.445,0,.42,.017,.02,.014,KCAM());kure(.19,0,.22,.07,.07,.08,w)
    for a,c,q in((-.15,.06,d),(-.15,-.06,-d),(.17,.06,-d),(.17,-.06,d)):cubuk((a,c,.22),(a+q,c,.02),.032,b,.024);kure(a+q+.012,c,.02,.036,.028,.02,w)
    [kure(.245,s*.095,.43,.035,.018,.085,mat('#7a4a22',.85)) for s in(1,-1)];[kure(.355,s*.05,.47,.013,.013,.015,KCAM(),8) for s in(1,-1)];cubuk((-.2,0,.3),(-.33,0,.45),.028,b,.022);kure(-.335,0,.46,.03,.028,.035,w);silindir(.225,0,.33,.083,.028,mat('#b8302a',.5))
INSAN=[dict(t='#f0bf98',s='#a8482a',g='#3f8a62'),dict(t='#d9a878',s='#231c24',g='#3a6f9e'),dict(t='#7a4a30',s='#1f1412',g='#d07a2a'),dict(t='#efc09a',s='#d9ac4a',g='#7a5aa0')]
def kafa(g,i,x,y,z,s,on=(1,0)):
    """yüzü 'on' yönüne bakan baş; s yarıçap"""
    I=INSAN[i];t=mat(I['t'],.55,ss=.15);hr=mat(I['s'],.7,'gurultu',I['s'],16,.6,ada=.0);f=Vector((*on,0)).normalized();r=Vector((-f.y,f.x,0));u=Vector((0,0,1));o=Vector((x,y,z));N=lambda a,b,c:o+(f*a+r*b+u*c)*s
    def k(a,b,c,R,m,n=18,sx=1,sz=1):p=N(a,b,c);kure(p.x,p.y,p.z,R*s,R*s*sx,R*s*sz,m,n)
    kure(x,y,z,s*.95,s*.95,s*1.05,t,30);k(.93,0,-.08,.13,t);
    for q in(1,-1):k(.03,q*.95,-.05,.2,t);k(.8,q*.36,.08,.15,mat('#fbf7f0',.2));k(.905,q*.36,.08,.095,mat(['#3a6a3a','#2a1a12','#2a1a12','#3f6f96'][i],.1),12);k(.965,q*.355,.09,.05,KCAM(),10);k(.99,q*.335,.125,.018,mat('#ffffff',.2,isik=1),8);cubuk(N(.86,q*.2,.34),N(.8,q*.52,.33),.035*s,hr);k(.8,q*.5,-.28,.13,mat('#e08a74' if i!=2 else '#93503a',.7),12)
    P=[N(.93-abs(a)*.28,a,-.42+a*a*.7) for a in(-.3,-.2,-.1,0,.1,.2,.3)];[cubuk(P[j],P[j+1],.028*s,mat('#8a3a32',.5)) for j in range(6)]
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
    I=INSAN[i];a=[0,.12,0,-.12][k];pn=mat('#4a5a78',.9,'gurultu','#38465f',18,.3);b=mat(I['g'],.85,'gurultu',I['g'],16,.2);t=mat(I['t'],.55,ss=.15)
    for s in(1,-1):cubuk((0,s*.055,.36),(a*s,s*.055,.05),.05,pn,.042,12);kure(a*s+.025,s*.055,.035,.065,.045,.035,mat('#5a3a24',.6));cubuk((0,s*.13,.58),(-a*s*.9,s*.18,.38),.035,b,.03,10);kure(-a*s,s*.185,.35,.032,.032,.036,t,12)
    silindir(0,0,.33,.115,.3,b,.1,n=20,pah=.03);kure(0,0,.62,.115,.125,.05,b);[cubuk((.1,s*.05,.4),(.085,s*.06,.64),.016,mat('#efe4d0',.8)) for s in(1,-1)];kafa(g,i,0,0,.8,.135)
def portre(g,i):
    I=INSAN[i];b=mat(I['g'],.85,'gurultu',I['g'],14,.2);d=(1,1);kafa(g,i,0,0,1,.5,d);kure(0,0,.02,.62,.62,.52,b,30);silindir(0,0,.4,.17,.3,mat(I['t'],.55,ss=.15));v=Vector((1,1,0)).normalized();r=Vector((-v.y,v.x,0))
    for s in(1,-1):P=[v*q[0]+r*s*q[1]+Vector((0,0,q[2])) for q in((.36,.26,.45),(.53,.27,.25),(.62,.27,0),(.6,.27,-.3))];[cubuk(P[j],P[j+1],.055,mat('#efe4d0',.8,'gurultu','#d9cbb0',14,.2)) for j in range(3)]
    c=Vector((0,0,1));T=Matrix.Translation(c)@Matrix.Rotation(-.44,4,Vector((1,1,0)).normalized())@Matrix.Translation(-c)   # yüz kameraya baksın
    for q in bpy.context.scene.objects:
        if q.type=='MESH':q.matrix_world=T@q.matrix_world
def kamyon(g,dolu=1,yon=1):
    y=mat('#3f8f68',.28,'gurultu','#378260',2,.02);kr=mat('#d9dcdc',.15,metal=.95);tek=mat('#1f1d1e',.85);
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
    x,y=1.5,1;su=mat('#2582a2',.2,'gurultu','#3f9cb8',4,.12)
    def ln(r,z,h,k=.07):
        n=48;V=[];F=[]
        for rr,zz in((r,z),(r*1.03,z+h),(r*1.03-k,z+h),(r-k,z+h*.3)):V+=[(x+math.cos(i/n*TAU)*rr,y+math.sin(i/n*TAU)*rr,zz) for i in range(n)]
        for j in range(3):F+=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for i in range(n)]
        ag(V,F,g.tas,pah=.01)
    silindir(x,y,0,1.02,.06,g.tas,n=48);ln(.92,.05,.25,.09);silindir(x,y,.06,.84,.17,su,n=48);silindir(x,y,.05,.2,.62,g.tas,.12,n=24);ln(.46,.6,.13,.06);silindir(x,y,.6,.4,.08,su,n=40);silindir(x,y,.62,.1,.42,g.tas,.07,n=20);ln(.22,1.0,.09,.04);silindir(x,y,1.0,.18,.05,su,n=30);kure(x,y,1.15,.06,.06,.09,g.tas)
def degirmenk(g):
    kutu(.08,.08,0,2.84,1.84,.07,g.kum,.04);govde(.35,.3,.07,2,1.3,.9,.78,mat('#a29a8c',.9,'tugla','#857d70',4.5));besik(.35,.3,.97,2,1.3,.78,mat('#5f7f46',.75,'gurultu','#466032',12,.3,ada=.2),e=.13,kenar=g.bey);kapi(g,.6,1.6,.36,.64,g.koyu,.07);pen(g,1.15,1.6,.5,'y',.26,.32,1);pen(g,2.35,.75,.5,'x');kutu(1.45,1.62,.07,1.1,.34,.02,mat('#1d7390',.2,'gurultu','#2f8ca6',4,.2))
def carkk(g,k):
    o=Vector((1.98,1.76,.6));n=12
    for d in(0,.16):
        for i in range(24):a,b=i/24*TAU,(i+1)/24*TAU;cubuk(o+Vector((math.cos(a)*.56,d,math.sin(a)*.56)),o+Vector((math.cos(b)*.56,d,math.sin(b)*.56)),.03,g.koyu)
        for i in range(6):a=(i+k/6)/6*TAU;cubuk(o+Vector((0,d,0)),o+Vector((math.cos(a)*.56,d,math.sin(a)*.56)),.022,g.tah)
    for i in range(n):a=(i+k/3)/n*TAU;c=Vector((math.cos(a),0,math.sin(a)));p=o+c*.5;q=o+c*.66;ag([tuple(p),tuple(q),tuple(q+Vector((0,.17,0))),tuple(p+Vector((0,.17,0)))],[(0,1,2,3)],g.tah).modifiers.new('s','SOLIDIFY').thickness=.02
    cubuk(o-Vector((0,.15,0)),o+Vector((0,.24,0)),.05,g.met)
def saat(g):
    x,y=1.5,1;kutu(.86,.36,0,1.28,1.28,.1,g.tas,.03);kutu(1.0,.5,.1,1,1,.4,mat('#a89e8e',.9,'tugla','#8a8072',5),.02);kutu(1.05,.55,.5,.9,.9,1.75,g.siva,.02)
    for z in(.5,1.35,2.2):kutu(1.02,.52,z,.96,.96,.07,g.tas,.015)
    kapi(g,1.33,1.45,.34,.66,g.kapi);pen(g,1.38,1.45,.98,'y',.24,.3,2);pen(g,1.95,.88,.98,'x',.24,.3);be=mat('#f6f0e0',.4);ko=mat('#2a1a12',.5)
    silindir(1.5,1.45,1.82,.34,.05,g.koyu,eksen='Y',n=36);silindir(1.5,1.47,1.82,.29,.05,be,eksen='Y',n=36);silindir(1.95,1.0,1.82,.34,.05,g.koyu,eksen='X',n=36);silindir(1.97,1.0,1.82,.29,.05,be,eksen='X',n=36)
    for i in range(12):a=i/12*TAU;c,s=math.cos(a)*.24,math.sin(a)*.24;kure(1.5+c,1.525,1.82+s,.016,.01,.016,ko,8);kure(2.025,1+c,1.82+s,.01,.016,.016,ko,8)
    cubuk((1.5,1.53,1.82),(1.5,1.53,2.02),.013,ko);cubuk((1.5,1.53,1.82),(1.62,1.53,1.76),.016,ko);cubuk((2.03,1,1.82),(2.03,1,2.02),.013,ko);cubuk((2.03,1,1.82),(2.03,.88,1.76),.016,ko)
    m=mat('#3f7f78',.7,'gurultu','#2c5c58',12,.3,ada=.18);a,b,c,d=.92,2.08,.42,1.58;z=2.24;T=(1.5,1,3.15);K=[(a,d,z),(b,d,z),(b,c,z),(a,c,z)]
    for i in range(4):yuzey(K[i],K[(i+1)%4],T,T,m,.13,tohum=i)
    cubuk((1.5,1,3.1),(1.5,1,3.42),.018,g.sar);kure(1.5,1,3.42,.05,.05,.05,g.sar)
def sahne(g):
    x,y=1.5,1;silindir(x,y,0,1.02,.28,g.tah,1.0,n=8,duz=False,ac=.39);silindir(x,y,.28,1.05,.04,g.koyu,n=8,duz=False,ac=.39);n=8
    for i in range(n):
        a=i/n*TAU+.39;p=(x+math.cos(a)*.92,y+math.sin(a)*.92);cubuk((*p,.3),(*p,1.5),.035,g.bey);b=a+TAU/n;q=(x+math.cos(b)*.92,y+math.sin(b)*.92)
        if i not in(0,1):cubuk((*p,.62),(*q,.62),.02,g.bey);[cubuk((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.32),(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.62),.012,g.bey) for t in(.25,.5,.75)]
        for t in(0,.25,.5,.75):kure(p[0]*(1-t)+q[0]*t,p[1]*(1-t)+q[1]*t,1.44-.09*math.sin(t*math.pi),.03,.03,.035,mat('#ffd98a',.2,isik=1.6),10)
        P=lambda t,r,z:(x+math.cos(t)*r,y+math.sin(t)*r,z)
        for h in(0,1):
            m=mat('#b8362a',.8,'gurultu','#9a2a20',8,.15) if h else mat('#f1e8d4',.8,'gurultu','#dbd0b6',8,.15);u,v=a+h*TAU/16,a+(h+1)*TAU/16;ag([P(u,1.12,1.48),P(v,1.12,1.48),P(v,.5,1.95),P(v,.03,2.35),P(u,.03,2.35),P(u,.5,1.95)],[(0,1,2,5),(5,2,3,4)],m).modifiers.new('s','SOLIDIFY').thickness=.03
    kure(x,y,2.4,.07,.07,.09,g.sar);silindir(1.35,.75,.32,.16,.24,mat('#b8362a',.4));silindir(1.35,.75,.55,.165,.02,mat('#f1e8d4',.5));cubuk((1.75,1.1,.32),(1.75,1.1,.85),.012,g.met);kure(1.75,1.1,.87,.03,.03,.04,mat('#222222',.4));kure(1.3,1.2,.48,.1,.05,.14,g.tah);cubuk((1.3,1.2,.6),(1.3,1.2,.95),.018,g.koyu)
def temel(g):
    kutu(.15,.15,0,2.7,1.7,.03,mat('#b79a6c',.95,'gurultu','#94784c',5,.9),.02);t=mat('#b98a55',.8,'tahta','#8c6233',5,.4,ada=.18)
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
    R=random.Random(k);cimen([(.5+R.gauss(0,.09),.5+R.gauss(0,.09),0) for _ in range(46)],mat('#7fa83e',.7,ada=.3),.24,.09,k,.35)
    if k%2:cicekler([(.5+R.gauss(0,.12),.5+R.gauss(0,.12),.17+R.random()*.07) for _ in range(5)],mat(['#f3efe6','#f2c230','#c77ad0','#e8607a'][k//2%4],.5),.05,k)
def tasl(g,k):
    R=random.Random(k*7+1)
    for i in range(1+k%3):s=R.uniform(.1,.17);kure(.5+R.gauss(0,.14),.5+R.gauss(0,.12),s*.4,s*1.2,s,s*.75,g.tas,14,girinti=.05,tohum=k+i)
    cimen([(.5+R.gauss(0,.2),.55+R.gauss(0,.14),0) for _ in range(26)],mat('#7fa83e',.7,ada=.3),.13,.11,k)
def cali(g):calilar(g,[(.5,.5,.24),(.68,.42,.18),(.34,.62,.17)])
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
    kure(x,y,z,s,s,s*.86,mat('#cf2f1c',.18,'gurultu','#c2240f',2,.02),36);coklu(([(p[0]*.55,p[1],p[2]) for p in YAPRAK[0]],YAPRAK[1]),[(x,y,z+s*.84,Matrix.Rotation(i*1.257,3,'Z')@Matrix.Rotation(1.3,3,'X'),s*.75) for i in range(5)],mat('#5f9438',.6,ada=.15));cubuk((x,y,z+s*.8),(x+.03,y,z+s*1.12),s*.07,mat('#6a8a3a',.7))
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
# ---------- kayan zeminler: 6x6 karelik desen, kenarları birleşir ----------
NP=6
def dose(o,k=2):
    for a in range(-k,k+1):
        for b in range(-k,k+1):
            if a or b:q=o.copy();kos(q);q.location=(a*NP,b*NP,0)
def z_cim(g,c='#86ad45',c2='#6f9638',boy=.085,n=26000,yap=0):
    R=random.Random(11);dose(ag([(0,0,0),(NP,0,0),(NP,NP,0),(0,NP,0)],[(0,1,2,3)],mat('#62823a',.95)));dal=[(R.uniform(0,NP),R.uniform(0,NP),R.uniform(.3,.8)) for _ in range(26)];P=[(R.uniform(0,NP),R.uniform(0,NP),0) for _ in range(n)]
    a=n//2;import ortak;o=None
    for m,L,t in((mat(c,.75,ada=.22),P[:a],1),(mat(c2,.75,ada=.22),P[a:],2)):R2=random.Random(t);dose(coklu(([(p[0]*.17,p[1],p[2]) for p in BICAK[0]],BICAK[1]),[(*p,Matrix.Rotation(R2.random()*TAU,3,'Z')@Matrix.Rotation(R2.gauss(0,.45),3,'X'),boy*R2.uniform(.6,1.3)) for p in L],m))
    if yap:dose(coklu(YAPRAK,[(R.uniform(0,NP),R.uniform(0,NP),boy*.8,yon((0,0,1),R,1.5),R.uniform(.07,.12)) for _ in range(900)],mat('#5a7f30',.7,ada=.35)))
def z_orman(g):z_cim(g,'#5f8a38','#4d742d',.12,24000,1)
def dalga(kat,R,boy,adim=96):
    K=[(R.randint(-kat,kat),R.randint(-kat,kat),R.random()*TAU,R.uniform(.4,1)) for _ in range(26)];K=[k for k in K if k[0] or k[1]];n=adim;xs=np.linspace(0,NP,n+1);X,Y=np.meshgrid(xs,xs);Z=sum(a/math.hypot(p,q)*np.sin(TAU*(p*X+q*Y)/NP+f) for p,q,f,a in K)*boy
    return np.stack([X.ravel(),Y.ravel(),Z.ravel()],1).tolist(),[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]
def z_toprak(g):
    R=random.Random(5);V,F=dalga(16,R,.03,140);dose(ag(V,F,mat('#c2a06a',.95),duz=True));T=([(1,0,0),(.3,.95,0),(-.8,.6,0),(-.8,-.6,0),(.3,-.95,0),(.1,0,.7)],[(0,1,5),(1,2,5),(2,3,5),(3,4,5),(4,0,5)])
    for m,n,s in((mat('#a89478',.9,ada=.2),420,.03),(mat('#d8bd8a',.95,ada=.15),1500,.018),(mat('#98784a',.95,ada=.2),1300,.016)):dose(coklu(T,[(R.uniform(0,NP),R.uniform(0,NP),.01,Matrix.Rotation(R.random()*6,3,'Z'),s*R.uniform(.5,1.5)) for _ in range(n)],m))
def z_meydan(g):
    R=random.Random(8);dose(ag([(0,0,0),(NP,0,0),(NP,NP,0),(0,NP,0)],[(0,1,2,3)],mat('#a08a66',.95)));m=mat('#c9b590',.85,'gurultu','#b09a74',9,.35,ada=.16);n=13;b=NP/n;VV=[];FF=[]
    for j in range(n):
        for i in range(9):
            w=NP/9;x=i*w+(j%2)*w/2+R.uniform(-.015,.015);y=j*b+R.uniform(-.01,.01);w2,d2,h=w-.045+R.uniform(-.02,.01),b-.04,R.uniform(.035,.06);k=len(VV);p=.035
            VV+=[(x,y,0),(x+w2,y,0),(x+w2,y+d2,0),(x,y+d2,0),(x+p,y+p,h),(x+w2-p,y+p,h),(x+w2-p,y+d2-p,h),(x+p,y+d2-p,h)];FF+=[tuple(k+q for q in f) for f in[(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]]
    dose(ag(VV,FF,m,pah=.012))
    cim=coklu(([(p[0]*.2,p[1],p[2]) for p in BICAK[0]],BICAK[1]),[(R.uniform(0,NP),(R.randint(0,n))*b-.02,0,Matrix.Rotation(R.random()*6,3,'Z')@Matrix.Rotation(R.gauss(0,.4),3,'X'),.06) for _ in range(500)],mat('#7f9e42',.8,ada=.25));dose(cim)
def z_su(g):
    R=random.Random(6);V,F=dalga(7,R,.02,120);m=mat('#17627d',.22);dose(ag(V,F,m,duz=True))
# ---------- liste: ad -> (kur, w,h, ax,ay, ölçek, gölge) ----------
def boyut(en,boy,h,p=26):return((en+boy)*32+2*p+22,(en+boy)*16+h+p+10,boy*32+p,h+p)
L={}
def ekle(ad,f,en,boy,h,S=2,golge=1,p=26):L[ad]=(f,*boyut(en,boy,h,p),S,golge)
for a,en,boy,h in(('ev',3,2,96),('ambar',2,2,84),('pano',2,1,66),('tezgah',2,1,70),('degirmen',2,2,100),('firin',2,2,88),('mandira',2,2,74),('mutfak',2,2,80),('dokuma',2,2,76),('kumes',3,2,46),('ahir',3,2,46),('agil',3,2,46),('cicek',1,1,20),('saman',1,1,34),('korkuluk',1,1,58),('elma',1,1,72),('golet',2,2,24),('cesme',3,2,52),('degirmenk',3,2,78),('saat',3,2,142),('sahne',3,2,104),('temel',3,2,44),('tarla',1,1,8),('agac1',1,1,84),('agac2',1,1,78),('agac3',1,1,90),('agac4',1,1,80),('cam1',1,1,90),('cam2',1,1,78),('cali',1,1,24)):ekle(a,globals()[a],en,boy,h,p=44 if a[:3] in('aga','cam','elm') else 26)
ekle('agil_on',agil_on,3,2,24,golge=0)
for k in range(8):ekle(f'degirmen_kol{k}',lambda g,k=k:degirmen_kol(g,k),2,2,130,golge=0)
for k in range(4):ekle(f'cark{k}',lambda g,k=k:carkk(g,k),3,2,60,golge=0)
ekle('fide',fide,1,1,14)
for a,h in(('bugday',34),('misir',50),('havuc',22),('cilek',18),('domates',40),('kabak',22)):
    for e in(1,2,3):ekle(f'{a}{e}',lambda g,a=a,e=e:globals()[a](g,e),1,1,h)
for a in('tavuk','inek','koyun','kopek'):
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
for a in('bugday','misir','havuc','cilek','domates','kabak','yumurta','sut','yun','un','ekmek','misirek','kek','yag','peynir','recel','sos','kazak','para','hediye','su'):L['i_'+a]=(globals()['i_'+a],72,72,36,36,2,0)
for a in('cim','orman','toprak','meydan','su'):L['z_'+a]=(globals()['z_'+a],NP*64,NP*32,NP*32,0,1.5,0)
if __name__=='__main__':
    cik=sys.argv[1];ad=sys.argv[2:] or list(L);bilgi={}
    for a in ad:
        t=time.time();f,w,h,ax,ay,S,gl=L[a];sifir();g=G()
        if gl:zemin_yakala()
        f(g)
        if a[:2]=='i_' or a[:3]=='por':bpy.context.scene.view_settings.exposure=-.28
        kamera(w,h,ax,ay,S,f'{cik}/{a}.png');print(a,round(time.time()-t,1),'sn',flush=True)
