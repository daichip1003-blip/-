import numpy as np,glob,sys
from PIL import Image
A='/home/user/-/kakuge/assets/'
tone=lambda im,kf,ks=1,ka=1:np.stack([1-np.exp(-kf*im[...,0]),np.clip(im[...,1]*ks,0,1),np.clip(im[...,3]*ka,0,1)],-1)
def load(d):return np.stack([np.load(f).astype('f4') for f in sorted(glob.glob(f'F_{d}/f*.npy'))])
def fit(im,w,h):return np.asarray(Image.fromarray((np.clip(im,0,1)*255).astype('u1')).resize((w,h),Image.LANCZOS)).astype('f4')/255
def edge(im,m=.05):
    h,w=im.shape[:2];x=np.minimum(np.arange(w),np.arange(w)[::-1])/w;y=np.minimum(np.arange(h),np.arange(h)[::-1])/h;return im*np.clip(x/m,0,1)[None,:,None]*np.clip(y/m,0,1)[:,None,None]
def sheet(n,F,c,q=90):
    r=len(F)//c;h,w=F[0].shape[:2];O=np.concatenate([np.concatenate(F[i*c:(i+1)*c],1) for i in range(r)],0);Image.fromarray((np.clip(O,0,1)*255).astype('u1')).save(A+f'v_{n}.webp',quality=q,method=6);print(n,O.shape,c,r)
def loop(F,n,x):return [F[i] if i>=x else F[i]*(i/x)+F[i+n]*(1-i/x) for i in range(n)]
def crop(F,pad=.03):
    m=F.max(0).max(-1)>.03;ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];cx=F.shape[2]/2;hw=min(cx,max(cx-xs[0],xs[-1]-cx)*(1+pad));return F[:,max(0,ys[0]-4):min(F.shape[1],ys[-1]+5),int(cx-hw):int(cx+hw)]
W=sys.argv[1:]
if 'boom' in W:
    F=tone(load('boom')[:20],1.0,1.05,1.7);h=F.shape[1];m=F[:18].max(0).max(-1)>.03;ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];cx=(xs[0]+xs[-1])//2;cy=(ys[0]+ys[-1])//2;hw=max(xs[-1]-xs[0],ys[-1]-ys[0])//2+4;print('boom crop',cx,cy,hw,F.shape)
    P=np.pad(F,((0,0),(99,99),(99,99),(0,0)));F=P[:,99+cy-hw:99+cy+hw,99+cx-hw:99+cx+hw];sheet('boom',[edge(fit(f,224,224),.07) for f in F],5)
if 'fire' in W:
    F=crop(tone(load('fire'),1.0,1,1));print('fire',F.shape);sheet('fire',[edge(fit(f,144,256),.03) for f in loop(F,24,6)],8)
if 'dust' in W: # the box is only so wide, so later frames grow slowly and tear apart from the outside in
    R=tone(load('dust')[:14],0,1.15,1.7);F=[];h,w=112,256;yy,xx=np.mgrid[0:h,0:w];X=np.abs((xx+.5)/w*2-1);Y=1-(yy+.5)/h;ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
    for k in range(24):
        q=min(12.99,k*.42+max(0,k-3)*.13);i=int(q);f=R[i]*(1-q+i)+R[i+1]*(q-i);z=1.28-.24*min(1,k/6);f=fit(f,w,h);D=f[...,2];S=f[...,1]
        lo=np.asarray(Image.fromarray((np.clip(S/np.maximum(D,.05),0,1)*255).astype('u1')).resize((32,14),Image.BOX).resize((w,h),Image.BICUBIC)).astype('f4')/255;tx=S/np.maximum(D,.05)-lo # billow detail
        i2=np.random.default_rng(4);nz=np.asarray(Image.fromarray((i2.random((9,18))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255
        r=np.sqrt((X/.97)**2+(np.clip(Y-.05,0,1)/.93)**2)+(nz-.5)*.5+tx*.9;u=k/23;m=(1-ss(1.0-.62*u**1.4-.32,1.0-.45*u**1.4,r))*ss(0,.05,Y)*(1-ss(.86,.98,X))*(1-ss(.86,.98,Y));m*=1-u**2.2;F.append(np.stack([0*D,np.clip(S*m*(1+tx*1.2),0,1),D*m],-1))
    sheet('dust',F,6)
# wrap a filmed sheet of flame or mist round a spinning funnel. its own light and dark (each row evened out) is what tears the edge
def funnel(n,src,ch,w=200,h=256,smoke=False):
    F=load(src)[:13];F=np.concatenate([F,F[11:0:-1]]);N=24;F=F[...,ch];F=1-np.exp(-F*1.2) if not smoke else F
    H,L=F[0].shape;mg=int(L*.10);F=F[:,int(H*.12):int(H*.90),mg:L-mg];rm=F.mean((0,2),keepdims=True);sd=F.std((0,2),keepdims=True);F=np.clip(.5+(F-rm)/(sd*4+1e-4),0,1);H,L=F[0].shape;bl=L//5;G=[]
    for f in F:
        t=np.linspace(0,1,bl)[None,:];g=f[:,:L-bl].copy();g[:,:bl]=f[:,:bl]*t+f[:,L-bl:]*(1-t);v=H//6;t=np.linspace(0,1,v)[:,None];g2=g[:H-v].copy();g2[:v]=g[:v]*t+g[H-v:]*(1-t);G.append(g2)
    H,P=G[0].shape;yy,xx=np.mgrid[0:h,0:w];Y=1-(yy+.5)/h;X=(xx+.5)/w*2-1;out=[]
    def samp(u,v,j):
        g=G[j%N];u=(u%1)*P;v=(v%1)*H;a=u.astype(int)%P;c=v.astype(int)%H;fu=u%1;fv=v%1;a1=(a+1)%P;c1=(c+1)%H;return (g[c,a]*(1-fu)+g[c,a1]*fu)*(1-fv)+(g[c1,a]*(1-fu)+g[c1,a1]*fu)*fv
    ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
    for k in range(N):
        ph=k/N;tau=6.2832;wob=(.09*np.sin(Y*4.6-ph*tau)+.03*np.sin(Y*11-ph*tau*2))*Y;R=(.17+.66*Y**1.35)*(1+.07*np.sin(Y*13+ph*tau));q=(X-wob)/R
        def wall(sgn):
            a=np.arcsin(np.clip(q,-1,1))/tau;a=a if sgn>0 else .5-a;tw=Y*(1.7 if smoke else 1.25)
            A=samp(a+tw+ph,Y*(1 if smoke else 1.5)-ph,k);B=samp(a*2+tw*2.3+ph*2+.3,Y*(2 if smoke else 2.6)-ph*2,k+9);C=samp(a+tw*.6+ph+.6,Y*.8-ph,k+15);return A*.45+B*.3+C*.25
        f=wall(1);b=wall(-1);e=1-np.abs(q)+(f-.5)*(.5 if smoke else 1.1);rim=ss(-.05,.55,e) if smoke else ss(-.12,.42,e);top=1-ss(.62,1.0,Y+(f-.5)*.9);foot=ss(0,.05,Y);m=rim*top*foot
        m*=np.clip((1-np.abs(X))*9,0,1)*np.clip((1-Y)*16,0,1)
        if smoke:
            d=np.clip(.46+(f-.45)*1.15,.12,1)*m;d2=np.clip((b-.3)*1.5,0,1)*m*.45;D=(d+d2*(1-d))*(1-.25*Y);side=.62+.38*np.clip(-q*.7+.4,0,1);S=D*(.55+.60*ss(.30,.78,f))*side;out.append(np.stack([np.zeros_like(D),S,D*.82],-1))
        else:
            v=ss(.24,.86,f);v2=ss(.40,.95,b);heat=np.maximum(v*(.62+.42*rim*(1-Y*.55)),v2*.45)*m;sm=ss(.42,.8,b)*m*Y*.45*(1-np.clip(heat*2,0,1));out.append(np.stack([np.clip(heat*1.06,0,1),sm*.35,sm],-1))
    sheet(n,out,8)
if 'wall' in W:funnel('nado','wall',0)
if 'wals' in W:funnel('wals','wals',1,smoke=True)
def st(n,f,w,fade=True,q=90):
    im=Image.open(f).convert('RGBA');im=im.resize((w,int(im.height*w/im.width)),Image.LANCZOS)
    if fade:
        a=np.asarray(im).copy();h=a.shape[0];y=np.arange(h)/h;rng=np.random.default_rng(3);nz=np.interp(np.arange(a.shape[1]),np.linspace(0,a.shape[1],24),rng.random(24));m=np.clip((1-y[:,None]-.015-.035*nz[None])/.035,0,1);a[...,3]=(a[...,3]*m).astype('u1');im=Image.fromarray(a)
    im.save(A+f'v_{n}.webp',quality=q,method=6);print(n,im.size)
if 'solid' in W:
    for n,f,w in(('ice1','S_ice1_2',416),('ice2','S_ice1_5',416),('rock1','S_rock1_3',416),('rock2','S_rock1_2',416),('iceF','S_iceF_3',1024),('rockF','S_rockF_3',1024)):st(n,f+'.png',w)
    for n in('iceP','rockP'):st(n,f'S_{n}_1.png',640,False)
if 'art' in W:
    N=384;y,x=np.mgrid[-1:1:N*1j,-1:1:N*1j];r=np.hypot(x,y);t=np.arctan2(y,x);rng=np.random.default_rng(5)
    def nz(per,sc):
        g=rng.random((per,per));u=(t/6.2832+.5+.42/(r+.22))*per%per;v=np.clip(r*sc*per,0,per*40);a=u.astype(int);b=v.astype(int);f=u-a;e=v-b;f=f*f*(3-2*f);e=e*e*(3-2*e);G=lambda i,j:g[j%per,i%per];return (G(a,b)*(1-f)+G(a+1,b)*f)*(1-e)+(G(a,b+1)*(1-f)+G(a+1,b+1)*f)*e
    f=nz(9,1.6)*.45+nz(21,3)*.33+nz(47,6)*.22;disc=np.clip((r-.37)/.06,0,1)*np.clip((.99-r)/.5,0,1)**1.5;I=disc*np.clip((f-.34)*3.2,0,1.3);rim=np.exp(-((r-.385)*34)**2);core=np.clip((.40-r)*40,0,1)
    c=np.stack([I*.62+I**3*.6+rim*.9,I*.22+I**3*.6+rim*.78,I*1.0+I**3*.3+rim],-1);al=np.clip(np.maximum(core,I*.95)+rim,0,1);c=np.clip(c/np.maximum(al,.02)[...,None],0,1);Image.fromarray((np.dstack([c,al])*255).astype('u1')).save(A+'v_hole.webp',quality=86,method=6)
    g=(t+1.5)/3.0;th=.26*np.sin(np.clip(g,0,1)*3.1416)+.015;q=(r-(.95-th))/th;s1=np.interp(((q*9+rng.random())%9),range(10),[.3,1,.45,.9,.2,.8,.55,1,.35,.3]);a=np.clip(q*1.6,0,1)*np.clip((1-q)*14,0,1)*(g>0)*(g<1)*np.clip(g,0,1)**1.6*np.clip((1-g)*9,0,1)*(.35+.65*s1*np.clip(g*1.4,0,1));Image.fromarray((np.dstack([np.ones((N,N,3)),np.clip(a,0,1)])*255).astype('u1')).save(A+'v_slash.webp',quality=80,method=6);print('art')
