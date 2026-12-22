# art -> game sprites (webp), cloth weights, normal maps for the gold mode
import numpy as np,json,sys,os
from PIL import Image
from scipy import ndimage as nd
D=sys.argv[1]+'/';OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')+'/'
SC={'k':.53,'n':.56}
M={'k':{'0':1,'1':1.13,'2':1.11,'3':1.06},'n':{'0':1,'1':1.03,'2':1.06,'3':1.12}}
NX,NY=10,14;J={}
def hsv(a):return np.asarray(Image.fromarray(a[...,:3]).convert('HSV')).astype(float)
def out(name,im,ax,n):
    a=np.asarray(im);al=a[...,3]/255.;ys,xs=np.nonzero(al>.03);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    im=im.crop((x0,y0,x1,y1));a=np.asarray(im).copy();al=a[...,3]/255.;h,w=al.shape
    # bleed colours outward so filtering has no fringe
    i=nd.distance_transform_edt(al<.5,return_distances=False,return_indices=True);rgb=a[...,:3][i[0],i[1]];a[...,:3]=np.where((al>.95)[...,None],a[...,:3],rgb)
    Image.fromarray(a).save(f'{OUT}{name}.webp',quality=86,method=6,alpha_quality=90)
    H=hsv(a);yy,xx=np.mgrid[:h,:w]
    if n=='n':W=((H[...,0]>178)&(H[...,0]<235)&(H[...,1]>50)&(al>.5)).astype(float)*np.clip((yy/h-.3)/.35,0,1)*(1-np.clip((yy/h-.74)/.08,0,1)*(np.abs(xx-ax+x0)<w*.38))
    else:W=(((H[...,0]<16)|(H[...,0]>245))&(H[...,1]>165)&(H[...,2]>120)&(al>.5)&(yy<h*.17 if name not in('k22','k31') else (yy<h*.33)&(yy>h*.05))).astype(float)*.35*np.clip(1-yy/(h*.17),.0,1)
    if name[1:]=='33':W*=0
    W=nd.gaussian_filter(W,w*.03);c=[round(float(W[min(h-1,int(h*j/NY)),min(w-1,int(w*q/NX))]),2) for j in range(NY+1) for q in range(NX+1)]
    J[name]=dict(w=w,h=h,ax=round(float(ax-x0),1),c=c)
    return a
def normal(name,a):
    al=a[...,3]/255.;s=3;h,w=al.shape;sm=lambda q:np.asarray(Image.fromarray(q.astype(np.float32)).resize((max(8,w//s),max(8,h//s)),Image.BOX))
    m=sm(al);L=sm((a[...,:3]@np.array([.3,.59,.11]))/255*al)
    d=np.sqrt(np.minimum(nd.distance_transform_edt(m>.5),28));z=nd.gaussian_filter(d,1.6)*1.3+nd.gaussian_filter(L,1.)*7+nd.gaussian_filter(L,3)*9
    gy,gx=np.gradient(z);N=np.dstack([-gx,-gy,np.full(z.shape,.55)]);N/=np.linalg.norm(N,axis=2,keepdims=True)
    Image.fromarray(((N*.5+.5)*255).astype('uint8')).save(f'{OUT}{name}_n.webp',quality=82,method=6)
DX={'k13':-38,'k22':10,'k30':0,'n13':-10,'n12':0,'k33':0}
for n,src in(('k',D+'cut5/kousei%s.png'),('n',D+'out3/nasubi_%s.png')):
    for q in range(16):
        p=f'{q//4}{q%4}'
        if p in('01','02'):continue
        im=Image.open(src%p).convert('RGBA');s=SC[n]*M[n][p[0]];im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
        al=np.asarray(im)[...,3]/255.;h,w=al.shape
        if p=='33':ax=w/2
        else:
            r=al[int(h*.44):int(h*.6)] if p not in('22','31') else al[int(h*.5):int(h*.65)]
            if p=='13':r=al[int(h*.55):int(h*.68),:int(w*.6)]
            ax=(r.sum(0)*np.arange(r.shape[1])).sum()/r.sum()
            if n=='n' and p!='00':# cape drags the centroid back: use non-purple pixels
                H=hsv(np.asarray(im));np_=~((H[...,0]>178)&(H[...,0]<235)&(H[...,1]>50));k=(al*np_)[int(h*.44):int(h*.62)];ax=(k.sum(0)*np.arange(w)).sum()/k.sum()
        ax+=DX.get(n+p,0)
        a=out(n+p,im,ax,n)
        if n=='n':normal(n+p,a)
    for i in range(40):
        im=Image.open(f'{D}bk/{n}w{i:02d}.png').convert('RGBA');a=out(f'{n}w{i:02d}',im,750,n);J[f'{n}w{i:02d}']['c']=0;J[f'{n}w{i:02d}']['by']=0
        if n=='n':normal(f'{n}w{i:02d}',a)
S=json.load(open(D+'bk/s.json'));J['_']=dict(NX=NX,NY=NY,WN=40,stride=S)
for nm,f,b in(('bk',D+'cut5/kousei30.png',(60,0,662,640)),('bn',D+'out3/nasubi_00.png',(0,0,515,600)),('bg_n',D+'out3/nasubi_12.png',(0,0,709,600))):
    Image.open(f).convert('RGBA').crop(b).save(f'{OUT}{nm}.webp',quality=86,method=6)
bg=Image.open(D+'../mh/w/bg.png').convert('RGB');bg.save(OUT+'stage.webp',quality=84,method=6)
json.dump(J,open(OUT+'sprites.json','w'),separators=(',',':'))
