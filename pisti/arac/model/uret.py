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
def yuz(ten='#f7c39b',sac='#4a2a18',kas=None,goz='#2a1a14',agiz=1):
    t=TEN(ten);kure((0,0,0),(1,.92,1.04),t)
    for s in(-1,1):
        kure((s*.98,.05,-.05),(.2,.14,.25),t);kure((s*.36,-.86,.08),(.13,.08,.175),mat('#24130e',.12));kure((s*.36+.045,-.94,.15),(.042,.03,.05),mat('#ffffff',.3,isik=1));kure((s*.58,-.76,-.2),(.2,.07,.13),mat('#ff8f7d',.7));boru([(s*.54,-.84,.4),(s*.37,-.9,.475),(s*.2,-.92,.42)],.045,mat(kas or sac,.6))
    kure((0,-.98,-.09),(.12,.12,.11),TEN(karis_(ten,'#f0906a',.35)))
    if agiz:boru([(-.22,-.9,-.36),(0,-.945,-.44),(.22,-.9,-.36)],.035,mat('#8a2f28',.5))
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
    c,y,g=RENK[t];s={'m':'#2b2130','k':'#a8401c','r':'#e0a63e','s':'#5a321e'}[t];govde(c,y);sacli(s,1);yuz(sac=s);tac(ALT(),.74,7,.62,.3,mat(g,.15,isik=.2))
    for q in(-1,1):
        kure((q*1.0,-.12,-.38),(.1,.1,.13),mat(g,.12));
        for i in(-1,0,1):cubuk_(q*(.49+.05*i),.24+.0*i,i)
    kure((0,-.93,-.4),(.13,.05,.055),plastik('#e0324a'));kure((0,-.66,-1.0),(.12,.08,.14),mat(g,.12))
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
    govde('#b04a9a','#ffe3f2');s='#cfd3de';sacli(s);kure((0,.25,1.2),(.42,.42,.36),mat(s,.55));yuz(sac=s,kas='#9aa0b0');gozluk('#c02a5a')
    for q in(-1,1):kure((q*1.0,-.12,-.36),(.1,.1,.1),mat('#fffaf0',.15))
def a_cemal():
    govde('#2f6f8f','#f4efe2',mat('#ffffff',.4));s='#2e1f18';kure((0,.13,.1),(1.05,.94,.95),mat(s,.55));yuz('#eab088',s,agiz=0);biyik(s,1.1);boru([(-.16,-.96,-.45),(0,-1.0,-.52),(.16,-.96,-.45)],.035,mat('#8a2f28',.5))
    m=mat('#6b6257',.75,'gurultu','#574e44',18);torna([(0,1.16),(.6,1.1),(1.05,.88),(1.12,.66),(1.0,.52),(0,.52)],m,(0,.02,0),(.1,0,0));torna([(0,.56),(.72,.54),(.8,.48),(.72,.44),(0,.44)],m,(0,-.62,.06),(.22,0,0),ol=(1.05,.85,1))
def a_riza():
    govde('#7a2430','#f3e6d0',ALT());s='#f2f2f2';m=mat(s,.65)
    for q in(-1,1):kure((q*.95,.12,.08),(.2,.45,.42),m)
    kure((0,.5,.05),(.98,.6,.75),m);yuz('#e9ab82','#e6e6e6');kure((0,-.45,-.68),(.6,.5,.4),m);biyik('#ffffff',1.2,-.28);gozluk('#2a2a33')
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
