"""Çini okey taşı (Blender): python uret.py <çıktı>. Işık kurulumu ../../../tavla/arac/model/uret.py'den"""
import sys,os
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../tavla/arac/model/uret.py');K=open(S).read();exec(compile(K[:K.index('for a in sys.argv[2:]')],S,'exec'))
def tas(ad,renk,koyu):
    s,c=temiz();c.ortho_scale=2.86;c.sensor_fit='VERTICAL';s.render.film_transparent=True;s.render.resolution_x=140;s.render.resolution_y=196;s.cycles.samples=200
    # sırlı seramik: yumuşak kenar, hafif dalga
    m=mat('t',renk,.13,0,(koyu,(1.3,1,1),.9));m.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.6
    bpy.ops.mesh.primitive_cube_add(size=1);o=C.object;o.scale=(1.98,2.78,.5);bpy.ops.object.transform_apply(scale=True);b=o.modifiers.new('b','BEVEL');b.width=.2;b.segments=10;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    isik(-3,3.5,5,300,2.4,'#ffffff');isik(4,-3,4,60,3,'#cfe4ff');isik(0,0,8,90,5,'#ffffff');s.render.filepath=OUT+'/'+ad+'.png';bpy.ops.render.render(write_still=True)
tas('tas','#f8f8f2','#e9eef0');tas('arka','#1a4fae','#123a8a')
