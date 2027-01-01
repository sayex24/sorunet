src=open('sahne2.py').read();i=src.index("for k in sys.argv[2:]:");exec(src[:i])
import random
FP='/tmp/claude-0/s/557143468704/scratchpad/ts/sofia.ttf';V=mathutils.Vector
RK={'k':'#e3121d','s':'#16171c','m':'#0a6be0','t':'#f08a00','y':'#0b9a4a'}
def grup(L,loc=(0,0,0),rot=(0,0,0),sc=1):
    g=D.objects.new('g',None);C.scene.collection.objects.link(g)
    for o in L:o.parent=g
    g.location=loc;g.rotation_euler=[math.radians(a) for a in rot];g.scale=(sc,)*3;return g
def yazi(t,b,z,m,ext=.008,x=0,y=0,bev=0):
    c=D.curves.new('y','FONT');c.body=t;c.font=D.fonts.load(FP,check_existing=True);c.size=b;c.extrude=ext;c.bevel_depth=bev;c.bevel_resolution=3;c.align_x='CENTER';c.align_y='CENTER';o=D.objects.new('y',c);C.scene.collection.objects.link(o);o.location=(x,y,z);o.data.materials.append(m);return o
def disk(r,d,z,m,x=0,y=0,b=.01):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=(x,y,z),vertices=96);o=C.object;q=o.modifiers.new('b','BEVEL');q.width=b;q.segments=4;q.limit_method='ANGLE';o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    return o
MM={}
def mal(ad,*a,**k):
    if ad not in MM:MM[ad]=mat(ad,*a,**k)
    return MM[ad]
def parla(m,c=1):
    b=m.node_tree.nodes['Principled BSDF'];b.inputs['Coat Weight'].default_value=c;b.inputs['Coat Roughness'].default_value=.06;return m
# iki renkli taş: fildişi yüz, renkli sırt
def tas3(t,r='k',loc=(0,0,0),rot=(0,0,0),sc=1,bs=.95,sirt='#1c62d8'):
    yz=parla(mal('yuz','#fffdf6',.25),.6);sr=parla(mal('sirt'+sirt,sirt,.3),.6);L=[kutu(0,0,.06,1,1.4,.26,yz,.09),kutu(0,0,-.1,1.0,1.4,.12,sr,.05)]
    if t is not None:
        m=mal('r'+r,RK[r],.4)
        if t=='*':
            L.append(disk(.34,.01,.192,mal('ry',RK['y'],.4),0,.1,.001))
            b=bmesh.new();v=[b.verts.new(((.25 if i%2==0 else .11)*math.sin(i*math.pi/5),.1+(.25 if i%2==0 else .11)*math.cos(i*math.pi/5),.205)) for i in range(10)];b.faces.new(v[::-1]);me=D.meshes.new('s');b.to_mesh(me);o=D.objects.new('s',me);C.scene.collection.objects.link(o);me.materials.append(mal('yuz','#fffdf6',.25));L.append(o)
        else:L+=[yazi(str(t),bs,.19,m,.004,0,.2),disk(.1,.012,.19,m,0,-.46,.001)]
    return grup(L,loc,rot,sc)
def altin(x,y,z,r=.3,rot=(0,0,0),n=1):
    m=parla(mal('alt','#ffae12',.3,.72));p=parla(mal('alt2','#ffd04a',.38,.6));L=[]
    for i in range(n):
        dx,dy=(random.uniform(-.02,.02),random.uniform(-.02,.02)) if n>1 else(0,0);L.append(disk(r,.075,i*.08,m,dx,dy,.02));L.append(disk(r*.78,.012,i*.08+.04,p,dx,dy,.004))
        bpy.ops.mesh.primitive_torus_add(major_radius=r*.88,minor_radius=.018,location=(dx,dy,i*.08+.038),major_segments=72);o=C.object;o.data.materials.append(m);L.append(o)
        if i==n-1:
            b=bmesh.new();v=[b.verts.new((dx+r*(.5 if q%2==0 else .22)*math.sin(q*math.pi/5),dy+r*(.5 if q%2==0 else .22)*math.cos(q*math.pi/5),i*.08+.05)) for q in range(10)];b.faces.new(v[::-1]);me=D.meshes.new('s');b.to_mesh(me);o=D.objects.new('s',me);C.scene.collection.objects.link(o);me.materials.append(mal('alt3','#e08a00',.4,.4));L.append(o)
    return grup(L,(x,y,z),rot)
def cay3(x,y,z,k=1):
    on=set(D.objects);cay(0,0,1);L=[o for o in D.objects if o not in on];return grup(L,(x,y,z),(0,0,25),k)
def bak_(s,loc,hedef,mm,fst=0,odak=None):
    c=D.cameras.new('p');c.lens=mm;o=D.objects.new('p',c);s.collection.objects.link(o);o.location=loc;o.rotation_euler=(V(hedef)-V(loc)).to_track_quat('-Z','Y').to_euler();s.camera=o
    if fst:c.dof.use_dof=True;c.dof.aperture_fstop=fst;c.dof.focus_distance=(V(odak or hedef)-V(loc)).length
def alan(loc,hedef,e,b,c):
    l=D.lights.new('a','AREA');l.energy=e;l.size=b;l.color=rgb(c)[:3];o=D.objects.new('a',l);C.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=(V(hedef)-V(loc)).to_track_quat('-Z','Y').to_euler()
def kur(w,h,n,renk='#3a4a8c',guc=.5,saydam=0):
    s,c=temiz();MM.clear();s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=n;s.view_settings.view_transform='Standard';s.view_settings.look='None';s.view_settings.exposure=0;b=s.world.node_tree.nodes['Background'];b.inputs[0].default_value=rgb(renk);b.inputs[1].default_value=guc;s.render.film_transparent=bool(saydam);return s
AH3=lambda:parla(ramp('ah3',[(.2,'#7d3608'),(.45,'#a9530f'),(.62,'#c56b18'),(.85,'#dd8a2c')],(.35,6,3),2,9,.35,1.2,bump=.1),.7)
def kameraYuz():pass
random.seed(4)
for k in sys.argv[2:]:
    if k in('kahraman','yan'):
        s=kur(780,900,72,'#26307a',.45) if k=='kahraman' else kur(1688,780,28,'#26307a',.45);ah=AH3();ke=kece('kk','#0a3fa8','#0f55cf');kutu(0,-2,-.1,26,24,.2,ke,0)
        # ıstaka: dört harf taşı
        pr=mal('pirinc','#f0b64a',.25,1);L=[kutu(0,0,.16,4.9,1.5,.32,ah,.1),kutu(0,-.62,.5,4.9,.24,.55,ah,.08),kutu(0,.55,.62,4.9,.22,.95,ah,.08)]
        for x in(-2.3,2.3):L.append(kutu(x,-.62,.5,.1,.27,.57,pr,.02))
        y=yazi('O C A Ğ I',.56,0,mal('kr','#ffe9b0',.4),.02,bev=.008);y.rotation_euler[0]=math.radians(90);y.location=(0,-.76,.5);L.append(y);grup(L,(0,0,0))
        for i,(h,r) in enumerate([('O','k'),('K','s'),('E','m'),('Y','t')]):
            g=tas3(h,r,((i-1.5)*1.12,-.02,1.12),(70,0,0),1.06,1.12)
        altin(-2.0,-1.9,.04,.42,n=5);altin(-2.85,-1.55,.04,.42,n=8);altin(-1.25,-2.3,.04,.42,n=2);altin(-1.9,-2.75,.06,.42,(8,4,0));altin(-2.75,-2.55,.06,.42,(0,-9,0))
        tas3(13,'k',(1.05,-2.25,.16),(0,0,14),.78);tas3('*','y',(1.95,-1.95,.16),(0,0,-9),.78);tas3(7,'m',(2.75,-2.55,.16),(0,0,24),.78);tas3(1,'t',(.25,-3.0,.16),(0,0,-16),.78)
        cay3(3.05,1.5,0,1.5);cay3(-3.3,1.9,0,1.5)
        for i in range(46):
            x=random.uniform(-9,9);z=random.uniform(.3,4.6);bpy.ops.mesh.primitive_uv_sphere_add(radius=random.uniform(.1,.26),location=(x,11+random.uniform(0,3),z));m=D.materials.new('i');m.use_nodes=True;n=m.node_tree;e=n.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=rgb(random.choice(['#ff3ea5','#ffb020','#38c6ff','#ff6a1a','#8b5cff']));e.inputs[1].default_value=5;n.links.new(e.outputs[0],n.nodes['Material Output'].inputs[0]);C.object.data.materials.append(m)
        kutu(0,18,5,40,.2,20,ramp('ar',[(.2,'#3d1499'),(.5,'#8a1aa8'),(.8,'#d6237f')],(.12,1,.2),2,2,.9),0)
        alan((-5,-4,8),(0,0,.5),900,2.5,'#fff0d8');alan((6,1,5),(0,0,.5),420,3,'#ff5fc0');alan((-6,5,5),(0,0,.5),420,3,'#4ab8ff');alan((0,-8,4),(0,0,1),160,5,'#ffffff');alan((-3,12,6),(0,18,4),900,5,'#ff7ad0');alan((5,12,6),(4,18,4),600,5,'#7a8bff')
        bak_(s,(0,-11.2,6.6),(0,-.35,.55),50,1.1,(0,-.6,1.1))
        if k=='yan':bak_(s,(3.75,-11.6,6.3),(3.75,-.35,.6),31,1.1,(0,-.6,1.1))
        cik(s,k)
    if k=='masa_y':
        XX=lambda p:p/100-4.22
        YY=lambda p:1.95-p/100
        s=kur(1688,780,44,'#cfdcff',.7);s.camera.data.ortho_scale=8.44;ah=AH3();kutu(0,0,-.1,10,6,.2,kece('mm','#0860c4','#0f7be6'),0);pr=mal('pirinc','#f0b64a',.25,1)
        kutu(0,1.95,.1,8.5,.13,.4,ah,.05)
        for x in(-4.22,4.22):kutu(x,0,.1,.13,4,.4,ah,.05)
        yazi('OKEY OCAĞI',.42,.001,mal('ko','#0a55b0',.95),.002,0,YY(160))
        kutu(0,YY(326),.02,6.5,1.34,.16,ah,.06)
        for y in(322,385):kutu(0,YY(y),.2,6.42,.09,.3,ah,.035);kutu(0,YY(y-6),.16,6.42,.012,.3,pr,.003)
        kutu(0,YY(259),.14,6.5,.08,.3,ah,.03)
        for x in(-3.21,3.21):kutu(x,YY(326),.14,.09,1.32,.36,pr,.02)
        alan((-7,6,9),(0,0,0),1250,2.2,'#fff1dc');alan((7,-2,8),(0,0,0),300,6,'#dfe9ff');cik(s,k)
    if k=='masa3':
        s=kur(780,1688,48,'#cfdcff',.7);s.camera.data.ortho_scale=8.44;ah=AH3();kutu(0,0,-.1,6,10,.2,kece('mm','#0860c4','#0f7be6'),0)
        pr=mal('pirinc','#f0b64a',.25,1)
        # üst ve yan ahşap çerçeve
        kutu(0,4.15,.1,4.2,.24,.4,ah,.06);kutu(-1.99,1.0,.1,.14,7,.4,ah,.05);kutu(1.99,1.0,.1,.14,7,.4,ah,.05)
        for x in(-1.9,1.9):kutu(x,4.15,.16,.08,.26,.4,pr,.02)
        ko=mal('ko','#0a55b0',.95);y=yazi('OKEY OCAĞI',.5,.001,ko,.002,0,Y(420))
        kutu(0,Y(742),.02,3.9,2.14,.14,ah,.06)
        for i in range(3):kutu(0,Y(640+i*65+63),.2,3.84,.085,.3,ah,.035);kutu(0,Y(640+i*65+56.5),.16,3.84,.012,.3,pr,.003)
        kutu(0,Y(639),.14,3.9,.08,.3,ah,.03)
        for x in(-1.91,1.91):kutu(x,Y(742),.12,.07,2.1,.34,pr,.02)
        alan((-6,7,9),(0,0,0),1250,2.2,'#fff1dc');alan((6,-2,8),(0,0,0),300,6,'#dfe9ff');cik(s,k)
    if k=='tas3b':
        s=kur(240,336,64,'#eef2ff',.72,1);s.camera.data.ortho_scale=1.52;s.camera.location=(0,-2.9,10);s.camera.rotation_euler=(math.radians(16),0,0);tas3(None);alan((-3,4,6),(0,0,0),105,1.6,'#fffaf0');cik(s,k)
    if k.startswith('ik_'):
        s=kur(320,280,56,'#f4f6ff',.85,1);alan((-4,-4,7),(0,0,0),430,2.5,'#fff3e0');alan((5,2,5),(0,0,0),190,3,'#ffd0ef')
        if k=='ik_canli':tas3(12,'m',(-.85,.05,.2),(0,0,14),1);tas3(13,'m',(.1,0,.5),(0,4,0),1);tas3('*','y',(1.05,.05,.8),(0,8,-14),1);bak_(s,(0,-5.2,6),(.1,.05,.2),70)
        if k=='ik_ark':cay3(-.72,.1,0,1.25);cay3(.75,-.25,0,1.25);bak_(s,(0,-5.6,4.2),(0,0,.45),70)
        if k=='ik_bil':
            g=parla(mal('gv','#f4efe2',.35),.5);L=[kutu(0,0,1.0,1.9,1.1,1.5,g,.14),kutu(0,-.56,1.06,1.5,.1,1.08,parla(mal('ek','#0b3a8a',.15),1),.06),kutu(0,0,.1,1.5,1.2,.2,g,.06),kutu(0,-1.05,.08,2.0,.6,.14,g,.05)];grup(L,(0,0,0),(0,0,-16));q=tas3(7,'k',(-.17,-.66,1.06),(90,0,-16),.62);bak_(s,(0,-6.4,3.9),(0,-.1,.8),70)
        if k=='ik_lig':
            a=parla(mal('alt','#ffae12',.3,.72));torna([(0,0),(.5,0),(.52,.1),(.2,.2),(.11,.5),(.16,.75),(.5,1.0),(.66,1.45),(.68,1.75),(.62,1.75),(.58,1.45),(.42,1.08),(0,.95)],a)
            for x in(-.7,.7):
                bpy.ops.mesh.primitive_torus_add(major_radius=.28,minor_radius=.06,location=(x,0,1.4),rotation=(math.pi/2,0,0));C.object.data.materials.append(a)
            kutu(0,0,-.14,1.15,1.15,.3,mal('tb','#8c1f1f',.35),.05);bak_(s,(0,-6.4,3.3),(0,0,.75),92)
        if k=='ik_mag':altin(-.45,.1,.04,.5,n=6);altin(.55,.0,.04,.5,n=3);altin(.1,-.75,.3,.5,(62,0,12));bak_(s,(0,-5.6,4.4),(0,0,.18),88)
        if k=='ik_gor':
            g=grup([kutu(0,0,0,1.5,1.95,.12,parla(mal('kp','#c65a10',.4),.5),.08),kutu(0,-.06,.08,1.28,1.66,.03,mal('kg','#fffdf6',.7),.01),kutu(0,.92,.14,.6,.26,.14,mal('cl','#dfe3ea',.2,1),.04)]+[kutu(.16,.42-i*.42,.1,.7,.09,.02,mal('cz','#8fa3c8',.6),.005) for i in range(3)]+[kutu(-.42,.42-i*.42,.1,.2,.2,.03,mal('ty','#0b9a4a',.4),.03) for i in range(3)],(0,0,0),(0,0,-8));bak_(s,(0,-4.2,6.2),(0,0,0),86)
        if k=='ik_alt':altin(0,0,0,1,(0,0,0));bak_(s,(0,-1.6,6),(0,0,0),68)
        cik(s,k)
