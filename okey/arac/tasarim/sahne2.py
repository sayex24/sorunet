import sys,importlib.util
src=open('/home/user/sorunet/tavla/arac/model/uret.py').read();i=src.index('def isik');j=src.index('\n',src.index('\n',i)+1);sys.argv=['x',sys.argv[1]]+sys.argv[2:];exec(src[:j+1].split('"""',2)[2])
import random,mathutils
def kutu(x,y,z,w,h,d,m,r=.03,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=C.object;o.scale=(w,h,d);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler[2]=math.radians(rot);b=o.modifiers.new('b','BEVEL');b.width=r;b.segments=6;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    return o
def ramp(ad,stops,olc,sc,det=8,ruf=.35,dist=0,tip='ShaderNodeTexNoise',bump=0):
    m=D.materials.new(ad);m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=ruf;tc=n.nodes.new('ShaderNodeTexCoord');mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=olc;t=n.nodes.new(tip);t.inputs['Scale'].default_value=sc;t.inputs['Detail'].default_value=det
    if dist:t.inputs['Distortion'].default_value=dist
    r=n.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for k,(p,c) in enumerate(stops):e[k].position=p;e[k].color=rgb(c)
    n.links.new(tc.outputs['Object'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs[0]);n.links.new(t.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],b.inputs['Base Color'])
    if bump:
        q=n.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.02;n.links.new(t.outputs[0],q.inputs['Height']);n.links.new(q.outputs[0],b.inputs['Normal'])
    return m
Y=lambda p:4.22-p/100
X=lambda p:p/100-1.95
def cay(x,y,k=1):
    por=mat('por','#f6f2ea',.18);kir=mat('kir','#b3211c',.25);S=[(0,.03),(.36,.03),(.40,.05),(.52,.10),(.60,.17),(.62,.18),(.60,.16),(.5,.07),(0,.0)]
    P=torna([(r*k,z*k) for r,z in S[:6]],por);P.location=(x,y,0)
    for r in(.53,.57):
        t=bpy.ops.mesh.primitive_torus_add(major_radius=r*k,minor_radius=.011*k,location=(x,y,(.11+(r-.52)*.85+.005)*k),major_segments=128);o=C.object;o.scale[2]=.35;o.data.materials.append(kir)
    cam=mat('cam','#ffffff',.03);b=cam.node_tree.nodes['Principled BSDF'];b.inputs['Transmission Weight'].default_value=1;b.inputs['IOR'].default_value=1.45
    g=torna([(r*k,z*k) for r,z in[(0,.05),(.20,.05),(.225,.12),(.215,.35),(.19,.55),(.235,.8),(.275,.98),(.262,.98),(.222,.8),(.178,.55),(.20,.35),(.205,.13),(0,.11)]],cam);g.location=(x,y,0)
    te=mat('te','#8a1f06',.04);te.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=1
    q=torna([(0,.86*k),(.236*k,.86*k),(.18*k,.55*k),(.2*k,.3*k),(0,.13*k)],te);q.location=(x,y,0)
    me=mat('me','#d9d9d6',.2,1)
    o=kutu(x+.30*k,y-.40*k,.19*k,.055*k,.5*k,.02*k,me,.01,38);bpy.ops.mesh.primitive_uv_sphere_add(radius=.1*k,location=(x+.10*k,y-.60*k,.17*k));o=C.object;o.scale=(1.35,.85,.25);o.rotation_euler[2]=math.radians(-20);o.data.materials.append(me)
    for f in o.data.polygons:f.use_smooth=True
    se=mat('se','#fbfaf6',.7);kutu(x-.42*k,y-.22*k,.22*k,.13*k,.13*k,.12*k,se,.015,24);kutu(x-.33*k,y-.37*k,.22*k,.13*k,.13*k,.12*k,se,.015,-12)
def isiklar():
    isik(-7,7,11,2300,1.8,'#ffeed6');isik(6,-3,9,260,7,'#dce6f4')
def temel(w,h):
    s,c=temiz();c.ortho_scale=max(w,h)/100;s.render.resolution_x=w*2;s.render.resolution_y=h*2;s.cycles.samples=36;s.world.node_tree.nodes['Background'].inputs[0].default_value=rgb('#8c8478');s.world.node_tree.nodes['Background'].inputs[1].default_value=.75;isiklar();return s
def cik(s,ad):s.render.filepath=OUT+'/'+ad+'.png';bpy.ops.render.render(write_still=True);print('tamam',ad)
def zemin():
    f=ramp('formika',[(.0,'#8d9a86'),(.40,'#a9b49f'),(.47,'#b9c2ae'),(.56,'#c0c8b6'),(.62,'#d3d6c8'),(1,'#e0e0d4')],(1,1,1),26,10,.32,bump=.02);kutu(0,0,-.1,12,12,.2,f,0)
CEV=lambda:ramp('cev',[(.2,'#3a2013'),(.45,'#5d3620'),(.6,'#734729'),(.85,'#8a5a36')],(.35,7,3),2.2,10,.38,1.2,bump=.12)

def parlak(w,h,n=40):
    s,c=temiz();c.ortho_scale=max(w,h)/100;s.render.resolution_x=w*2;s.render.resolution_y=h*2;s.cycles.samples=n;s.view_settings.view_transform='Standard';b=s.world.node_tree.nodes['Background'];b.inputs[0].default_value=rgb('#dfe8ff');b.inputs[1].default_value=.8;isik(-7,8,11,1500,2.6,'#fff3df');isik(6,-3,9,420,7,'#ffffff');return s
def kece(ad,a,b):return ramp(ad,[(.3,a),(.7,b)],(1,1,1),90,4,.95,bump=.25)
AHS=lambda ad='ahs',o=(.35,7,3):ramp(ad,[(.2,'#a5560f'),(.45,'#d07f22'),(.62,'#e69a38'),(.85,'#f4b65a')],o,2,8,.3,1.1,bump=.08)
def istaka(x,y,en,ahs,m,r,n=9,s_=.19):
    g=bpy.data.objects.new('g',None);C.scene.collection.objects.link(g);L=[kutu(0,0,.06,en,.30,.12,ahs,.03),kutu(0,-.13,.1,en,.05,.16,ahs,.02)]
    for i in range(n):L.append(kutu((i-(n-1)/2)*s_*.86,.02,.17,s_*.8,.24,.07,m,.02))
    for o in L:o.parent=g
    g.location=(x,y,g.location.z);g.rotation_euler[2]=math.radians(r);return g
def sandalye(x,y,r,ahs,mn):
    g=bpy.data.objects.new('g',None);C.scene.collection.objects.link(g);L=[kutu(0,0,-.25,.62,.58,.1,ahs,.12),kutu(0,0,-.17,.5,.46,.1,mn,.14),kutu(0,-.33,-.02,.66,.1,.5,ahs,.04)]
    for o in L:o.parent=g
    g.location=(x,y,0);g.rotation_euler[2]=math.radians(r)
def masa_(x,y,w,h,ku,ahs,be,mn,z=0,n=9,yan=1):
    kutu(x,y,-.02,w,h,.16,ahs,.13);kutu(x,y,.03,w-.2,h-.2,.1,ku,.08)
    zt=.08
    for(a,b,r,nn) in [(0,-h/2+.33,0,n),(0,h/2-.33,180,n),(-w/2+.33,0,-90,max(5,int(n*h/w))),(w/2-.33,0,90,max(5,int(n*h/w)))][:4 if yan else 2]:
        g=istaka(x+a,y+b,nn*.165+.12,ahs,be,r,nn);g.location.z=zt
    for(a,b,r) in [(0,-h/2-.26,0),(0,h/2+.26,180),(-w/2-.26,0,-90),(w/2+.26,0,90)][:4 if yan else 2]:sandalye(x+a,y+b,r,ahs,mn)
for k in sys.argv[2:]:
    if k=='oda':
        s=parlak(390,844);a=mat('k1','#1f63dd',.3);b=mat('k2','#2f7bf2',.3);de=mat('de','#1a50bb',.8);kutu(0,0,-1.0,9,12,.1,de,0)
        for i in range(-4,5):
            for j in range(-8,9):kutu(i*.62,j*.62,-.93,.605,.605,.06,a if (i+j)%2 else b,.01)
        ah=AHS();be=mat('be','#ffffff',.25);masa_(X(195),Y(318),2.66,2.16,kece('mor','#a10f63','#c81a7e'),ah,be,mat('m1','#f2b51c',.7),n=10);masa_(X(102),Y(598),1.72,1.5,kece('yes','#0d8a45','#16ab58'),ah,be,mat('m2','#e8402a',.7),n=7,yan=0);masa_(X(288),Y(598),1.72,1.5,kece('tur','#e66a06','#ff8618'),ah,be,mat('m3','#16a3b8',.7),n=7,yan=0)
        on=set(D.objects);cay(X(299),Y(243),.3);cay(X(91),Y(393),.3)
        for o in D.objects:
            if o not in on:o.location.z+=.1;cik(s,k)
    if k=='canli':
        s=parlak(390,844);ah=AHS('ahs',(.3,5,3));kutu(0,0,-.1,6,10,.2,kece('mav','#0c6fd0','#1688ea'),0);kutu(0,Y(744),.05,3.86,2.16,.12,ah,.07)
        for i in range(3):kutu(0,Y(640+i*65+62),.2,3.8,.09,.2,ah,.035)
        kutu(0,Y(640),.14,3.86,.08,.2,ah,.03);m=mat('cz','#0a57a8',.95)
        cik(s,k)
    if k=='tasb':
        s,c=temiz();c.ortho_scale=2.9;s.render.resolution_x=200;s.render.resolution_y=280;s.render.film_transparent=True;s.cycles.samples=64;s.world.node_tree.nodes['Background'].inputs[0].default_value=rgb('#ffffff');s.world.node_tree.nodes['Background'].inputs[1].default_value=.8;kutu(0,0,0,1.99,2.81,.6,mat('t','#ffffff',.22),.24);isik(-3,4,5,300,2.4,'#ffffff');isik(4,-4,5,60,4,'#dbe9ff');cik(s,k)
