"""art -> game pictures for every fighter.
usage: python3 assets.py <art dir> [ids]   writes assets/<id>NN.webp (poses), <id>wNN.webp (walk), b<id>.webp (bust), <id>.json
pictures are drawn larger than the world size (RP, RW); the sizes in the json stay in world units"""
import numpy as np,json,sys,os
from PIL import Image
from scipy import ndimage as nd
D=sys.argv[1]+'/';OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')+'/';RP,RW=1.5,1.35
#      art name, bake letter, scale, per sheet correction, centre shifts
C={'k':('kousei','k',.53,(1,1.13,1.11,1.06),{'13':-38,'22':10}),'n':('nasu2','n',.56,(1,1.03,1.06,1.12),{'13':-10}),
'm':('meguru','m',.485,(1,1.03,1.05,1.05),{'13':-46}),'a':('taisei','t',.575,(1,1.05,1.06,1.07),{'13':-30}),'i':('seiji','s',.55,(1,1.08,1.09,1.02),{'13':-30}),'e':('keito','e',.53,(1,1.18,1.14,1.04),{'13':-44}),
'o':('kou','o',.555,(1,1.17,1.05,1.07),{'13':-30}),'r':('mirai','r',.545,(1,1.16,1.06,1.07),{'13':-34}),'p':('tappy','p',.53,(1,1.18,1.08,1.14),{'13':-40}),'y':('hide','y',.56,(1,1.16,1.06,1.05),{'13':-34})}
NX,NY=10,14
def hsv(a):return np.asarray(Image.fromarray(a[...,:3]).convert('HSV')).astype(float)
def cloth(n,p,a,ax):
    """how much each mesh point sways (capes, coats, scarves, hair)"""
    if p=='33':return 0
    al=a[...,3]/255.;h,w=al.shape;H=hsv(a);yy,xx=np.mgrid[:h,:w];o=al>.5;up=lambda s,d:np.clip((yy/h-s)/d,0,1);hue=lambda lo,hi:(H[...,0]>lo)&(H[...,0]<hi)
    if n=='n':W=(hue(178,235)&(H[...,1]>50)&o)*up(.3,.35)*(1-up(.74,.08)*(np.abs(xx-ax)<w*.38))
    elif n=='k':W=((hue(-1,16)|hue(245,256))&(H[...,1]>165)&(H[...,2]>120)&o&((yy<h*.33)&(yy>h*.05) if p in('22','31') else yy<h*.17))*.35*np.clip(1-yy/(h*.17),0,1)
    elif n=='i':W=(hue(130,155)&(H[...,2]>120)&o)*up(.18,.2)*.8+(hue(150,172)&(H[...,1]>70)&o)*up(.42,.25)*.55
    elif n=='r':W=(hue(180,215)&(H[...,1]>70)&o)*up(.44,.25)*.65
    elif n=='y':W=o*up(.48,.2)*(1-up(.80,.04))*np.clip((np.abs(xx-ax)/w-.13)/.12,0,1)*.6
    elif n=='o':W=(hue(140,172)&(H[...,1]>60)&o)*up(.6,.2)*(1-up(.88,.04))*.35
    else:return 0
    W=nd.gaussian_filter(W.astype(float),w*.03);c=[round(float(W[min(h-1,int(h*j/NY)),min(w-1,int(w*q/NX))]),2) for j in range(NY+1) for q in range(NX+1)]
    return c if max(c)>.04 else 0
def normal(name,a):
    al=a[...,3]/255.;s=4;h,w=al.shape;sm=lambda q:np.asarray(Image.fromarray(q.astype(np.float32)).resize((max(8,w//s),max(8,h//s)),Image.BOX))
    m=sm(al);L=sm((a[...,:3]@np.array([.3,.59,.11]))/255*al)
    d=np.sqrt(np.minimum(nd.distance_transform_edt(m>.5),28));z=nd.gaussian_filter(d,1.6)*1.3+nd.gaussian_filter(L,1.)*7+nd.gaussian_filter(L,3)*9
    gy,gx=np.gradient(z);N=np.dstack([-gx,-gy,np.full(z.shape,.55)]);N/=np.linalg.norm(N,axis=2,keepdims=True)
    Image.fromarray(((N*.5+.5)*255).astype('uint8')).save(f'{OUT}{name}_n.webp',quality=82,method=6)
def run(n):
    nm,b,sc,M,DX=C[n];J={}
    def out(name,im,ax,R,ql,qa):
        a=np.asarray(im);al=a[...,3]/255.;ys,xs=np.nonzero(al>.03);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        a=a[y0:y1,x0:x1].copy();al=a[...,3]/255.;h,w=al.shape;ax-=x0
        i=nd.distance_transform_edt(al<.5,return_distances=False,return_indices=True);a[...,:3]=np.where((al>.95)[...,None],a[...,:3],a[...,:3][i[0],i[1]])
        Image.fromarray(a).save(f'{OUT}{name}.webp',quality=ql,method=6,alpha_quality=qa);wk=name[1]=='w'
        J[name]=dict(w=round(w/R,1),h=round(h/R,1),ax=round(float(ax/R),1),c=0 if wk else cloth(n,name[1:],a,ax))
        if wk:J[name]['by']=0
        if n=='n':normal(name,a)
    for q in range(16):
        p=f'{q//4}{q%4}'
        if p in('01','02'):continue
        im=Image.open(f'{D}cut5/{nm}{p}.png').convert('RGBA');s=sc*M[q//4]*RP;im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
        al=np.asarray(im)[...,3]/255.;h,w=al.shape;top=0
        if n=='o' and p in('11','22'):top=int(h*(.21 if p=='11' else .23))      # the raised sword does not count as body height
        if n=='o':al=nd.grey_opening(al,int(22*RP))
        u=lambda t:top+int((h-top)*t)
        r=(u(.44),u(.6)) if p not in('22','31') else (u(.5),u(.65))
        if p=='13':r=(u(.55),u(.68));al=al[:,:int(w*.6)]
        k=al
        if n=='n' and p!='00':H=hsv(np.asarray(im))[:,:al.shape[1]];k=al*~((H[...,0]>178)&(H[...,0]<235)&(H[...,1]>50))  # the cape drags the centre back
        k=k[r[0]:r[1]];ax=w/2 if p=='33' else (k.sum(0)*np.arange(k.shape[1])).sum()/k.sum()
        out(n+p,im,ax+DX.get(p,0)*RP,RP,88,92)
    for i in range(40):out(f'{n}w{i:02d}',Image.open(f'{D}bk6/{b}w{i:02d}.png').convert('RGBA'),1000,RW,78,85)
    if n=='n':bu=Image.open(D+'cut5/nasu200.png').convert('RGBA').crop((0,0,515,600));Image.open(D+'cut5/nasu212.png').convert('RGBA').crop((0,0,703,600)).save(OUT+'bg_n.webp',quality=90,method=6)
    elif n=='k':bu=Image.open(D+'cut5/kousei30.png').convert('RGBA').crop((60,0,662,640))
    else:
        im=Image.open(f'{D}cut5/{nm}{"00" if n in "ory" else "10"}.png').convert('RGBA');t=im.width if n!='o' else 400;a=np.asarray(im)[:,:t,3]>128;xs=np.nonzero(a[20:90].any(0))[0];cx=int(xs.mean());bu=im.crop((cx-300,0,cx+300,640))
    bu.save(f'{OUT}b{n}.webp',quality=90,method=6)
    J['_s']=json.load(open(f'{D}bk6/s_{b}.json'))[b]/RW;json.dump(J,open(f'{OUT}{n}.json','w'),separators=(',',':'));return n,{k:(v['w'],v['h'],v['ax']) for k,v in J.items() if k[1:] in('00','10','11','13','30')},round(J['_s'])
if __name__=='__main__':
    from multiprocessing import Pool
    with Pool(4) as p:
        for r in p.imap_unordered(run,sys.argv[2:] or list(C)):print(*r)
    J=dict(_=dict(NX=NX,NY=NY,WN=40));json.dump(J,open(OUT+'sprites.json','w'),separators=(',',':'))
    bg=Image.open(D+'../mh/w/bg.png').convert('RGB');print('stage',bg.size);bg.save(OUT+'stage.webp',quality=93,method=6)
