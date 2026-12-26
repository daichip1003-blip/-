import sys,json,cv2,numpy as np
from scipy import ndimage as nd
from PIL import Image
from parts import P
from shape import X as EXT,WH,OWN,SOFT
from patch import synth,rim,soft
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
BAR={('f','hoe'):((195,143),(490,254),((205,146),(236,158)),8),('M','ham'):((255,238),(500,303),((398,277),(442,289)),9)}
def grow0(m,r):return cv2.dilate(m.astype(np.uint8),np.ones((2*r+1,2*r+1),np.uint8))>0
def cut(c):
    im=np.array(Image.open(A+f'e_{c}.webp').convert('RGBA')).astype(np.float32);al=im[...,3]
    if c in WH:
        B_=WH[c] if isinstance(WH[c],list) else [WH[c]];bx=np.zeros((640,640),bool)
        for x0,y0,x1,y1 in B_:bx[y0:y1,x0:x1]=True
        w=im[...,:3].min(2)>(225 if c=='T' else 175);w&=bx;w=nd.binary_dilation(w&(al>30),iterations=3)
        if c=='T':im[w,:3]=(14,9,8);w[:]=False
        im[...,3]*=1-cv2.GaussianBlur(w.astype(np.float32),(0,0),.8);im[w&(im[...,3]<40),3]=0;al=im[...,3]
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
    for (c_,n_),(t_,ps) in OWN.items():
        if c_==c:own2[(own2==names.index(n_))&(poly(ps)>0)]=names.index(t_) if t_ in names else -1
    out=[];fr=[i for i,n in enumerate(names) if P[c][n][2]>0]
    ys,xs=np.mgrid[0:640,0:640]
    def grow(m,r):return cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))>0
    body=(own2==-1)&al2
    kids_={n:[k for k in names if P[c][k][0]==n] for n in['body']+names}
    glow=nd.binary_dilation(im[...,:3].max(2)>(150 if c not in'gMb' else 235),iterations=5)
    if c in'xCg':glow|=nd.binary_dilation((im[...,0]-im[...,2])>(45 if c!='g' else 30),iterations=3)
    deep=cv2.erode((al>200).astype(np.uint8),np.ones((9,9),np.uint8),borderValue=0)>0
    inner=cv2.erode(al2.astype(np.uint8),np.ones((7,7),np.uint8))>0
    def fill(m,over,n,bare=0):
        "its own pixels, and where neighbours hide it, its own pattern"
        q=im.copy()
        if bare:q[...,3]=al*m;return q
        oth=al2&~(own2==(names.index(n) if n in names else -1));E=EXT.get(c,{}).get(n);e=poly(E)>0 if E else np.zeros_like(m)
        if E and n!='body' and c!='u' and n!='br':e=cv2.GaussianBlur(e.astype(np.float32),(0,0),9)>.5
        if(c,n)==('x','body'):m=m&~(e&((al<235)|(grow(oth&(own2<=names.index('ar'))&(own2>=names.index('al')),8)&(ys>330))));h=e&al2&~m
        else:h=e&al2&~m
        # ragged edges of the cut become smooth, thin scraps go. the outline of the drawing itself stays
        full=(m|h).astype(np.uint8);k=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1));near=grow(oth,9)
        sm=cv2.morphologyEx(cv2.morphologyEx(full,cv2.MORPH_CLOSE,k(7)),cv2.MORPH_OPEN,k(4));sm=cv2.GaussianBlur(sm.astype(np.float32),(0,0),2.5)>.5
        full=np.where(near,sm,full>0)&al2;L,k_=nd.label(full,np.ones((3,3)))
        if c=='b' and n=='body':full&=(ys>445)|(((xs-335)/90)**2+((ys-430)/90)**2<1);L,k_=nd.label(full,np.ones((3,3)))
        if k_>1 and c!='S':sz=nd.sum(full,L,range(1,k_+1));full=np.isin(L,[i+1 for i in range(k_) if sz[i]>max(300,.12*sz.max())])
        h=full&~m;m0=m&full
        if h.any():
            src=m0&deep&~glow
            if src.sum()<900:src=m0&~glow
            if src.sum()<300:src=m0
            if(c,n) in SOFT:q[...,:3]=soft(im[...,:3],m0,h,(m0&deep&~glow) if c=='x' else (m0&deep&(im[...,:3].max(2)<60)),SOFT[(c,n)])
            else:q[...,:3]=synth(im[...,:3],m0,h,src)
            if (c,n) not in SOFT and(n=='body' or c=='u' or n=='br'):q[...,:3]=rim(q[...,:3],full,h&~nd.binary_dilation(m0,iterations=1)&((ys>400)|(c!='j')),al,m0,(190,100,45) if c=='x' else None)
        a=np.where(m0,al,255.)*full
        d=cv2.GaussianBlur(full.astype(np.float32),(0,0),1.);a=np.where(h,255*np.clip((d-.25)*2,0,1),a);return np.dstack([q[...,:3],a])
    res={}
    front=np.isin(own2,fr)
    if c!='u':res['body']=fill(body,front,'body')
    if c=='T':  # the wheels turn on their own; what is behind them stays
        for n,(cx,cy,rx,ry) in{'w1':(212,478,76,102),'w2':(412,504,46,66)}.items():
            e=((xs-cx)/rx)**2+((ys-cy)/ry)**2;q=im.copy();q[...,3]=al*np.clip((1-e)*rx/2,0,1);res[n]=q;P[c][n]=('body',(cx,cy),5,[],0)
            b=res['body'];d=e<.93;b[...,:3]=np.where(d[...,None],b[...,:3]*.0+np.array([14,9,8]),b[...,:3]);b[...,3]=np.where(d,np.maximum(b[...,3],255),b[...,3])
    if c=='N':
        e=poly(EXT[c]['back'])>0;h=e&al2&~body;q=im.copy();q[...,:3]=synth(im[...,:3],body,h,body&deep&~glow)*.8;q[...,3]=255*cv2.GaussianBlur((e&al2).astype(np.float32),(0,0),1.2);res['back']=q;P[c]['back']=('body',(320,490),-2,[],0)
    for i,n in enumerate(names):
        par,pv,z,_,r=P[c][n];m=(own2==i)&al2;disc=((xs-pv[0])**2+(ys-pv[1])**2<r*r)&al2
        over=np.zeros_like(m)
        for j,k in enumerate(names):
            if j!=i and P[c][k][2]>z:over|=own2==j
        if z<0 and EXT.get(c,{}).get(n) and(c,n)!=('Y','ar'):m2=m
        elif c!='u' and(c,n) not in BAR:m2=m|(disc&(grow(m,r)))
        else:m2=m
        if z<0 and(c,n) not in BAR and not EXT.get(c,{}).get(n):m2=m2|(grow(m,12)&(own2!=i)&al2&(((xs-pv[0])**2+(ys-pv[1])**2)<(r+16)**2))
        q=fill(m2,over,n,bare=(c,n) in BAR)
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
