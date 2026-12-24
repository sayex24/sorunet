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
        HAIR=mat('hair',(.02,.01,.008),.5);[ball((q*.11,-.07,.06),(.05,.13,.05),BLACK,e) for q in(-1,1)];ball((0,0,1.68),(.085,.1,.12),DSK,e);ball((0,.025,1.7),(.105,.11,.13),HAIR,e);ball((0,.05,1.55),(.12,.07,.17),HAIR,e);e.scale=(.86,.86,.94)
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
if shot=='door':
    flat();boxes();loose();person((0,5.42,0),0)
    area((.1,7.5,.3),(0,5,0),.12,60,MINT);area((.1,.9,2.3),(0,4.6,.9),.5,16,COLD);look((.3,1.75,2.3),(-.02,5,.8),27,.05);exp=1.7
elif shot=='hole':
    flat(0,.38);[bpy.data.objects.remove(o) for o in []]
    whistle((-.40,6.25,.02),.6,None,2).rotation_euler.x=math.pi/2;area((.1,9.2,2.3),(-.2,7.6,.6),.5,45,WARM);area((0,6.4,2.55),(0,6.4,0),.6,3.2,MINT)
    point((-.1,5.6,1.9),1.2,MINT,.2);look((0,5.12,1.55),(-.05,7.8,.72),13);exp=1.2
elif shot=='dolap':
    bpy.ops.mesh.primitive_plane_add
    for a in((-.62,-.6,0,.6,0,2.3),(.6,.62,0,.6,0,2.3),(-.62,.62,.6,.62,0,2.3),(-.62,.62,0,.6,2.28,2.3),(-.62,.62,0,.6,0,.08)):box(*a,WOOD,.002)
    for hx,s in((-.62,-1),(.62,1)):
        e=empty((hx,0,0));e.rotation_euler.z=s*-.35+ (0 if s>0 else 0);box(min(0,s*.6),max(0,s*.6),-.02,0,.05,2.28,WOOD,.004,e)
    cyl((-.6,.32,1.95),(.6,.32,1.95),.014,BRASS)
    for x,r in((-.45,.2),(-.36,-.1),(-.1,.5),(.34,.12),(.43,-.2)):
        e=empty((x,.32,1.95));e.rotation_euler.z=r+math.pi/2
        bpy.ops.mesh.primitive_torus_add(major_radius=.03,minor_radius=.0025,location=(0,0,.0),rotation=(math.pi/2,0,0));add(C.object,BRASS,par=e,smooth=True)
        cyl((0,0,-.03),(0,0,-.08),.003,BRASS,e);cyl((0,0,-.08),(-.2,0,-.19),.009,TRIM,e);cyl((0,0,-.08),(.2,0,-.19),.009,TRIM,e);cyl((-.2,0,-.19),(.2,0,-.19),.006,TRIM,e)
    box(-.038,.038,.585,.594,1.2,1.36,BLACK,.006);box(-.034,.034,.583,.5855,1.206,1.354,mat('scr',(.3,.5,.47),.3,emit=2.2))
    for z,w,m,x in((1.325,.036,(.02,.02,.025),-.012),(1.308,.028,(.02,.02,.025),-.016),(1.285,.034,(.75,1,.86),.013),(1.262,.03,(.02,.02,.025),-.015),(1.24,.022,(.02,.02,.025),-.019)):box(x-w/2,x+w/2,.5815,.5832,z-.006,z+.006,mat('b',m,.5,emit=3 if m[1]==1 else 0),.002)
    for z,r in((1.352,.12),(1.212,-.1)):
        e=empty((0,.58,z));e.rotation_euler.y=r;box(-.085,.085,-.002,.001,-.016,.016,mat('tp',(.2,.17,.13),.35),.0005,e)
    point((0,.5,1.28),.35,(.6,1,.88),.04);spot((.25,-1.5,1.75),(0,.6,1.35),11,(.95,.97,1),.62,.9);box(-3,3,-3,3,-.1,0,FLOOR);box(-3,3,.62,.7,0,3,WALL);look((.08,-.3,1.5),(0,.6,1.4),27,-.03);exp=.9
elif shot=='gap':   # zincir aralığında göz: ani korku
    flat(-.24);slot();e=person((.3,5.3,-.12),.42,None,1);area((-.6,6.4,2.55),(-.4,6.4,0),.5,22,MINT);spot((.62,4.2,1.75),(.33,5.1,1.58),5,(1,.93,.86),.5,.9)
    chain([(.4,4.74,1.36),(.47,4.92,1.36)],9);look((.63,4.42,1.56),(.33,5.1,1.565),34,.04);exp=.9
elif shot=='misafir':
    flat(-1.35);slot();boxes();p=person((.02,5.12,0),0,((.3,-.1,1.16),(.2,-.34,1.12)));whistle((.2,4.74,1.03),.5,None,1.5).rotation_euler.y=1.35
    ball((.215,4.76,1.115),(.045,.05,.05),BLACK);chain([(.21,4.745,1.1),(.2,4.74,1.06)],4)
    area((0,6.6,2.55),(0,6.4,0),.7,75,MINT);area((.3,3.4,2.4),(.1,4.8,1.1),.25,.9,WARM);look((.12,3.3,1.42),(.05,5,1.24),27,.03);exp=.6
elif shot=='icerde': # elektrik kesik, koridorun içinde
    flat(-1.4);boxes();person((.05,3.0,0),.05,((.3,.0,1.12),(.27,-.12,.88)));area((0,6.9,1.6),(0,3,1.3),.35,60,MINT);spot((.15,.5,1.1),(.1,3,.7),10,(1,.97,.92),.6,.9);whistle((.32,2.86,.8),.3,None,1.4).rotation_euler.y=1.4;look((.05,1.15,1.35),(.04,3,1.42),26,-.05);exp=.6
elif shot=='bina':
    CON=mat('con',(.3,.2,.2),.95,c2=(.17,.11,.12),scale=(.9,.9,.5),bump=.6);GL=mat('gl',(.01,.008,.012),.08);ON=mat('on',(1,.58,.24),.5,emit=5);CUR=mat('cur',(.2,.12,.12),.9)
    box(-4.5,4.5,0,8,0,15.4,CON);box(-4.8,4.8,-.3,8,15.2,15.6,CON,.03);
    for x0,x1,h,y in((-13,-4.7,12.5,.8),(4.7,14,17,.4)):box(x0,x1,y,8,0,h,CON)
    for f in range(5):
        z=3.7+f*2.4
        for i,x in enumerate((-3,0,3)):
            if f==0 and i==1:continue
            on=f==3 and i==2
            box(x-.72,x+.72,-.02,.03,z-.05,z+1.35,ON if on else GL);[box(a,b,-.09,-.02,c,d,CUR) for a,b,c,d in((x-.78,x+.78,z+1.33,z+1.41),(x-.85,x+.85,z-.13,z-.04),(x-.03,x+.03,z,z+1.35))]
            if on:
                e=empty((x-.32,-.25,z-1.05));e.scale=(1,.35,1);p=person((0,0,0));p.parent=e
            if i!=1:
                box(x-1.1,x+1.1,-.95,0,z-.42,z-.3,CON,.02)
                for k in range(12):cyl((x-1.05+k*.19,-.9,z-.3),(x-1.05+k*.19,-.9,z+.35),.013,BLACK)
                cyl((x-1.08,-.9,z+.36),(x+1.08,-.9,z+.36),.022,BLACK)
    for x0,x1 in((-14,-5.2),(5.2,14)):
        for f in range(5):
            for k in range(3):xx=x0+1.4+k*2.7;box(xx,xx+1.3,.3 if x0>0 else .7,.42 if x0>0 else .82,2.8+f*2.6,4.1+f*2.6,GL)
    box(-1,1,-.05,.05,0,2.7,mat('ent',(.05,.075,.065),.3));box(-1.4,1.4,-1.3,0,2.85,3,CON,.03);box(-.8,.8,-1,-.9,2.79,2.84,mat('tube',MINT,.5,emit=14));area((0,-.95,2.75),(0,-1.2,0),1.4,190,MINT,.2);person((0,-1.05,0),0)
    box(-20,20,-24,0,-.1,0,mat('asph',(.05,.04,.045),.25,c2=(.018,.015,.018),scale=(1.2,1.2,1),bump=.4));box(-20,20,-2.6,0,0,.13,STONE,.02)
    l=bpy.data.lights.new('m','SUN');l.energy=.28;l.color=(1,.52,.45);l.angle=.05;o=bpy.data.objects.new('m',l);o.rotation_euler=(.9,.25,-.5);sc.collection.objects.link(o)
    bg.inputs[0].default_value=(.075,.017,.028,1);bg.inputs[1].default_value=.7;look((1.1,-17.5,1.7),(.1,0,8.4),23);exp=.6
elif shot=='kol':   # video: kapı kolu
    (d,h),_=flat();loose();person((.1,5.4,0));area((0,6.4,2.55),(0,6.4,0),.7,90,MINT);area((-.3,3.6,1.9),(.4,5,1),.3,2.0,(.8,.75,1));spot((-.1,4.2,.7),(.36,5,1.05),2.5,WARM,.9,.9)
    for f,a in((0,0),(10,0),(34,.72),(46,.75),(50,0)):
        for p in h:p.rotation_euler.y=a*1;key(p,'rotation_euler',f)
    for f,y in((0,4.22),(60,4.42)):look((.12,y,1.2),(.33,5,1.05),42,.03,f)
    exp=1.2
elif shot=='zincir':  # video: kapı itilir, zincir gerilir
    (d,h),_=flat();slot()
    e=d;boxes();p=person((.3,5.32,-.1),.4,None,1);area((0,6.4,2.55),(0,6.4,0),.6,45,MINT);spot((.6,4.0,1.7),(.34,5.05,1.5),4,(1,.95,.9),.6,.9);area((-.3,3.5,2),(.3,5,1.2),.3,1.4,COLD)
    A=[(0,0),(8,0),(11,-.17),(13,-.13),(16,-.17),(30,-.16),(32,-.05),(35,-.172),(37,-.14),(60,-.165)]
    for f,a in A:e.rotation_euler.z=a;key(e,'rotation_euler',f)
    box(.79,.85,-.05,-.02,1.3,1.4,BRASS,.003,e)
    # zincir: her karede yeniden
    def rebuild(sc_=None):pass
    CH=chain([(0,0,0),(1,0,0)],9)
    from mathutils import Quaternion,Matrix
    def ang(f):
        for (a,x),(b,y) in zip(A,A[1:]):
            if a<=f<=b:t=(f-a)/(b-a);t=t*t*(3-2*t);return x+(y-x)*t
        return A[-1][1]
    for f in range(0,61):
        a=ang(f);pd=V((-.45,4.97,0))+Matrix.Rotation(a,3,'Z')@V((.84,-.055,1.35));pf=V((.465,4.9,1.36));g=(pf-pd).length;L=.165;sag=math.sqrt(max(0,L*L-g*g))*.5
        for i,o in enumerate(CH):
            q=lambda t:pd.lerp(pf,t)-V((0,.01,sag*4*t*(1-t)));u,v=q(i/9),q((i+1)/9);dd=v-u
            o.location=(u+v)/2;o.rotation_quaternion=dd.to_track_quat('X','Z')@Quaternion((1,0,0),math.pi/2*(i%2));o.scale=(dd.length*1.45/.021,1,1)
            for k in('location','rotation_quaternion','scale'):key(o,k,f)
    for f,x in((0,-.35),(26,-.35),(56,.31)):p.location.x=x;key(p,'location',f)
    for f in range(0,61):
        k=.012*max(0,1-abs(f-12)/6)+.014*max(0,1-abs(f-36)/6);look((.6+random.uniform(-k,k),4.2+f*.003,1.54+random.uniform(-k,k)),(.36,5,1.45),29,.04,f)
    exp=1
elif shot=='kesinti': # video: ışık gider, telefon feneri, ayaklar
    flat();boxes();loose();p=person((0,5.42,0));L=area((0,6.4,2.55),(0,6.4,0),.7,110,MINT);R=area((.0,2.2,2.55),(0,3,0),.35,16,WARM);S=spot((.1,.9,1.2),(0,5,1),0,(1,.97,.92),.62,.6)
    seq={0:1,12:1,13:.15,14:.9,17:1,18:.05,20:.6,21:0,60:0}
    for f,v in seq.items():
        L.data.energy=110*v;R.data.energy=16*v;L.data.keyframe_insert('energy',frame=f);R.data.keyframe_insert('energy',frame=f)
    for f,v in((0,0),(33,0),(34,40),(36,10),(37,75),(60,75)):S.data.energy=v;S.data.keyframe_insert('energy',frame=f)
    for f in(33,60):S.rotation_euler=(V((-.05 if f==60 else .3,5,1.0 if f==60 else .2))-S.location).to_track_quat('-Z','Y').to_euler();key(S,'rotation_euler',f)
    for f in range(0,61,6):look((.12+random.uniform(-.012,.012),1.3+f*.006,1.5+random.uniform(-.01,.01)),(-.02,5,1.05),27,random.uniform(-.015,.015),f)
    exp=.8
elif shot=='kos':  # video: karşı kapıya koşu
    d,o=flat(-1.5,0);area((0,9.9,1.5),(0,7,1.2),1.3,30,WARM);area((0,6.4,2.55),(0,6.4,0),.6,2.5,MINT);person((-.05,8.9,0),.1,None,0,1)
    for f,a in((0,.12),(18,.16),(44,1.35),(60,1.4)):o_=o[0];o_.rotation_euler.z=a;key(o_,'rotation_euler',f)
    for f in range(0,61,3):
        t=f/60;y=4.2+2.9*min(1,(t*1.08)**1.25);b=math.sin(f*.75)*.045;look((.05+math.sin(f*.38)*.04,y,1.5+b),(math.sin(f*.2)*.05,y+3,1.35+b*.6),21,math.sin(f*.38)*.045,f)
    exp=.8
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
