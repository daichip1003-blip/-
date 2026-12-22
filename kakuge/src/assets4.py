# art -> sprites for the four later fighters. usage: assets4.py <art dir> <id>...  (writes assets/<id>.json next to the images)
import numpy as np,json,sys,os
from PIL import Image
from scipy import ndimage as nd
D=sys.argv[1]+'/';OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')+'/'
#      art name, bake letter, scale, per sheet correction, centre shifts
C={'m':('meguru','m',.485,(1,1.03,1.05,1.05),{'13':-46,'23':0}),'a':('taisei','t',.575,(1,1.05,1.06,1.07),{'13':-30}),'i':('seiji','s',.55,(1,1.08,1.09,1.02),{'13':-30}),'e':('keito','e',.53,(1,1.18,1.14,1.04),{'13':-44})}
NX,NY=10,14
for n in sys.argv[2:]:
    nm,b,sc,M,DX=C[n];J={}
    def out(name,im,ax):
        a=np.asarray(im);al=a[...,3]/255.;ys,xs=np.nonzero(al>.03);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        im=im.crop((x0,y0,x1,y1));a=np.asarray(im).copy();al=a[...,3]/255.;h,w=al.shape
        i=nd.distance_transform_edt(al<.5,return_distances=False,return_indices=True);a[...,:3]=np.where((al>.95)[...,None],a[...,:3],a[...,:3][i[0],i[1]])
        wk=name[1]=='w';Image.fromarray(a).save(f'{OUT}{name}.webp',quality=74 if wk else 85,method=6,alpha_quality=80 if wk else 90)
        c=0
        if n=='i' and not wk and name[1:]!='33':# scarf ends and coat tails move
            H=np.asarray(Image.fromarray(a[...,:3]).convert('HSV')).astype(float);yy,xx=np.mgrid[:h,:w]
            sf=((H[...,0]>130)&(H[...,0]<155)&(H[...,2]>120)&(al>.5))*np.clip((yy/h-.18)/.2,0,1);ct=((H[...,0]>150)&(H[...,0]<172)&(H[...,1]>70)&(al>.5))*np.clip((yy/h-.42)/.25,0,1)
            W=nd.gaussian_filter(sf*.8+ct*.55,w*.03);c=[round(float(W[min(h-1,int(h*j/NY)),min(w-1,int(w*q/NX))]),2) for j in range(NY+1) for q in range(NX+1)]
        J[name]=dict(w=w,h=h,ax=round(float(ax-x0),1),c=c)
        if wk:J[name]['by']=0
    for q in range(16):
        p=f'{q//4}{q%4}'
        if p in('01','02'):continue
        im=Image.open(f'{D}cut5/{nm}{p}.png').convert('RGBA');s=sc*M[q//4];im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
        al=np.asarray(im)[...,3]/255.;h,w=al.shape
        r=al[int(h*.44):int(h*.6)] if p not in('22','31') else al[int(h*.5):int(h*.65)]
        if p=='13':r=al[int(h*.55):int(h*.68),:int(w*.6)]
        out(n+p,im,(w/2 if p=='33' else (r.sum(0)*np.arange(r.shape[1])).sum()/r.sum())+DX.get(p,0))
    for i in range(40):out(f'{n}w{i:02d}',Image.open(f'{D}bk/{b}w{i:02d}.png').convert('RGBA'),750)
    im=Image.open(f'{D}cut5/{nm}10.png').convert('RGBA');a=np.asarray(im)[...,3]>128;xs=np.nonzero(a[20:90].any(0))[0];cx=int(xs.mean());W=int(300);Image.fromarray(np.asarray(im.crop((cx-W,0,cx+W,640)))).save(f'{OUT}b{n}.webp',quality=86,method=6)
    J['_s']=json.load(open(f'{D}bk/s_{b}.json'))[b];json.dump(J,open(f'{OUT}{n}.json','w'),separators=(',',':'))
