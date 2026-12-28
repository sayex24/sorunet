"""Kick IQ üç boyutlu resimleri (Blender/bpy): python uret.py <çıktı> ad ...   Z yukarı, kamera önden (-Y)."""
import bpy,bmesh,math,sys,os,random
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../ciftlik/arac/model'))
import ortak as O
from ortak import mat,renk,kos
from mathutils import Vector,Matrix,Euler
TAU=math.tau;D=bpy.data
def plastik(c,p=.28):
    m=mat(c,p);m.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.6;return m
def maden(c,p=.2):return mat(c,p,metal=.9)
ALT=lambda:mat('#ffc72e',.24,metal=.72);BEY=lambda:plastik('#f6f8ff');LAC=lambda:plastik('#16205c');YES=lambda:plastik('#12c46a');KIR=lambda:plastik('#f0324a');MAV=lambda:plastik('#2b7bff');TUR=lambda:plastik('#ff7a1a')
def nes(me,m,yer=(0,0,0),don=(0,0,0),ol=1,duz=True):
    o=kos(D.objects.new('n',me));me.materials.append(m);o.location=yer;o.rotation_euler=don;o.scale=(ol,)*3 if isinstance(ol,(int,float)) else ol
    if duz:me.shade_smooth()
    return o
def pah(o,w,s=4):q=o.modifiers.new('p','BEVEL');q.width=w;q.segments=s;q.limit_method='ANGLE';q.angle_limit=.6;return o
def kutu(w,d,h,m,yer=(0,0,0),don=(0,0,0),p=.05):
    b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.scale(b,vec=(w,d,h),verts=b.verts);me=D.meshes.new('k');b.to_mesh(me);return pah(nes(me,m,yer,don,1,False),p)
def torna(P,m,yer=(0,0,0),don=(0,0,0),n=64,ol=1):
    V=[(r*math.cos(i/n*TAU),r*math.sin(i/n*TAU),z) for r,z in P for i in range(n)];F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(P)-1) for i in range(n)]
    me=D.meshes.new('t');me.from_pydata(V,[],F);me.validate();o=nes(me,m,yer,don,ol);b=bmesh.new();b.from_mesh(me);bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-4);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);o.modifiers.new('e','EDGE_SPLIT').split_angle=.9;return o
def levha(P,m,kal=.16,p=.05,yer=(0,0,0),don=(0,0,0),yum=0,ol=1):
    """XZ düzleminde ayakta duran kalın şekil"""
    c=D.curves.new('l','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=kal/2;c.bevel_depth=p;c.bevel_resolution=4;c.resolution_u=10;s=c.splines.new('BEZIER');s.bezier_points.add(len(P)-1);s.use_cyclic_u=True
    for q,(x,z) in zip(s.bezier_points,P):q.co=(x,z,0);q.handle_left_type=q.handle_right_type='AUTO' if yum else 'VECTOR'
    c.materials.append(m);o=kos(D.objects.new('l',c));o.matrix_world=Matrix.Translation(yer)@Euler(don).to_matrix().to_4x4()@Matrix.Scale(ol,4)@Matrix.Rotation(math.pi/2,4,'X');return o
def boru(P,r,m,kapali=False,don=None,yer=(0,0,0),yum=1):
    c=D.curves.new('b','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True;s=c.splines.new('BEZIER');s.bezier_points.add(len(P)-1);s.use_cyclic_u=kapali
    for q,v in zip(s.bezier_points,P):q.co=v;q.handle_left_type=q.handle_right_type='AUTO' if yum else 'VECTOR'
    c.materials.append(m);o=kos(D.objects.new('b',c));o.location=yer;o.rotation_euler=don or (0,0,0);return o
def top(yer=(0,0,0),r=1,don=(.35,.2,.25),a=None,b=None):
    B=bmesh.new();bmesh.ops.create_icosphere(B,subdivisions=1,radius=1);bmesh.ops.bevel(B,geom=B.verts[:]+B.edges[:],offset=33.33,offset_type='PERCENT',segments=1,affect='VERTICES');V=[];F=[];I=[]
    def ek(T,bes,c,K,k):
        if k==0:
            i=len(V)
            for p in T:
                n=p.normalized();e=min((p-q0).cross(q1-q0).length/(q1-q0).length for q0,q1 in K);d=min(1,e/.09);V.append(n*(1-.045*(1-d)**2+.012*min(1,e/.3)))
            F.append((i,i+1,i+2));I.append(bes);return
        x,y,z=T;m=[(x+y)/2,(y+z)/2,(z+x)/2]
        for t in((x,m[0],m[2]),(m[0],y,m[1]),(m[2],m[1],z),tuple(m)):ek(t,bes,c,K,k-1)
    for f in B.faces:
        P=[v.co.copy() for v in f.verts];c=sum(P,Vector())/len(P);K=[(P[i],P[(i+1)%len(P)]) for i in range(len(P))]
        for q0,q1 in K:ek((c,q0,q1),len(P)==5,c,K,4)
    me=D.meshes.new('top');me.from_pydata(V,[],F);me.materials.append(a or BEY());me.materials.append(b or LAC())
    for p,i in zip(me.polygons,I):p.material_index=1 if i else 0
    q=bmesh.new();q.from_mesh(me);bmesh.ops.remove_doubles(q,verts=q.verts,dist=1e-4);q.to_mesh(me);me.shade_smooth();o=kos(D.objects.new('top',me));o.location=yer;o.scale=(r,)*3;o.rotation_euler=don;return o
def yildiz(r,r2,n=5):return[((r if i%2==0 else r2)*math.sin(i*math.pi/n),(r if i%2==0 else r2)*math.cos(i*math.pi/n)) for i in range(2*n)]
def kupa(m=None,yer=(0,0,0),ol=1,kaide=None):
    m=m or ALT();x,y,z=yer
    torna([(0,.1),(.12,.1),(.34,.18),(.62,.45),(.8,.9),(.86,1.4),(.93,1.46),(.93,1.54),(.8,1.54),(.74,1.4),(.68,.95),(.5,.55),(0,.35)],m,yer,ol=ol);torna([(0,.16),(.14,.16),(.1,-.1),(.2,-.32),(.42,-.42),(.42,-.5),(0,-.5)],m,yer,ol=ol)
    torna([(0,-.5),(.56,-.5),(.6,-.55),(.6,-.92),(.66,-.97),(.66,-1.06),(0,-1.06)],kaide or LAC(),yer,ol=ol)
    for s in(-1,1):boru([(x+s*.82*ol,y,z+1.3*ol),(x+s*1.25*ol,y,z+1.28*ol),(x+s*1.22*ol,y,z+.8*ol),(x+s*.6*ol,y,z+.45*ol)],.075*ol,m)
    levha(yildiz(.3,.13),mat('#fff3c0',.3,isik=.25),.06,.03,(x,y-.83*ol,z+1.0*ol),(-.12,0,0),ol=ol)
def madeni(yer,don,r=1,m=None):
    m=m or ALT();torna([(0,-.09),(.93,-.09),(1,-.04),(1,.04),(.93,.09),(.8,.09),(.77,.04),(0,.04)],m,yer,don,ol=r);R=Euler(don).to_matrix();y=Vector(yer)+R@Vector((0,0,.06*r));o=levha(yildiz(.5,.22),maden('#ffe07a',.25),.05,.03);o.matrix_world=Matrix.Translation(y)@R.to_4x4()@Matrix.Scale(r,4);return o
FORMA=[(-.42,1),(-.2,.86),(.2,.86),(.42,1),(.62,.86),(.6,-1),(-.6,-1),(-.62,.86)]
def forma(a,b,yer=(0,0,0),don=(0,0,0),ol=1,ser=None):
    M=Matrix.Translation(yer)@Euler(don).to_matrix().to_4x4()@Matrix.Scale(ol,4);L=[levha(FORMA,a,.2,.09)]
    for s in(-1,1):L.append(levha([(s*.58,.93),(s*1.18,.42),(s*.92,.08),(s*.56,.4)][::s],b,.17,.08,(0,.01,0)))
    L.append(boru([(-.3,-.14,.98),(0,-.17,.72),(.3,-.14,.98)],.055,b))
    if ser:
        for x in(-.34,0,.34):L.append(kutu(.15,.04,1.78,ser,(x,-.185,-.11 if x else -.17),p=.015))
    bpy.context.view_layer.update()
    for o in L:o.matrix_world=M@o.matrix_world
def ok(m,yer,don=(0,0,0),ol=1):return levha([(-1.1,.2),(.25,.2),(.25,.58),(1.15,0),(.25,-.58),(.25,-.2),(-1.1,-.2)],m,.22,.07,yer,don,ol=ol)
def kep(yer,ol=1,don=(0,0,0)):
    b=[torna([(.62,-.25),(.66,.12),(.5,.2),(0,.2)],plastik('#1b2a7a'),ol=1),kutu(1.75,1.75,.1,plastik('#22349a'),(0,0,.25),(0,0,math.pi/4),.035),torna([(0,.12),(.08,.1),(.1,.04),(.1,0),(0,0)],ALT(),(0,0,.3)),boru([(0,0,.34),(.5,-.42,.33),(.8,-.68,.22),(.83,-.72,-.18)],.035,ALT()),torna([(0,.1),(.06,.08),(.075,0),(.13,-.34),(0,-.34)],ALT(),(.83,-.72,-.22))]
    bpy.context.view_layer.update();M=Matrix.Translation(yer)@Euler(don).to_matrix().to_4x4()@Matrix.Scale(ol,4)
    for o in b:o.matrix_world=M@o.matrix_world
def saat(yer=(0,0,0),ol=1,m=None):
    R=(math.pi/2,0,0);x,y,z=yer;torna([(0,-.2),(.95,-.2),(1.02,-.12),(1.02,.16),(.95,.24),(.84,.24),(.8,.14),(0,.14)],m or KIR(),yer,R,ol=ol);torna([(0,0),(.82,0),(.82,.02),(0,.03)],mat('#ffffff',.4,isik=.12),(x,y-.15*ol,z),R,ol=ol)
    for i in range(12):
        a=i/12*TAU;kutu(.05*ol,.03,(.17 if i%3==0 else .09)*ol,LAC(),(x+math.sin(a)*.66*ol,y-.185*ol,z+math.cos(a)*.66*ol),(0,a,0),.01)
    kutu(.08*ol,.04,.56*ol,LAC(),(x+.13*ol,y-.21*ol,z+.21*ol),(0,.55,0),.02);torna([(0,0),(.1,0),(.1,.06),(0,.08)],KIR(),(x,y-.2*ol,z),R,ol=ol);kutu(.26*ol,.22*ol,.24*ol,ALT(),(x,y,z+1.12*ol),p=.04);kutu(.46*ol,.32*ol,.17*ol,ALT(),(x,y,z+1.3*ol),p=.06);kutu(.2*ol,.2*ol,.22*ol,ALT(),(x+.78*ol,y,z+.82*ol),(0,.78,0),.04)
def igne(x,y,z,m,ol=1):
    torna([(0,-1.05),(.06,-.98),(.3,-.5),(.5,-.05),(.52,.2),(.42,.46),(.22,.6),(0,.64)],m,(x,y,z+1.05*ol),ol=ol);torna([(0,0),(.24,0),(.24,.05),(0,.06)],BEY(),(x,y-.47*ol,z+1.2*ol),(math.pi/2,0,0),ol=ol)
def sari_oynat(m,yer=(0,0,0)):
    kutu(2,.36,1.44,m,yer,p=.16);levha([(-.3,.42),(.45,0),(-.3,-.42)],BEY(),.08,.05,(yer[0],yer[1]-.22,yer[2]))
A={}
def ad(f):A[f.__name__[2:]]=f;return f
@ad
def r_top():top()
@ad
def r_simge():top();kep((.05,0,.93),1.02,(.16,.1,.12))
@ad
def r_genel():top();kep((.05,0,.93),1.02,(.16,.1,.12))
@ad
def r_transfer():ok(ALT(),(.15,.1,.62),(0,0,.15));ok(MAV(),(-.15,.1,-.62),(0,math.pi,.15));top((0,-.55,0),.56)
@ad
def r_kariyer():
    torna([(0,-.2),(1.5,-.2),(1.58,-.12),(1.58,0),(1.5,.07),(0,.07)],YES());
    for i in range(9):
        t=i/8;torna([(0,0),(.07,0),(.07,.05),(0,.06)],BEY(),(-1.05+2.1*t,-.62+.95*t+.42*math.sin(t*6.28),.07))
    igne(-1.05,-.6,.08,MAV(),.8);igne(0,.05,.08,KIR(),.95);igne(1,.35,.08,ALT(),1.15)
@ad
def r_iki():forma(MAV(),BEY(),(.5,.45,.22),(0,.16,-.12));forma(KIR(),BEY(),(-.45,-.2,-.12),(0,-.12,.1),1,BEY())
@ad
def r_forma():forma(YES(),BEY())
@ad
def r_simsek():levha([(.25,1.5),(-.85,-.12),(-.12,-.12),(-.4,-1.5),(.88,.3),(.12,.3),(.62,1.5)],ALT(),.4,.1,(0,0,0),(0,.05,.3))
@ad
def r_rovans():
    top((0,0,0),.72);P=[(1.18*math.cos(a),-.05,1.18*math.sin(a)) for a in[1.25+i*.52 for i in range(10)]];boru(P,.2,TUR());e=1.25+9*.52
    levha([(-.52,-.1),(.52,-.1),(0,.72)],TUR(),.3,.08,(1.18*math.cos(e),-.05,1.18*math.sin(e)),(0,-e,0))
@ad
def r_kupa():kupa()
@ad
def r_gumus():kupa(maden('#dfe8f5',.2),kaide=KIR())
@ad
def r_altintop():top((0,0,.3),1,(.35,.2,.25),ALT(),maden('#c97a08',.3));torna([(0,-.72),(.5,-.72),(.62,-.85),(.8,-1.05),(.8,-1.3),(0,-1.3)],LAC())
@ad
def r_gunluk():kupa(yer=(.28,.5,.35),ol=1.05);top((-.62,-.75,-.32),.62)
@ad
def r_altin():madeni((0,0,0),(1.25,0,.35))
def yigin(n,x,y,z=0,t=1):
    R=random.Random(t)
    for i in range(n):torna([(0,-.09),(.93,-.09),(1,-.04),(1,.04),(.93,.09),(.8,.09),(.77,.05),(0,.05)],ALT(),(x+R.gauss(0,.05),y+R.gauss(0,.05),z+i*.2),ol=1)
@ad
def r_altin1():yigin(4,0,0);madeni((.95,-1.0,.62),(1.15,0,.45),.85)
@ad
def r_altin2():yigin(7,-.8,.3);yigin(4,1.1,.2,t=3);madeni((.35,-1.1,.7),(1.15,0,.2),.9)
@ad
def r_altin3():
    kutu(3.4,1.9,1.35,plastik('#8a3a1c',.4),(0,.3,.2),p=.12)
    for x in(-1.3,1.3):kutu(.3,2,1.42,ALT(),(x,.3,.2),p=.05)
    kutu(.55,.16,.6,ALT(),(0,-.72,.45),p=.06);R=random.Random(4)
    for i in range(46):madeni(((R.random()-.5)*2.9,.3+(R.random()-.5)*1.5,.95+R.random()*.55*(1-abs(i%7-3)/5)),(R.gauss(0,.6)+.35,R.gauss(0,.5),R.random()*6),.52)
    c=torna([(0,0),(0,0)],ALT());k=levha([(math.cos(a)*1.0,math.sin(a)*.95) for a in[i*math.pi/10 for i in range(11)]],plastik('#8a3a1c',.4),3.2,.06,(0,1.35,1.35),(-.5,0,math.pi/2));kutu(1.2,.12,.0001,ALT(),(0,.3,.2),p=.0)
    madeni((1.75,-1.05,-.05),(1.2,0,.5),.6);madeni((-1.7,-1.05,-.05),(1.2,0,-.4),.6)
@ad
def r_elim():
    for s,m in((-1,YES()),(1,plastik('#5b6697'))):levha([(s*.1,1)]+[(s*(.1+math.sin(a)),math.cos(a)) for a in[i*math.pi/16 for i in range(1,16)]]+[(s*.1,-1)],m,.3,.07,(s*.08,0,s*.14),(0,.18,.2))
    levha([(-.34,.02),(-.2,-.14),(.16,.24),(.3,.1),(-.2,-.42),(-.48,-.12)],BEY(),.06,.03,(-.56,-.24,-.05),(0,.18,.2),ol=.95)
    for a in(.785,-.785):kutu(.15,.1,.66,BEY(),(.62,-.17,.1),(0,a+.18,.2),.03)
@ad
def r_reveal():
    c=mat('#ffd23a',.15,isik=.85);torna([(.84*math.sin(a),.38+.8*math.cos(a)) for a in[i*.1 for i in range(22)]]+[(.63,-.13),(.54,-.27),(.47,-.42),(.43,-.56),(.42,-.62),(0,-.62)],c);torna([(.44,-.6),(.47,-.68),(.43,-.75),(.47,-.83),(.43,-.9),(.46,-.98),(.36,-1.08),(.18,-1.2),(0,-1.22)],maden('#c9d3ea',.25))
    for i in range(7):
        a=(i-3)*.52;kutu(.13,.13,.34,ALT(),(math.sin(a)*1.35,0,.35+math.cos(a)*1.35),(0,a,0),.06)
@ad
def r_time():saat()
@ad
def r_skip():ok(YES(),(.12,0,.55),(0,0,.2),.95);ok(ALT(),(-.12,0,-.55),(0,math.pi,.2),.95)
@ad
def r_video():sari_oynat(KIR())
@ad
def r_reklamsiz():
    sari_oynat(plastik('#5b6697'));torna([(1.12,-.1),(1.38,-.1),(1.38,.1),(1.12,.1),(1.12,-.1)],KIR(),(0,-.3,0),(math.pi/2,0,0));kutu(.24,.2,2.4,KIR(),(0,-.32,0),(0,.8,0),.05)
@ad
def r_stadyum():
    def hal(P,m,ex=1.45):
        n=72;V=[(r*ex*math.cos(i/n*TAU),r*math.sin(i/n*TAU),z) for r,z in P for i in range(n)];me=D.meshes.new('h');me.from_pydata(V,[],[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(P)-1) for i in range(n)]);o=nes(me,m);o.modifiers.new('e','EDGE_SPLIT').split_angle=.5;return o
    hal([(0,0),(1.05,0)],mat('#22b45c',.7));hal([(1.05,0),(1.05,.12),(1.5,.55)],KIR());hal([(1.5,.55),(1.56,.62),(1.95,1.0)],MAV());hal([(1.95,1.0),(2.05,1.0),(2.05,.1),(1.95,-.1),(0,-.1)],BEY());hal([(2.1,1.12),(2.1,1.22),(1.62,1.34),(1.62,1.26),(2.1,1.12)],BEY())
    for i in range(20):
        a=(i+.5)/20*TAU;kutu(.09,.09,1.3,BEY(),(2.12*1.45*math.cos(a),2.12*math.sin(a),.55),(0,0,a),.02)
    for x in(-.5,0,.5):kutu(.5 if x else .5,1.5,.01,mat('#36d174',.7),(x*1.95,0,.012),p=0)
    b=mat('#ffffff',.5,isik=.3);kutu(.03,1.6,.012,b,(0,0,.02),p=0);boru([(.35*math.cos(i/12*TAU),.35*math.sin(i/12*TAU),.02) for i in range(12)],.016,b,True)
    for x,y in((-2.6,1.6),(2.6,1.6),(-2.6,-1.6),(2.6,-1.6)):kutu(.1,.1,2,plastik('#cfd8f0'),(x,y,.9),p=.02);kutu(.7,.12,.42,mat('#fff6cf',.3,isik=2.5),(x,y-.04,2.0),(-.3,0,0),.03)
@ad
def r_duduk():
    torna([(0,-.42),(.72,-.42),(.78,-.36),(.78,.36),(.72,.42),(0,.42)],TUR(),(0,0,0),(math.pi/2,0,0));kutu(1.5,.84,.5,TUR(),(.85,0,.52),p=.07);kutu(.3,.86,.2,LAC(),(.35,0,.72),p=.02);torna([(.28,-.45),(.36,-.45),(.36,.45),(.28,.45)],LAC(),(0,0,0),(math.pi/2,0,0));boru([(-.7,0,.35),(-1.1,0,.6),(-1.0,0,1.0),(-.65,0,.8)],.06,ALT())
def sahne(yol):
    """gece statı, dikey arka plan"""
    s=bpy.context.scene;[D.objects.remove(o) for o in list(s.objects)];R=random.Random(7);s.render.film_transparent=False
    w=s.world.node_tree;N=w.nodes;b=N['Background'];b.inputs[1].default_value=1;tc=N.new('ShaderNodeTexCoord');se=N.new('ShaderNodeSeparateXYZ');cr=N.new('ShaderNodeValToRGB');w.links.new(tc.outputs['Generated'],se.inputs[0]);w.links.new(se.outputs[2],cr.inputs[0]);w.links.new(cr.outputs[0],b.inputs[0])
    e=cr.color_ramp.elements;e[0].position=0;e[0].color=renk('#3c63e8');e[1].position=.62;e[1].color=renk('#0b1550');q=cr.color_ramp.elements.new(.2);q.color=renk('#2038a8')
    for i in range(14):kutu(60,3.5,.02,mat(('#1fae58','#2cc468')[i%2],.8),(0,-8+i*3.5,0),p=0)
    c=mat('#f4fff8',.6,isik=.35);kutu(60,.16,.03,c,(0,32,.02),p=0)
    for x in(-9,9):kutu(.16,8,.03,c,(x,28,.02),p=0)
    kutu(18,.16,.03,c,(0,24,.02),p=0)
    for x in(-4.5,4.5):kutu(.16,3,.03,c,(x,30.5,.02),p=0)
    kutu(9,.16,.03,c,(0,29,.02),p=0);boru([(9*math.cos(a)*.42,24-1.9*math.sin(a),.02) for a in[i*math.pi/10 for i in range(11)]],.08,c);boru([(5*math.cos(i/16*TAU),4+5*math.sin(i/16*TAU),.02) for i in range(16)],.09,c,True);torna([(0,.03),(.3,.03)],c,(0,4,0))
    g=mat('#ffffff',.3,isik=.8)
    for x in(-3.6,3.6):kutu(.2,.2,2.6,g,(x,32,1.3),p=.03)
    kutu(7.4,.2,.2,g,(0,32,2.6),p=.03)
    for i in range(25):kutu(.025,.025,2.6,mat('#dfe8ff'),(-3.6+i*.3,33.6,1.3),p=0)
    for i in range(9):kutu(7.2,.025,.025,mat('#dfe8ff'),(0,33.6,.3*i),p=0)
    K=['#ff5a6a','#ffd34a','#ffffff','#4f8dff','#35d987','#ff9a4a','#b9c6ff'];T=[[] for _ in K]
    def tribun(x0,y0,z0,n,bas):
        for j in range(n):
            y,z=y0+j*1.0,z0+j*.62;kutu(90,1.02,.64,mat('#1b2c7e',.7),(0,y,z),p=0)
            for i in range(-62,63):
                if R.random()<.97:T[R.randrange(len(K))].append((i*.62+R.uniform(-.14,.14),y-.1,z+.62+R.uniform(0,.24)))
    kutu(90,.4,1.3,mat('#0f1c66',.4),(0,36,.65),p=0)
    for i,(r_,m) in enumerate((('#12c46a',1.1),('#ff3f58',1.1),('#ffc72e',1.1),('#2b7bff',1.1))*3):kutu(6.6,.1,.9,mat(r_,.4,isik=.7),(-38+i*6.95,35.75,.7),p=0)
    tribun(0,37.5,1.3,11,0);kutu(90,.6,1.5,mat('#2b46c8',.4,isik=.5),(0,49,9),p=0);tribun(0,50,10,12,0)
    ks=D.meshes.new('ks');b_=bmesh.new();bmesh.ops.create_icosphere(b_,subdivisions=1,radius=.3);b_.to_mesh(ks);b_.free();import numpy as np
    TV=np.array([v.co[:] for v in ks.vertices]);TF=[tuple(p.vertices) for p in ks.polygons]
    for k,L in zip(K,T):
        V=(TV[None]+np.array(L)[:,None]).reshape(-1,3).tolist();n=len(TV);me=D.meshes.new('s');me.from_pydata(V,[],[tuple(a+i*n for a in f) for i in range(len(L)) for f in TF]);nes(me,mat(k,.7,isik=.12))
    kutu(100,13,.8,mat('#dfe6ff',.4),(0,60,20.6),(.12,0,0),p=.1);kutu(100,.3,.5,mat('#ffffff',.3,isik=5),(0,53.6,19.4),p=0)
    for x in(-15,15):
        kutu(.8,.8,16,mat('#8fa2e6',.4),(x,62,27),p=.05);kutu(9,.6,5.4,mat('#3a55c0',.4),(x,61.6,36),(-.2,0,0),p=.1)
        for i in range(6):
            for j in range(3):torna([(0,0),(.62,0)],mat('#fffbe6',.3,isik=26),(x-3.6+i*1.44,60.7-(j-1)*.32,34.4+j*1.65),(math.pi/2-.2,0,0),n=20)
    for x,y,z,en in((-22,10,30,6500),(22,10,30,6500),(0,20,34,4500)):
        l=D.lights.new('a','AREA');l.size=9;l.energy=en;l.color=(1,.98,.92);o=kos(D.objects.new('a',l));o.location=(x,y,z);o.rotation_euler=(Vector((x,y-26,z-4))).to_track_quat('Z','Y').to_euler()
    c=D.cameras.new('k');c.sensor_fit='VERTICAL';c.angle=math.radians(62);o=kos(D.objects.new('k',c));o.location=(0,-15,6.5);o.rotation_euler=(math.radians(97),0,0);s.camera=o;s.render.resolution_x=720;s.render.resolution_y=1440;s.render.filepath=yol;bpy.ops.render.render(write_still=True)
def isikla():
    s=bpy.context.scene;[D.objects.remove(o) for o in list(s.objects) if o.type=='LIGHT']
    for y,b,e,c in(((-3.2,-4.5,5),3.5,560,(1,.96,.9)),((4.5,-3,1.5),3,190,(.75,.85,1)),((-3,4,3.5),3,480,(.6,.8,1)),((3.5,4,4),2.5,420,(1,.85,.6)),((0,-5,-2.5),4,60,(.7,.9,1))):
        l=D.lights.new('a','AREA');l.size=b;l.energy=e;l.color=c;o=kos(D.objects.new('a',l));o.location=y;o.rotation_euler=(Vector(y)).to_track_quat('Z','Y').to_euler()
    w=s.world.node_tree.nodes['Background'];w.inputs[0].default_value=(.62,.72,1,1);w.inputs[1].default_value=.55
def cek(yol,px=384,yn=(.3,-1,.34)):
    s=bpy.context.scene;bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();g=Vector(yn).normalized();R=g.to_track_quat('Z','Y').to_matrix();I=R.transposed();X=[];Y=[]
    L=[]
    for o in s.objects:
        if o.type not in('MESH','CURVE'):continue
        e=o.evaluated_get(dg);me=e.to_mesh();M=e.matrix_world.copy();L+=[M@v.co for v in me.vertices];e.to_mesh_clear()
    top_=sum(L,Vector())/len(L);r=max((v-top_).length for v in L)
    for v in L:q=I@v;X.append(q.x);Y.append(q.y)
    cx,cy=(min(X)+max(X))/2,(min(Y)+max(Y))/2;ol=max(max(X)-min(X),max(Y)-min(Y))*1.04
    for o in s.objects:
        if o.type=='LIGHT':k=r/1.35;o.location=o.location*k+top_;o.data.size*=k;o.data.energy*=k*k
    c=D.cameras.new('k');c.type='ORTHO';c.ortho_scale=ol;o=kos(D.objects.new('k',c));o.matrix_world=Matrix.Translation(R@Vector((cx,cy,0))+g*40)@R.to_4x4();c.clip_end=200;s.camera=o;s.render.resolution_x=s.render.resolution_y=px;s.render.filepath=yol;bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    for a in sys.argv[2:]:
        O.sifir()
        if a=='sahne':sahne(os.path.join(sys.argv[1],'sahne.png'));continue
        isikla();A[a]();cek(os.path.join(sys.argv[1],a+'.png'),768 if a=='simge' else 320,(.25,-1,.95) if a=='stadyum' else (.22,-1,.62) if a in('kariyer','altin1','altin2','altin3') else (.3,-1,.3));print('tamam',a)
