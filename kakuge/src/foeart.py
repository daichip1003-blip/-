"""the six shadows that have a picture for every pose -> assets/<id>NN.webp, foe.json (sizes), foerig.json (joints, outlines)
usage: python3 foeart.py <dir with c/<id>_<pose>.png, lm_<id>.json, bb.json>"""
import json,sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
from concurrent.futures import ProcessPoolExecutor as Pool
D=sys.argv[1]+'/';A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')+'/'
RP,NR,NX,NY=1.0,40,10,14
HT=dict(z=535,d=665,t=560,s=610,l=750,w=530)          # how tall the standing picture is in the world, horns and hats included
P=dict(st='00',gd='03',cr='20',ju='21',ru='11',p0='10',p1='12',p2='14',k0='23',k1='13',o0='30',o1='34',pw='31',hu='32',la='35',dn='33')
W=dict(z=('wA','wS','wM','wB','wT'),t=('wA','wS','wM','wB','wT'),w=('wA','wS','wM','wB','wT'),l=('wA','wS','wM','wB','wT'),d=('wA','wS','wM','wT'),s=('ps','wM','wT'))
IX=[11,13,15,12,14,16,23,25,27,24,26,28]
def go(c):
    L=json.load(open(D+f'lm_{c}.json'));st=Image.open(D+f'c/{c}_st.png');sc=HT[c]/st.height;M={};J={};E={}
    for k,n in [*P.items(),*((w,f'4{i}') for i,w in enumerate(W[c]))]:
        im=Image.open(D+f'c/{c}_{k}.png').convert('RGBA');l=L[c+'_'+k];p=np.array(l['p'])[:,:2]*[im.width/l['w'],im.height/l['h']]*sc
        im=im.resize((round(im.width*sc*RP),round(im.height*sc*RP)),Image.LANCZOS);a=np.asarray(im).copy();al=a[...,3];h,w=al.shape
        i=nd.distance_transform_edt(al<128,return_distances=False,return_indices=True);a[...,:3]=np.where((al>242)[...,None],a[...,:3],a[...,:3][i[0],i[1]])
        Image.fromarray(a).save(A+c+n+'.webp',quality=84,method=6,alpha_quality=90)
        hip=(p[23]+p[24])/2;fx=(p[27]+p[28])/2
        ax=w/RP/2 if k=='dn' else hip[0]*.6+fx[0]*.4 if k not in('k1','ju','la','k0','ru') else hip[0]
        nk=(p[11]+p[12])/2;hd=(p[7]+p[8])/2;hd=nk+(hd-nk)*1.35;H=h/RP
        if k=='dn':H=h/RP
        J[c+n]=[int(round(v)) for q in(hd,nk,*(p[i] for i in IX)) for v in(q[0]-ax,H-q[1])]
        o=al>110;R=[];B=[]
        if k not in('p1','p2','o1','k1','pw','dn'):     # thin things that stick out (spear, daggers, scarf, spikes) are no target
            z=int(h*.022);g_=np.hypot(*np.mgrid[-z:z+1,-z:z+1])<=z;q_=Image.fromarray(o).resize((w//3,h//3));y_=np.asarray(q_);z3=max(2,int(h*.026/3*1.2));gg=np.hypot(*np.mgrid[-z3:z3+1,-z3:z3+1])<=z3;y_=nd.binary_opening(np.pad(y_,z3+2),gg)[z3+2:-z3-2,z3+2:-z3-2];o=o&np.asarray(Image.fromarray(y_).resize((w,h)))
        for r in range(NR):
            q=np.where(o[int(h*(1-(r+1)/NR)):max(int(h*(1-(r+1)/NR))+1,int(h*(1-r/NR)))].any(0))[0];R.append(round((q[-1]+1)/RP-ax) if len(q) else -999);B.append(round(q[0]/RP-ax) if len(q) else 999)
        E[c+n]=[R,B]
        rr=(a[...,0]>215)&(a[...,1]<120)&(al>200);yy,xx=np.mgrid[:h,:w]/RP;hx,hy=J[c+n][0]+ax,H-J[c+n][1];rr&=np.hypot(xx-hx,yy-hy)<H*(.16 if k!='dn' else .6);ys,xs=np.nonzero(rr);eye=[round(float(xs.mean()/RP-ax)),round(float(H-ys.mean()/RP))] if len(xs)>3 else [J[c+n][0]+20,J[c+n][1]]
        # what flies behind: scarf, hair, cape, coat tails
        cl=0
        if c in 'zwsl' and k!='dn':
            y,x=np.mgrid[:h,:w]/RP;u=y/H;X=x-(nk[0]);far=np.clip(-X/(H*.26)-.42,0,1)
            Wt=far*(u<.42) if c in 'zw' else np.clip((-(x-hip[0])/(H*.2)-.3),0,1)*np.clip((u-.6)/.2,0,1)
            if c=='z':Wt=Wt*(a[...,0].astype(float)>a[...,1]*1.25+4)
            if c=='w':Wt=Wt*(u<.36)
            Wt=nd.gaussian_filter(Wt*o,w*.025);cl=[round(float(Wt[min(h-1,int(h*j/NY)),min(w-1,int(w*q/NX))])*.45,2) for j in range(NY+1) for q in range(NX+1)]
            if max(cl)<.04:cl=0
        M[c+n]=dict(w=round(w/RP,1),h=round(H,1),ax=round(float(ax),1),c=cl,e=eye)
    g=lambda k,i:np.array(L[c+'_'+k]['p'])[i,0]*sc
    sp=lambda k:abs(g(k,27)-g(k,28));st=2*sp('wA')*.95 if c in 'ztwl' else sp('ps' if c=='s' else 'wA')-sp('wT')+30
    return c,M,J,E,round(float(st))
if __name__=='__main__':
    F={'_s':{}};R={'j':{},'e':{}}
    with Pool(4) as p:
        for c,M,J,E,s in p.map(go,'zdtslw'):F.update(M);F['_s'][c]=s;R['j'].update(J);R['e'].update(E)
    json.dump(F,open(A+'foe.json','w'),separators=(',',':'));json.dump(R,open(A+'foerig.json','w'),separators=(',',':'));print(F['_s'],len(F))
