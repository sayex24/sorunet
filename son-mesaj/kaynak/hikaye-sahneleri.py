import bpy,sys,math,random,os
from mathutils import Vector as V
shot=sys.argv[1]; W,H,SPP=map(int,sys.argv[2:5]); f0,f1=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (0,0)
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; C=bpy.context
def mat(n,c,rough=.6,metal=0,c2=None,scale=(6,6,6),bump=0,emit=0,detail=6):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if emit:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=emit
    if c2 or bump:
        co=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=scale
        no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Detail'].default_value=detail;no.inputs['Scale'].default_value=1
        t.links.new(co.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],no.inputs['Vector'])
        if c2:
            r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68
            r.color_ramp.elements[0].color=(*c,1);r.color_ramp.elements[1].color=(*c2,1)
            t.links.new(no.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            bu=t.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=bump;bu.inputs['Distance'].default_value=.01
            t.links.new(no.outputs[0],bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal'])
    return m
WALL=mat('wall',(.42,.33,.29),.9,c2=(.27,.2,.18),scale=(2,2,2.5),bump=.25)
LAND=mat('land',(.45,.5,.45),.85,c2=(.24,.27,.25),scale=(1.5,1.5,1.5),bump=.3)
CEIL=mat('ceil',(.5,.47,.43),.95)
FLOOR=mat('floor',(.16,.075,.04),.32,c2=(.07,.03,.018),scale=(16,1.2,4),bump=.1)
STONE=mat('stone',(.3,.28,.25),.3,c2=(.14,.13,.12),scale=(85,85,85),detail=2)
WOOD=mat('wood',(.2,.065,.035),.38,c2=(.085,.024,.014),scale=(24,24,1.6),bump=.18)
TRIM=mat('trim',(.13,.042,.024),.4,c2=(.06,.018,.01),scale=(20,20,2),bump=.1)
BRASS=mat('brass',(.72,.5,.2),.28,1,c2=(.4,.26,.1),scale=(30,30,30))
CARD=mat('card',(.42,.26,.14),.85,c2=(.32,.19,.1),scale=(5,5,20))
TAPE=mat('tape',(.62,.48,.3),.25)
COAT=mat('coat',(.012,.012,.015),.9,bump=.4,scale=(60,60,60))
COAT.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.05;COAT.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.005,.005,.006,1)
SKIN=mat('skin',(.3,.17,.12),.55)
YEL=mat('yel',(.95,.62,.02),.3)
BLACK=mat('blk',(.004,.004,.005),.25)
def add(o,m,bev=0,par=None,smooth=False):
    o.data.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    if smooth or bev:
        for p in o.data.polygons:p.use_smooth=smooth
    if par:o.parent=par
    return o
def box(x0,x1,y0,y1,z0,z1,m,bev=0,par=None):
    bpy.ops.mesh.primitive_cube_add(size=1);o=C.object
    me=o.data
    for v in me.vertices:v.co=V(((x0+x1)/2+v.co.x*(x1-x0),(y0+y1)/2+v.co.y*(y1-y0),(z0+z1)/2+v.co.z*(z1-z0)))
    return add(o,m,bev,par)
def cyl(a,b,r,m,par=None,r2=None):
    a,b=V(a),V(b);d=b-a;bpy.ops.mesh.primitive_cone_add(vertices=28,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2,rotation=d.to_track_quat('Z','Y').to_euler());return add(C.object,m,par=par,smooth=True)
def ball(p,s,m,par=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=p);o=C.object;o.scale=s if hasattr(s,'__len__') else (s,)*3;return add(o,m,par=par,smooth=True)
def empty(p):
    o=bpy.data.objects.new('e',None);o.location=p;sc.collection.objects.link(o);return o
def area(p,to,size,e,c,sy=None):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=e;l.color=c
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(V(to)-V(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o);return o
def point(p,e,c,r=.05):
    l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r;o=bpy.data.objects.new('p',l);o.location=p;sc.collection.objects.link(o);return o
def spot(p,to,e,c,ang=.7,bl=.6):
    l=bpy.data.lights.new('s','SPOT');l.energy=e;l.color=c;l.spot_size=ang;l.spot_blend=bl;l.shadow_soft_size=.02;o=bpy.data.objects.new('s',l);o.location=p;o.rotation_euler=(V(to)-V(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o);return o
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));sc.collection.objects.link(cam);sc.camera=cam
def look(p,to,lens=24,roll=0,fr=None):
    cam.location=p;q=(V(to)-V(p)).to_track_quat('-Z','Y');e=q.to_euler();cam.rotation_mode='QUATERNION'
    from mathutils import Quaternion
    cam.rotation_quaternion=q@Quaternion((0,0,1),roll);cam.data.lens=lens
    if fr is not None:cam.keyframe_insert('location',frame=fr);cam.keyframe_insert('rotation_quaternion',frame=fr)
def chain(pts,n):
    pts=[V(p) for p in pts];L=[0]
    for a,b in zip(pts,pts[1:]):L.append(L[-1]+(b-a).length)
    def at(s):
        for i in range(len(pts)-1):
            if s<=L[i+1]+1e-9:return pts[i].lerp(pts[i+1],(s-L[i])/(L[i+1]-L[i]))
        return pts[-1]
    out=[]
    for i in range(n):
        a=at(L[-1]*i/n);b=at(L[-1]*(i+1)/n);d=b-a
        bpy.ops.mesh.primitive_torus_add(major_radius=.0085,minor_radius=.0022,major_segments=20,minor_segments=8,location=(a+b)/2);o=C.object
        o.rotation_mode='QUATERNION';from mathutils import Quaternion
        o.rotation_quaternion=d.to_track_quat('X','Z')@Quaternion((1,0,0),math.pi/2*(i%2));o.scale=(d.length*1.45/.021,1,1);add(o,BRASS,smooth=True);out.append(o)
    return out
def door(hx,y,sgn,open_=0,inward=-1):
    """menteşe hx, kanat sgn yönünde .9 m"""
    e=empty((hx,y,0));e.rotation_euler.z=open_
    lx=lambda a:sgn*a
    def b(a0,a1,y0,y1,z0,z1,m,bev=.004):
        x=sorted((lx(a0),lx(a1)));return box(x[0],x[1],y0,y1,z0,z1,m,bev,e)
    b(.004,.896,-.022,.022,.034,2.09,WOOD)
    for z0,z1 in((.18,.92),(1.08,1.94)):
        for a0,a1 in((.11,.41),(.49,.79)):
            for s in(-1,1):
                y0,y1=sorted((s*.02,s*.034));b(a0,a1,y0,y1,z0,z1,TRIM,.012);y0,y1=sorted((s*.03,s*.042));b(a0+.045,a1-.045,y0,y1,z0+.045,z1-.045,WOOD,.01)
    h=[]
    for s in(-1,1):
        y0,y1=sorted((s*.022,s*.028));b(.815,.865,y0,y1,.9,1.14,BRASS,.002)
        p=empty((lx(.84),s*.03,1.06));p.parent=e;h.append(p)
        cyl((0,0,0),(0,s*.05,0),.011,BRASS,p);cyl((0,s*.05,0),(lx(-.12),s*.055,0),.0105,BRASS,p,.008);ball((0,s*.05,0),.0125,BRASS,p);ball((lx(-.12),s*.055,0),.0095,BRASS,p)
        cyl((lx(.84),s*.027,.95),(lx(.84),s*.033,.95),.011,BRASS,e);
    cyl((lx(.45),-.05,1.55),(lx(.45),.03,1.55),.014,BRASS,e)
    return e,h
def frame(x0,x1,y,z=2.1,th=.09,d=.14):
    box(x0-th,x0,y-d/2,y+d/2,0,z+th,TRIM,.006);box(x1,x1+th,y-d/2,y+d/2,0,z+th,TRIM,.006);box(x0,x1,y-d/2,y+d/2,z,z+th,TRIM,.006)
def wallhole(y,xa,xb,m,x0=-.45,x1=.45,h=2.7,t=.12):
    box(xa,x0-.0,y-t/2,y+t/2,0,h,m);box(x1,xb,y-t/2,y+t/2,0,h,m);box(x0,x1,y-t/2,y+t/2,2.1,h,m)
DSK=mat('dsk',(.018,.011,.009),.6)
def person(p,face=0,arm=None,eyes=0,woman=0):
    """kapüşonlu siluet, -y yönüne bakar"""
    e=empty(p);e.rotation_euler.z=face
    P=[(-.11,0,.05),(-.1,.02,.5),(-.09,0,.92),(0,0,1.0),(0,.01,1.25),(0,.02,1.46),(0,0,1.56),(.09,0,.92),(.1,.02,.5),(.11,0,.05),(-.21,.02,1.43),(-.27,.03,1.14),(-.26,-.06,.88),(.21,.02,1.43),(.27,.03,1.14),(.26,-.06,.88)]
    if arm:P[14],P[15]=arm
    E=[(0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(3,7),(7,8),(8,9),(5,10),(10,11),(11,12),(5,13),(13,14),(14,15)]
    R=[.07,.085,.12,.17,.185,.15,.075,.12,.085,.07,.095,.075,.055,.095,.075,.055]
    me=bpy.data.meshes.new('p');me.from_pydata(P,E,[]);o=bpy.data.objects.new('p',me);sc.collection.objects.link(o);o.parent=e;me.materials.append(COAT)
    sk=o.modifiers.new('s','SKIN');sk.use_smooth_shade=True
    for i,r in enumerate(R):me.skin_vertices[0].data[i].radius=(r,r*.8)
    me.skin_vertices[0].data[3].use_root=True
    su=o.modifiers.new('u','SUBSURF');su.levels=su.render_levels=2
    if woman:
        HAIR=mat('hair',(.012,.007,.005),.9);[ball((q*.11,-.07,.06),(.05,.13,.05),BLACK,e) for q in(-1,1)];ball((0,0,1.68),(.085,.1,.12),DSK,e);ball((0,.025,1.7),(.105,.11,.13),HAIR,e);ball((0,.05,1.55),(.12,.07,.17),HAIR,e);e.scale=(.86,.86,.94)
        cyl((0,0,.55),(0,.01,1.0),.21,COAT,e,.16)
        return e
    # uzun palto
    c=cyl((0,.01,.42),(0,.01,1.12),.25,COAT,e,.17);c.scale.y=1
    ball((0,.02,1.7),(.125,.145,.16),COAT,e);ball((0,-.035,1.68),(.082,.1,.115),DSK if eyes else BLACK,e)
    bpy.ops.mesh.primitive_torus_add(location=(0,-.06,1.69),rotation=(math.pi/2,0,0),major_radius=.1,minor_radius=.032);t=C.object;t.scale=(1,1.25,1);add(t,COAT,par=e,smooth=True)
    for s in(-1,1):ball((s*.11,-.07,.045),(.055,.15,.05),BLACK,e)
    if not eyes:return e
    for s in(-1,1):
        ball((s*.033,-.118,1.7),.0135,mat('eye',(.42,.4,.38),.06),e);ball((s*.033,-.1295,1.7),.0062,BLACK,e)
        ball((s*.033,-.106,1.716),(.024,.024,.01),DSK,e);ball((s*.033,-.108,1.688),(.022,.022,.007),DSK,e)
    return e
def whistle(p,rz=0,par=None,s=1,flat=True):
    e=empty(p);e.rotation_euler.z=rz;e.scale=(s,)*3
    if par:e.parent=par
    cyl((0,-.009,0),(0,.009,0),.015,YEL,e);w=box(0,.045,-.009,.009,.004,.015,YEL,.002,e);cyl((-.002,-.0095,0),(-.002,.0095,0),.006,BLACK,e)
    bpy.ops.mesh.primitive_torus_add(location=(-.022,0,.004),rotation=(math.pi/2,0,0),major_radius=.011,minor_radius=.0014);add(C.object,BRASS,par=e,smooth=True)
    return e
def flat(my_open=0,opp=0,lit=1):
    # daire koridoru
    box(-.95,-.75,-1,5,0,2.7,WALL);box(.75,.95,-1,5,0,2.7,WALL);box(-1,1,-1,5.06,2.6,2.75,CEIL);box(-1,1,-1,5.06,-.1,0,FLOOR);box(-1,1,-1.1,-1,0,2.7,WALL)
    for s in(-1,1):box(min(s*.75,s*.735),max(s*.75,s*.735),-1,5,0,.1,TRIM,.003)
    wallhole(5,-.95,.95,WALL);frame(-.45,.45,5)
    d=door(-.45,4.97,1,my_open)
    # sahanlık
    box(-2.4,2.4,5.06,8,-.1,0,STONE);box(-2.5,2.5,5.06,8,2.6,2.7,CEIL);box(-2.5,-.95,4.94,5.06,0,2.7,LAND);box(.95,2.5,4.94,5.06,0,2.7,LAND)
    box(-2.5,-2.4,5,8,0,2.7,LAND);box(2.4,2.5,5,8,0,2.7,LAND);wallhole(7.8,-2.5,2.5,LAND);frame(-.45,.45,7.8);o=door(.45,7.83,-1,opp)
    box(-1,1,7.86,10,-.1,0,FLOOR);box(-1,-.9,7.86,10,0,2.7,WALL);box(.9,1,7.86,10,0,2.7,WALL);box(-1,1,10,10.1,0,2.7,WALL);box(-1,1,7.86,10,2.6,2.7,CEIL)
    return d,o
def boxes():
    for x,y,z,w,d,h,r in((-.5,3.75,0,.42,.5,.4,.05),(-.52,3.72,.4,.36,.42,.32,-.12),(-.52,3.12,0,.38,.42,.46,-.06),(-.55,3.1,.46,.28,.32,.24,.2)):
        e=empty((x,y,z));e.rotation_euler.z=r;box(-w/2,w/2,-d/2,d/2,0,h,CARD,.006,e);box(-.03,.03,-d/2-.002,d/2+.002,h-.09,h+.002,TAPE,0,e)
        box(-w/2-.001,w/2+.001,-.002,.002,h*.0+.02,h+.001,BLACK,0,e)
MINT=(.72,1,.86);WARM=(1,.62,.3);COLD=(.55,.68,1)
def slot(): box(.455,.475,4.9,4.93,1.3,1.42,BRASS,.002);
def loose():
    box(.49,.53,4.905,4.925,1.36,1.44,BRASS,.003);chain([(.51,4.9,1.37),(.505,4.895,1.3),(.51,4.893,1.17)],13);cyl((.51,4.893,1.17),(.51,4.893,1.15),.006,BRASS)
key=lambda o,p,f,**k:o.keyframe_insert(p,frame=f,**k)
world=bpy.data.worlds.new('w');sc.world=world;world.use_nodes=True;bg=world.node_tree.nodes['Background'];bg.inputs[0].default_value=(.02,.018,.03,1);bg.inputs[1].default_value=.0
exp=0
ID=shot.rstrip('AB');MODE='A' if shot.endswith('A') else 'B' if shot.endswith('B') else 'V'
STEEL=mat('steel',(.42,.43,.45),.32,1,c2=(.3,.31,.33),scale=(90,90,1.5),bump=.05)
DARK=mat('dark',(.03,.03,.035),.5);RED=mat('red',(.23,.02,.025),.95,c2=(.12,.01,.015),scale=(9,9,9),bump=.3)
CONC=mat('conc',(.3,.28,.26),.92,c2=(.14,.13,.12),scale=(2,2,2),bump=.5);WHITE=mat('white',(.75,.74,.7),.55)
def em(n,c,e):return mat(n,c,.5,emit=e)
def eyes(p,z=1.7,e=6,c=(.9,1,.9)):
    for s in(-1,1):ball((s*.033,-.135,z),.009,em('ey',c,e),p)
def kf(o,path,seq,const=False):
    for f,v in seq:
        setattr(o,path,v);o.keyframe_insert(path,frame=f)
    if const:CONST.append(o)
CONST=[]
def room(x0,x1,y0,y1,h,wall,fl,ce=None,front=True):
    box(x0-.1,x0,y0,y1,0,h,wall);box(x1,x1+.1,y0,y1,0,h,wall);box(x0-.1,x1+.1,y1,y1+.1,0,h,wall)
    if front:box(x0-.1,x1+.1,y0-.1,y0,0,h,wall)
    box(x0-.1,x1+.1,y0,y1,-.1,0,fl);box(x0-.1,x1+.1,y0,y1,h,h+.1,ce or CEIL)
def move(seq,lens,shake=.004):
    for f,p,t in seq:look(V(p)+V([random.uniform(-shake,shake) for _ in range(3)]),t,lens,random.uniform(-.008,.008),f)
if ID=='asansor':
    box(-.9,-.85,-.9,.85,0,2.35,STEEL);box(.85,.9,-.9,.85,0,2.35,STEEL);box(-.9,.9,-.95,-.9,0,2.35,STEEL);box(-.9,.9,-.9,1,-.05,0,DARK);box(-.9,.9,-.9,.95,2.35,2.4,WHITE)
    box(-.9,-.6,.85,.95,0,2.35,STEEL);box(.6,.9,.85,.95,0,2.35,STEEL);box(-.6,.6,.85,.95,2.1,2.35,STEEL)
    dl=box(-.6,0,.88,.92,0,2.1,STEEL,.003);dr=box(0,.6,.88,.92,0,2.1,STEEL,.003)
    for sx in(-1,1):cyl((sx*.83,-.8,.95),(sx*.83,.75,.95),.018,BRASS)
    box(.835,.85,.45,.7,.9,1.6,DARK,.004)
    for k in range(10):cyl((.836,.53+.09*(k%2),1.02+.09*(k//2)),(.826,.53+.09*(k%2),1.02+.09*(k//2)),.028,em('bt',(1,.72,.4),2.5 if k==7 else .25))
    box(-.17,.17,.845,.85,2.16,2.28,em('dis',(1,.12,.06),3));box(-.35,.35,-.35,.35,2.335,2.35,em('pan',(.85,1,.93),5 if MODE!='B' else 1.4))
    room(-1.4,1.4,.96,12,2.6,LAND,STONE,front=False);box(-.35,.35,11.9,11.98,2.15,2.35,em('ex',(.1,1,.4),8));point((0,11,1.9),16,(.3,1,.55),.2)
    if MODE=='A':
        person((-.25,.35,0),0);p=person((.3,-.55,0),0);eyes(p,e=.7);look((-.62,.8,2.28),(.12,-.35,.75),17);exp=1.1
    elif MODE=='B':
        p=person((.05,-.55,0),math.pi,None,1);eyes(p,e=1.2);area((0,-.2,2.3),(0,-.5,0),.4,5,MINT);look((.12,.7,1.55),(.05,-.5,1.55),22,.05);exp=.9
    else:
        kf(dl,'location',[(0,(0,0,0)),(10,(0,0,0)),(34,(-.56,0,0))]);kf(dr,'location',[(0,(0,0,0)),(10,(0,0,0)),(34,(.56,0,0))])
        person((.12,6.2,0),0);move([(f,(0,-.72+f*.004,1.55),(0,3,1.4)) for f in range(0,49,6)],24);exp=1
elif ID=='bebek':
    room(-2,2,0,4.4,2.6,mat('nw',(.5,.52,.55),.9),FLOOR);box(-1.5,-.5,4.36,4.42,.95,2.1,em('win',(.4,.5,.75),.8))
    for x in(-1.0,):box(x-.02,x+.02,4.33,4.36,.95,2.1,WHITE)
    for y in(1.9,3.1):
        for k in range(8):cyl((.25+k*.17,y,.35),(.25+k*.17,y,1.0),.011,WHITE)
        cyl((.2,y,1.0),(1.5,y,1.0),.022,WHITE);cyl((.2,y,.35),(1.5,y,.35),.02,WHITE)
    for x in(.22,1.48):
        for k in range(7):cyl((x,1.95+k*.18,.35),(x,1.95+k*.18,1.0),.011,WHITE)
        cyl((x,1.9,1.0),(x,3.1,1.0),.022,WHITE);[cyl((x,y,0),(x,y,1.05),.026,WHITE) for y in(1.9,3.1)]
    box(.24,1.46,1.92,3.08,.36,.48,WHITE,.03);ball((.85,2.45,.52),(.3,.42,.12),mat('bl',(.55,.6,.7),.95,bump=.5,scale=(20,20,20)))
    ch=empty((-1.05,2.9,.0));ch.rotation_mode='XYZ'
    for sx in(-.27,.27):
        P=[(sx,.62*math.sin(a),.62-.62*math.cos(a)+.02) for a in[-.75+.15*k for k in range(11)]]
        for a,b in zip(P,P[1:]):cyl(a,b,.018,WOOD,ch)
        cyl((sx,-.22,.08),(sx,-.22,.66),.018,WOOD,ch);cyl((sx,.24,.08),(sx,.34,1.25),.018,WOOD,ch);cyl((sx,-.25,.66),(sx,.28,.66),.02,WOOD,ch)
    box(-.27,.27,-.24,.25,.42,.46,WOOD,.01,ch);[cyl((x,.25,.46),(x,.335,1.2),.011,WOOD,ch) for x in(-.18,-.09,0,.09,.18)];cyl((-.29,.34,1.25),(.29,.34,1.25),.03,WOOD,ch);ch.rotation_euler.z=.55
    area((-1,.4,2.5),(0,2.6,.5),.25,38,(1,1,1));L=(-1.75,.25,2.35)
    if MODE=='A':ch.rotation_euler.x=.2;look(L,(.35,2.9,.45),21);exp=.6
    elif MODE=='B':p=person((.1,2.75,0),-.5);eyes(p,e=9);look((-1.2,.5,1.9),(.25,2.7,1.15),27);exp=.4
    else:
        kf(ch,'rotation_euler',[(f,(.2*math.cos(f*.42),0,.55)) for f in range(0,35,2)]+[(36,(.0,0,.55)),(48,(0,0,.55))]);move([(0,L,(.3,2.9,.45)),(48,L,(.0,2.9,.5))],21,0);exp=.6
elif ID=='otel':
    room(-1.05,1.05,0,24,2.5,mat('ow',(.38,.27,.17),.85,c2=(.28,.18,.11),scale=(7,7,.6)),RED)
    for sx in(-1,1):
        box(sx*1.05-.03 if sx>0 else -1.05,1.05 if sx>0 else -1.02,0,24,0,.9,TRIM,.004)
    Ls=[]
    for k in range(6):
        y=2+k*4
        for sx in(-1,1):
            x=sorted((sx*1.0,sx*1.06));box(x[0],x[1],y-.5,y+.5,0,2.1,WOOD,.01);x=sorted((sx*.97,sx*1.03));box(x[0],x[1],y+.33,y+.4,1.0,1.1,BRASS,.004)
            for a,b in((y-.58,y-.5),(y+.5,y+.58)):x=sorted((sx*.98,sx*1.05));box(x[0],x[1],a,b,0,2.18,TRIM,.004)
            m=em('sc%d%d'%(k,sx),(1,.6,.28),7);ball((sx*.95,y+2,1.75),(.05,.07,.11),m)
            m_=m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'];l=point((sx*.8,y+2,1.8),11,WARM,.08);Ls.append((k,l,m_))
    p=person((.05,21.5,0),0)
    if MODE=='A':look((.0,.3,1.5),(0,12,1.15),25);exp=.6
    elif MODE=='B':
        p.location=(.02,3.6,0);
        for k,l,m in Ls:l.data.energy=0 if k<1 else 5;m.default_value=.05 if k<1 else 3
        look((.05,1.7,1.5),(0,3.6,1.5),26,.05);exp=1
    else:
        for k,l,m in Ls:
            f=8+(5-k)*6
            for ff,v in((0,1),(f,1),(f+2,0)):l.data.energy=11*v;l.data.keyframe_insert('energy',frame=ff);m.default_value=.02+7*v;m.keyframe_insert('default_value',frame=ff)
        kf(p,'location',[(0,(.05,21.5,0)),(14,(.05,17,0)),(26,(.05,8,0)),(36,(.05,3.8,0))]);move([(f,(0,.3+f*.003,1.5),(0,12,1.15)) for f in range(0,49,6)],25);exp=.8
elif ID=='yol':
    box(-40,40,-5,90,-.12,-.02,mat('gr',(.03,.035,.02),1,c2=(.015,.014,.008),scale=(3,3,3),bump=1));box(-3.2,3.2,-5,90,-.02,0,mat('as2',(.045,.043,.045),.55,c2=(.025,.024,.026),scale=(14,14,14),bump=.3))
    for k in range(18):box(-.07,.07,k*5,k*5+2.2,0,.006,WHITE)
    for sx in(-1,1):box(sx*2.95-.05,sx*2.95+.05,-5,90,0,.006,WHITE)
    BARK=mat('bark',(.07,.05,.035),.95,c2=(.03,.02,.014),scale=(12,12,2),bump=.8)
    for k in range(80):
        sx=random.choice((-1,1));x=sx*(4.2+random.random()**1.5*11);y=random.uniform(3,75);r=random.uniform(.12,.3);t=random.uniform(-.5,.5);cyl((x,y,-.1),(x+t,y,9),r,BARK,None,r*.5)
        for q in range(3):z=random.uniform(2.4,7);cyl((x+t*z/9,y,z),(x-sx*random.uniform(.5,1.7),y+random.uniform(-.8,.8),z+random.uniform(.3,1.2)),.035,BARK,None,.01)
    rig=empty((0,0,0));HL=[spot((sx*.7,1.35,.7),(sx*.5,20,.5),2600,(1,.93,.8),.62,.7) for sx in(-1,1)]
    for h in HL:h.parent=rig
    bg.inputs[0].default_value=(.012,.02,.035,1);bg.inputs[1].default_value=.5;box(-1.1,1.1,.3,1.25,.0,.78,mat('hood',(.03,.005,.007),.2,.4),.12,rig)
    if MODE=='V':
        rig.location.y=0;kf(rig,'location',[(0,(0,0,0)),(38,(0,20,0)),(48,(0,21.5,0))]);person((.5,29,0),0)
        for f in range(0,49,3):
            y=20*(f/38) if f<=38 else 20+1.5*(f-38)/10;look((.0,y-.35,1.32+(.02 if f%6 else 0)),(.15,y+12,1.15),27,0,f)
        exp=-.5
    elif MODE=='A':person((.35,12.5,0),0);look((-.05,-.35,1.32),(.1,12,1.45),30);exp=-.7
    else:
        p=person((.15,3.6,0),0,None,1);[setattr(h.data,'energy',260) for h in HL];look((.0,1.6,1.5),(.12,3.6,1.55),24,.06);exp=.2
elif ID=='metro':
    BL=mat('seat',(.03,.07,.2),.45);PW=mat('pw',(.55,.56,.55),.4)
    room(-1.35,1.35,0,15,2.3,PW,mat('mf',(.12,.12,.13),.3,c2=(.08,.08,.09),scale=(40,40,40)),PW)
    G=mat('glass',(.004,.005,.008),.06);Es=[]
    for k in range(4):
        y=1.2+k*3.6
        for sx in(-1,1):
            x=sorted((sx*1.34,sx*1.36));box(x[0],x[1],y+.1,y+2.3,1.05,1.85,G,.02);x=sorted((sx*.9,sx*1.33));box(x[0],x[1],y,y+2.4,.4,.48,BL,.03);x=sorted((sx*1.25,sx*1.33));box(x[0],x[1],y,y+2.4,.48,1.0,BL,.03)
            [cyl((sx*.88,yy,0),(sx*.88,yy,2.3),.018,STEEL) for yy in(y-.05,y+2.45)]
            cyl((sx*.75,y,1.95),(sx*.75,y+2.4,1.95),.014,STEEL)
            for q in range(4):bpy.ops.mesh.primitive_torus_add(major_radius=.055,minor_radius=.009,location=(sx*.75,y+.4+q*.55,1.78),rotation=(math.pi/2,0,.2));add(C.object,WHITE,smooth=True);cyl((sx*.75,y+.4+q*.55,1.84),(sx*.75,y+.4+q*.55,1.95),.006,DARK)
        m=em('st%d'%k,(.8,1,.93),9);box(-.12,.12,y,y+2.6,2.27,2.295,m);l=area((0,y+1.3,2.24),(0,y+1.3,0),.3,34,MINT,2.4);Es.append((l,m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']))
    p=person((.1,13.6,0),0);cam_=((.0,.25,1.5),(0,9,1.1))
    if MODE=='A':
        for i,(l,m) in enumerate(Es):
            if i==2:l.data.energy=0;m.default_value=.1
        look(*cam_,25);exp=.3
    elif MODE=='B':
        p.location=(.05,2.6,0)
        for i,(l,m) in enumerate(Es):l.data.energy=0 if i<1 else 12;m.default_value=.1 if i<1 else 5
        look((.0,.7,1.5),(.04,2.6,1.5),25,-.05);exp=.8
    else:
        on=lambda f:0 if (9<=f<=12 or 21<=f<=25 or 34<=f<=38 or f>=46) else 1
        for l,m in Es:
            for f in range(0,49):l.data.energy=34*on(f)+.3;l.data.keyframe_insert('energy',frame=f);m.default_value=9*on(f)+.05;m.keyframe_insert('default_value',frame=f)
        for f in range(0,49):p.location.y=13.6 if f<11 else 9.5 if f<23 else 6 if f<36 else 3.2;p.keyframe_insert('location',frame=f)
        move([(f,(math.sin(f)*.01,.25,1.5),(0,9,1.1)) for f in range(0,49,3)],25,.006);exp=.3
elif ID=='bodrum':
    room(-2.3,2.3,0,7,2.5,CONC,CONC,CONC)
    for x,r in((-1.7,.07),(-1.45,.045),(1.2,.09),(1.5,.04)):cyl((x,0,2.3),(x,7,2.3),r,mat('pi%d'%int(x*100),(.2,.09,.05),.6,.5,c2=(.1,.05,.03),scale=(9,9,9)))
    cyl((1.5,5.6,0),(1.5,5.6,1.7),.5,mat('boi',(.13,.06,.045),.55,.6,c2=(.06,.03,.025),scale=(6,6,6)));cyl((1.5,5.6,1.7),(1.5,5.6,2.5),.11,DARK);box(1.28,1.55,5.08,5.13,.35,.6,em('fir',(1,.25,.04),7),.01);point((1.35,4.8,.45),2.5,(1,.32,.08),.05)
    for k in range(8):box(-2.2,-1.0,4.2+k*.3,4.5+k*.3,0,.2*(k+1),CONC,.01)
    for a,b,c,h in((-.4,6.2,.5,.5),(-1.9,2.6,.55,.6),(1.6,2.4,.5,.45)):box(a,a+c,b,b+c,0,h,CARD,.01)
    pv=empty((0,3.2,2.5));cyl((0,0,0),(0,0,-.75),.006,BLACK,pv);ball((0,0,-.8),(.035,.035,.045),em('bul',(1,.72,.38),40),pv).visible_shadow=False;cyl((0,0,-.77),(0,0,-.7),.02,BLACK,pv);l=point((0,0,-.8),75,(1,.7,.4),.035);l.parent=pv
    if MODE=='A':pv.rotation_euler=(0,.42,0);person((-.15,6.2,0),.1);look((.5,.3,1.5),(-.1,5,1.15),22,.03);exp=.1
    elif MODE=='B':pv.rotation_euler=(.2,.3,0);l.data.energy=38;person((.1,2.2,0),.1);look((.12,.45,1.5),(.1,2.2,1.5),24,.05);exp=.3
    else:
        p=person((.95,6.3,0),.2);kf(pv,'rotation_euler',[(f,(0,.5*math.cos(f*.262),0)) for f in range(0,49,2)]);kf(p,'location',[(0,(1.0,6.4,0)),(23,(1.0,6.4,0)),(24,(.1,5.2,0)),(48,(.1,4.7,0))]);move([(f,(.35,.3+f*.004,1.5),(.0,5,1.2)) for f in range(0,49,6)],22);exp=.1
elif ID=='ayna':
    TILE=mat('tile',(.5,.55,.54),.18);b=TILE.node_tree
    br=b.nodes.new('ShaderNodeTexBrick');br.offset=0;br.inputs['Color1'].default_value=(.5,.56,.54,1);br.inputs['Color2'].default_value=(.44,.5,.49,1);br.inputs['Mortar'].default_value=(.09,.09,.085,1);br.inputs['Scale'].default_value=1;br.inputs['Mortar Size'].default_value=.004;br.inputs['Brick Width'].default_value=.15;br.inputs['Row Height'].default_value=.15
    tc=b.nodes.new('ShaderNodeTexCoord');sp=b.nodes.new('ShaderNodeSeparateXYZ');co=b.nodes.new('ShaderNodeCombineXYZ');ad=b.nodes.new('ShaderNodeMath');b.links.new(tc.outputs['Object'],sp.inputs[0]);b.links.new(sp.outputs[0],ad.inputs[0]);b.links.new(sp.outputs[1],ad.inputs[1]);b.links.new(ad.outputs[0],co.inputs[0]);b.links.new(sp.outputs[2],co.inputs[1]);b.links.new(co.outputs[0],br.inputs['Vector']);b.links.new(br.outputs[0],b.nodes['Principled BSDF'].inputs['Base Color'])
    room(-1.3,1.3,-1.6,2,2.5,TILE,STONE);box(-.45,.45,1.97,1.985,1.05,2.0,mat('mir',(.86,.9,.9),.015,1));[box(*q,TRIM,.005) for q in((-.5,-.45,1.95,2,1.0,2.05),(.45,.5,1.95,2,1.0,2.05),(-.5,.5,1.95,2,1.0,1.05),(-.5,.5,1.95,2,2.0,2.05))]
    box(-.5,.5,1.5,2,.78,.86,WHITE,.03);ball((0,1.74,.87),(.27,.17,.05),mat('bas',(.4,.41,.4),.2));cyl((0,1.92,.86),(0,1.92,1.0),.014,STEEL);cyl((0,1.92,1.0),(0,1.8,.985),.012,STEEL)
    ml=em('lam',(1,.86,.62),9);box(-.25,.25,1.9,1.98,2.12,2.18,ml,.01);l=area((0,1.86,2.14),(0,.4,1.2),.4,22,(1,.84,.6),.08);door(.45,-1.57,-1,.9);box(-.45,.45,-1.62,-1.6,0,2.1,BLACK)
    me=person((-.17,1.02,0),math.pi);ms=ml.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'];he=person((.2,-.35,0),math.pi)
    for o in he.children:o.visible_camera=False
    for o in me.children:o.visible_camera=False
    if MODE=='A':he.location=(.2,-1.0,0);look((.3,.55,1.62),(-.02,2,1.42),24);exp=.4
    elif MODE=='B':me.location.x=-5;he.location=(.02,.62,0);l.data.energy=5;ms.default_value=1.5;look((.12,1.2,1.62),(.0,2,1.58),24,.05);exp=.9
    else:
        seq=[(0,1),(14,1),(15,.05),(18,.05),(19,1),(27,1),(28,.04),(33,.04),(34,1),(48,1)]
        for f,v in seq:l.data.energy=22*v;l.data.keyframe_insert('energy',frame=f);ms.default_value=9*v;ms.keyframe_insert('default_value',frame=f)
        for f in range(0,49):he.location=(3,-1,0) if f<17 else (.25,-1.0,0) if f<31 else (.17,.3,0);he.keyframe_insert('location',frame=f)
        move([(f,(.3,.5+f*.005,1.62),(-.02,2,1.42)) for f in range(0,49,6)],25);exp=.4
elif ID=='fener':
    SEA=mat('sea',(.01,.02,.03),.12,c2=(.004,.01,.016),scale=(.35,.9,1),bump=1);SEA.node_tree.nodes['Bump'].inputs['Distance'].default_value=.6;bpy.ops.mesh.primitive_plane_add(size=400,location=(0,100,-.6));add(C.object,SEA)
    RK=mat('rk',(.09,.08,.075),.75,c2=(.035,.03,.03),scale=(1.4,1.4,1.4),bump=1)
    def rock(p,s,sd):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,location=p);o=C.object;o.scale=s;t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=.55;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=.7;d.texture_coords='GLOBAL';add(o,RK)
    rock((1,20,-1),(7,6,2.6),1);rock((-6,17,-1),(3,3,1.5),2);rock((.8,3.8,-1.35),(3.2,3,1.35),3);rock((-3.4,7,-1.2),(1.6,1.6,1.1),4)
    cyl((1,21,.8),(1,21,11),1.5,WHITE,None,1.0);cyl((1,21,4),(1,21,6.2),1.37,mat('rb',(.35,.03,.03),.6),None,1.22);cyl((1,21,11),(1,21,11.25),1.5,DARK);cyl((1,21,11.25),(1,21,12.6),.62,em('lan',(1,.8,.45),14));cyl((1,21,12.6),(1,21,13.5),.95,DARK,None,.05);box(.6,1.4,19.45,19.7,.9,2.6,DARK)
    BM=bpy.data.materials.new('beam');BM.use_nodes=True;t=BM.node_tree;t.nodes.clear();o_=t.nodes.new('ShaderNodeOutputMaterial');mx=t.nodes.new('ShaderNodeMixShader');tr=t.nodes.new('ShaderNodeBsdfTransparent');e_=t.nodes.new('ShaderNodeEmission');e_.inputs[0].default_value=(1,.82,.5,1);e_.inputs[1].default_value=1.1;mx.inputs[0].default_value=.07;t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(e_.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],o_.inputs[0])
    pv=empty((1,21,11.9));c=cyl((0,0,0),(0,-60,-7.5),.4,BM,pv,5);c.visible_shadow=False;s_=spot((1,20,11.8),(1,-40,4.4),9000,(1,.85,.6),.3,.5);s_.parent=pv;s_.location=(0,-1,0);s_.rotation_euler=(V((0,-60,-10.5))).to_track_quat('-Z','Y').to_euler()
    bg.inputs[0].default_value=(.02,.045,.07,1);bg.inputs[1].default_value=.55;ln=bpy.data.lights.new('m','SUN');ln.energy=.12;ln.color=(.55,.7,1);o=bpy.data.objects.new('m',ln);o.rotation_euler=(.9,-.5,.6);sc.collection.objects.link(o)
    p=person((-.35,4.6,.12),.1)
    if MODE=='A':p.location=(-.9,14.5,.95);pv.rotation_euler.z=.75;look((-.6,-3,1.5),(.3,20,6.0),24);exp=.8
    elif MODE=='B':pv.rotation_euler.z=-.02;area((-1.5,2,2.8),(-.3,4.5,1.6),(.4),5,(1,.85,.6));look((-.3,2.4,1.72),(-.35,4.6,1.68),24,.05);exp=.6
    else:
        kf(pv,'rotation_euler',[(0,(0,0,1.7)),(48,(0,0,-1.0))]);pp=point((-1.8,2.4,3),0,(1,.85,.6),.4)
        for f,v in((0,0),(22,0),(30,60),(38,0)):pp.data.energy=v;pp.data.keyframe_insert('energy',frame=f)
        move([(f,(-.5,-.6,1.75),(.2,20,5.2)) for f in range(0,49,6)],24,.01);exp=.8
elif ID=='okul':
    room(-3.4,3.4,0,8,3,mat('sw',(.38,.42,.36),.9,c2=(.28,.31,.27),scale=(1.5,1.5,1.5)),FLOOR)
    box(-2,1.2,7.93,7.99,1,2.3,mat('bb',(.012,.045,.032),.7,c2=(.02,.06,.045),scale=(3,3,3)));box(-2.06,1.26,7.9,7.95,.93,1,WOOD,.005)
    def txt(s,p,z,m,rot=(math.pi/2,0,0)):
        bpy.ops.object.text_add(location=p,rotation=rot);o=C.object;o.data.body=s;o.data.size=z;o.data.materials.append(m)
    CK=em('ck',(.8,.82,.78),.12);txt('YOKLAMA',(-1.7,7.92,1.95),.25,CK);txt('24 var',(-1.7,7.92,1.62),.22,CK);txt('1 yok',(-1.7,7.92,1.3),.22,CK)
    for r_ in range(4):
        for c in range(3):
            x=-2.2+c*1.75;y=2+r_*1.25;box(x-.55,x+.55,y-.22,y+.22,.7,.74,WOOD,.006);[cyl((x+a,y+b,0),(x+a,y+b,.7),.014,STEEL) for a in(-.5,.5) for b in(-.18,.18)]
            for q in(-.28,.28):box(x+q-.18,x+q+.18,y-.62,y-.28,.42,.45,WOOD,.005);box(x+q-.18,x+q+.18,y-.65,y-.62,.55,.85,WOOD,.005);[cyl((x+q+a,y+b,0),(x+q+a,y+b,.42),.01,STEEL) for a in(-.16,.16) for b in(-.6,-.3)]
    for k in range(3):box(-3.42,-3.36,1.2+k*2.2,2.7+k*2.2,1,2.5,em('w%d'%k,(.25,.38,.6),.7))
    area((-3.2,4,2),(0,4,.6),1.4,40,(.5,.7,1),4);e=empty((1.55,7.9,0));box(0,.9,-.02,.02,0,2.1,WOOD,.004,e);[box(*q,TRIM,.004) for q in((1.47,1.55,7.85,8,0,2.18),(2.45,2.53,7.85,8,0,2.18),(1.47,2.53,7.85,8,2.1,2.18))]
    if MODE=='A':person((.55,6.9,0),.05);look((1.5,.4,1.6),(-.3,7,1.25),23);exp=1.4
    elif MODE=='B':person((.45,2.35,0),-.1);area((.4,4.6,2.8),(.4,2.4,1.2),.4,22,(.6,.78,1));look((.35,.6,1.55),(.45,2.4,1.5),24,.05);exp=.8
    else:
        box(1.55,2.45,7.93,7.96,0,2.1,em('cor',(1,.8,.45),2.4));p=person((2.0,7.55,0),.35);e.rotation_euler.z=0;kf(e,'rotation_euler',[(0,(0,0,0)),(8,(0,0,0)),(40,(0,0,-1.75))]);la=area((2,7.85,1.2),(.6,2,0),.8,0,(1,.78,.45),1.8);kf(la.data,'energy',[(0,0),(8,0),(40,55)]);kf(p,'location',[(0,(2.0,7.6,-5)),(9,(2.0,7.6,-5)),(10,(2.0,7.5,0)),(48,(1.85,6.9,0))]);move([(f,(1.1,.4+f*.004,1.6),(.9,7,1.2)) for f in range(0,49,6)],25);exp=.7
elif ID=='baba':
    room(-2.4,2.4,0,5.4,2.6,mat('bw',(.33,.29,.2),.9,c2=(.25,.21,.15),scale=(5,5,.8)),FLOOR);box(-1.6,1.6,1.4,4.4,0,.015,RED,.004)
    LEA=mat('lea',(.12,.055,.03),.5,c2=(.07,.03,.018),scale=(7,7,7),bump=.3);ar=empty((.1,2.7,0));box(-.42,.42,-.1,.75,.15,.45,LEA,.07,ar);box(-.45,.45,-.32,-.08,.15,1.08,LEA,.09,ar);[box(a,b,-.2,.75,.15,.64,LEA,.07,ar) for a,b in((-.6,-.4),(.4,.6))]
    box(-.9,.9,4.7,5.2,0,.5,WOOD,.01);box(-.5,.5,4.72,5.15,.52,1.32,DARK,.04);scr=em('tv',(.55,.7,.9),1.1);box(-.4,.32,4.7,4.725,.6,1.24,scr,.02);t=scr.node_tree;b=t.nodes['Principled BSDF'];no=t.nodes.new('ShaderNodeTexWhiteNoise');no.noise_dimensions='4D';co=t.nodes.new('ShaderNodeTexCoord');vm=t.nodes.new('ShaderNodeVectorMath');vm.operation='SNAP';vm.inputs[1].default_value=(.008,1,.008);t.links.new(co.outputs['Object'],vm.inputs[0]);t.links.new(vm.outputs[0],no.inputs['Vector']);t.links.new(no.outputs['Value'],b.inputs['Emission Color'])
    es=b.inputs['Emission Strength'];tl=area((0,4.6,.95),(0,2,.9),.6,36,(.6,.75,1));cyl((-1.7,4.4,0),(-1.7,4.4,1.4),.015,BRASS);cyl((-1.7,4.4,1.35),(-1.7,4.4,1.65),.2,em('sh',(1,.6,.25),1.2),None,.12);lp=point((-1.7,4.4,1.5),6,WARM,.1)
    [box(x,x+.42,5.34,5.39,1.6,2.1,TRIM,.01) for x in(-.9,-.2,.5)]
    p=person((.1,2.95,-.52),math.pi)
    if MODE=='A':look((-.25,.35,1.5),(.05,4.4,.95),25);exp=.4
    elif MODE=='B':p.location=(.05,3.3,0);p.rotation_euler.z=0;lp.data.energy=0;look((.0,1.2,1.45),(.05,3.3,1.45),24,.04);exp=.5
    else:
        W_=no.inputs['W'];on=lambda f:0 if f<12 else (.4 if f%5==0 else 1)
        for f in range(0,49):
            W_.default_value=f*3.7;W_.keyframe_insert('default_value',frame=f);es.default_value=1.1*on(f);es.keyframe_insert('default_value',frame=f);tl.data.energy=36*on(f);tl.data.keyframe_insert('energy',frame=f)
            p.location.z=-3 if f<12 else -.95+.43*min(1,max(0,(f-22)/14));p.keyframe_insert('location',frame=f)
        move([(f,(-.25,.35+f*.004,1.5),(.05,4.4,.95)) for f in range(0,49,6)],25);exp=.4
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=3 if f1 else 5;cy.sample_clamp_indirect=4
sc.view_settings.view_transform='AgX';sc.view_settings.exposure=exp
sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.resolution_percentage=100;sc.render.use_persistent_data=True;sc.render.image_settings.file_format='PNG'
cam.data.clip_start=.02
if f1:
    sc.render.use_motion_blur=shot=='kos'
    os.makedirs(f'{OUT}/{shot}',exist_ok=True)
    for f in range(f0,f1+1,int(os.environ.get('STEP','1'))):
        if os.path.exists(f'{OUT}/{shot}/{f:03d}.png'):continue
        sc.frame_set(f);sc.render.filepath=f'{OUT}/{shot}/{f:03d}.png';bpy.ops.render.render(write_still=True)
else:
    fr=int(os.environ.get('FR','0'));sc.frame_set(fr);sc.render.filepath=f'{OUT}/{shot}{"_"+str(fr) if fr else ""}.png';bpy.ops.render.render(write_still=True)
