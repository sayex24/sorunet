"""Blender (bpy) ortak parçaları. Oyun ekseni: x sağ-aşağı, y sol-aşağı, 1 kare = 1 birim = ekranda 64x32. Blender'da y ters çevrilir (Y=-y).
Yükseklik: 1 birim = 39.2 piksel. Işık soldan önden gelir."""
import bpy,math,random,os,sys
import numpy as np
from mathutils import Vector,Matrix
PX=45.2548;ZP=1/39.19;TAU=math.tau
def sifir():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=int(os.environ.get('ORNEK','48'));c.use_denoising=True;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.max_bounces=5;c.transparent_max_bounces=6;c.caustics_reflective=c.caustics_refractive=False
    s.render.film_transparent=True;s.view_settings.view_transform='Khronos PBR Neutral';s.view_settings.exposure=.02
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.use_persistent_data=False
    w=bpy.data.worlds.new('g');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.86,.88,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.95
    l=bpy.data.lights.new('gunes','SUN');l.energy=3.1;l.color=(1,.92,.78);l.angle=.3;o=bpy.data.objects.new('gunes',l);s.collection.objects.link(o)
    d=Vector((.42,-1,1.25));o.rotation_euler=d.to_track_quat('Z','Y').to_euler()   # oyun (+.42,+1): sol ön
    global M_;M_={}
def kos(ob):bpy.context.scene.collection.objects.link(ob);return ob
def renk(h):
    h=h.lstrip('#');f=lambda v:v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))+(1,)
def karis(a,b,t):f=lambda h,i:int(h.lstrip('#')[i:i+2],16);return'#'+''.join('%02x'%round(f(a,i)*(1-t)+f(b,i)*t) for i in(0,2,4))
def mat(c,puruz=.7,tur='duz',c2=None,olcek=6,kab=.15,ada=.0,isik=0,metal=0,seffaf=0,ss=0):
    """tur: duz | gurultu (benekli) | tahta (damarlı) | ada (her parça az farklı renkte)"""
    kab*=.45;ada*=.6;puruz=min(puruz,.62) if puruz>.3 else puruz
    if c2 and tur!='tugla':c2=karis(c,c2,.45)
    k=(c,puruz,tur,c2,olcek,kab,ada,isik,metal,seffaf,ss)
    if k in M_:return M_[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=puruz;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=.35
    if ss:b.inputs['Subsurface Weight'].default_value=ss;b.inputs['Subsurface Radius'].default_value=(.08,.05,.03)
    if isik:b.inputs['Emission Color'].default_value=renk(c);b.inputs['Emission Strength'].default_value=isik
    if seffaf:b.inputs['Transmission Weight'].default_value=seffaf
    son=None;tc=N.new('ShaderNodeTexCoord')
    if tur=='duz' and not ada:b.inputs['Base Color'].default_value=renk(c)
    else:
        rgb=N.new('ShaderNodeMix');rgb.data_type='RGBA';rgb.inputs[6].default_value=renk(c);rgb.inputs[7].default_value=renk(c2 or c)
        if tur in('gurultu','tahta'):
            n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=olcek;n.inputs['Detail'].default_value=6
            if tur=='tahta':
                mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,.12) if kab>=0 else (.12,1,1);L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],n.inputs['Vector']);n.inputs['Scale'].default_value=olcek*3
            else:L.new(tc.outputs['Object'],n.inputs['Vector'])
            r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.32;r.inputs[2].default_value=.68;L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],rgb.inputs[0])
            bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=abs(kab);bp.inputs['Distance'].default_value=.03;L.new(n.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
        elif tur=='tugla':
            se=N.new('ShaderNodeSeparateXYZ');co=N.new('ShaderNodeCombineXYZ');su=N.new('ShaderNodeMath');su.operation='SUBTRACT';L.new(tc.outputs['Object'],se.inputs[0]);L.new(se.outputs[0],su.inputs[0]);L.new(se.outputs[1],su.inputs[1]);L.new(su.outputs[0],co.inputs[0]);L.new(se.outputs[2],co.inputs[1])
            br=N.new('ShaderNodeTexBrick');br.inputs['Scale'].default_value=olcek;br.inputs['Color1'].default_value=renk(c);br.inputs['Color2'].default_value=renk(c2);br.inputs['Mortar'].default_value=renk('#cbbda6');br.inputs['Mortar Size'].default_value=.018;L.new(co.outputs[0],br.inputs[0]);L.new(br.outputs[0],rgb.inputs[6]);rgb.inputs[0].default_value=0
            bp=N.new('ShaderNodeBump');bp.invert=True;bp.inputs['Strength'].default_value=.5;bp.inputs['Distance'].default_value=.02;L.new(br.outputs[1],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
        else:rgb.inputs[0].default_value=0
        son=rgb.outputs[2]
        if ada:
            g=N.new('ShaderNodeNewGeometry');h=N.new('ShaderNodeHueSaturation');r=N.new('ShaderNodeMapRange');r.inputs[3].default_value=1-ada;r.inputs[4].default_value=1+ada;L.new(g.outputs['Random Per Island'],r.inputs[0]);L.new(r.outputs[0],h.inputs['Value'])
            q=N.new('ShaderNodeMapRange');q.inputs[3].default_value=.5-ada*.07;q.inputs[4].default_value=.5+ada*.07;ml=N.new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=7.31;fr=N.new('ShaderNodeMath');fr.operation='FRACT';L.new(g.outputs['Random Per Island'],ml.inputs[0]);L.new(ml.outputs[0],fr.inputs[0]);L.new(fr.outputs[0],q.inputs[0]);L.new(q.outputs[0],h.inputs['Hue']);L.new(son,h.inputs['Color']);son=h.outputs[0]
        L.new(son,b.inputs['Base Color'])
    M_[k]=m;return m
def ag(V,F,m,duz=False,pah=0,ad='a',alt=0):
    me=bpy.data.meshes.new(ad);me.from_pydata([(v[0],-v[1],v[2]) for v in V],[],[tuple(reversed(f)) for f in F]);me.update();o=kos(bpy.data.objects.new(ad,me));me.materials.append(m)
    if duz:me.shade_smooth()
    if pah:q=o.modifiers.new('p','BEVEL');q.width=pah;q.segments=2;q.limit_method='ANGLE'
    if alt:q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=alt
    return o
def kutu(x,y,z,w,d,h,m,pah=.012,dn=None):
    V=[(x,y,z),(x+w,y,z),(x+w,y+d,z),(x,y+d,z),(x,y,z+h),(x+w,y,z+h),(x+w,y+d,z+h),(x,y+d,z+h)]
    if dn:V=don(V,*dn)
    return ag(V,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,pah=pah)
def don(V,merkez,eksen,a):
    R=Matrix.Rotation(a,3,eksen);c=Vector(merkez);return[tuple(R@(Vector(v)-c)+c) for v in V]
def silindir(x,y,z,r,h,m,r2=None,n=28,pah=.008,eksen='Z',duz=True,ac=0):
    r2=r if r2 is None else r2;V=[];
    for i in range(n):
        a=i/n*TAU+ac;V.append((math.cos(a)*r,math.sin(a)*r,0))
    for i in range(n):
        a=i/n*TAU+ac;V.append((math.cos(a)*r2,math.sin(a)*r2,h))
    if eksen=='X':V=[(v[2],v[0],v[1]) for v in V]
    if eksen=='Y':V=[(v[1],v[2],v[0]) for v in V]
    V=[(v[0]+x,v[1]+y,v[2]+z) for v in V];F=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]
    o=ag(V,F,m,pah=pah)
    if duz:
        for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    return o
def cubuk(a,b,r,m,r2=None,n=8):
    a,b=Vector(a),Vector(b);d=b-a;q=d.to_track_quat('Z','Y').to_matrix();r2=r if r2 is None else r2;V=[]
    for u,s in((a,r),(b,r2)):
        for i in range(n):V.append(tuple(u+q@Vector((math.cos(i/n*TAU)*s,math.sin(i/n*TAU)*s,0))))
    return ag(V,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))],m,duz=True)
def kure(x,y,z,rx,ry,rz,m,n=24,don_=None,girinti=0,tohum=1):
    V=[];F=[];k=n//2;R=random.Random(tohum)
    for j in range(k+1):
        p=math.pi*j/k
        for i in range(n):
            a=i/n*TAU;V.append((math.sin(p)*math.cos(a)*rx,math.sin(p)*math.sin(a)*ry,math.cos(p)*rz))
    for j in range(k):
        for i in range(n):F.append((j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n))
    if don_:
        M=Matrix.Rotation(don_[1],3,don_[0]);V=[tuple(M@Vector(v)) for v in V]
    o=ag([(v[0]+x,v[1]+y,v[2]+z) for v in V],F,m,duz=True)
    bm=__import__('bmesh').new();bm.from_mesh(o.data);__import__('bmesh').ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bm.to_mesh(o.data);bm.free();o.data.shade_smooth()
    if girinti:
        t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=.12;q=o.modifiers.new('d','DISPLACE');q.texture=t;q.strength=girinti;q.texture_coords='GLOBAL'
    return o
def coklu(T,yer,m,duz=False,ad='c'):
    """T=(V,F) şablonunu yer=[(x,y,z,don Matrix 3x3,ölçek)] noktalarına tek ağda çoğaltır"""
    TV=np.array(T[0]);nv=len(TV);VV=[];FF=[]
    for i,(x,y,z,R,s) in enumerate(yer):
        VV.append((TV*s)@np.array(R).T+np.array((x,y,z)));FF+=[tuple(a+i*nv for a in f) for f in T[1]]
    return ag(np.concatenate(VV).tolist() if VV else [],FF,m,duz=duz,ad=ad) if VV else None
YAPRAK=([(0,0,0),(.27,.02,.3),(.36,.03,.62),(.2,.05,.92),(0,.06,1.02),(-.2,.05,.92),(-.36,.03,.62),(-.27,.02,.3),(0,-.09,.55)],[(i,(i+1)%8,8) for i in range(8)])
BICAK=([(-.5,0,0),(.5,0,0),(.38,.05,.5),(-.38,.05,.5),(0,.22,1)],[(0,1,2,3),(3,2,4)])
def yon(n,R,sap=.6):
    v=Vector(n).normalized()+Vector((R.gauss(0,sap),R.gauss(0,sap),R.gauss(0,sap)));return (v.to_track_quat('Z','Y').to_matrix()@Matrix.Rotation(R.random()*TAU,3,'Z'))
def yapraklar(T,n,boy,m,tohum=1,sap=.55,ic=.75):
    """T: (x,y,z,r) toplar; yaprakları yüzeylerine dağıtır"""
    R=random.Random(tohum);top=sum(t[3]**2 for t in T);Y=[]
    for t in T:
        for _ in range(int(n*t[3]**2/top)):
            v=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized();r=t[3]*(ic+R.random()*(1-ic))
            if v.z<-.75:continue
            Y.append((t[0]+v.x*r,t[1]+v.y*r,t[2]+v.z*r*.92,yon((v.x,v.y,v.z+.25),R,sap),boy*(.7+R.random()*.6)))
    return coklu(YAPRAK,Y,m)
def zemin_yakala(r=6):
    o=ag([(-r,-r,0),(r+3,-r,0),(r+3,r+3,0),(-r,r+3,0)],[(0,1,2,3)],mat('#7a9a50'));o.is_shadow_catcher=True;return o
def kamera(w,h,ax,ay,S=2,yol=None):
    """w,h: birim piksel ölçüsü, (ax,ay): kare (0,0,0) noktasının resimdeki yeri"""
    s=bpy.context.scene;c=bpy.data.cameras.new('k');c.type='ORTHO';o=kos(bpy.data.objects.new('k',c));sag=Vector((1,1,0)).normalized();ileri=Vector((-1,1,0)).normalized();ust=ileri*.5+Vector((0,0,math.cos(math.pi/6)));geri=sag.cross(ust)
    dx,dy=(w/2-ax)/PX,(h/2-ay)/PX;o.matrix_world=Matrix.Translation(sag*dx-ust*dy+geri*30)@Matrix((sag,ust,geri)).transposed().to_4x4();c.ortho_scale=max(w,h)/PX;c.clip_end=100;s.camera=o;s.render.resolution_x=round(w*S);s.render.resolution_y=round(h*S);s.render.resolution_percentage=100
    if yol:s.render.filepath=yol;bpy.ops.render.render(write_still=True)
    return o

def _pul():
    """yuvarlak uçlu tombul kiremit"""
    n=7;U=[(-.49,1.45)]+[(-.49*math.cos(i/(n-1)*math.pi),.32-.42*math.sin(i/(n-1)*math.pi)) for i in range(n)]+[(.49,1.45)];k=len(U);h=lambda y:.34-.17*min(1,max(0,y/1.45))
    V=[(x,y,0) for x,y in U]+[(x,y,h(y)) for x,y in U]+[(x*.82,.12+(y-.12)*.9 if y<1 else y,h(y)+.07) for x,y in U];return V,[tuple(range(2*k,3*k))]+[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]+[(k+i,k+(i+1)%k,2*k+(i+1)%k,2*k+i) for i in range(k)]
KIREMIT=_pul()
def tombul(cx,cy,en,h,ust=.13,bel=.05,sark=.1):
    """nesneyi oyuncaklaştırır: yukarı doğru genişler, karnı şişer, çatı sırtı ortadan çöker"""
    bpy.context.view_layer.update()
    for o in list(bpy.context.scene.objects):
        if o.type!='MESH' or o.is_shadow_catcher or o.get('tm'):continue
        M=o.matrix_world.copy();o['tm']=1
        for v in o.data.vertices:
            p=M@v.co;t=min(1.3,max(0,p.z/h));q=1-.035+ust*t+bel*math.sin(min(1,t)*math.pi);u=(p.x-cx)/(en/2);v.co=(cx+(p.x-cx)*q,-cy+(p.y+cy)*q,p.z+sark*t*t*(u*u-.35))
        o.matrix_world=Matrix.Identity(4)
def yuzey(p0,p1,p2,p3,m,b=.2,ns=None,tohum=1):
    """p0->p1 saçak, p3->p2 mahya: yüzeyi üst üste binen kiremitle döşer"""
    p0,p1,p2,p3=map(Vector,(p0,p1,p2,p3));R=random.Random(tohum);v=((p3+p2)-(p0+p1))/2;L=v.length;ns=ns or max(3,round(L/(b*.95)));Y=[];u=(p1-p0).normalized();v.normalize();n=u.cross(v)
    if n.z<0:n=-n
    M=Matrix((u,v,n)).transposed();yv=L/ns
    for i in range(ns):
        t=i/ns;a=p0.lerp(p3,t);c=p1.lerp(p2,t);g=(c-a).length;k=max(1,round(g/b));bb=g/k
        for j in range(k+(i%2)):
            q=(j+(.5 if i%2==0 else 0))*bb
            if i%2 and j in(0,k):q=min(max(q,bb*.25),g-bb*.25)
            o=a+u*q+n*R.uniform(0,.006);Y.append((o.x,o.y,o.z,M,bb*R.uniform(.97,1.02)))
    ag([tuple(p-n*.012) for p in(p0,p1,p2,p3)],[(0,1,2,3)],m);return coklu(KIREMIT,Y,m)
def besik(x,y,z,w,d,r,m,e=.17,b=.2,kenar=None):
    """x boyunca beşik çatı; z duvar üstü"""
    k=e*r/(d/2);yuzey((x-e,y+d+e,z-k),(x+w+e,y+d+e,z-k),(x+w+e,y+d/2,z+r),(x-e,y+d/2,z+r),m,b);yuzey((x-e,y-e,z-k),(x+w+e,y-e,z-k),(x+w+e,y+d/2,z+r),(x-e,y+d/2,z+r),m,b)
    silindir(x-e,y+d/2,z+r+.03,.075,w+2*e,m,eksen='X',n=14,pah=.03)
    if kenar:
        for s in(1,-1):cubuk((x+w+e-.02,y+d/2,z+r-.035),(x+w+e-.02,y+d/2+s*(d/2+e),z-k-.035),.052,kenar)
def govde(x,y,z,w,d,h,r,m,tahta=0,ic=None):
    if tahta:
        ag([(x,y,z),(x+w,y,z),(x+w,y+d,z),(x,y+d,z),(x,y,z+h),(x+w,y,z+h),(x+w,y+d,z+h),(x,y+d,z+h),(x+w,y+d/2,z+h+r),(x,y+d/2,z+h+r)],[(0,1,5,4),(2,3,7,6),(1,2,6,8,5),(3,0,4,9,7)],ic or m)
        n=round(w/.13)
        for i in range(n):kutu(x+i*w/n+.004,y+d,z,w/n-.008,.022,h,m,.006)
        n=round(d/.13)
        for i in range(n):
            a,b=i*d/n+.004,(i+1)*d/n-.004;f=lambda t:z+h+(1-abs(t-d/2)/(d/2))*r-.02;V=[(x+w,y+a,z),(x+w,y+b,z),(x+w,y+b,f(b)),(x+w,y+(a+b)/2,f((a+b)/2)),(x+w,y+a,f(a))];V+=[(v[0]+.022,v[1],v[2]) for v in V];ag(V,[(5,6,7,8,9),(0,1,6,5),(1,2,7,6),(4,0,5,9),(2,3,8,7),(3,4,9,8)],m)
    else:ag([(x,y,z),(x+w,y,z),(x+w,y+d,z),(x,y+d,z),(x,y,z+h),(x+w,y,z+h),(x+w,y+d,z+h),(x,y+d,z+h),(x+w,y+d/2,z+h+r),(x,y+d/2,z+h+r)],[(0,1,5,4),(2,3,7,6),(1,2,6,8,5),(3,0,4,9,7)],m)
BIR=Matrix.Identity(3)
def cicekler(P,m,boy=.03,tohum=1):
    R=random.Random(tohum);T=([],[])
    for i in range(6):
        a=i/6*TAU;k=len(T[0]);T[0].extend([(0,0,.1),(math.cos(a-.5)*.7,math.sin(a-.5)*.7,.3),(math.cos(a)*1.1,math.sin(a)*1.1,.2),(math.cos(a+.5)*.7,math.sin(a+.5)*.7,.3)]);T[1].append((k,k+1,k+2,k+3))
    Y=[(*p,yon((.1,.35,1),R,.25),boy*R.uniform(.8,1.2)) for p in P];coklu(T,Y,m);coklu(([(-.3,-.3,.3),(.3,-.3,.3),(.3,.3,.3),(-.3,.3,.3),(0,0,.55)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)]),Y,mat('#e8b52c',.6))
def cimen(P,m,boy=.12,en=.13,tohum=1,sap=.35):
    R=random.Random(tohum);coklu(([(p[0]*en,p[1],p[2]) for p in BICAK[0]],BICAK[1]),[(*p,(Matrix.Rotation(R.random()*TAU,3,'Z')@Matrix.Rotation(R.gauss(0,sap),3,'X')),boy*R.uniform(.6,1.25)) for p in P],m)
def dondur(a,merkez=(0,0)):
    c=Vector((merkez[0],-merkez[1],0));M=Matrix.Translation(c)@Matrix.Rotation(a,4,'Z')@Matrix.Translation(-c)
    for o in bpy.context.scene.objects:
        if o.type in('MESH','META') and not o.is_shadow_catcher:o.matrix_world=M@o.matrix_world
def meta(L,m,coz=.022,esik=.35):
    d=bpy.data.metaballs.new('i');d.resolution=d.render_resolution=coz;d.threshold=esik;o=kos(bpy.data.objects.new('i%d'%random.randrange(10**9),d))
    for q in L:
        x,y,z,r=q[:4];s=q[4:] or(1,1,1);e=d.elements.new();e.type='ELLIPSOID';e.co=(x,-y,z);e.radius=r;e.size_x,e.size_y,e.size_z=s
    d.materials.append(m);return o
