# ice crystals and rock spires, lit like the alley: warm street light left, cool sky right. usage: kind out size samples
import bpy,sys,math,random,os,bmesh
from mathutils import Vector,noise
A=[0]+sys.argv[sys.argv.index('--')+1:];kind,out,size,spp=A[1],A[2],int(A[3]),int(A[4]);seed=int(A[5]);random.seed(seed*7+3)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def nt(name):
    M=bpy.data.materials.new(name);M.use_nodes=True;return M,M.node_tree.nodes,M.node_tree.links
def ice():
    M,N,L=nt('ice');b=N['Principled BSDF'];b.inputs['Base Color'].default_value=(.72,.90,1,1);b.inputs['Transmission Weight'].default_value=.86;b.inputs['IOR'].default_value=1.31
    tc=N.new('ShaderNodeTexCoord');v=N.new('ShaderNodeTexNoise');v.inputs['Scale'].default_value=3.2;v.inputs['Detail'].default_value=9;v.inputs['Distortion'].default_value=1.4;L.new(tc.outputs['Object'],v.inputs['Vector'])
    r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.44;r.color_ramp.elements[0].color=(.03,)*3+(1,);r.color_ramp.elements[1].position=.66;r.color_ramp.elements[1].color=(.55,)*3+(1,);L.new(v.outputs['Fac'],r.inputs[0]);L.new(r.outputs[0],b.inputs['Roughness'])
    q=N.new('ShaderNodeBump');q.inputs['Strength'].default_value=.45;q.inputs['Distance'].default_value=.06;L.new(v.outputs['Fac'],q.inputs['Height']);L.new(q.outputs[0],b.inputs['Normal'])
    a=N.new('ShaderNodeVolumeAbsorption');a.inputs['Color'].default_value=(.22,.62,.95,1);a.inputs['Density'].default_value=.55
    sc=N.new('ShaderNodeVolumeScatter');sc.inputs['Color'].default_value=(.75,.92,1,1);z=N.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=2.1;z.inputs['Detail'].default_value=6;z.inputs['Distortion'].default_value=2.4;L.new(tc.outputs['Object'],z.inputs['Vector']);m=N.new('ShaderNodeMath');m.operation='POWER';m.inputs[1].default_value=5;L.new(z.outputs['Fac'],m.inputs[0]);k=N.new('ShaderNodeMath');k.operation='MULTIPLY';k.inputs[1].default_value=16;L.new(m.outputs[0],k.inputs[0]);L.new(k.outputs[0],sc.inputs['Density'])
    d=N.new('ShaderNodeAddShader');L.new(a.outputs[0],d.inputs[0]);L.new(sc.outputs[0],d.inputs[1]);L.new(d.outputs[0],N['Material Output'].inputs['Volume']);return M
def rock():
    M,N,L=nt('rock');b=N['Principled BSDF'];tc=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.4;n.inputs['Detail'].default_value=14;n.inputs['Roughness'].default_value=.68;L.new(tc.outputs['Object'],n.inputs['Vector'])
    r=N.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.33;e[0].color=(.045,.038,.034,1);e[1].position=.70;e[1].color=(.27,.255,.24,1);x=e.new(.5);x.color=(.125,.11,.10,1);L.new(n.outputs['Fac'],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.88
    v=N.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=2.6;mx=N.new('ShaderNodeMixRGB');mx.blend_type='ADD';mx.inputs[0].default_value=.55;L.new(tc.outputs['Object'],mx.inputs[1]);L.new(n.outputs['Color'],mx.inputs[2]);L.new(mx.outputs[0],v.inputs['Vector']);m=N.new('ShaderNodeMath');m.operation='MINIMUM';m.inputs[1].default_value=.07;L.new(v.outputs[0],m.inputs[0]);b1=N.new('ShaderNodeBump');b1.inputs['Strength'].default_value=.6;b1.inputs['Distance'].default_value=.5;L.new(m.outputs[0],b1.inputs['Height']);b2=N.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.85;b2.inputs['Distance'].default_value=.12;L.new(n.outputs['Fac'],b2.inputs['Height']);L.new(b1.outputs[0],b2.inputs['Normal']);L.new(b2.outputs[0],b.inputs['Normal']);return M
MAT=ice() if kind[:3]=='ice' else rock()
def crystal(x,y,h,w,rx,ry):
    n=random.choice((5,6,6,7));bm=bmesh.new();rs=[w*random.uniform(.72,1.12) for _ in range(n)];ph=random.uniform(0,6);R=[]
    for z,k in((-.3,.62),(h*.38,1),(h*random.uniform(.66,.76),.86)):R.append([bm.verts.new((rs[i]*k*math.cos(ph+i*6.2832/n),rs[i]*k*math.sin(ph+i*6.2832/n),z+(random.uniform(-.09,.09)*h if z>h*.5 else 0))) for i in range(n)])
    t=bm.verts.new((random.uniform(-.25,.25)*w,random.uniform(-.25,.25)*w,h))
    for a,b in((0,1),(1,2)):
        for i in range(n):bm.faces.new((R[a][i],R[a][(i+1)%n],R[b][(i+1)%n],R[b][i]))
    for i in range(n):bm.faces.new((R[2][i],R[2][(i+1)%n],t))
    bm.faces.new(R[0][::-1]);bm.normal_update();me=bpy.data.meshes.new('c');bm.to_mesh(me);o=bpy.data.objects.new('c',me);S.collection.objects.link(o);o.location=(x,y,0);o.rotation_euler=(rx,ry,0);me.materials.append(MAT);bv=o.modifiers.new('b','BEVEL');bv.width=.018*h/2;bv.segments=2;return o
def spire(x,y,h,w,rx,ry,ball=False):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=7,radius=1,location=(0,0,0));o=bpy.context.object;sd=Vector((random.uniform(0,90),random.uniform(0,90),random.uniform(0,90)))
    pl=[(Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,.5))).normalized(),random.uniform(.52,.86)) for _ in range(15)]
    for v in o.data.vertices:
        p=v.co.copy()
        for nn,d in pl:
            q=p.dot(nn)
            if q>d:p-=nn*(q-d)*.94
        nz=noise.fractal(p*1.7+sd,1,2.1,6);p*=1+.10*nz+.05*abs(noise.noise(p*5+sd))
        if ball:v.co=p*w
        else:
            z=(p.z+1)/2;k=(1-max(0,z-.12)/.9)**.72 if z<1.0 else .05;q=Vector((p.x*w*k*1.15,p.y*w*k*1.15,-.3+z*(h+.3)));u=Vector((q.x*1.1,q.y*1.1,q.z*.8))+sd;e=noise.voronoi(u*1.25)[0];g=(e[1]-e[0]);jx=noise.noise(u*2.3)*.16*w+(.07*w*math.floor(noise.noise(u*1.3)*4)/2);q.x+=jx*(1 if q.x>0 else -1);q.y+=jx;v.co=q
    o.location=(x,y,0);o.rotation_euler=(rx,ry,0);o.data.materials.append(MAT);return o
def crag(x,y,h,w,rx,ry): # a broken slab: flat faces, sharp edges, then weathered
    o=crystal(0,0,h,w*1.12,0,0);o.modifiers.clear();me=o.data;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.triangulate(bm,faces=bm.faces[:])
    for _ in range(6):bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if e.calc_length()>.045],cuts=1,use_grid_fill=True)
    bm.normal_update();sd=Vector((random.uniform(0,90),random.uniform(0,90),random.uniform(0,90)));D=[]
    for v in bm.verts:
        p=v.co;f=min(1,(h-p.z)/(h*.25)+.25);q=Vector((p.x,p.y,p.z*.75+p.x*.5))+sd;e=noise.voronoi(q*1.7)[0];cell=noise.cell(q*1.5)
        D.append(v.normal*w*f*(.24*(cell-.5)*min(1,(e[1]-e[0])*7)+.10*noise.fractal(q*2.6,1,2.1,6)-.16*max(0,1-(e[1]-e[0])*9)))
    for v,d in zip(bm.verts,D):v.co+=d
    bm.to_mesh(me);bm.free();o.location=(x,y,0);o.rotation_euler=(rx,ry,0);return o
mk=crystal if kind[:3]=='ice' else crag
if kind in('ice1','rock1'): # one tall piece with small ones at its foot
    mk(0,0,3.7,.52 if kind=='ice1' else .72,0,random.uniform(-.05,.05));[mk(s*random.uniform(.38,.55),-.35,random.uniform(1.1,1.9),random.uniform(.22,.34),.12,s*random.uniform(.18,.36)) for s in(-1,1)];W,H=2.6,4
elif kind in('iceF','rockF'): # a wide field
    for i in range(13):
        x=(i-6)*.48+random.uniform(-.14,.14);k=1-abs(i-6)/8.5;mk(x,random.uniform(-.5,.7),3.5*k*random.uniform(.62,1.05),random.uniform(.26,.42)*(1 if kind=='iceF' else 1.35),random.uniform(-.1,.12),(i-6)*.075+random.uniform(-.1,.1))
    W,H=8,4
else: # loose pieces, 4x2
    for i in range(8):
        X,Z=(i%4)*2-3,(1-i//4)*2+1
        if kind=='iceP':o=crystal(X,0,random.uniform(.9,1.5),random.uniform(.24,.5),0,0);o.rotation_euler=(random.uniform(0,6),random.uniform(0,6),0);bpy.context.view_layer.update();c=sum((o.matrix_world@v.co for v in o.data.vertices),Vector())/len(o.data.vertices);o.location+=Vector((X,0,Z))-c
        else:o=spire(X,0,1,random.uniform(.62,.86),random.uniform(0,6),random.uniform(0,6),True);o.scale=(1,1,random.uniform(.65,1));o.location=(X,0,Z)
    W,H=8,4
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.type='ORTHO';cam.ortho_scale=max(W,H);t=0 if kind[-1]=='P' else .10;co.location=(0,-20*math.cos(t),H/2+20*math.sin(t));co.rotation_euler=(math.pi/2-t,0,0)
def area(loc,e,c,s,strip=1):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=c;l.size=s;l.shape='RECTANGLE';l.size_y=s*strip;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector((0,0,1.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
I=kind[:3]=='ice'
area((-6,-5,5),900 if I else 1500,(1,.72,.45) if not I else (.85,.93,1),1.2,3);area((6,3,5),1500 if I else 1300,(.45,.68,1),1.4,3);area((0,7,3),1300 if I else 500,(.55,.82,1),5);area((1,-9,7),260 if I else 420,(.9,.95,1),3)
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;T=wd.node_tree;g=T.nodes.new('ShaderNodeTexGradient');bg=T.nodes['Background'];n=T.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;r=T.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.42;r.color_ramp.elements[0].color=(.01,.02,.05,1);r.color_ramp.elements[1].position=.62;r.color_ramp.elements[1].color=(.55,.75,1,1);T.links.new(n.outputs['Fac'],r.inputs[0]);T.links.new(r.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.75 if I else .22
S.render.engine='CYCLES';Y=S.cycles;Y.device='CPU';Y.samples=spp;Y.use_denoising=True;Y.max_bounces=10;Y.transmission_bounces=10;Y.volume_bounces=1;Y.caustics_refractive=False;Y.caustics_reflective=False;S.render.film_transparent=True;Y.film_transparent_glass=False
S.render.resolution_x=size;S.render.resolution_y=int(size*H/W);S.view_settings.view_transform='AgX' ;S.view_settings.look='AgX - Medium High Contrast';S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.threads_mode='FIXED';S.render.threads=int(os.environ.get('TH','2'))
S.render.filepath=os.path.abspath(out);bpy.ops.render.render(write_still=True)
