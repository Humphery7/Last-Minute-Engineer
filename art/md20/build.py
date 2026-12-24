"""Run in Blender background mode with factory startup. Dimensions in mm."""
import bpy as b
import math
from pathlib import Path
root = Path(__file__).resolve().parent
b.ops.wm.read_factory_settings(use_empty=True)
scene = b.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.length_unit = 'MILLIMETERS'
def mat(name, color, rough=.52, metal=0):
    m=b.data.materials.new(name)
    m.diffuse_color=tuple((int(color[j:j+2],16)/255)**2.2 for j in (0,2,4))+(1,)
    m.roughness=rough
    m.metallic=metal
    m.use_nodes=True
    shader=m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=m.diffuse_color
    shader.inputs['Roughness'].default_value=rough
    shader.inputs['Metallic'].default_value=metal
    return m
boot=mat('Stone TPU','bfb5a6',.74)
navy=mat('Navy','151e30')
black=mat('Rubber','161820',.67)
slate=mat('Graphite','3e424c')
teal=mat('Pointer','00c5be')
red=mat('Red','c22924')
brass=mat('Brass','edb972',.3,.65)
steel=mat('Steel','bac1c7',.3,.65)
lcd=mat('LCD','b4c4ad',.25)
ink=mat('Legends','ffffff')
ink.use_nodes=True
tree=ink.node_tree
tex=tree.nodes.new('ShaderNodeTexImage')
tex.image=b.data.images.load(str(root/'print.png'))
tree.links.new(tex.outputs['Color'],tree.nodes.get('Principled BSDF').inputs['Base Color'])
def group(name,x=0,y=0,z=0):
    obj=b.data.objects.new(name,None)
    scene.collection.objects.link(obj)
    obj.location=(x*.001,y*.001,z*.001)
    obj.empty_display_size=.005
    return obj
body=group('MD20')
parent=body
def finish(name, material, radius=0):
    o=b.context.object
    o.name=name
    o.parent=parent
    o.data.materials.append(material)
    if radius:
        bevel=o.modifiers.new('Edge','BEVEL')
        bevel.width=radius*.001
        bevel.segments=3
        bevel.harden_normals=True
        b.ops.object.modifier_apply(modifier=bevel.name)
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
        b.ops.object.modifier_apply(modifier='Normals')
    return o
def box(name,m,x,y,z,w,h,d,r=0):
    b.ops.mesh.primitive_cube_add(size=.001,location=(x*.001,y*.001,z*.001))
    b.context.object.scale=(w,h,d)
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(name,m,r)
def disc(name,m,x,y,z,r,h,edge=0,n=40):
    b.ops.mesh.primitive_cylinder_add(vertices=n,radius=r*.001,depth=h*.001,location=(x*.001,y*.001,z*.001))
    return finish(name,m,edge)
def profile(name,m,outline,z0,z1,r):
    vs=[(x*.001,y*.001,z*.001) for z in (z0,z1) for x,y in outline]
    n=len(outline)
    fs=[tuple(reversed(range(n))),tuple(range(n,2*n))]
    for i in range(n):
        j=(i+1)%n
        fs.append((i,j,j+n,i+n))
    mesh=b.data.meshes.new(name)
    mesh.from_pydata(vs,[],fs)
    o=b.data.objects.new(name,mesh)
    scene.collection.objects.link(o)
    b.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    b.context.view_layer.objects.active=o
    return finish(name,m,r)
def shell(name,m,w,h,ch,z0,z1,r):
    profile(name,m,[(w-ch,h),(-w+ch,h),(-w,h-ch),(-w,-h+ch),(-w+ch,-h),(w-ch,-h),(w,-h+ch),(w,h-ch)],z0,z1,r)
shell('Boot',boot,46,96,11,-20,17,3)
shell('Housing',navy,42,87,7,13,18,1.8)
for side in [-1,1]:
    for end in [-1,1]:
        corner=box('Bumper',boot,side*44,end*66,0,8,26,39,3.6)
        box('End cap',boot,side*27,end*94,0,22,7,38,3)
    box('Grip insert',slate,side*45,0,-2,4,84,26,1.9)
    for i in range(-4,5):
        box('Grip tread',boot,side*46,i*8,-2,4,4,23,1.4)
    box('Trim',teal,side*46,45,5,4,14,12,1.8)
b.ops.mesh.primitive_plane_add(size=.001,location=(0,0,.01805))
b.context.object.scale=(80,162.5,1)
b.ops.object.transform_apply(location=False,rotation=False,scale=True)
finish('Printed face',ink)
box('Window rim',black,0,52,18.5,75,40,3.6,1.75)
box('LCD',lcd,0,52,20.3,69,34,.6,.28)
for x,key in [(-22,'Hold'),(0,'Relative'),(22,'Light')]:
    box(key+' cap',slate,x,25.3,18.68,17,9,2.6,1.28)
    b.ops.mesh.primitive_plane_add(size=.001,location=(x*.001,.0253,.02001))
    cap=b.context.object
    cap.scale=(14,6,1)
    for loop in cap.data.uv_layers.active.data:
        u,v=loop.uv
        loop.uv=((x+(u-.5)*14)/80+.5,(25.3+(v-.5)*6)/162.5+.5)
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    finish('Key legend',ink)
for x,m,tag in [(-27,red,'A'),(-9,red,'mA'),(9,black,'COM'),(27,red,'V')]:
    disc('Socket '+tag,black,x,-72,18.7,7.2,1.5,.4)
    disc('Shroud',m,x,-72,19.6,6.4,1.4,.45)
    disc('Recess',black,x,-72,20.32,5,.1)
    disc('Contact',brass,x,-72,20.4,3.2,.1)
    disc('Bore',black,x,-72,20.48,2.5,.1)
parent=group('Selector',0,-17,18.2)
parent.parent=body
disc('Barrel',black,0,0,2.55,19.3,5,.65,64)
for i in range(48):
    a=i*math.tau/48
    tooth=box('Flute',slate,19.1*math.sin(a),19.1*math.cos(a),2.9,1.45,1.52,4.45)
    tooth.rotation_euler.z=-a
profile('Thumb grip',slate,[(-5,-18),(5,-18),(3,14),(0,20),(-3,14)],4,9.8,1.2)
profile('Index',teal,[(-2.65,12),(2.65,12),(0,19)],9.78,10.2,.12)
parent=body
shell('Back panel',navy,38,86,6,-22,-18,1.2)
for x in (-31,31):
    for y in (-76,76):
        disc('Screw',steel,x,y,-22.2,2.3,.7,0,16)
        for a in (0,math.pi/2):
            box('Slot',black,x,y,-22.6,3,.6,.2).rotation_euler.z=a
    box('Probe clip',slate,x,38,-23,9,16,6,2)
box('Stand hinge',black,0,5,-23,40,9,5,2)
parent=group('Stand',0,5,-24)
parent.parent=body
for x in (-15,15):
    box('Stand arm',slate,x,-39,0,9,77,4,1.5)
box('Stand spine',slate,0,-31,0,24,60,3,1)
box('Foot',black,0,-78,0,39,6,4,1.4)
# Separate paired, sleeved probes. Local +Y runs from contact to cable.
for side,material in [(-1,black),(1,red)]:
    parent=group('BlackProbe' if side<0 else 'RedProbe',side*75,-71,0)
    parent.parent=body
    def shaft(name,m,y0,y1,r0,r1):
        b.ops.mesh.primitive_cone_add(vertices=24,radius1=r0*.001,radius2=r1*.001,
            depth=(y1-y0)*.001,location=(0,(y0+y1)*.0005,0))
        finish(name,m).rotation_euler.x=-math.pi/2
    shaft('Contact',steel,0,4,.15,1.06)
    shaft('Sleeve',material,4,21,2,3)
    shaft('Shoulder',material,21,31,4,5.6)
    shaft('Guard',material,31,33,6,12.5)
    shaft('Guard',material,33,35,12.5,12.5)
    shaft('Guard',material,35,38,12.5,6.5)
    shaft('Handle',material,38,104,6.5,7.3)
    shaft('Collar',material,104,113,7.3,5)
    for i in range(7):
        y=47+3.6*i
        shaft('Grip',material,y,y+1.3,7.12+i*.05,7.12+i*.05)
    shaft('Core',material,113,145,3.5,2.1)
    for i in range(6):
        y=113+4.8*i
        shaft('Relief',material,y,y+3.5,5-i*.45,4.8-i*.45)
# Join rigid parts by material within each moving assembly.
for assembly in [obj for obj in scene.objects if obj.type=='EMPTY']:
    for material in list(b.data.materials):
        pieces=[obj for obj in assembly.children if obj.type=='MESH' and obj.active_material==material]
        if len(pieces)<2: continue
        b.ops.object.select_all(action='DESELECT')
        for piece in pieces: piece.select_set(True)
        b.context.view_layer.objects.active=pieces[0]
        b.ops.object.join()
        pieces[0].name=assembly.name+' '+material.name
body.rotation_euler.x=math.pi/2
b.context.preferences.filepaths.save_version=0
tex.image.pack()
scene.cursor.location=(0,0,0)
b.ops.object.select_all(action='SELECT')
b.ops.wm.save_as_mainfile(filepath=str(root/'MD20.blend'))
b.ops.export_scene.gltf(filepath=str(root.parent.parent/'public/models/md20/MD20.glb'),export_format='GLB',export_yup=True)
