"""Pişti resimleri (Blender): python uret.py <çıktı> ad ...   Kick IQ'nun model parçalarını kullanır."""
import sys,os,math,random
B=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(B,'../../../kickiq/arac/model'))
import uret as U
from uret import *
from ortak import mat,renk,kos
A.clear()
def kure(y,r,m,don=(0,0,0)):
    b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=4,radius=1);me=D.meshes.new('k');b.to_mesh(me);b.free();return nes(me,m,y,don,r)
TEN=lambda c='#f7c39b':mat(c,.5,ss=.12)
def yuz(ten='#f7c39b',sac='#4a2a18',kas=None,goz='#6b3f22',agiz=1,kadin=0,gul=0):
    t=TEN(ten);kure((0,0,0),(.97,.92,1.02),t);kure((0,-.12,-.5),(.72,.72,.56),t);torna([(0,-1.25),(.42,-1.25),(.38,-.95),(.4,-.7),(0,-.7)],t)
    for s in(-1,1):
        kure((s*.95,.06,-.05),(.17,.13,.23),t);kure((s*.99,-.0,-.05),(.09,.08,.14),TEN(karis_(ten,'#d9785a',.45)))
        kure((s*.35,-.8,.07),(.205,.13,.225),mat('#ffffff',.18));kure((s*.335,-.905,.065),(.125,.05,.145),mat(goz,.12));kure((s*.33,-.938,.065),(.07,.03,.085),mat('#150b08',.08));kure((s*.33+.05,-.962,.125),(.034,.018,.04),mat('#ffffff',.3,isik=1.2))
        kap=mat('#2a1710',.4) if kadin else TEN(karis_(ten,'#8a4a30',.45));boru([(s*.56,-.8,.13),(s*.46,-.905,.255),(s*.3,-.93,.285),(s*.16,-.9,.2)],.032 if kadin else .026,kap)
        if kadin:
            for k in range(3):boru([(s*(.5+.035*k),-.86+.03*k,.2-.045*k),(s*(.6+.05*k),-.9+.03*k,.27-.06*k)],.016,kap,yum=0)
        kure((s*.58,-.72,-.22),(.2,.07,.13),mat(karis_(ten,'#ff6f66',.55),.7));boru([(s*.58,-.8,.42),(s*.4,-.88,.5),(s*.18,-.92,.44)],.036 if kadin else .055,mat(kas or sac,.6))
    kure((0,-.96,-.1),(.115,.13,.1),TEN(karis_(ten,'#f0906a',.28)));kure((0,-.92,.05),(.06,.07,.16),t)
    if agiz:
        du=mat('#d8433f' if kadin else '#a84538',.35)
        if gul:
            o=levha([(-.25,.06),(0,.02),(.25,.06),(.17,-.1),(0,-.17),(-.17,-.1)],mat('#7a1f22',.4),.05,.03,(0,-.86,-.42),yum=1);kutu(.34,.05,.07,mat('#ffffff',.25),(0,-.915,-.395),p=.02)
        else:boru([(-.23,-.87,-.38),(0,-.925,-.455),(.23,-.87,-.38)],.05 if kadin else .036,du)
def karis_(a,b,t):from_=__import__('ortak').karis;return from_(a,b,t)
def govde(c,yaka,dug=None):
    torna([(0,-.62),(.5,-.64),(.86,-.85),(1.12,-1.25),(1.2,-1.85),(0,-1.85)],plastik(c,.45),ol=(1,.72,1));torna([(.42,-.98),(.6,-.96),(.66,-.8),(.6,-.68),(.46,-.7),(.42,-.98)],plastik(yaka,.45),ol=(1,.85,1))
    if dug:
        for i in range(3):kure((0,-.72-.05*i,-1.1-.25*i),(.07,.05,.07),dug)
def biyik(c,ol=1,y=-.27):
    for s in(-1,1):boru([(0,-1.0,y+.03),(s*.2*ol,-1.0,y-.05),(s*.42*ol,-.92,y+.02),(s*.55*ol,-.82,y+.15)],.085*ol,mat(c,.6))
def tac(m,z=.72,n=8,r=.8,h=.42,tas=None):
    torna([(r,z-.05),(r+.04,z+.05),(r,z+.16),(r-.06,z+.16),(r-.06,z-.05),(r,z-.05)],m)
    for i in range(n):
        a=i/n*TAU-math.pi/2;x,y=math.cos(a)*r,math.sin(a)*r;o=levha([(-r*.38,0),(r*.38,0),(0,h)],m,.05,.03);o.matrix_world=Matrix.Translation((x*.98,y*.98,z+.1))@Matrix.Rotation(a+math.pi/2,4,'Z')@Matrix.Rotation(math.pi/2,4,'X');kure((x*.98,y*.98,z+.14+h),(.075,.075,.075),tas or m)
        if i%2==0:kure((x*1.03,y*1.03,z+.06),(.07,.07,.07),tas or m)
def sacli(c,uzun=0):
    m=mat(c,.55);kure((0,.13,.17),(1.05,.94,1.0),m)
    for s in(-1,1):kure((s*.42,-.6,.68),(.52,.32,.3),m,(0,s*.45,0))
    if uzun:
        for s in(-1,1):
            for i,(x,z,r) in enumerate(((.95,-.1,.36),(1.0,-.55,.36),(.93,-.98,.31))):kure((s*x,.1-.12*i,z),(r,r,r*1.1),m)
RENK={'m':('#2a3a8f','#c9d6f5','#5b8cff'),'k':('#d1293a','#ffe3c2','#ff5a6a'),'r':('#ee7a12','#fff0c4','#ffd34a'),'s':('#128a56','#e8f7d8','#45dd90')}
def papaz(t):
    c,y,g=RENK[t];s={'m':'#8c93a6','k':'#7a3a1c','r':'#c98a3a','s':'#3a2a22'}[t];govde(c,y,ALT());yuz(sac=s,agiz=0);m=mat(s,.65);kure((0,.13,.12),(1.06,.94,.98),m)
    kure((0,-.42,-.62),(.72,.55,.5),m);kure((0,-.52,-.95),(.42,.4,.4),m)
    for q in(-1,1):kure((q*.72,-.35,-.4),(.33,.4,.4),m)
    biyik(karis_(s,'#ffffff',.18),1.15,-.3);boru([(-.13,-.99,-.46),(0,-1.02,-.5),(.13,-.99,-.46)],.04,mat('#8a2f28',.5));tac(ALT(),.62,8,.86,.4,mat(g,.15,isik=.2))
def kiz(t):
    c,y,g=RENK[t];s={'m':'#2b2130','k':'#a8401c','r':'#e0a63e','s':'#5a321e'}[t];govde(c,y);sacli(s,1);yuz(sac=s,kadin=1,goz={'m':'#3a62c8','k':'#5a3a20','r':'#3a8a7a','s':'#4a7a3a'}[t]);tac(ALT(),.74,7,.62,.3,mat(g,.15,isik=.2))
    for q in(-1,1):kure((q*.98,-.05,-.36),(.1,.1,.13),mat(g,.12))
    kure((0,-.66,-1.0),(.12,.08,.14),mat(g,.12))
def cubuk_(x,z,i):boru([(x,-.86,z-.02),(x*1.09,-.93,z+.07)],.016,mat('#24130e',.3),yum=0)
def vale(t):
    c,y,g=RENK[t];s={'m':'#6a4a2c','k':'#3a2218','r':'#d9812a','s':'#8a5a2a'}[t];govde(c,y,ALT());sacli(s);yuz(sac=s)
    m=plastik(c,.45);torna([(0,1.36),(.5,1.33),(.92,1.15),(1.02,.86),(.92,.72),(0,.72)],m,(0,.08,0),(-.1,.13,0),ol=(1.04,1,1));torna([(.9,.62),(1.07,.62),(1.1,.74),(1.07,.86),(.9,.86),(.9,.62)],ALT(),(0,.08,0),(-.1,.13,0))
    boru([(.75,-.4,.85),(1.05,-.2,1.35),(.95,0,1.85),(.6,.1,2.05)],.03,mat('#ffffff',.5))
    for i in range(9):
        a=i/8;x,z=1.02-.42*a*a,1.15+.9*a;kure((x,-.1,z),(.2-.07*a,.05,.13),mat(('#ffffff',g)[i%2],.6),(0,.9-a*1.2,0))
for t in'mkrs':A['p_'+t]=(lambda t=t:papaz(t));A['q_'+t]=(lambda t=t:kiz(t));A['j_'+t]=(lambda t=t:vale(t))
def gozluk(c='#3a2a22'):
    for s in(-1,1):torna([(.25,-.03),(.3,-.03),(.3,.03),(.25,.03),(.25,-.03)],plastik(c),(s*.36,-1.0,.08),(math.pi/2,0,0));boru([(s*.65,-.98,.12),(s*.98,-.3,.14)],.03,plastik(c),yum=0)
    boru([(-.09,-1.02,.12),(0,-1.04,.15),(.09,-1.02,.12)],.03,plastik(c))
def a_nermin():
    govde('#b04a9a','#ffe3f2');s='#cfd3de';sacli(s);kure((0,.25,1.2),(.42,.42,.36),mat(s,.55));yuz(sac=s,kas='#9aa0b0',kadin=1);gozluk('#c02a5a')
    for q in(-1,1):kure((q*1.0,-.12,-.36),(.1,.1,.1),mat('#fffaf0',.15))
def a_cemal():
    govde('#2f6f8f','#f4efe2',mat('#ffffff',.4));s='#2e1f18';kure((0,.13,.1),(1.05,.94,.95),mat(s,.55));yuz('#eab088',s,agiz=0);biyik(s,1.1);boru([(-.16,-.96,-.45),(0,-1.0,-.52),(.16,-.96,-.45)],.035,mat('#8a2f28',.5))
    m=mat('#6b6257',.75,'gurultu','#574e44',18);torna([(0,1.16),(.6,1.1),(1.05,.88),(1.12,.66),(1.0,.52),(0,.52)],m,(0,.02,0),(.1,0,0));torna([(0,.56),(.72,.54),(.8,.48),(.72,.44),(0,.44)],m,(0,-.62,.06),(.22,0,0),ol=(1.05,.85,1))
def a_riza():
    govde('#7a2430','#f3e6d0',ALT());s='#f2f2f2';m=mat(s,.65)
    for q in(-1,1):kure((q*.95,.12,.08),(.2,.45,.42),m)
    kure((0,.5,.05),(.98,.6,.75),m);yuz('#e9ab82','#e6e6e6');kure((0,-.45,-.68),(.6,.5,.4),m);biyik('#ffffff',1.2,-.28);gozluk('#2a2a33')
def tut(c,n,r,merkez,b=.12,t=1):
    """saç tutamları: başın üstünde akan kalın şeritler"""
    m=mat(c,.45);R=random.Random(t)
    for i in range(n):
        a=(i/(n-1)-.5)*2.5;boru([(merkez[0]+math.sin(a)*.2,-.1,1.04),(math.sin(a)*.72+merkez[0],-.55,.92-abs(a)*.1),(math.sin(a)*r+merkez[0]*.5,-.78+abs(a)*.12,.62-abs(a)*.12)],b*(1+R.random()*.25),m)
def kap(c,y=.13):kure((0,y,.16),(1.05,.96,1.0),mat(c,.5))
def kapson(c,y2):
    govde(c,y2);m=plastik(c,.6);torna([(.5,-.95),(.95,-.98),(1.05,-.75),(.9,-.52),(.62,-.6),(.5,-.95)],m,(0,.22,0),(-.12,0,0))
    for s in(-1,1):boru([(s*.24,-.78,-.98),(s*.27,-.9,-1.4)],.035,mat('#ffffff',.5))
def ceket(c,ic):
    govde(c,ic);m=plastik(c,.38);o=levha([(-.24,.02),(.24,.02),(.0,-.95)],plastik(ic,.5),.05,.03,(0,-.8,-.86),(-.32,0,0))
    for s in(-1,1):boru([(s*.3,-.72,-.8),(s*.27,-.86,-1.15),(s*.02,-.93,-1.8)],.085,m)
def a_ece():
    kapson('#ff6fa0','#ffffff');s='#5a2f1c';kap(s);tut(s,7,.8,(.15,0),.15,2)
    for q in(-1,1):
        for x,z,r in((.93,.1,.3),(1.02,-.35,.32),(1.0,-.8,.32),(.9,-1.2,.27)):kure((q*x,.05,z),(r,r,r*1.2),mat(s,.5))
    yuz('#f6c7a2',s,goz='#4a7a3a',kadin=1,gul=1)
def a_mert():
    ceket('#2b2f3d','#f2f2f2');s='#2a1c16';kap(s,.2);m=mat(s,.4)
    for i in range(7):x=(i-3)*.23;boru([(x,-.45,.72),(x*1.05+.08,-.72,1.12),(x+.2,-.35,1.34),(x+.15,.1,1.2)],.17,m)
    yuz('#eeb489',s,goz='#3f2a1c',gul=1)
def a_zeynep():
    govde('#1fa38a','#fff3d6');s='#c4511c';kap(s);m=mat(s,.55);R=random.Random(5)
    for i in range(46):
        a=R.random()*TAU;z=R.uniform(-.75,1.05);r=1.02 if z<.5 else 1.0-(z-.5)*.75;x,y=math.cos(a)*r,.2+math.sin(a)*r*.85
        if y<-.35 and z<.55:continue
        kure((x,y,z),(.27,.27,.27),m)
    yuz('#fbd0b0',s,goz='#3a8a5a',kadin=1)
    for q in(-1,1):
        for k in range(4):kure((q*(.38+.09*k),-.86+.03*k,-.13-.05*(k%2)),(.022,.012,.022),mat('#c9764a',.6))
def a_can():
    kapson('#3b6fd8','#ffffff');s='#3a241a';kure((0,.15,.0),(1.03,.92,.95),mat(s,.5));b=mat(s,.65);kure((0,-.28,-.62),(.72,.62,.42),b);yuz('#e8ab80',s,goz='#5a3a20',agiz=0);kure((0,-.62,-.72),(.42,.36,.26),b);biyik(s,.75,-.3);boru([(-.15,-.955,-.44),(0,-.985,-.49),(.15,-.955,-.44)],.035,mat('#b04a40',.4))
    m=plastik('#ffb52e',.6);torna([(0,1.42),(.35,1.38),(.78,1.1),(1.03,.66),(1.05,.45),(0,.45)],m,(0,.08,0),(.06,0,0));torna([(.95,.36),(1.12,.36),(1.15,.5),(1.1,.66),(.95,.66),(.95,.36)],plastik('#e8921a',.6),(0,.08,0),(.06,0,0))
def a_selin():
    govde('#ffd23f','#ffffff');s='#efc25a';kap(s);tut(s,8,.86,(-.12,0),.16,4)
    for q in(-1,1):
        for x,z,r in((.95,.15,.32),(1.0,-.3,.33),(.92,-.66,.28)):kure((q*x,.0,z),(r,r*1.1,r*1.15),mat(s,.45))
    yuz('#f8cba8','#b98a35',goz='#3a7ad0',kadin=1,gul=1)
    for q in(-1,1):kure((q*.36,-.62,.86),(.33,.1,.22),mat('#1d2030',.08),(-.5,0,0))
    boru([(-.1,-.72,.88),(.1,-.72,.88)],.035,ALT())
def a_kaan():
    kapson('#22a55a','#0f6a36');s='#1c1614';kure((0,.13,.14),(1.02,.94,.98),mat(s,.7));yuz('#c98a5c',s,goz='#3a2314',gul=1);c=plastik('#e8372e');boru([(-1.05,.1,.05),(-1.0,.1,.85),(0,.1,1.3),(1.0,.1,.85),(1.05,.1,.05)],.09,plastik('#23252f'))
    for q in(-1,1):torna([(0,-.14),(.3,-.14),(.36,-.06),(.36,.1),(.28,.17),(0,.17)],c,(q*1.08,.1,-.02),(0,q*math.pi/2,0))
def a_elif():
    govde('#5b3fbf','#5b3fbf');m=mat('#8f72ea',.6);yuz('#f5c49c','#4a2a18',goz='#5a3a22',kadin=1);kure((0,.3,.08),(1.12,.86,1.14),m)
    boru([(.94*math.cos(a)*(1.0),-.34-.1*math.sin(a)*0,.02+.98*math.sin(a)) for a in[i/16*TAU for i in range(16)]],.2,m,True);kure((0,-.25,-1.02),(.74,.6,.34),m);kure((.4,-.8,-1.0),(.1,.06,.1),ALT())
def a_defne():
    govde('#20233a','#ff5d8f');s='#7a3fd0';kap(s);tut(s,7,.78,(.2,0),.17,8)
    for q in(-1,1):kure((q*.72,.15,1.12),(.36,.34,.34),mat(s,.5));torna([(.15,-.06),(.24,0),(.15,.06),(.15,-.06)],plastik('#ff5d8f'),(q*.6,.12,.9),(0,q*.6,0))
    yuz('#f3bf98',s,goz='#7a3fd0',kadin=1)
YENI='ece mert zeynep can selin kaan elif defne'.split()
for k in YENI:A['a_'+k]=globals()['a_'+k]
def r_ates():
    for a,(r,c,y,h) in enumerate(((1,'#ff5a1a',.1,1),(.68,'#ffa51f',-.35,.8),(.38,'#fff0a0',-.7,.55))):
        o=torna([(0,-1)]+[(r*w,-1+(z+1)*h*1.25) for w,z in((.45,-.95),(.78,-.72),(.9,-.4),(.8,.0),(.55,.45),(.28,.9),(.1,1.3),(0,1.55))],mat(c,.35,isik=.75),(0,y,0));
        for v in o.data.vertices:v.co.x+=.16*math.sin(v.co.z*2.2)*(v.co.z+1)*.6
    for s in(-1,1):
        o=torna([(0,-.95),(.3,-.8),(.38,-.5),(.26,0),(.1,.45),(0,.7)],mat('#ff7a1a',.35,isik=.7),(s*.78,-.05,-.1),(0,s*.2,0))
def r_cay():
    torna([(0,-1),(1.25,-1),(1.42,-.86),(1.36,-.82),(1.1,-.93),(0,-.93)],plastik('#ffffff'));torna([(1.36,-.84),(1.43,-.85),(1.4,-.8),(1.36,-.84)],KIR());cam=mat('#ffffff',.03,seffaf=1)
    torna([(0,-.9),(.5,-.9),(.58,-.7),(.56,-.4),(.44,0),(.48,.4),(.62,.78)],mat('#c8240c',.06,isik=.18));torna([(.62,.62),(.66,.95),(.63,.95),(.6,.62)],mat('#fff2ea',.1));torna([(0,.62),(.6,.62)],mat('#e0451a',.1,isik=.25));torna([(.655,.86),(.675,.9),(.655,.94),(.63,.9),(.655,.86)],ALT())
    for i,(x,y) in enumerate(((.95,-.55),(1.02,-.2))):kutu(.3,.3,.26,mat('#ffffff',.6),(x,y,-.76),(0,0,.3+i*.5),.03)
    kutu(.1,1.5,.05,maden('#dfe8f5'),(-.9,-.3,-.72),(0,0,.5),.02);kure((-.62,-.95,-.72),(.17,.24,.06),maden('#dfe8f5'),(0,0,.5))
def r_kupa():U.kupa()
for k in('a_nermin','a_cemal','a_riza'):A[k]=globals()[k]
A['ates']=r_ates;A['cay']=r_cay;A['kupa']=r_kupa
def masa(yol):
    s=bpy.context.scene;[D.objects.remove(o) for o in list(s.objects)];s.render.film_transparent=False;w=s.world.node_tree.nodes['Background'];w.inputs[0].default_value=(.9,.85,.8,1);w.inputs[1].default_value=.5;R=random.Random(3)
    for i in range(9):kutu(1.36,20,.3,mat(('#7a4524','#6d3b1e','#854d2a')[i%3],.42,'tahta','#532c14',2.2,-.3),(-5.5+i*1.38,0,-.17),p=.03)
    def yst(w_,h,r,z,k,m):
        P=[]
        for cx,cy,a0 in((w_/2-r,h/2-r,0),(-w_/2+r,h/2-r,90),(-w_/2+r,-h/2+r,180),(w_/2-r,-h/2+r,270)):
            for i in range(9):a=math.radians(a0+i*11.25);P.append((cx+r*math.cos(a),cy+r*math.sin(a)))
        o=levha(P,m,k,.04);o.matrix_world=Matrix.Translation((0,0,z))
    yst(7.5,13.2,.9,.05,.12,mat('#0d4f55',.9,'gurultu','#0a4248',60,.3));yst(7.0,12.7,.75,.12,.02,ALT());yst(6.86,12.56,.7,.135,.02,mat('#12707a',.95,'gurultu','#0f636c',70,.35))
    g=mat('#2a939c',.9)
    for a in range(8):o=levha([(0,.55),(.3,1.25),(0,1.95),(-.3,1.25)],g,.004,.0,yum=1);o.matrix_world=Matrix.Translation((0,.35,.165))@Matrix.Rotation(a*math.pi/4,4,'Z')
    torna([(2.25,.0),(2.33,.0),(2.33,.012),(2.25,.012),(2.25,.0)],g,(0,.35,.16));torna([(.3,0),(.38,0),(.38,.012),(.3,.012),(.3,0)],g,(0,.35,.16))
    for sx in(-1,1):
        for sy in(-1,1):o=levha([(0,0),(.9,.12),(.45,.45),(.12,.9)],g,.004,0,yum=1);o.matrix_world=Matrix.Translation((sx*2.95,sy*5.85,.165))@Matrix.Scale(-sx,4,(1,0,0))@Matrix.Scale(-sy,4,(0,1,0))
    for x,y,z,en,b in((-4,5,8,900,3),(5,-5,9,500,5)):
        l=D.lights.new('a','AREA');l.size=b;l.energy=en;l.color=(1,.9,.76);o=kos(D.objects.new('a',l));o.location=(x,y,z);o.rotation_euler=Vector((x,y,z)).to_track_quat('Z','Y').to_euler()
    c=D.cameras.new('k');c.type='ORTHO';c.ortho_scale=15.6;o=kos(D.objects.new('k',c));o.location=(0,0,20);s.camera=o;s.render.resolution_x=780;s.render.resolution_y=1560;s.render.filepath=yol;bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    for a in sys.argv[2:]:
        O.sifir()
        if a=='masa':masa(sys.argv[1]+'/masa.png');print('tamam masa');continue
        isikla();A[a]();cek(os.path.join(sys.argv[1],a+'.png'),340,(.12,-1,.06) if a[1]=='_' else (.2,-1,.55) if a=='cay' else (.25,-1,.2));print('tamam',a)
