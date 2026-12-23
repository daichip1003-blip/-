"""Joints, outlines and real human motion -> assets/rig.json
usage: python rig.py <dir with lm_*.json (MediaPipe pose landmarks)> <dir with CMU mocap .bvh files>
motion data: mocap.cs.cmu.edu (free to use)"""
import sys,os,json,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bvh import load
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/assets/';LM,BV=sys.argv[1:3]
sp=json.load(open(A+'sprites.json'))
for c in 'nkmaieorpy':sp.update({k:v for k,v in json.load(open(A+c+'.json')).items() if k!='_s'})
NR=40;out={'NR':NR,'j':{},'e':{}}
def rows(k):
    m=sp[k];a=np.array(Image.open(A+k+'.webp').convert('RGBA'))[...,3]>110;s=m['w']/a.shape[1];R=[];L=[]
    for i in range(NR):              # row 0 = feet
        y1=a.shape[0]*(1-i/NR);y0=a.shape[0]*(1-(i+1)/NR);q=np.where(a[int(y0):max(int(y0)+1,int(y1))].any(0))[0]
        R.append(round((q[-1]+1)*s-m['ax']) if len(q) else -999);L.append(round(q[0]*s-m['ax']) if len(q) else 999)
    return R,L
for c in 'nkmaieorpy':
    d=json.load(open(f'{LM}/lm_{c}.json'));w=json.load(open(f'{LM}/lw_{c}.json'))
    # the walk is a loop: smooth the joints round it
    q=np.array([w[k]['p'] for k in sorted(w)]);q=(np.roll(q,1,0)+2*q+np.roll(q,-1,0))/4
    for i,k in enumerate(sorted(w)):w[k]['p']=q[i].tolist()
    d.update(w)
    for k in [k for k in sp if k[0]==c and (len(k)==3 or k[1]=='w') and 'w' in sp[k]]:out['e'][k]=rows(k)
    for k,v in d.items():
        if k not in sp:continue
        m=sp[k];p=np.array(v['p'])[:,:2]*[m['w']/v['w'],m['h']/v['h']];p[:,0]-=m['ax'];p[:,1]=m['h']-p[:,1]
        nk=(p[11]+p[12])/2;hd=(p[7]+p[8])/2;hd=nk+(hd-nk)*1.35
        # head neck | sh el wr (cyan) | sh el wr (yellow) | hip kn an | hip kn an ; feet follow the shins
        out['j'][k]=[int(round(q)) for z in(hd,nk,p[11],p[13],p[15],p[12],p[14],p[16],p[23],p[25],p[27],p[24],p[26],p[28]) for q in z]
# ---- a real walk: one gait cycle, side view, height = 1
n,P,dt=load(f'{BV}/08_01.bvh');ix=n.index;J=lambda s:P[:,ix(s)]
tr=J('Hips')[-1]-J('Hips')[0];tr[1]=0;fwd=tr/np.linalg.norm(tr);H=np.median(J('Head_E')[:,1]-np.minimum(J('LeftToeBase')[:,1],J('RightToeBase')[:,1]))*1.04
g=min(P[:,ix('LeftToeBase'),1].min(),P[:,ix('RightToeBase'),1].min());hx=J('Hips')@fwd
rel=(J('LeftFoot')-J('Hips'))@fwd;pk=[t for t in range(12,len(rel)-12) if rel[t]==rel[t-12:t+13].max()]
a,b=max(((x,y) for x,y in zip(pk,pk[1:])),key=lambda q:q[1]-q[0]);N=32;T=np.linspace(a,b,N,endpoint=False)
def ser(v):return np.interp(T,np.arange(len(v)),v)
W=[]
for s in('Hips','Spine1','Head','LeftHand','RightHand','LeftFoot','RightFoot'):
    q=J(s);lin=np.interp(T,[a,b],[hx[a],hx[b]]);X=(ser(q@fwd)-lin)/H;Y=(ser(q[:,1])-g)/H;W+= [X,Y]
W=np.array(W).T;W[:,[11,13]]-=W[:,[11,13]].min();out['walk']=W.round(3).tolist();out['step']=round(float((hx[b]-hx[a])/H),3)
print('walk cycle',round((b-a)*dt,2),'s stride/height',out['step'],'hip bob',np.ptp(W[:,1]).round(3))
# ---- a real boxer standing ready: how every bone sways around its middle (2.6 s loop)
n,P,dt=load(f'{BV}/14_01.bvh');ix=n.index
B=[('Neck','Head'),('Hips','Neck'),('LeftArm','LeftForeArm'),('LeftForeArm','LeftHand'),('RightArm','RightForeArm'),('RightForeArm','RightHand'),('LeftUpLeg','LeftLeg'),('LeftLeg','LeftFoot'),('RightUpLeg','RightLeg'),('RightLeg','RightFoot')]
L=int(2.6/dt);hp=P[:,ix('Hips')];sd=P[:,ix('LeftUpLeg')]-P[:,ix('RightUpLeg')];sd[:,1]=0;sd/=np.linalg.norm(sd,axis=1,keepdims=True);fd=np.cross(sd,[0,1,0])
rl=np.concatenate([np.stack([((P[:,ix(v)]-hp)*sd).sum(1),P[:,ix(v),1]-hp[:,1],((P[:,ix(v)]-hp)*fd).sum(1)],1) for v in('Head','LeftHand','RightHand','LeftLeg','RightLeg')],1)
best=min(range(120,len(P)-L-60,8),key=lambda t:np.ptp(rl[t:t+L+36],0).sum()+3*np.ptp(hp[t:t+L+36],0).sum())
s=slice(best,best+L+36);sh=(P[s,ix('LeftArm')]-P[s,ix('RightArm')]).mean(0);sh[1]=0;sh/=np.linalg.norm(sh);f=np.cross(sh,[0,1,0]);f=f*.9+sh*.44;f/=np.linalg.norm(f)
S=[]
for u,v in B:
    d=P[s,ix(v)]-P[s,ix(u)];an=np.unwrap(np.arctan2(d@f,d[:,1]));S.append(an)
h=np.median(P[:,ix('Head'),1]-P[:,ix('LeftFoot'),1]);S+=[P[s,ix('Hips')]@f/h,P[s,ix('Hips'),1]/h];S=np.array(S);S-=S.mean(1,keepdims=True)
ker=np.hanning(13);ker/=ker.sum();S=np.array([np.convolve(np.pad(q,6,'edge'),ker,'valid') for q in S]);w=np.linspace(0,1,36);S[:,:36]=S[:,:36]*w+S[:,L:L+36]*(1-w);S=S[:,:L];S-=S.mean(1,keepdims=True);S*=np.minimum(1,np.r_[np.full(10,.085),.016,.012]/np.abs(S).max(1))[:,None] # same rhythm, small enough for a standing picture
q=np.linspace(0,L,40,endpoint=False).astype(int);out['sway']=S[:,q].T.round(3).tolist();print('sway at',best,'max angle',np.abs(S[:10]).max(1).round(2),'hip',np.ptp(S[10:],axis=1).round(3))
# ---- how a real punch travels: average reach over time (60 fps), 0 = guard, 1 = full
C=[]
for fn in('143_23','14_01','13_17','144_20'):
    n,P,dt=load(f'{BV}/{fn}.bvh');ix=n.index
    for sd in('Left','Right'):
        e=np.linalg.norm(P[:,ix(sd+'Hand')]-P[:,ix(sd+'Arm')],axis=1);e/=np.linalg.norm(P[0,ix(sd+'ForeArm')]-P[0,ix(sd+'Arm')])+np.linalg.norm(P[0,ix(sd+'Hand')]-P[0,ix(sd+'ForeArm')])
        for t in range(30,len(e)-40):
            if e[t]>.8 and e[t]==e[t-30:t+31].max():
                z=e[t-28:t+37:2];lo=z[:14].min();
                if z.max()-lo>.35:C.append((z-lo)/(z.max()-lo))
M=np.median(C,0);out['punch']=M.round(3).tolist();print('punches',len(C),M.round(2))
json.dump(out,open(A+'rig.json','w'),separators=(',',':'));print(os.path.getsize(A+'rig.json')//1024,'KB',len(out['e']),len(out['j']))
