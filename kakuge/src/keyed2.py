"""second half of keyed.py: puts the cut pictures into assets/ and gives the new なすびボーイ poses their joints.
usage: python3 keyed2.py <dir keyed.py wrote to>"""
import sys,os,json,numpy as np
from PIL import Image
I=sys.argv[1]+'/';H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import assets as S
A=S.OUT;OFF=json.load(open(I+'off.json'))
for n,h,q in(('slam',760,84),('wave',700,84),('iceB',620,82),('volt',480,80),('hana',420,80),('rockB',600,82),('nasu',560,86),('goldn',353,90)):
    im=Image.open(f'{I}{n}.png');im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS) if h<im.height else im;im.save(f'{A}v_{n}.webp',quality=q,method=6,alpha_quality=88);print(n,im.size,os.path.getsize(f'{A}v_{n}.webp')//1024,'KB')
# joints by hand, in pixels of the original sheets: head neck | arm on the right of the picture | arm on the left | leg right | leg left
P={'n14':('n14',.775,[365,620,355,705,435,730,485,810,525,865,245,640,180,595,125,583,335,880,405,985,400,1110,235,880,170,990,100,1110]),
'n24':('n24',.775,[1530,655,1530,735,1625,720,1715,700,1685,620,1420,780,1385,870,1440,885,1610,950,1685,985,1660,1110,1500,950,1425,1020,1400,1125]),
'n15':('n15',.775,[2310,555,2310,635,2400,640,2465,675,2430,585,2200,660,2150,745,2145,830,2390,800,2490,765,2440,920,2320,800,2360,950,2350,1100]),
'n40':('g40',.664,[985,465,985,545,1120,545,1225,510,1290,440,870,560,760,520,690,450,1070,790,1085,960,1110,1150,965,790,920,980,850,1170]),
'n41':('g41',.664,[2260,455,2262,535,2360,570,2365,650,2230,655,2140,575,2105,660,2260,630,2270,800,2350,960,2380,1150,2180,800,2165,970,2130,1150]),
'n42':('g42',.664,[1730,535,1700,620,1800,610,1880,635,1985,640,1560,610,1500,720,1625,690,1700,860,1815,960,1825,1140,1600,860,1490,980,1400,1150]),
'n43':('g43',.664,[490,560,470,635,520,640,570,750,640,810,320,555,260,470,330,400,460,860,545,980,545,1160,350,860,250,970,160,1190])}
M=json.load(open(A+'n.json'));R=json.load(open(A+'rig.json'));NR=R['NR']
for k,(f,s,J) in P.items():
    a=np.asarray(Image.open(f'{I}{f}.png'));h,w=a.shape[:2];ox,oy=OFF[f];ax=(J[16]+J[22])/2-ox
    Image.fromarray(a).save(f'{A}{k}.webp',quality=88,method=6,alpha_quality=92);gold=f[0]=='g'
    M[k]=dict(w=round(w*s,1),h=round(h*s,1),ax=round(ax*s,1),c=0 if gold else S.cloth('n',k[1:],a,ax))
    if not gold:S.normal(k,a)
    R['j'][k]=[int(round(v)) for i in range(0,28,2) for v in((J[i]-ox-ax)*s,(h-(J[i+1]-oy))*s)]
    al=a[...,3]>110;F=[];L=[]
    for i in range(NR):
        y1=h*(1-i/NR);y0=h*(1-(i+1)/NR);q=np.where(al[int(y0):max(int(y0)+1,int(y1))].any(0))[0];F.append(round((q[-1]+1)*s-ax*s) if len(q) else -999);L.append(round(q[0]*s-ax*s) if len(q) else 999)
    R['e'][k]=[F,L];print(k,M[k]['w'],M[k]['h'],M[k]['ax'],os.path.getsize(f'{A}{k}.webp')//1024,'KB')
json.dump(M,open(A+'n.json','w'),separators=(',',':'));json.dump(R,open(A+'rig.json','w'),separators=(',',':'))
