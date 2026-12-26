# synthesised sound effects (one sprite file) and looping music
import numpy as np,json,os,subprocess,tempfile
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
from multiprocessing import Pool
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')+'/'
SR=44100;rng=np.random.default_rng(7)
T=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,a,o=2:sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
hp=lambda x,a,o=2:sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
nz=lambda d:rng.normal(size=int(d*SR))
def sweep(a,b,d,k=8):t=T(d);return np.sin(2*np.pi*np.cumsum(b+(a-b)*np.exp(-t*k))/SR)
def add(*xs):
    n=max(len(x) for x in xs);o=np.zeros(n)
    for x in xs:o[:len(x)]+=x
    return o
def at(x,t):return np.concatenate([np.zeros(int(t*SR)),x])
def verb(x,d=1.,g=.25,k=6):
    ir=nz(d)*np.exp(-T(d)*k);ir/=np.sqrt((ir**2).sum());return add(x,fftconvolve(x,ir)*g)
def hit(z):
    # contact, body, weight. a phone speaker gives almost nothing under 400 Hz, so what is heard there is the slap (700-1800) and the first ten thousandths
    d=.28+.14*z;t=T(d);low=(sweep(170+40*z,42,d,20)*np.exp(-t*10/z**.5)*1.5+lp(nz(d),200)*np.exp(-t*9)*2.*min(z,2)*.5)
    body=bp(nz(d),520,1700)*np.exp(-t*(34-5*z))*(4.6+1.5*z)+np.sin(2*np.pi*np.cumsum(330+520*np.exp(-t*42))/SR)*np.exp(-t*(26-4*z))*(.8+.25*z)
    tick=bp(nz(d),2200,8500)*np.exp(-t*120)*4.2
    x=np.tanh((low*.62+body+tick)*1.25);return x
def boom(d=1.8):t=T(d);return np.tanh((sweep(100,28,d,3.5)*np.exp(-t*2)*2+lp(nz(d),420)*np.exp(-t*2.8)*4.5+bp(nz(d),500,4000)*np.exp(-t*8)*1.4)*1.3)
def whoosh(d,a=400,b=2600):x=nz(d);u=np.linspace(0,1,len(x));return (bp(x,a,b)*(1-u)+bp(x,b*.6,min(b*2,18000))*u)*np.sin(np.pi*u)**2*2
def fire(d):x=nz(d);t=T(d);u=t/d;return (bp(x,120,900)*1.6+bp(nz(d),900,5000)*(.4+.6*(lp(nz(d),30)*8).clip(0,1)))*np.sin(np.pi*u**.55)**1.3*1.6
def bell(f,d,k=3.):t=T(d);return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+n*.6))/(n+1) for n,q in enumerate((1,2.01,2.76,4.1,5.4)))
def crack(d=.5):t=T(d);g=(rng.random(len(t))<.004*np.exp(-t*6))*rng.random(len(t));return bp(nz(d),2500,11000)*np.exp(-t*38)*1.2+bp(fftconvolve(g,np.exp(-T(.006)*900))[:len(t)]*nz(d),2000,12000)*3
def rise(d,a,b):t=T(d);u=t/d;ph=2*np.pi*np.cumsum(a*(b/a)**u)/SR;return (np.sin(ph)+.5*np.sin(1.5*ph)+.6*bp(nz(d),300,3000)*u)*u**1.6
def saw(f,d,det=.004,h=14):t=T(d);return sum(np.sin(2*np.pi*f*(1+q*det)*n*t+q*n)/n for q in(-1,0,1) for n in range(1,h) if f*n<9000)*.35
def sfx():
    grav=lambda d:np.sin(2*np.pi*np.cumsum(70+25*np.sin(2*np.pi*6*T(d)))/SR)*np.sin(np.pi*T(d)/d)**.6+.4*lp(nz(d),200)*np.sin(np.pi*T(d)/d)
    S=dict(hitL=hit(.7),hitM=hit(1.2),hitH=add(hit(2.2),crack()*.3),guard=add(sum(np.sin(2*np.pi*q*T(.3))*np.exp(-T(.3)*k) for q,k in[(620,22),(1130,28),(1890,34)])*.4,bp(nz(.3),700,4200)*np.exp(-T(.3)*45)*1.6),
     just=add(bell(1568,.9,5)*.7,bell(2349,.9,6)*.4,hit(.6)*.4),swL=whoosh(.16,900,4000)*.6,swH=whoosh(.26,300,2600)*.9,jump=whoosh(.2,300,1500)*.5,land=lp(nz(.2),260)*np.exp(-T(.2)*26)*5,step=lp(nz(.12),420)*np.exp(-T(.12)*45)*3,dash=whoosh(.24,600,5000)*.8,
     fire=fire(.55),explode=verb(add(boom(1.3),fire(.8)*.7),.8,.2),tornado=add(fire(2.4)*1.1,rise(2.4,45,110)*.35),grav=grav(1.),quake=verb(add(boom(1.6),at(lp(nz(1.),130)*np.exp(-T(1.)*3)*5,.05)),.8,.15),
     cut=verb(add(whoosh(.5,300,7000)*1.2,at(add(boom(1.2)*.8,bell(196,1.2,3)*.4),.12)),1.,.25),gold=verb(add(bell(1568,1.4)*.4,at(rise(1.5,55,240)*.8,.3),at(add(boom(2.2),crack()*.6,bell(392,2.2,1.6)*.4),1.82)),1.,.2),
     wither=np.sin(2*np.pi*np.cumsum(520*np.exp(-T(.9)*2.4)*(1+.05*np.sin(2*np.pi*9*T(.9))))/SR)*np.exp(-T(.9)*2),throw_=add(whoosh(.2,200,1500),at(hit(1.4),.05)),move=bell(880,.09,40)*.5,ok=add(bell(660,.35,9),at(bell(990,.4,8),.06))*.6,back=bell(440,.2,18)*.5,
     don=verb(add(np.sin(2*np.pi*np.cumsum(190+160*np.exp(-T(1.2)*30))/SR)*np.exp(-T(1.2)*16)*.8,bp(nz(.2),350,900)*np.exp(-T(.2)*40)*1.6,sweep(75,30,1.2,5)*np.exp(-T(1.2)*3)*2,lp(nz(1.2),120)*np.exp(-T(1.2)*5)*4),1.2,.4,3),round_=verb(add(bell(147,1.4,2.4)*.8,hit(1.8)),1.2,.3),fight=verb(add(boom(1.)*.8,saw(110,.5)*np.exp(-T(.5)*5),saw(220,.5)*np.exp(-T(.5)*5)*.6),.8,.25),
     ko=verb(add(hit(2.6)*1.3,boom(2.6)*.8,bp(nz(1.1),450,1600)*np.exp(-T(1.1)*7)*2.2,crack(),at(bell(98,2.4,1.2)*.6,.02)),1.5,.35,3),launch=np.sin(2*np.pi*np.cumsum(500+1300*T(1.)**1.2)/SR)*np.sin(np.pi*T(1.))*.25+whoosh(1.,1500,6000)*.3,hanabi=verb(add(boom(2.),at(crack(1.3)*1.2,.25)),1.6,.4,3),poof=add(whoosh(.4,300,2500),bell(523,.5,7)*.3,at(bell(784,.5,7)*.3,.08)),drop=sweep(1400,180,1.,1.6)*np.linspace(.1,.5,SR))
    # last in the file, so that all the others stay where they are: glass that gives way, glass that breaks, the oni's roar
    def ice(d,n):
        o=np.zeros(int(d*SR))
        for q in np.sort(rng.random(n)**1.6)*d*.6:
            f=rng.uniform(1800,6500);l=rng.uniform(.03,.12);x=(np.sin(2*np.pi*f*T(l))+.6*np.sin(2*np.pi*f*1.53*T(l)))*np.exp(-T(l)*55)+bp(nz(l),2500,12000)*np.exp(-T(l)*150)*2;i=int(q*SR);x=x[:len(o)-i];o[i:i+len(x)]+=x*rng.uniform(.4,1)
        return o
    def growl(d):
        t=T(d);u=t/d;f=62*(1+.35*np.sin(np.pi*u**.6))*(1+.05*lp(nz(d),14)*6);ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(ph*k+k)/k**.55 for k in range(1,40))*(1+.7*np.sin(ph*.5))*(1+.6*np.sin(2*np.pi*27*t))+nz(d)*.9
        y=bp(x,220+80,620)*1.5+bp(x,900,1500)*.8+lp(x,150)*.9+bp(x,2300,3200)*.25;return np.tanh(y*.55)*np.minimum(1,t*9)*np.minimum(1,(d-t)*2.2)
    S['crk']=verb(add(ice(.5,9),hit(.6)*.35,crack(.3)*.6),.5,.15);S['glass']=verb(add(ice(1.8,150)*.9,crack(.6)*1.4,boom(1.4)*.7,hp(nz(1.),4000)*np.exp(-T(1.)*6)*.5),1.,.2);S['roar']=verb(add(growl(1.7),boom(1.7)*.35),1.2,.3,3)
    M={};buf=[];p=.1;buf.append(np.zeros(int(.1*SR)))
    for k,x in S.items():
        x=x/np.abs(x).max()*.9;f=min(400,len(x)//4);x[-f:]*=np.linspace(1,0,f);M[k.rstrip('_')]=[round(p,3),round(len(x)/SR,3)];x=np.concatenate([x,np.zeros(int(.12*SR))]);buf.append(x);p+=len(x)/SR
    return np.concatenate(buf),M
N0={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def hz(s):
    n=N0[s[0]]+(1 if '#' in s else 0)+12*(int(s[-1])+1);return 440*2**((n-69)/12)
def song(bpm,bars,chords,bass,lead,arp=False,heavy=True,half=False,leadg=.3):
    b=60/bpm;L=int(bars*4*b*SR);X=np.zeros((2,L+SR*4))
    def put(x,t,g=1,pan=0):i=int(t*SR);x=x[:X.shape[1]-i];X[0,i:i+len(x)]+=x*g*(1-pan*.6);X[1,i:i+len(x)]+=x*g*(1+pan*.6)
    kick=np.tanh(sweep(160,44,.32,26)*np.exp(-T(.32)*10)*2.2);kick[:200]+=nz(200/SR)[:200]*.3
    sn=np.tanh((sweep(260,170,.24,20)*np.exp(-T(.24)*20)+bp(nz(.24),900,8000)*np.exp(-T(.24)*17)*1.5)*1.4);sn=verb(sn,.35,.2,12)
    hat=hp(nz(.05),7000)*np.exp(-T(.05)*80);oh=hp(nz(.22),6500)*np.exp(-T(.22)*16);cr=hp(nz(1.6),3500)*np.exp(-T(1.6)*2.6)
    dr=lambda x:lp(np.tanh(x*3.2),4200)
    for m in range(bars):
        c=chords[m%len(chords)];t0=m*4*b;fill=m%8==7
        if heavy:
            for q in ([0,1.5,2,3.5] if not half else [0,2.5]):put(kick,t0+q*b,.62)
            for q in ([1,3] if not half else [2]):put(sn,t0+q*b,.5)
            for q in range(8):put(oh if q%4==3 else hat,t0+q*b/2,.13 if q%2 else .19,.35)
            if fill:
                for q in range(4):put(sn,t0+(3+q/4)*b,.25+.08*q,(-1)**q*.3)
            if m%8==0:put(cr,t0,.2)
        else:
            put(kick,t0,.35);put(kick,t0+2.5*b,.25)
            for q in range(4):put(hat,t0+(q+.5)*b,.1,.3)
        for i,s in enumerate(bass):
            if s=='x':
                d=.5*b*.92;f=hz(c)/ (2 if hz(c)>90 else 1);put(np.tanh(saw(f,d,.002,10)*1.8)*np.minimum(1,(d-T(d))*60).clip(0,1),t0+i*.5*b,.3)
        root=hz(c)*2
        if heavy:
            for k,(q,l) in enumerate([(0,1.4),(1.5,.45),(2,1.4),(3.5,.45)]):
                d=l*b
                for sgn in(-1,1):x=dr((saw(root*(1+.002*sgn),d,.005)+saw(root*1.4983*(1-.001*sgn),d,.004)+.5*saw(root*2,d,.003))*.6);x*=np.minimum(1,(d-T(d))*50).clip(0,1);put(x,t0+q*b,.105,sgn*.95)
        if arp:
            mi=arp[m%len(arp)]
            for q in range(16):f=hz(mi[q%len(mi)]);d=.3;put(sum(np.sin(2*np.pi*f*n*T(d))/n**1.7 for n in(1,2,3,4))*np.exp(-T(d)*11),t0+q*b/4,.10,.6*np.sin(q*1.3))
    t=0
    for n,l in lead:
        if n!='-':
            d=l*b;tt=T(d*.97);f=hz(n);v=1+.006*np.sin(2*np.pi*5.6*tt)*np.clip(tt*4-.6,0,1);ph=2*np.pi*np.cumsum(f*v)/SR;x=sum(np.sin(ph*k)/k**.9 for k in range(1,9) if f*k<9000)+.5*sum(np.sin(ph*1.004*k)/k for k in(1,3,5));x=np.tanh(x*.9)*np.minimum(1,tt*90)*np.minimum(1,(d*.97-tt)*25)
            put(lp(x,5200),t*b,leadg);put(lp(x,2600),t*b+.75*b,leadg*.28,.7);put(lp(x,2200),t*b+1.5*b,leadg*.12,-.7)
        t+=l
    Y=X[:,:L].copy();Y[:,:SR*4]+=X[:,L:L+SR*4]
    ir=rng.normal(size=(2,int(1.1*SR)))*np.exp(-T(1.1)*5);ir/=np.sqrt((ir**2).sum(1))[:,None]
    for c in(0,1):Z=np.concatenate([Y[c],Y[c]]);Y[c]+=fftconvolve(Z,ir[c])[L:2*L]*.10
    Y/=np.abs(Y).max()/1.5;Y=np.tanh(Y)*.86;return Y,L/SR
def job(k):
    global rng;rng=np.random.default_rng(len(k)*13)
    if k=='sfx':x,M=sfx();w=np.stack([x,x]);r=M
    else:
        if k=='battle':
            ch=['E2','E2','C2','D2','E2','E2','C2','B1','A1','A1','E2','E2','C2','D2','E2','E2']
            ld=[('E5',1.5),('G5',.5),('F#5',.5),('E5',.5),('D5',.5),('B4',.5),('E5',3),('-',1),('G5',1.5),('A5',.5),('G5',.5),('F#5',.5),('E5',1),('F#5',2),('D5',1),('A4',1),
                ('E5',1.5),('G5',.5),('B5',1),('A5',.5),('G5',.5),('B5',3),('-',1),('C6',1),('B5',.5),('G5',1),('E5',.5),('G5',1),('F#5',3),('D#5',1),
                ('C5',1),('E5',1),('A5',1.5),('G5',.5),('E5',3),('D5',.5),('C5',.5),('B4',1),('E5',1),('G5',1.5),('F#5',.5),('E5',3),('-',1),
                ('G5',1.5),('A5',.5),('B5',1),('G5',1),('A5',1.5),('F#5',.5),('D5',1),('F#5',1),('E5',1),('B4',.5),('E5',.5),('G5',1),('B5',1),('E6',3),('-',1)]
            w,L=song(158,16,ch,'xxxxxxxx',ld,leadg=.21)
        elif k=='gold':
            ch=['D2','C2','A#1','A1','D2','F2','G2','A1']
            ld=[('D5',.75),('D5',.25),('F5',1),('A5',2),('G5',.75),('F5',.25),('E5',1),('C5',2),('D5',.75),('F5',.25),('A#5',1),('A5',1),('F5',1),('E5',2),('C#5',2),('D6',1.5),('C6',.5),('A5',2),('A5',1),('C6',1),('F6',2),('D6',1),('A#5',1),('G5',1),('A#5',1),('A5',2),('C#6',2)]
            w,L=song(172,8,ch,'xxxxxxxx',ld,leadg=.24,arp=[['D5','A5','F5','A5'],['C5','G5','E5','G5'],['A#4','F5','D5','F5'],['A4','E5','C#5','E5'],['D5','A5','F5','A5'],['F5','C6','A5','C6'],['G5','D6','A#5','D6'],['A5','E6','C#6','E6']])
        else:
            ch=['A1','F2','C2','G2','A1','F2','D2','E2']
            ld=[('-',4),('A4',1.5),('C5',.5),('E5',2),('-',1),('G4',1),('C5',1),('E5',1),('D5',3),('-',1),('-',4),('A4',1.5),('C5',.5),('F5',2),('E5',1.5),('D5',.5),('A4',2),('B4',2),('G#4',2)]
            w,L=song(112,8,ch,'x..x..x.',ld,heavy=False,leadg=.15,arp=[['A4','E5','C5','E5'],['F4','C5','A4','C5'],['G4','E5','C5','E5'],['G4','D5','B4','D5'],['A4','E5','C5','E5'],['F4','C5','A4','C5'],['F4','D5','A4','D5'],['E4','B4','G#4','B4']])
        a=int(.5*SR);w=np.concatenate([w[:,-a:],w,w[:,:a]],1);r=L
    f=tempfile.mktemp('.wav');wavfile.write(f,SR,(w.T.clip(-1,1)*32767).astype('int16'))
    subprocess.run(['ffmpeg','-v','error','-y','-i',f]+(['-ac','1','-b:a','80k'] if k=='sfx' else ['-b:a','96k'])+[f'{OUT}{k}.mp3'],check=True);os.remove(f);return k,r
if __name__=='__main__':
    with Pool(4) as p:json.dump(dict(p.map(job,['sfx','battle','gold','menu'])),open(OUT+'audio.json','w'))
