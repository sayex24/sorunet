"""Tavla pulları ve ahşap dokular (Blender): python uret.py <çıktı> pul0 pul1 w_ceviz w_ic w_akca w_abanoz"""
import bpy,bmesh,math,sys
D=bpy.data;C=bpy.context;OUT=sys.argv[1]
def rgb(h):
    f=lambda v:v/12.92 if v<=.04045 else((v+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
def temiz():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=C.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.use_denoising=True;s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    w=D.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=rgb('#6b5a48');w.node_tree.nodes['Background'].inputs[1].default_value=.35
    c=D.cameras.new('c');c.type='ORTHO';o=D.objects.new('c',c);s.collection.objects.link(o);o.location=(0,0,10);s.camera=o;return s,c
def mat(ad,renk,ruf=.4,met=0,doku=None):
    m=D.materials.new(ad);m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=rgb(renk);b.inputs['Roughness'].default_value=ruf;b.inputs['Metallic'].default_value=met
    if doku:
        c,o,k=doku;tc=n.nodes.new('ShaderNodeTexCoord');mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=o;t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=k;t.inputs['Detail'].default_value=8;r=n.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=rgb(renk);r.color_ramp.elements[1].color=rgb(c);r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68
        n.links.new(tc.outputs['Object'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs[0]);n.links.new(t.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],b.inputs['Base Color'])
    return m
def torna(P,m,seg=128):
    b=bmesh.new();R=[[b.verts.new((r*math.cos(a*math.tau/seg),r*math.sin(a*math.tau/seg),z)) for a in range(seg)] if r else[b.verts.new((0,0,z))] for r,z in P]
    for x,y in zip(R,R[1:]):
        for i in range(seg):
            j=(i+1)%seg
            if len(x)==1:b.faces.new((x[0],y[i],y[j]))
            elif len(y)==1:b.faces.new((x[i],y[0],x[j]))
            else:b.faces.new((x[i],y[i],y[j],x[j]))
    bmesh.ops.recalc_face_normals(b,faces=b.faces);me=D.meshes.new('t');b.to_mesh(me);b.free();o=D.objects.new('t',me);C.scene.collection.objects.link(o);me.materials.append(m)
    for f in me.polygons:f.use_smooth=True
    md=o.modifiers.new('e','EDGE_SPLIT');md.split_angle=math.radians(38);return o
def isik(x,y,z,g,b,c='#fff1dc'):
    l=D.lights.new('l','AREA');l.energy=g;l.size=b;l.color=rgb(c)[:3];o=D.objects.new('l',l);C.scene.collection.objects.link(o);o.location=(x,y,z);import mathutils;o.rotation_euler=(mathutils.Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
def pul(k):
    s,c=temiz();c.ortho_scale=2.04;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=192;s.cycles.samples=160
    if k==0:a=mat('k','#f6ecd6',.3,0,('#e2cfa8',(1,6,1),2.2));h=mat('h','#8a6b3a',.45)
    else:a=mat('k','#1b1210',.28,0,('#33211b',(1,7,1),2.4));h=mat('h','#c79a4b',.28,1)
    # dış pah, kenar, oluklar
    torna([(0,.17),(.2,.17),(.22,.155),(.24,.155),(.26,.17),(.6,.17),(.62,.15),(.69,.15),(.71,.2),(.74,.23),(.86,.23),(.95,.19),(1.0,.1),(1.0,-.2)],a)
    torna([(.625,.156),(.685,.156)],h);torna([(.222,.159),(.238,.159)],h)
    isik(-3,3.5,5,330,2.2);isik(4,-2,4,60,3,'#ffd9a0');isik(0,0,8,60,5)
    s.render.filepath=OUT+f'/pul{k}.png';bpy.ops.render.render(write_still=True)
def ahsap(ad,a,b,c,kok,ol,pay):
    s,cm=temiz();cm.ortho_scale=2;s.render.resolution_x=384;s.render.resolution_y=768;cm.sensor_fit='VERTICAL';s.cycles.samples=8
    bpy.ops.mesh.primitive_plane_add(size=4);o=C.object;m=D.materials.new('w');m.use_nodes=True;n=m.node_tree;L=n.links;tc=n.nodes.new('ShaderNodeTexCoord');mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=ol;mp.inputs['Location'].default_value=(kok,kok*1.7,kok)
    # damar: eğilmiş halkalar + ince gözenek
    nz=n.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.1;nz.inputs['Detail'].default_value=3;w=n.nodes.new('ShaderNodeTexWave');w.bands_direction='X';w.inputs['Scale'].default_value=1.3;w.inputs['Distortion'].default_value=7;w.inputs['Detail'].default_value=5;w.inputs['Detail Scale'].default_value=1.4
    mg=n.nodes.new('ShaderNodeMapping');mg.inputs['Scale'].default_value=(95,3.2,1);g=n.nodes.new('ShaderNodeTexNoise');g.inputs['Scale'].default_value=1;g.inputs['Detail'].default_value=6
    r=n.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].color=rgb(a);e[1].color=rgb(c);e[0].position=.08;e[1].position=.95;x=e.new(.5);x.color=rgb(b)
    r2=n.nodes.new('ShaderNodeValToRGB');r2.color_ramp.elements[0].color=(pay,pay,pay,1);r2.color_ramp.elements[1].color=(1,1,1,1);r2.color_ramp.elements[0].position=.36;r2.color_ramp.elements[1].position=.56
    mx=n.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;em=n.nodes.new('ShaderNodeEmission')
    L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],w.inputs[0]);L.new(tc.outputs['Object'],mg.inputs[0]);L.new(mg.outputs[0],g.inputs[0]);L.new(w.outputs[1],r.inputs[0]);L.new(g.outputs[0],r2.inputs[0]);L.new(r.outputs[0],mx.inputs[6]);L.new(r2.outputs[0],mx.inputs[7]);L.new(mx.outputs[2],em.inputs[0]);L.new(em.outputs[0],n.nodes['Material Output'].inputs[0]);o.data.materials.append(m)
    s.render.filepath=OUT+f'/{ad}.png';bpy.ops.render.render(write_still=True)
W={'w_ceviz':('#2a170d','#43261a','#5c3621',3,(1.6,.22,1),.6),'w_ic':('#5a3a22','#72492b','#8a5c37',11,(1.1,.16,1),.72),'w_akca':('#b0905f','#c9aa78','#dcc294',21,(2.2,.2,1),.8),'w_abanoz':('#170d0a','#22130e','#321c14',31,(2.2,.2,1),.6)}
for a in sys.argv[2:]:
    if a.startswith('pul'):pul(int(a[3]))
    else:ahsap(a,*W[a])
