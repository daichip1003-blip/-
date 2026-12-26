import sys,json,cv2,numpy as np
from PIL import Image
from math import sin,cos,pi,radians,atan2
from parts import P
import cut,pose
A='/home/user/-/kakuge/assets/';W=1500;OX,OY=430,600;NR=40
AXIS={('f','hoe'):((195,143),(490,254))}
def rot(a,px,py,dx=0,dy=0):
    c,s=cos(radians(a)),sin(radians(a));return np.array([[c,-s,px-c*px+s*py+dx],[s,c,py-s*px-c*py+dy],[0,0,1]],float)
def flip(a,b):
    t=atan2(b[1]-a[1],b[0]-a[0]);c,s=cos(2*t),sin(2*t);return np.array([[c,s,a[0]-c*a[0]-s*a[1]],[s,-c,a[1]-s*a[0]+c*a[1]],[0,0,1]],float)
def tup(v):return v if isinstance(v,tuple) else (v,0,0)
def build(c,R,q,S):
    "S = pixels of the picture per pixel of the drawing"
    M={};hx,hy=pose.HIP[c];G=rot(tup(q.get('R',0))[0],320,400)
    M['body']=G@rot(*[tup(q.get('B',0))[i] for i in(0,)],hx,hy,*tup(q.get('B',0))[1:3])
    def mat(n):
        if n in M:return M[n]
        par,pv,z,_,r=P[c][n];v=tup(q.get(n,0));L=rot(v[0],*pv,*v[1:3])
        if len(v)>3 and v[3]:L=L@flip(*AXIS[(c,n)])
        free=n in('la','ra','le') or c in'SG' and n[0] in'lr' and par=='body' or c=='v' and n in('f1','f2','b1') or c=='u'
        if c=='T' and n in('w1','w2'):base=M['body']
        elif free:
            base=G
            if n!='le' and c!='u':  # the hip of the leg goes along with the body a good part of the way
                b=M0;p=np.array([*pv,1.]);d=(b@p-p)[:2]*(1 if c=='g' else .8 if c in'vSGxb' else .5);L=np.array([[1,0,d[0]],[0,1,d[1]],[0,0,1]])@L
            elif n=='le':
                p=np.array([*pv,1.]);d=(M0@p-p)[:2]*np.array([1,.8]);L=np.array([[1,0,d[0]-v[1]],[0,1,d[1]-v[2]],[0,0,1]])@L
        else:base=mat(par)
        M[n]=base@L;return M[n]
    b=tup(q.get('B',0));M0=rot(b[0],hx,hy,*b[1:3])
    for n in R:mat(n)
    T=np.array([[S,0,OX*1.0],[0,S,OY*1.0],[0,0,1]]);can=np.zeros((W,W+300,4),np.float32)
    for n in sorted(R,key=lambda n:P[c][n][2] if n!='body' else 0):
        q0=R[n].astype(np.float32)/255;pm=q0.copy();pm[...,:3]*=pm[...,3:]
        w=cv2.warpAffine(pm,(T@M[n])[:2],(W+300,W),flags=cv2.INTER_CUBIC);w=np.clip(w,0,1);w[...,:3]=np.minimum(w[...,:3],w[...,3:]);can=w+can*(1-w[...,3:])
    return can,{n:T@m for n,m in M.items()}
# the crowd with one, two, three of them gone: who is missing, and where the others go
LESS=dict(A=(('k5',),dict(k4=(70,0))),B=(('k4','k5'),dict(k6=(0,148))),C=(('k2','k4','k5'),dict(k1=(95,0),k3=(-35,0),k6=(30,148))))
def fewer(P):
    o=dict(P)
    for L,(_,mv) in LESS.items():
        for k,q in P.items():
            q=dict(q)
            if k not in('33','35'):
                for n,(x,y) in mv.items():
                    v=tup(q.get(n,0));q[n]=(v[0],v[1]+x,min(v[2]+y,262) if n=='k6' else v[2]+y)
            o[L+k]=q
    return o
def main(c,save=True):
    R=cut.cut(c);S=pose.K[c];poses={'00':{},**pose.Z[c],**pose.walk(c)}
    if '-n' not in sys.argv:np.savez(f'R_{c}.npz',**R)
    if c=='u':R['body']=np.zeros((640,640,4),np.uint8)
    if c=='u':poses=fewer(poses)
    meta={};J={};E={};out={};lift=0
    for k,q in sorted(poses.items()):
        R1={n:v for n,v in R.items() if n not in LESS[k[0]][0]} if k[0] in LESS else R;kk,k=k,k[-2:]
        can,M=build(c,R1,q,S);k0,k=k,kk;a=can[...,3];ys,xs=np.where(a>.12);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;ys2=np.where((a>.5).sum(1)>5)[0];y1=ys2.max()+1
        ax=pose.AX[c]*S+OX
        if k[-2:]=='33':ax=(x0+x1)/2
        if c=='c' and k!='33':y1=int(round(600*S+OY+(112 if k!='20' else 92)))   # it flies
        im=can[y0:y1,x0:x1];h,w=im.shape[:2];al=im[...,3:];rgb=np.where(al>.02,im[...,:3]/np.maximum(al,.02),0);px=(np.dstack([rgb,al])*255+.5).clip(0,255).astype(np.uint8)
        # colour under the empty part, so the edge stays clean
        n,ex,ey=pose.EYE[c];e=M[n]@np.array([ex,ey,1.]);ev=[round(e[0]-ax),round(y1-e[1])]
        meta[c+k]=dict(w=float(w),h=float(h),ax=round(float(ax-x0),1),c=0,e=ev)
        b=px[...,3]>110;fr=np.where(b)
        up=(h-fr[0]);ok=(up>60)|(k[-2:]=='33');rx=fr[1][ok];i=rx.argmax();fx,fy=int(rx[i]-(ax-x0)),int(up[ok][i])
        J[c+k]=[ev[0],ev[1]+20,ev[0]-20,ev[1]-60,0,int(h*.6),40,int(h*.6),fx,fy,-20,int(h*.6),-50,int(h*.5),fx-20,fy,0,int(h*.4),40,int(h*.2),60,20,-20,int(h*.4),-40,int(h*.2),-60,20]
        F=[];B=[]
        for i in range(NR):
            t0=int(h*(1-(i+1)/NR));t1=max(t0+1,int(h*(1-i/NR)));z=np.where(b[t0:t1].any(0))[0];F.append(int(round(z[-1]+1-(ax-x0))) if len(z) else -999);B.append(int(round(z[0]-(ax-x0))) if len(z) else 999)
        E[c+k]=[F,B];out[k]=px
        if save:Image.fromarray(px).save(f'{A}{c}{k}.webp',quality=86,method=6,alpha_quality=90)
    json.dump(dict(m=meta,j=J,e=E),open(f'm_{c}.json','w'))
    ks=sorted(out);cw,ch=330,300;s=.5 if max(m['h'] for m in meta.values())<620 else .42;n=8;o=np.full((ch*((len(ks)+n-1)//n),cw*n,3),(150,135,120),np.uint8)
    for i,k in enumerate(ks):
        m=meta[c+k];p=cv2.resize(out[k],None,fx=s,fy=s,interpolation=cv2.INTER_AREA).astype(np.float32);cy,cx=i//n*ch,i%n*cw;x=int(cx+cw*.42-m['ax']*s);y=cy+ch-8-p.shape[0]
        X0,Y0=max(0,x),max(0,y);X1,Y1=min(o.shape[1],x+p.shape[1]),y+p.shape[0];pp=p[Y0-y:Y1-y,X0-x:X1-x];z=pp[...,3:]/255;g=255*(pp[...,:3]/255)**.75;o[Y0:Y1,X0:X1]=(g*z+o[Y0:Y1,X0:X1]*(1-z)).astype(np.uint8);cv2.putText(o,k,(cx+4,cy+ch-6),0,.6,(255,255,0),2)
    Image.fromarray(o).save(f'bk_{c}.jpg',quality=80);print(c,{k:(int(m['w']),int(m['h'])) for k,m in meta.items() if k[1:] in('00','12','34','33')})
if __name__=='__main__':
    for c in sys.argv[1]:main(c,'-n' not in sys.argv)
