# fills a hidden place with the pattern and colour of the same body: small patches are copied from where they fit best
import cv2,numpy as np
def synth(rgb,known,hole,src=None,p=7,step=None):
    "rgb float 640x640x3, known/hole bool. returns rgb with the hole filled from pieces of `src` (default known)"
    if not hole.any():return rgb
    ys,xs=np.where(hole);yk,xk=np.where(known);pad=p+4
    y0,y1,x0,x1=max(0,min(ys.min(),yk.min())-pad),min(640,max(ys.max(),yk.max())+pad),max(0,min(xs.min(),xk.min())-pad),min(640,max(xs.max(),xk.max())+pad)
    I=rgb[y0:y1,x0:x1].astype(np.float32).copy();K=known[y0:y1,x0:x1].copy();H=(hole&~known)[y0:y1,x0:x1].copy();S=(known if src is None else src)[y0:y1,x0:x1]
    I[~K]=0;w=2*p+1;ker=np.ones((w,w),np.uint8)
    ok=cv2.erode(S.astype(np.uint8),ker,borderValue=0)>0;q=p
    while ok.sum()<120 and q>2:q-=1;ok=cv2.erode(S.astype(np.uint8),np.ones((2*q+1,2*q+1),np.uint8),borderValue=0)>0
    if not ok.any():ok=S.copy()
    S0=I.copy();S0[~S]=0;sp=cv2.copyMakeBorder(S0,p,p,p,p,cv2.BORDER_CONSTANT);Sm=cv2.copyMakeBorder(S.astype(np.uint8),p,p,p,p,cv2.BORDER_CONSTANT)
    C=K.astype(np.float32);guard=0
    # far places cost a little, so wood stays wood and cloth stays cloth
    Y,X=np.mgrid[0:I.shape[0],0:I.shape[1]].astype(np.float32)
    while H.any() and guard<3000:
        guard+=1;edge=H&(cv2.dilate(K.astype(np.uint8),np.ones((3,3),np.uint8))>0)
        if not edge.any():break
        cf=cv2.boxFilter(C*K,-1,(w,w),normalize=True);cy,cx=np.unravel_index(np.where(edge,cf,-1).argmax(),cf.shape)
        a0,a1,b0,b1=cy-p,cy+p+1,cx-p,cx+p+1
        if a0<0 or b0<0 or a1>I.shape[0] or b1>I.shape[1]:H[cy,cx]=False;continue
        T=I[a0:a1,b0:b1];M=K[a0:a1,b0:b1].astype(np.float32);R=cv2.matchTemplate(sp,T,cv2.TM_SQDIFF,mask=np.repeat(M[...,None],3,2))
        R=R/(M.sum()+1)+.012*((Y-cy)**2+(X-cx)**2)**.5*6;R[~ok]=1e12;sy,sx=np.unravel_index(R.argmin(),R.shape)
        P=sp[sy:sy+w,sx:sx+w];Q=Sm[sy:sy+w,sx:sx+w]>0;t=H[a0:a1,b0:b1]&Q
        if not t.any():t=H[a0:a1,b0:b1]&(np.hypot(*np.mgrid[-p:p+1,-p:p+1])<2);P=np.broadcast_to(I[a0:a1,b0:b1][K[a0:a1,b0:b1]].mean(0),P.shape)
        I[a0:a1,b0:b1][t]=P[t];K[a0:a1,b0:b1][t]=True;C[a0:a1,b0:b1][t]=cf[cy,cx]*.96;H[a0:a1,b0:b1][t]=False
    left=(hole&~known)[y0:y1,x0:x1]&~K
    if left.any():I=cv2.inpaint(I.clip(0,255).astype(np.uint8),left.astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32)
    out=rgb.copy();z=out[y0:y1,x0:x1];g=(hole&~known)[y0:y1,x0:x1];z[g]=I[g]
    # seams melt
    b=cv2.GaussianBlur(z,(0,0),1.1);z[g]=z[g]*.55+b[g]*.45;return out
def rim(rgb,shape,new,al,m,col=None):
    "the outline of the drawing is lit: the new part of the outline gets the same thin light"
    e=m&(cv2.erode((al>200).astype(np.uint8),np.ones((7,7),np.uint8))==0);v=rgb[e]
    if len(v)<30:return rgb
    l=v.max(1);c=np.median(v[l>=np.percentile(l,60)],0);c=c if col is None else np.array(col,float);d=cv2.distanceTransform(shape.astype(np.uint8),cv2.DIST_L2,5);u=np.exp(-((d-1.5)/2.2)**2)*.75;out=rgb.copy();q=new[...,None]*u[...,None];return out*(1-q)+c*q

def soft(rgb,known,hole,src,ball=None):
    "shading without a pattern: how light falls off towards the edge of the ball, joined softly to what is there"
    Y,X=np.mgrid[0:640,0:640].astype(np.float32);base=np.zeros_like(rgb,np.float32)
    if ball:
        cx,cy,a,b=ball;d=np.hypot((X-cx)/a,(Y-cy)/b);ok=known&(rgb.max(2)>0)&~(cv2.dilate(((rgb[...,0]-rgb[...,2])>45).astype(np.uint8)*(d<.86).astype(np.uint8),np.ones((9,9),np.uint8))>0)&(Y>300)
        t=np.linspace(0,1,41);v=np.array([[np.median(rgb[ok&(np.abs(d-u)<.03)][:,k]) if (ok&(np.abs(d-u)<.03)).sum()>30 else np.nan for u in t] for k in range(3)])
        for k in range(3):
            g=~np.isnan(v[k]);w=np.interp(t,t[g],v[k][g]);w[3:-3]=np.convolve(w,np.ones(7)/7,'valid') if len(w)>6 else w[3:-3];base[...,k]=np.interp(d,t,w)
        # a soft sheen low on the belly and the warm light along the edge, as on the part that shows
        e=np.exp(-((1-d)*130/4.5)**2)[...,None];base=base*(1-e*.8)+np.array([196,104,44],np.float32)*e*.8
    else:base[:]=np.median(rgb[src],0) if src.any() else 20
    # the difference at the border fades out inside
    w=(known&(src if ball is None else (rgb[...,0]-rgb[...,2]<45))).astype(np.float32);D=(rgb-base)*w[...,None];o=np.zeros_like(base);W=np.zeros((640,640),np.float32)
    for sg,g in((5,1.),(14,.3),(34,.08)):
        k=cv2.GaussianBlur(w,(0,0),sg);o+=cv2.GaussianBlur(D,(0,0),sg)*g;W+=k*g
    o=o/np.maximum(W,1e-3)[...,None];f=np.clip(cv2.distanceTransform((~known).astype(np.uint8),cv2.DIST_L2,5)/(70 if ball else 34),0,1);o*=((1-f)**2)[...,None]
    n=cv2.GaussianBlur(np.random.RandomState(3).normal(0,1,(640,640)).astype(np.float32),(0,0),.9)*2.2
    z=np.clip(base+o+n[...,None],0,255);out=rgb.copy();out[hole]=z[hole];return out
