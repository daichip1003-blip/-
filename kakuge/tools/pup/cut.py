import sys,json,cv2,numpy as np
from scipy import ndimage as nd
from PIL import Image
from parts import P
A='/home/user/-/kakuge/assets/'
def poly(ps):
    m=np.zeros((640,640),np.uint8)
    for p in ps:cv2.fillPoly(m,[np.array(p,np.int32)],1)
    return m
def bar(im,al,a,b,src,w):
    "draw the hidden piece of a handle from a to b, with the wood of src=(p,q)"
    a,b,p,q=[np.array(v,float) for v in(a,b,*src)];L=np.hypot(*(b-a));l=np.hypot(*(q-p));u=(b-a)/L;v=(q-p)/l;n=np.array([-u[1],u[0]]);m=np.array([-v[1],v[0]]);out=np.zeros((640,640,4),np.float32);ys,xs=np.mgrid[0:640,0:640].astype(np.float32);dx,dy=xs-a[0],ys-a[1];s=dx*u[0]+dy*u[1];t=dx*n[0]+dy*n[1];ss=np.abs((s%(2*l))-l);mx=(p[0]+ss*v[0]+t*m[0]).astype(np.float32);my=(p[1]+ss*v[1]+t*m[1]).astype(np.float32);o=cv2.remap(im,mx,my,cv2.INTER_LINEAR);o[...,3]=o[...,3]*((s>=0)&(s<=L)&(np.abs(t)<=w));return o
from math import cos,sin
# where the trunk really goes on behind an arm, for those whose outline cannot be guessed from what is left
_el=lambda x,y,a,b:[(x+a*cos(t/40*6.2832),y+b*sin(t/40*6.2832)) for t in range(40)]
FILL={'S':[[(235,480),(250,400),(290,320),(400,320),(415,420),(395,490),(330,545),(270,530)]],'b':[[(190,470),(200,372),(300,330),(480,390),(500,470),(400,505),(250,500)]],
 'x':[_el(318,403,130,136)],'g':[[(238,240),(238,300),(262,440),(330,470),(430,440),(445,300)]],'C':[[(320,290),(440,290),(468,420),(430,440),(330,410)]],
 'v':[[(455,300),(492,285),(512,330),(520,430),(470,440)],[(230,370),(400,395),(450,440),(255,440),(170,425),(150,395)]]}
BAR={('f','hoe'):((195,143),(490,254),((205,146),(262,168)),11),('M','ham'):((255,238),(500,303),((398,277),(442,289)),11)}
def grow0(m,r):return cv2.dilate(m.astype(np.uint8),np.ones((2*r+1,2*r+1),np.uint8))>0
def cut(c):
    im=np.array(Image.open(A+f'e_{c}.webp').convert('RGBA')).astype(np.float32);al=im[...,3]
    # colour runs on under the soft edge, so no light line is left where a piece is turned
    solid=(al>235).astype(np.uint8);own=np.full((640,640),-1,int);names=list(P[c]);M=[]
    for i,n in enumerate(names):
        m=poly(P[c][n][3]);own[(own<0)&(m>0)]=i
    # let the borders settle on the edges of the picture
    g=cv2.bilateralFilter(im[...,:3].astype(np.uint8),7,40,7);mk=np.zeros((640,640),np.int32);al2=al>10
    for i in range(-1,len(names)):
        z=(own==i).astype(np.uint8);z=cv2.erode(z,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)),borderValue=1);mk[(z>0)]=i+2
    mk[~al2]=0;bgm=cv2.erode((~al2).astype(np.uint8),np.ones((3,3)));mk[bgm>0]=len(names)+5;cv2.watershed(g,mk);
    lab=mk.copy();bad=(lab<1)|(lab==len(names)+5)
    lab[bad]=own[bad]+2;own2=lab-2
    # crumbs go to the neighbour they touch most
    for _ in range(3):
        for i in range(-1,len(names)):
            z=(own2==i)&al2;L,n=nd.label(z,np.ones((3,3)))
            if n<2:continue
            sz=nd.sum(z,L,range(1,n+1));big=sz.max()
            for k in range(n):
                if sz[k]==big or sz[k]>1400:continue
                q=L==k+1;r=grow0(q,4)&~q&al2;v=own2[r];v=v[v!=i]
                if len(v):own2[q]=np.bincount(v+1).argmax()-1
                elif sz[k]<60:al2[q]=False;im[q,3]=0;al[q]=0
    out=[];fr=[i for i,n in enumerate(names) if P[c][n][2]>0]
    ys,xs=np.mgrid[0:640,0:640]
    def grow(m,r):return cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))>0
    body=(own2==-1)&al2
    kids_={n:[k for k in names if P[c][k][0]==n] for n in['body']+names}
    def fill(m,over,fp=None,bare=0):
        "own pixels + what the pieces lying in front of it hide"
        q=im.copy();hide=over&al2
        near=cv2.morphologyEx((m|0).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(151,151)))>0
        h=hide&(near|grow(m,16))&~m
        if fp is not None:h=hide&fp&~m
        elif bare:h=h&False
        if h.any():
            bbox=np.where(h);src=im[...,:3].astype(np.uint8).copy();src[~m]=0;hh=(h|(grow(h,3)&~m)).astype(np.uint8)
            # only from its own material
            if c=='g' and fp is not None:
                mir=im[:,np.clip(686-np.arange(640),0,639)];ok=(mir[...,3]>240)&(body[:,np.clip(686-np.arange(640),0,639)]);src=np.where((h&ok)[...,None],mir[...,:3],src).astype(np.uint8);m_=m|(h&ok)
            else:m_=m
            dst=src.copy();k=cv2.inpaint(np.where(m_[...,None],src,0).astype(np.uint8),((~m_)&grow(h,4)).astype(np.uint8),9,cv2.INPAINT_TELEA);q[...,:3]=np.where((h&~m)[...,None],k*(.9 if c=='g' else .82),q[...,:3])
        a=al*(m|h);return np.dstack([q[...,:3],a])
    res={}
    front=np.isin(own2,fr)
    if c!='u':res['body']=fill(body,front,poly(FILL[c])>0 if c in FILL else None)
    if c=='T':  # the wheels turn on their own; what is behind them stays
        for n,(cx,cy,rx,ry) in{'w1':(212,478,76,102),'w2':(412,504,46,66)}.items():
            e=((xs-cx)/rx)**2+((ys-cy)/ry)**2;q=im.copy();q[...,3]=al*np.clip((1-e)*rx/2,0,1);res[n]=q;P[c][n]=('body',(cx,cy),5,[],0)
            b=res['body'];d=e<.93;b[...,:3]=np.where(d[...,None],b[...,:3]*.0+np.array([14,9,8]),b[...,:3])
    for i,n in enumerate(names):
        par,pv,z,_,r=P[c][n];m=(own2==i)&al2;disc=((xs-pv[0])**2+(ys-pv[1])**2<r*r)&al2
        over=np.zeros_like(m)
        for j,k in enumerate(names):
            if j!=i and P[c][k][2]>z:over|=own2==j
        if c!='u' and(c,n) not in BAR:m2=m|(disc&(grow(m,r)))
        else:m2=m
        if z<0 and(c,n) not in BAR:m2=m2|(grow(m,12)&(own2!=i)&al2&(((xs-pv[0])**2+(ys-pv[1])**2)<(r+16)**2))
        q=fill(m2,over&grow(m,14),bare=(c,n) in BAR) if c!='u' else fill(m2,over&False)
        if z>0 and r>0:  # soft rim of the round shoulder, so it melts into the body
            d=np.hypot(xs-pv[0],ys-pv[1]);ex=m2&~m;q[...,3]=np.where(ex,q[...,3]*np.clip((r-d)/7,0,1),q[...,3])
        if(c,n)in BAR:
            a,b,s,w=BAR[(c,n)];o=bar(im,al,a,b,s,w);t=(m).astype(np.float32);q0=q[...,3:]/255;q[...,:3]=q[...,:3]*q0+o[...,:3]*(1-q0);q[...,3]=np.maximum(q[...,3],o[...,3])
        res[n]=q
    # edges: a hair softer, colour spread outwards
    R={}
    for n,q in res.items():
        a=q[...,3];a=cv2.GaussianBlur(np.minimum(a,cv2.erode(a,np.ones((2,2)))*1.0+a*.0) if False else a,(0,0),.6);core=(q[...,3]>200).astype(np.uint8);d,lb=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);pts=np.argwhere(core>0)
        mp=np.zeros((lb.max()+1,2),int);mp[lb[core>0]]=pts;rgb=q[...,:3].copy();o=(core==0)&(a>0);rgb[o]=q[...,:3][tuple(mp[lb[o]].T)] if n!='body' else np.where((al[o]<200)[...,None],q[...,:3][o],q[...,:3][tuple(mp[lb[o]].T)])
        L,k=nd.label(a>4,np.ones((3,3)));i=names.index(n) if n in names else -1;own_=(own2==i)&al2
        if k>1 and not(c=='T' and n in('w1','w2')):
            sz=nd.sum(own_,L,range(1,k+1));
            for t in range(k):
                if sz[t]<160:a=np.where(L==t+1,0,a)
        R[n]=np.dstack([np.clip(rgb,0,255),np.where(a<4,0,a)]).astype(np.uint8)
    return R
if __name__=='__main__':
    for c in sys.argv[1:]:
        R=cut(c);n=len(R);W=320;o=Image.new('RGB',(W*min(5,n),W*((n+4)//5)),(110,120,140))
        for i,(k,q) in enumerate(R.items()):
            t=Image.fromarray(q);b=t.resize((W,W));o.paste(b,(i%5*W,i//5*W),b)
        o.save(f'cut_{c}.jpg',quality=85);print(c,list(R))
