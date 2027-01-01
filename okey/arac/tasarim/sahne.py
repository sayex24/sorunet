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
for k in sys.argv[2:]:
    if k=='masa':
        s=temel(390,844);zemin();w=CEV()
        kutu(0,Y(744),.05,3.84,2.16,.12,w,.05)
        for i in range(3):kutu(0,Y(640+i*65+62),.2,3.76,.09,.2,w,.035)
        kutu(0,Y(640),.14,3.84,.07,.2,w,.03)
        p=mat('kag','#f3eddc',.85);o=kutu(X(141),Y(104),.03,2.62,1.72,.05,p,.006,1.2);cay(X(336),Y(96),.98);cik(s,k)
    if k=='ev':
        s=temel(390,844);zemin();p=mat('kag','#f3eddc',.85);kutu(X(186),Y(470),.03,3.0,5.5,.05,p,.006,-1.1);cay(X(312),Y(108),1.18)
        t=mat('ta','#eee2c6',.3)
        cik(s,k)
    if k=='tas':
        s,c=temiz();c.ortho_scale=2.9;s.render.resolution_x=200;s.render.resolution_y=280;s.render.film_transparent=True;s.cycles.samples=64;t=ramp('t',[(.3,'#e9dbb9'),(.6,'#f1e6cb'),(1,'#f6eed9')],(1,5,1),2,6,.28);kutu(0,0,0,1.99,2.81,.6,t,.17);isik(-3,4,5,470,2.2,'#fff6ea');isik(4,-4,5,50,4,'#cfdcf0');cik(s,k)
