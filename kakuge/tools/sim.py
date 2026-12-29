# usage: sim.py kind outdir res size  — simulate gas, render R=flame light G=lit smoke A=density
import bpy,sys,math,os,time,random
A=[0]+sys.argv[sys.argv.index("--")+1:];kind,out,res,size=A[1],A[2],int(A[3]),int(A[4])
only=[int(x) for x in A[5].split(',')] if len(A)>5 else None
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;os.makedirs(out,exist_ok=True)
C={ # domain w,h  frames(first,last,step) 
'boom':dict(d=(4.2,4.2,4.2),f=(2,27,1)),
'fire':dict(d=(1.7,1.7,3.0),f=(36,96,2)),
'nado':dict(d=(3.0,3.0,4.2),f=(60,108,2)),
'wind':dict(d=(3.0,3.0,4.2),f=(60,108,2)),
'wall':dict(d=(5.0,.9,3.4),f=(40,100,2)),'wals':dict(d=(5.0,.9,3.4),f=(50,110,2)),'dust':dict(d=(6.4,2.6,2.8),f=(3,51,2))}[kind]
W,Dp,H=C['d'];S.frame_start=1;S.frame_end=C['f'][1]
def obj(op,**k):op(**k);return bpy.context.object
dom=obj(bpy.ops.mesh.primitive_cube_add,size=1,location=(0,0,H/2));dom.scale=(W,Dp,H);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
bpy.ops.object.modifier_add(type='FLUID');m=dom.modifiers[-1];m.fluid_type='DOMAIN';D=m.domain_settings;D.domain_type='GAS'
D.resolution_max=res;D.cache_directory=os.path.abspath(out)+'/cache';D.cache_type='ALL';D.cache_frame_start=1;D.cache_frame_end=S.frame_end;D.use_adaptive_domain=False
D.time_scale={'boom':1.25,'fire':1.3,'nado':1.5,'wind':1.5,'dust':1.6,'wall':1.4,'wals':1.4}[kind];D.use_noise=True;D.noise_scale=2;D.noise_strength=1.2;D.use_adaptive_timesteps=True;D.cfl_condition=4
for b in('front','back','left','right','top'):setattr(D,'use_collision_border_'+b,False)
D.use_collision_border_bottom=kind in('dust','boom')
def flow(o,typ,vel=0,vec=None,fuel=1.2,dens=1,temp=1.5,tex=True):
    bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_add(type='FLUID');q=o.modifiers[-1];q.fluid_type='FLOW';f=q.flow_settings;f.flow_type=typ;f.flow_behavior='INFLOW';f.surface_distance=.6;f.density=dens;f.temperature=temp
    if typ!='SMOKE':f.fuel_amount=fuel
    if vel or vec:f.use_initial_velocity=True;f.velocity_normal=vel
    if vec:f.velocity_coord=vec
    if tex:
        t=bpy.data.textures.new('n','CLOUDS');t.noise_scale=.22;f.use_texture=True;f.noise_texture=t;f.texture_size=1;f.texture_offset=0
        t.contrast=1.6;t.intensity=1.15
    return f
def offat(f,fr):
    f.use_inflow=True;f.keyframe_insert('use_inflow',frame=fr-1);f.use_inflow=False;f.keyframe_insert('use_inflow',frame=fr)
if kind=='boom':
    random.seed(4)
    for i in range(7):
        a=i*2.4;r=.0 if i==0 else .42;o=obj(bpy.ops.mesh.primitive_uv_sphere_add,radius=.34 if i==0 else .20,location=(r*math.cos(a),r*math.sin(a),1.75+random.uniform(-.3,.35)));offat(flow(o,'BOTH',vel=4.6,fuel=3.2,dens=1.5,temp=3,tex=False),6+i%3)
    D.burning_rate=.42;D.flame_smoke=1.0;D.flame_vorticity=1;D.vorticity=.5;D.beta=1.6;D.alpha=0;D.flame_max_temp=4;D.flame_ignition=2;D.use_dissolve_smoke=True;D.dissolve_speed=20
if kind=='fire':
    o=obj(bpy.ops.mesh.primitive_uv_sphere_add,radius=.36,location=(0,0,.5));f=flow(o,'FIRE',vec=(0,0,1.6),fuel=1.15);f.keyframe_insert('texture_offset',frame=1);f.texture_offset=9;f.keyframe_insert('texture_offset',frame=S.frame_end)
    D.burning_rate=.5;D.flame_smoke=.3;D.flame_vorticity=1.0;D.vorticity=.25;D.beta=3.4;D.flame_max_temp=3.2;D.use_dissolve_smoke=True;D.dissolve_speed=18
if kind in('nado','wind'):
    for i in range(5):
        a=i*TAU/5 if 0 else i*1.2566;o=obj(bpy.ops.mesh.primitive_uv_sphere_add,radius=.24,location=(.42*math.cos(a),.42*math.sin(a),.30));f=flow(o,'FIRE' if kind=='nado' else 'SMOKE',vec=(-3.4*math.sin(a),3.4*math.cos(a),5),fuel=1.5,dens=.7);f.texture_offset=i;f.keyframe_insert('texture_offset',frame=1);f.texture_offset=i+9;f.keyframe_insert('texture_offset',frame=S.frame_end)
    bpy.ops.object.effector_add(type='VORTEX',location=(0,0,1.8));e=bpy.context.object.field;e.strength=22;e.falloff_type='TUBE';e.falloff_power=0;e.radial_falloff=.6;e.inflow=1.2;bpy.ops.object.effector_add(type='WIND',location=(0,0,0));e=bpy.context.object.field;e.strength=9;e.falloff_type='TUBE';e.falloff_power=0;e.use_max_distance=False;e.use_radial_max=True;e.radial_max=1.1
    D.burning_rate=.2;D.flame_smoke=.35;D.flame_vorticity=.7;D.vorticity=.3;D.beta=1.6;D.flame_max_temp=3;D.use_dissolve_smoke=True;D.dissolve_speed=24 if kind=='nado' else 46
if kind in('wall','wals'):
    for i in range(12):
        o=obj(bpy.ops.mesh.primitive_uv_sphere_add,radius=.24,location=((i-5.5)*.42,random.uniform(-.06,.06),.32));f=flow(o,'FIRE' if kind=='wall' else 'SMOKE',vec=(0,0,random.uniform(1.6,3.4)),fuel=random.uniform(1.0,1.7),dens=random.uniform(.5,1.4));f.texture_offset=i;f.keyframe_insert('texture_offset',frame=1);f.texture_offset=i+11;f.keyframe_insert('texture_offset',frame=S.frame_end)
    D.burning_rate=.36;D.flame_smoke=.3;D.flame_vorticity=.9;D.vorticity=.4;D.beta=3.4 if kind=='wall' else 2.4;D.flame_max_temp=3.4;D.use_dissolve_smoke=True;D.dissolve_speed=22 if kind=='wall' else 50
if kind=='dust':
    for i in range(9):
        x=(i-4)*.16;o=obj(bpy.ops.mesh.primitive_uv_sphere_add,radius=.20,location=(x,0,.16));offat(flow(o,'SMOKE',vec=((i-4)*3.4,random.uniform(-.6,.6),2.2-abs(i-4)*.35),dens=1.6,temp=.12,tex=False),4)
    D.vorticity=.45;D.beta=.25;D.alpha=.35;D.use_dissolve_smoke=True;D.dissolve_speed=44
for o in S.objects:
    if o!=dom and o.type=='MESH':o.hide_render=True
t=time.time();bpy.context.view_layer.objects.active=dom;dom.select_set(True)
print(bpy.ops.fluid.bake_all(),'bake',round(time.time()-t));sys.stdout.flush()
# material
M=bpy.data.materials.new('v');M.use_nodes=True;N=M.node_tree;N.nodes.clear();n=lambda t,**k:[N.nodes.new(t)][0]
ou=n('ShaderNodeOutputMaterial');sc=n('ShaderNodeVolumeScatter');em=n('ShaderNodeEmission');ab=n('ShaderNodeVolumeAbsorption');a1=n('ShaderNodeAddShader');a2=n('ShaderNodeAddShader')
de=n('ShaderNodeAttribute');de.attribute_name='density';fl=n('ShaderNodeAttribute');fl.attribute_name='flame'
def mul(s,k,p=1):
    q=n('ShaderNodeMath');q.operation='POWER';q.inputs[1].default_value=p;N.links.new(s,q.inputs[0]);r=n('ShaderNodeMath');r.operation='MULTIPLY';r.inputs[1].default_value=k;N.links.new(q.outputs[0],r.inputs[0]);return r.outputs[0]
kd={'boom':16,'fire':3,'nado':3,'wind':16,'dust':16,'wall':2.5,'wals':14}[kind];kf={'boom':7,'fire':6.5,'nado':3.,'wind':0,'dust':0,'wall':6,'wals':0}[kind]
sc.inputs['Color'].default_value=(0,1,0,1);sc.inputs['Anisotropy'].default_value=.1;em.inputs['Color'].default_value=(1,0,0,1)
N.links.new(mul(de.outputs['Fac'],kd),sc.inputs['Density']);N.links.new(mul(fl.outputs['Fac'],kf,2.4),em.inputs['Strength']);N.links.new(sc.outputs[0],a1.inputs[0]);N.links.new(em.outputs[0],a1.inputs[1]);N.links.new(a1.outputs[0],ou.inputs['Volume']);dom.data.materials.append(M)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.type='ORTHO';cam.ortho_scale=max(W,H);co.location=(0,-20,H/2);co.rotation_euler=(math.pi/2,0,0)
for e,r in((7,(.75,0,-.6)),(1.6,(1.2,0,2.4))):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=(0,1,0);l.angle=.3;lo=bpy.data.objects.new('s',l);lo.rotation_euler=r;S.collection.objects.link(lo)
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(0,.16,0,1)
S.render.engine='CYCLES';Y=S.cycles;Y.device='CPU';Y.samples=20;Y.use_denoising=True;Y.volume_bounces=1;Y.max_bounces=2;S.render.film_transparent=True
S.render.resolution_x=int(size*W/max(W,H));S.render.resolution_y=int(size*H/max(W,H));S.view_settings.view_transform='Raw';S.render.image_settings.file_format='OPEN_EXR';S.render.image_settings.color_mode='RGBA';S.render.image_settings.color_depth='16'
S.render.threads_mode='FIXED';S.render.threads=int(os.environ.get('TH','4'))
t=time.time();a,b,s=C['f']
for i,f in enumerate(range(a,b,s)):
    if only and i not in only:continue
    S.frame_set(f);S.render.filepath=f'{os.path.abspath(out)}/f{i:02d}.exr';bpy.ops.render.render(write_still=True);im=bpy.data.images.load(S.render.filepath);im.colorspace_settings.name='Non-Color';import numpy as np;q=np.empty(im.size[0]*im.size[1]*4,'f4');im.pixels.foreach_get(q);np.save(S.render.filepath[:-4],q.reshape(im.size[1],im.size[0],4)[::-1].astype('f2'));bpy.data.images.remove(im);os.remove(S.render.filepath)
print('render',round(time.time()-t))
