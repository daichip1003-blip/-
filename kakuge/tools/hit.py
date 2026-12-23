"""One blow, filmed: sparks (drag, gravity, cooling, shutter blur) and a puff of dust (2-D fluid). -> assets/v_hit.webp
r = heat, g = lit dust, b = thickness of dust"""
import numpy as np,os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc,zoom
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/assets/'
rng=np.random.default_rng(11);NF,C,S=24,6,512;OX,OY=.36*S,.5*S
# ---- sparks
n=620;a=np.where(rng.random(n)<.72,rng.normal(0,.42,n),rng.uniform(-np.pi,np.pi,n));sp=np.exp(rng.normal(3.35,.5,n));fwd=.45+.55*np.cos(a/2)**2
X=np.stack([OX+rng.normal(0,5,n),OY+rng.normal(0,7,n)]);V=np.stack([np.cos(a)*sp*fwd,-np.sin(a)*sp*fwd]);life=rng.uniform(3,19,n)*(rng.random(n)**.8);E0=np.exp(rng.normal(0,.7,n));drag=rng.uniform(.10,.20,n);age=np.zeros(n)
born=np.where(rng.random(n)<.8,0,rng.uniform(0,2.5,n));H=[]
def splat(img,x,y,w):
    i=np.floor(x).astype(int);j=np.floor(y).astype(int);f=x-i;g=y-j;ok=(i>=0)&(j>=0)&(i<S-1)&(j<S-1);i,j,f,g,w=i[ok],j[ok],f[ok],g[ok],w[ok]
    for a_,b_,q in((0,0,(1-f)*(1-g)),(1,0,f*(1-g)),(0,1,(1-f)*g),(1,1,f*g)):np.add.at(img,(j+b_,i+a_),w*q)
for k in range(NF):
    img=np.zeros((S,S));K=48
    for s in range(K):
        t=k+s/K;on=(t>=born);dt=on/K;V*=np.exp(-drag*dt);V[1]+=.95*dt;V+=rng.normal(0,.10,V.shape)*np.sqrt(dt);X+=V*dt;age+=dt
        T=np.clip(1-age/life,0,1);splat(img,X[0],X[1],E0*T**1.6*on)
        if s%8==0: # some split in the air
            q=np.where((rng.random(n)<.006)&(T>.3)&(T<.8))[0]
            for z in q:
                d=np.argmin(T);X[:,d]=X[:,z];V[:,d]=V[:,z]*.5+rng.normal(0,4,2);life[d]=rng.uniform(2,5);age[d]=0;E0[d]=E0[z]*.7;T[d]=1;born[d]=0
    f=img/K*55;b=gf(f,1.0)*2.1+gf(f,3.4)*1.7+gf(f,11)*1.6
    H.append(b)
# the flash itself: hot and torn, gone after three frames
yy,xx=np.mgrid[0:S,0:S];dx,dy=(xx-OX)/S,(yy-OY)/S;th=np.arctan2(dy,dx);r=np.hypot(dx,dy);sp1=np.interp(th,np.linspace(-np.pi,np.pi,60),(lambda q:np.r_[q,q[0]])(rng.random(59)**3*.85+.15))
for k,(R,g) in enumerate(((.085,3.2),(.14,2.3),(.17,1.0),(.19,.3))):
    H[k]+=g*np.exp(-(r/(R*(.35+sp1*(1+.8*np.cos(th)))))**1.3)
# ---- dust
G=256;u=np.zeros((G,G));v=np.zeros((G,G));D=np.zeros((G,G));gy,gx=np.mgrid[0:G,0:G].astype(float);ox,oy=OX/S*G,OY/S*G
kx=np.fft.fftfreq(G)[None]*2*np.pi;ky=np.fft.fftfreq(G)[:,None]*2*np.pi;k2=kx**2+ky**2;k2[0,0]=1
nz=lambda s:(lambda q:q/q.std())(gf(rng.normal(size=(G,G)),s));P=[];dd=np.hypot(gx-ox,gy-oy);an=np.arctan2(gy-oy,gx-ox);jet=.35+.9*np.clip(np.cos(an),0,1)**1.5
for k in range(NF):
    for s in range(6):
        t=k+s/6
        if t<2.2:
            w=np.exp(-(dd/15)**2);u+=np.cos(an)*w*jet*4.6+nz(4)*w*1.5;v+=np.sin(an)*w*jet*4.6+nz(4)*w*1.5;D+=w*(.35+.35*np.clip(nz(2.5)+.6,0,2))*1.5
        wz=np.gradient(v,axis=1)-np.gradient(u,axis=0);ay,ax=np.gradient(np.abs(wz));m=np.hypot(ax,ay)+1e-5;u+=.42*ay/m*wz;v-=.42*ax/m*wz # keep the curls alive
        v-=.012*D;U,W=np.fft.fft2(u),np.fft.fft2(v);dv=(kx*U+ky*W)/k2;u=np.fft.ifft2(U-kx*dv).real;v=np.fft.ifft2(W-ky*dv).real
        bx,by=gx-u*.55,gy-v*.55;ad=lambda q:mc(q,[by,bx],order=1,mode='constant');u,v,D=ad(u)*.992,ad(v)*.992,ad(D)*.997
    d=1-np.exp(-D*1.25);h=gf(D,1.2);lx=np.gradient(h,axis=1);ly=np.gradient(h,axis=0);li=np.clip(.62-(-lx*.5-ly*.85)*-1.6*1.4,.18,1.25);P.append((d,d*np.clip(li,0,1.2)))
F=[];z=224
ed=np.minimum(np.arange(S),np.arange(S)[::-1])/S;ed=np.clip(ed/.07,0,1);ed=ed[None]*ed[:,None]
for k in range(NF):
    q=k/(NF-1);d,l=(zoom(x,2,order=1) for x in P[k]);fd=(1-q**2.2)*.5;h=1-np.exp(-H[k]*.95)
    im=np.stack([h,np.clip(l*fd,0,1),np.clip(d*fd,0,1)],-1)*ed[...,None];F.append(np.asarray(Image.fromarray((np.clip(im,0,1)*255).astype('u1')).resize((z,z),Image.LANCZOS)))
O=np.concatenate([np.concatenate(F[i:i+C],1) for i in range(0,NF,C)],0);Image.fromarray(O).save(A+'v_hit.webp',quality=90,method=6);print(O.shape,os.path.getsize(A+'v_hit.webp')//1024,'KB')
# what it will look like over grey
f=O.astype(float)/255;h=f[...,0:1];ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));p0,p1,p2=np.array([1,.86,.55]),np.array([1,.56,.16]),np.array([.9,.2,.03])
c=p2*h*1.6*(1-ss(.12,.5,h))+p1*ss(.12,.5,h);c=c*(1-ss(.42,.8,h))+p0*ss(.42,.8,h);w=ss(.82,1,h)*.7;c=c*(1-w)+w;g=ss(.02,.22,h);al=np.maximum(f[...,2:3],g*.55);Image.fromarray((np.clip(.22*(1-al)+c*g+np.array([.62,.57,.55])*f[...,1:2],0,1)*255).astype('u1')).save('hit_prev.png')
