# the true shape of every picture, 4 px a step: for each row (from the feet up) where the body starts and how long it goes on.
# a fist, a finger, the gap under an arm: hits are decided on this, not on boxes. only pictures that changed are read again
import json,os,numpy as np
from PIL import Image
U=4
def shape(p,w,h):
    a=Image.open(p).convert('RGBA').getchannel('A');W,H=max(1,round(w/U)),max(1,round(h/U));g=np.array(a.resize((W,H),Image.BOX))>105;o=[]
    for r in g[::-1]:
        d=np.diff(np.r_[0,r.astype(int),0]);s=np.where(d==1)[0];e=np.where(d==-1)[0];q=[]
        for x,y in zip(s,e):
            if q and x-q[-1][1]<2:q[-1][1]=y
            else:q.append([x,y])
        o.append(chr(35+len(q))+''.join(chr(35+x)+chr(35+y-x) for x,y in q))
    return ''.join(o)
# which of the 20 x 28 squares of a picture hold anything at all: the rest is never painted
NX,NY=20,28
def cells(p):
    a=np.array(Image.open(p).convert('RGBA').getchannel('A'))>2;H,W=a.shape;o='';mx,my=W//60+2,H//84+2
    for j in range(NY):
        b=0
        for i in range(NX):
            if a[max(0,H*j//NY-my):H*(j+1)//NY+my,max(0,W*i//NX-mx):W*(i+1)//NX+mx].any():b|=1<<i
        o+=chr(35+(b&1023))+chr(35+(b>>10))
    return [W,H,o]
def masks(A,sp):
    f=A+'mask.json';old=json.load(open(f,encoding='utf8')) if os.path.exists(f) else {};new={};n=0
    for k,m in sp.items():
        p=A+k+'.webp'
        if k=='_' or not isinstance(m,dict) or 'ax' not in m or not os.path.exists(p):continue
        s=[m['w'],m['h'],os.path.getsize(p)]
        if k in old and old[k][:3]==s and len(old[k])==5:new[k]=old[k]
        else:new[k]=s+[shape(p,m['w'],m['h']),cells(p)];n+=1
    if n or len(new)!=len(old):json.dump(new,open(f,'w',encoding='utf8'),separators=(',',':'),ensure_ascii=False)
    return {k:v[3] for k,v in new.items()},{k:v[4] for k,v in new.items()}
