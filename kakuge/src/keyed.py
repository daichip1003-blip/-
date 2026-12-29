"""cuts the pictures on pink out of their background. usage: python3 -I keyed.py <dir with the uploads> <out dir>
hard things (figures, rocks, eggplants) get a clean edge; clear things (ice, lightning, sparks) keep how see-through they are"""
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
U,O=sys.argv[1:3]
BODY=[(1060,126),(1090,132),(1114,150),(1113,170),(1092,215),(1080,262),(1092,300),(1125,350),(1133,400),(1130,450),(1140,520),(1164,544),(1158,551),(1135,545),(1108,520),(1095,620),(1072,760),(1048,860),(1015,950),(965,1035),(900,1100),(820,1150),(740,1172),(670,1175),(590,1160),(520,1118),(465,1055),(432,990),(421,925),(428,865),(455,800),(505,735),(575,668),(650,600),(715,520),(765,450),(806,404),(775,402),(758,374),(766,374),(782,388),(815,372),(850,330),(890,290),(950,262),(985,262),(1010,220),(1035,165)]
def poly(shape,box,pts):
    m=Image.new('L',(shape[1]*2,shape[0]*2));ImageDraw.Draw(m).polygon([((x-box[0])*2,(y-box[1])*2) for x,y in pts],fill=255)
    return np.asarray(m.resize((shape[1],shape[0]),Image.BOX)).astype(np.float32)/255
def key(f,box,name,soft=0,lo=24,hi=62,spill=0,cut=(),edge=3,mn=60,border=True,big=False,dull=0,swap=False,rot=0,q0=.72,skin=None):
    im=np.asarray(Image.open(f'{U}/{f}-image.jpg').convert('RGB')).astype(np.float32);x0,y0,x1,y1=box;C=im[y0:y1,x0:x1];O0=C
    # the background is not one flat colour: take it row by row from the outer edges
    B=np.median(np.concatenate([im[:,:18],im[:,-18:]],1),1);B=nd.gaussian_filter1d(B,20,axis=0)[y0:y1][:,None,:]
    q=np.clip((C*B).sum(2)/(B*B).sum(2),q0,1.12)[...,None];d=np.sqrt(((C-q*B)**2).sum(2));a=np.clip((d-lo)/(hi-lo),0,1);a=a*a*(3-2*a)
    if soft:                                           # the least cover that could have made this colour over that background
        k=np.where(C>B,(C-B)/np.maximum(255-B,1),(B-C)/np.maximum(B,1));a=np.minimum(a,np.clip(k.max(2)*soft,0,1));A=np.maximum(a,.02)[...,None];C=np.clip((C-(1-A)*B)/A,0,255)
    else:                                              # a rim takes its colour from further in, where no pink shines through
        s=nd.binary_erosion(a>=.97,iterations=edge)|(a>=.97)&~nd.binary_dilation(nd.binary_erosion(a>=.97,iterations=edge),iterations=edge+2);i=nd.distance_transform_edt(~s,return_distances=False,return_indices=True);C=np.where(s[...,None],C,C[i[0],i[1]])
    if spill:
        R,G,L=C[...,0],C[...,1],C[...,2];ex=np.maximum(0,np.minimum(R,L)-G)*np.clip((R/np.maximum(L,1)-.72)/.25,0,1);
        if skin:ex=ex*(1-poly(a.shape,box,skin))
        C=C-spill*ex[...,None]*np.array([1,0,1.])
    if dull:a=a*np.clip((O0.max(2)-dull)/45,0,1)*np.clip((np.ptp(O0,axis=2)-26)/40+(O0.min(2)>190),0,1)
    for c in cut:a=a*(1-poly(a.shape,box,c))
    lb,n=nd.label(a>.25);sz=nd.sum(np.ones_like(a),lb,range(1,n+1));bad=set() if border else set(np.unique(np.r_[lb[0],lb[-1],lb[:,0],lb[:,-1]]))
    ok=lb==1+int(np.argmax(sz)) if big else np.isin(lb,[i+1 for i,s in enumerate(sz) if s>=mn and i+1 not in bad])
    a=a*nd.binary_dilation(ok,iterations=3)
    if swap:C=C[...,::-1]
    return save(np.dstack([np.clip(C,0,255),a*255]).astype('uint8'),name,rot,box)
OFF={}
def save(P,name,rot=0,org=(0,0)):
    if rot:P=np.asarray(Image.fromarray(P).convert('RGBa').rotate(rot,Image.BICUBIC,expand=True).convert('RGBA'))
    y,x=np.nonzero(P[...,3]>8);OFF[name]=(int(org[0]+x.min()),int(org[1]+y.min()));P=P[y.min():y.max()+1,x.min():x.max()+1];Image.fromarray(P).save(f'{O}/{name}.png');print(name,P.shape[1],P.shape[0]);return P
def eggplant(f):
    """the big one without the crash around it: its hidden foot is filled in from the skin above"""
    import cv2
    box=(400,110,1180,1210);im=np.asarray(Image.open(f'{U}/{f}-image.jpg').convert('RGB'))[box[1]:box[3],box[0]:box[2]].copy()
    m=poly(im.shape[:2],box,BODY);Q=im.astype(np.float32);bg=np.array([250,45,178.]);yy,xx=np.mgrid[:im.shape[0],:im.shape[1]]
    d=np.sqrt(((Q-np.clip((Q*bg).sum(2)/(bg*bg).sum(),.72,1.12)[...,None]*bg)**2).sum(2));up=nd.grey_erosion(m*np.clip((d-34)/40,0,1),3);m=np.where(yy+box[1]<905,up,np.clip((nd.gaussian_filter(m,12)-.42)/.12,0,1))
    H=np.asarray(Image.fromarray(im).convert('HSV')).astype(int);low=yy+box[1]>905+np.maximum(0,(xx+box[0]-560))*-.05
    g=im.max(2);bad=low&((g>82)|(H[...,1]<70)|(H[...,0]<150));bad=nd.binary_dilation(bad,iterations=9)|(yy+box[1]>990)
    im=cv2.inpaint(im,(bad&(m>.02)).astype('uint8')*255,7,cv2.INPAINT_TELEA);s=nd.gaussian_filter(im.astype(np.float32),(9,9,0));k=nd.gaussian_filter(bad.astype(np.float32),6)[...,None];C=im*(1-k)+s*k
    # the foot is the mirror of the skin just above it
    Z=960-box[1];src=np.clip(2*Z-np.arange(C.shape[0]),0,C.shape[0]-1);src=np.where(np.arange(C.shape[0])>Z,src,np.arange(C.shape[0]));sh=np.where(np.arange(C.shape[0])>Z,(np.arange(C.shape[0])-Z)*-.33,0);C=np.stack([np.roll(C[s],int(k),0) for s,k in zip(src,sh)]).astype(np.float32);bl=nd.gaussian_filter(C,(5,5,0));t=np.clip((yy-Z+25)/50,0,1)[...,None];C=C*(1-t)+bl*t
    # rounder: the foot falls into shadow
    C*=1-.72*np.clip((yy+box[1]-930)/250,0,1)[...,None]
    i=nd.distance_transform_edt(m<.99,return_distances=False,return_indices=True);C=np.where((m>=.99)[...,None],C,C[i[0],i[1]]);return save(np.dstack([np.clip(C,0,255),m*255]).astype('uint8'),'nasu',24)
if __name__=='__main__':
    A,B,G,N='7ab2efeb','dbf25888','0fd1fbaa','8607f98d'
    key(A,(120,100,1300,1360),'slam',spill=.8,skin=BODY,q0=.6);key(A,(1330,140,2450,1330),'wave',lo=34,hi=80,spill=.6,q0=.55,mn=200);eggplant(A)
    key(B,(380,440,960,1190),'iceB',soft=1.5,spill=.75,cut=[[(775,600),(980,600),(980,874),(922,880),(845,815),(815,722)],[(900,925),(980,925),(980,965),(900,955)]])
    key(B,(785,620,1530,1170),'volt',soft=1.4,dull=140,swap=True,cut=[[(785,700),(832,790),(915,880),(905,935),(950,1090),(785,1170)],[(1215,600),(1530,600),(1530,975),(1470,960),(1425,915),(1330,820),(1262,815)]])
    key(B,(1195,330,1800,775),'hana',soft=1.4,dull=130,mn=12)
    key(B,(1570,520,2150,1190),'rockB',spill=1,q0=.5,cut=[[(1570,520),(1790,520),(1790,640),(1700,730),(1660,850),(1570,1040)],[(2120,520),(2150,520),(2150,1190),(2141,1190),(2141,1000),(2132,850)]])
    key(B,(2130,600,2540,960),'goldn',cut=[[(2100,960),(2100,600),(2380,600),(2385,690),(2396,712),(2330,752),(2268,778),(2240,805),(2235,850),(2252,884),(2284,908),(2340,914),(2392,890),(2445,822),(2560,960)]],edge=3,rot=42)
    for n,b in(('g43',(20,300,700,1300)),('g40',(600,300,1370,1300)),('g42',(1215,380,2050,1280)),('g41',(1990,300,2560,1290))):key(G,b,n,big=True,lo=30,hi=70,spill=.55,edge=3)
    key(N,(10,480,580,1200),'n14',big=True,edge=3,cut=[[(522,600),(620,600),(620,1200),(476,1200),(470,1085),(496,1000),(500,908),(566,902),(566,860),(532,790)]])
    key(N,(1270,520,1770,1200),'n24',big=True,edge=3,cut=[[(1680,760),(1770,760),(1770,990),(1714,966),(1692,900)]])
    key(N,(2090,410,2560,1190),'n15',big=True,edge=3)
    import json;json.dump(OFF,open(O+'/off.json','w'))
