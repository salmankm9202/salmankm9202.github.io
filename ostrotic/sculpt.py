# Run with Blender 4 in background mode
import bpy,math,sys,os
from mathutils import Vector,Euler
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=16
scene.cycles.use_denoising=False
scene.cycles.max_bounces=3
scene.render.resolution_x=scene.render.resolution_y=1150
scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.color_mode='RGBA'
scene.render.image_settings.quality=93
scene.view_settings.view_transform='Khronos PBR Neutral'
scene.world=bpy.data.worlds.new("Gallery")
scene.world.color=(.35,.38,.52)
bpy.ops.object.camera_add(location=(0,0,20))
scene.camera=bpy.context.object
scene.camera.data.type='ORTHO'
def light(pos,w,h,power):
 bpy.ops.object.light_add(type='AREA',location=pos)
 o=bpy.context.object;o.data.shape='RECTANGLE';o.data.size=w;o.data.size_y=h;o.data.energy=power
 o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
light((-4,5,5),5,1.5,850)
light((5,2,2),1,6,580)
light((-5,-3,1),.7,6,360)
light((1,4,-3),5,4,750)
light((2,-5,4),6,.45,240)
m=bpy.data.materials.new('Ultramarine');m.use_nodes=True
bs=m.node_tree.nodes.get("Principled BSDF")
for k,v in [('Base Color',(.006,.054,.88,1)),('Metallic',.53),('Roughness',.245),('Coat Weight',.25)]:bs.inputs[k].default_value=v
for i in [0,1,2]:
 def path(t):
  r=1.85+.72*cos(3*t)
  return Vector([(r*cos(2*t),r*sin(2*t),1.02*sin(3*t)),(2.05*cos(t),1.55*sin(t),1.15*sin(3*t)),(2.35*sin(t),1.2*sin(2*t),1.05*cos(t))][i])
 verts=[];faces=[]
 rot=Euler([(.32,-.24,.44),(.55,-.58,.15),(.2,.28,.68)][i]).to_matrix()
 count=[248,168,154][i]
 for j in range(count):
  t=2*pi*j/count; p=path(t);d=(path(t+.001)-path(t-.001)).normalized()
  a=d.cross(Vector((0,0,1))).normalized();b=d.cross(a)
  size=[.78,.96,.76][i]*(1+.09*sin(t*3+.5))
  base=len(verts);n=80
  profile=[(.001,-.043),(.74,-.042),(.968,-.036),(.99,-.027),(1,-.011),(1,.011),(.99,.027),(.968,.036),(.74,.042),(.001,.043)]
  for q,(r,z) in enumerate(profile):
   for k in range(n):
    ang=k*2*pi/n;verts.append(rot@(p+d*z+(a*cos(ang)+b*sin(ang))*size*r))
    if q:
     u=base+q*n+k;v=base+q*n+(k+1)%n;faces.append((u-n,v-n,v,u))
 mesh=bpy.data.meshes.new('Layers');mesh.from_pydata(verts,[],faces)
 for f in mesh.polygons:f.use_smooth=True
 obj=bpy.data.objects.new('O',mesh);scene.collection.objects.link(obj);obj.data.materials.append(m)
 ext=[(min(v[k] for v in verts),max(v[k] for v in verts)) for k in [0,1]]
 obj.location=(-sum(ext[0])/2,-sum(ext[1])/2,0)
 scene.camera.data.ortho_scale=max(y-x for x,y in ext)*1.05
 scene.render.filepath=os.path.abspath('form%d.webp'%i)
 bpy.ops.render.render(write_still=True)
 bpy.data.objects.remove(obj,do_unlink=True)
