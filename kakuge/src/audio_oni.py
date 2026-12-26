# the oni's own music: a score cut to its entrance (ONV in oni.js, one beat = .4 s) and a loop for the fight
import audio as A,numpy as np,json,os,subprocess,tempfile
from audio import T,nz,lp,hp,bp,sweep,verb,hz,SR,OUT
from scipy.io import wavfile
from scipy.signal import fftconvolve,lfilter
rng=np.random.default_rng(11);A.rng=rng;B=.4
def odaiko(p=1.):t=T(1.5);return np.tanh((sweep(118*p,50*p,1.5,16)*np.exp(-t*3.4)*1.9+sweep(190*p,92*p,1.5,20)*np.exp(-t*9)*.7+bp(nz(1.5),180,1400)*np.exp(-t*34)*1.7)*1.25)
def shime(p=1.):t=T(.22);return (np.sin(2*np.pi*430*p*t)+.6*np.sin(2*np.pi*690*p*t))*np.exp(-t*34)+bp(nz(.22),1500,8000)*np.exp(-t*60)*1.1
def ka():t=T(.1);return (np.sin(2*np.pi*1150*t)+np.sin(2*np.pi*1730*t)*.6)*np.exp(-t*85)+bp(nz(.1),2000,9000)*np.exp(-t*130)
def pluck(f,d=1.,bend=0):   # shamisen: a string with skin behind it
    n=int(SR/f);x=np.zeros(int(d*SR));x[:n]=rng.uniform(-1,1,n);g=.988 if f<300 else .984
    a=np.zeros(n+2);a[0]=1;a[n]=-g*.5;a[n+1]=-g*.5;y=lfilter([1],a,x);y=y+hp(y,900)*.9+bp(nz(d),500,3500)*np.exp(-T(d)*70)*.35
    if bend:u=np.arange(len(y));y=np.interp(u+bend*np.sin(2*np.pi*5.5*u/SR)*np.minimum(1,u/SR*3),u,y)
    return np.tanh(y*1.5)
def brass(ns,d,up=.05):
    t=T(d);o=0
    for n in ns:
        f=hz(n);x=sum(np.sin(2*np.pi*f*(1+q*.003)*k*t+q*k)/k**.8 for q in(-1,0,1) for k in range(1,22) if f*k<7000)*.3;o=o+x
    c=np.minimum(1,t/up)*np.exp(-t*.55);w=lp(o,500)*1.2+bp(o,500,2600)*np.minimum(1,t/(up*3))*np.exp(-t*1.1);return np.tanh(w*.8)*c*np.minimum(1,(d-t)*8)
def choir(ns,d,at_=.5):
    t=T(d);o=0
    for n in ns:
        for q in(-1.1,0,1.3):
            f=hz(n)*(1+q*.0035)*(1+.004*np.sin(2*np.pi*(4.7+q*.3)*t+q));ph=2*np.pi*np.cumsum(f)/SR;o=o+sum(np.sin(ph*k+q*k)/k for k in range(1,26) if hz(n)*k<6000)
    v=bp(o,380,720)*1.5+bp(o,850,1250)*.8+bp(o,2400,3100)*.18+lp(o,250)*.5;return v*np.minimum(1,t/at_)*np.minimum(1,(d-t)*3)*.3
def sho(ns,d):t=T(d);return sum(sum(np.sin(2*np.pi*hz(n)*k*t*(1+.0008*i))/k**1.2 for k in(1,2,3,5)) for i,n in enumerate(ns))*np.sin(np.pi*(t/d))**.7*.12
class Mix:
    def __init__(s,d):s.X=np.zeros((2,int((d+4)*SR)))
    def put(s,x,t,g=1,p=0):
        i=int(t*SR);x=x[:s.X.shape[1]-i];s.X[0,i:i+len(x)]+=x*g*(1-p*.6);s.X[1,i:i+len(x)]+=x*g*(1+p*.6)
def room(Y,L,g=.16,wrap=False):
    ir=rng.normal(size=(2,int(2.2*SR)))*np.exp(-T(2.2)*2.6);ir/=np.sqrt((ir**2).sum(1))[:,None]
    for c in(0,1):Y[c]+=(fftconvolve(np.concatenate([Y[c],Y[c]]),ir[c])[L:2*L] if wrap else fftconvolve(Y[c],ir[c])[:Y.shape[1]])*g
    return Y
def entrance():
    m=Mix(9.6);p=m.put;t=T(2.5)
    # the glass gives way: a heart far below, and something rising
    p(lp(A.saw(hz('D1'),2.5,.006,20)+A.saw(hz('D#1'),2.5,.006,20)*.6,260)*np.minimum(1,t)*.9,0,.5);p(A.rise(2.4,60,420)*.5,0,.42);p(sho(['A5','A#5','D6','D#6'],2.6),0,.35)
    for q,g in((.3,.55),(.9,.7),(1.45,.8),(1.95,.85)):p(odaiko(.8),q,g);p(odaiko(.72),q+.17,g*.5)
    for i in range(9):p(shime(1+i*.02),1.95+i*.05,.14+i*.03,(-1)**i*.5)
    # broken: nothing but the dark and two eyes
    p(odaiko(.6),2.4,1.);p(brass(['D1','D2'],2.4,.02),2.4,.35);p(lp(A.saw(hz('D1'),2.6,.008,16),200),2.4,.4)
    p(sho(['D6','D#6','G6','A6'],1.5),2.5,.42);p(pluck(hz('D3'),1.4,5),2.8,.5,-.2);p(pluck(hz('D#4'),1.1,7),3.12,.42,.3);p(pluck(hz('D4'),1.,5),3.3,.4,.2);p(odaiko(.8),3.2,.6)
    for q in(3.6,4.2):p(odaiko(.9),q,.95);p(ka(),q,.4,.4);p(pluck(hz('D3'),.5),q,.55);p(pluck(hz('A3'),.5),q+.1,.42,.3);p(pluck(hz('A#3'),.5),q+.2,.45,-.3)
    for i in range(12):p(shime(1),4.2+i*.05,.05+i*.028,(-1)**i*.5)
    p(A.rise(.6,120,900)*.4,4.2,.4)
    # it stands there
    for q,ns,ch in((4.8,['D1','D2','A2','D3'],['D3','A3','D4']),(5.6,['A#0','A#1','F2','A#2'],['F3','A#3','D4','F4']),(6.4,['D1','D2','A2','D#3'],['D4','A4','D5','D#5'])):p(brass(ns,1.7 if q>6 else .95,.03),q,.75);p(choir(ch,1.9 if q>6 else 1.,.07),q,.8)
    for i in range(16):
        q=4.8+i*B/2;p(odaiko(1 if i%4 else .85),q,(.95 if i%4==0 else .55 if i%4==3 else .28));p(shime(1),q+.1,.16,.4);p(shime(1.1),q,.13,-.4)
    for i,n in enumerate(['D4','D#4','A4','G4','D#4','D4','C4','D4','D4','G4','A4','A#4','D5','A#4','A4','A#4']):p(pluck(hz(n),.45),4.8+i*B/2,.34,.35*(-1)**i)
    p(odaiko(.6),8.,1.);p(brass(['D1','D2','A2'],1.5,.02),8.,.6);p(choir(['D3','A3','D4'],1.5,.03),8.,.45)
    L=int(9.6*SR);Y=room(m.X[:,:L].copy(),L,.17);Y/=np.abs(Y).max()/1.55;Y=np.tanh(Y)*.9;Y[:,-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))**1.5;return Y
def fight():
    # 16 bars at 150: drums that never stop, a low riff in the miyako-bushi scale, brass and voices on top
    bars=16;L=int(bars*4*B*SR);m=Mix(bars*4*B);p=m.put
    R=[['D2','D2','D#2','D2','A1','D2','G2','D#2'],['D2','D2','D#2','D2','A#1','A1','G1','A1']];top={'D':0,'A#':-4,'G':-7,'D#':1}
    CH=['D2','D2','A#1','D#2','D2','D2','G1','A1','D2','D2','A#1','D#2','G1','A#1','D#2','D2']
    ld=[('D5',1.5),('D#5',.5),('A5',2),('G5',.5),('A5',.5),('G5',.5),('D#5',.5),('D5',2),('A#4',1),('D5',1),('D#5',1),('G5',1),('A5',1.5),('A#5',.5),('A5',2),
        ('D6',1.5),('A#5',.5),('A5',1),('G5',1),('A5',3),('-',1),('G5',1),('D#5',1),('D5',1),('C5',.5),('D5',.5),('A4',3),('-',1)]
    for b in range(bars):
        t0=b*4*B;c=CH[b];r=hz(c)
        for q in range(16):
            g={0:1.,3:.5,6:.75,8:.9,11:.5,12:.6,14:.65}.get(q,0);x=t0+q*B/4
            if g:p(odaiko(1 if q%8 else .82),x,g*.62)
            p(shime(1 if q%2 else 1.08),x,.17 if q%4==2 else .08,.45)
            if q in(4,12):p(ka(),x,.34,-.4);p(A.hit(1.1),x,.3)
        if b%8==7:
            for q in range(8):p(odaiko(1.1+q*.03),t0+(2+q/4)*B,.35+.05*q,(-1)**q*.4)
        for i in range(8):
            f=r if i in(0,1,3,5) else hz(R[b%2][i]) if c=='D2' else r*(1 if i%3 else 1.0595);d=B/2*.94;e=np.minimum(1,(d-T(d))*60).clip(0,1)
            for s in(-1,1):p(lp(np.tanh((A.saw(f*(1+.002*s),d,.004)+A.saw(f*1.4983,d,.004)*.8)*2.6),3000)*e,t0+i*B/2,.15,s*.8)
            p(np.tanh(A.saw(f/(1 if f<60 else 2),d,.002,9)*1.7)*e,t0+i*B/2,.26);p(pluck(f*4,.32),t0+i*B/2,.15,.3*(-1)**i)
        if b%2==0:p(brass([c,c[:-1]+str(int(c[-1])+1)],1.3,.03),t0,.36)
        p(choir([c[:-1]+str(int(c[-1])+k) for k in(1,2)],4*B*1.05,.15),t0,.34)
    t=0
    for rep in(0,1):
        for n,l in ld:
            if n!='-':
                d=l*B
                if rep==0:p(pluck(hz(n),max(.5,d*1.3),4 if l>1 else 0),t,.42,.15);p(pluck(hz(n)/2,max(.5,d)),t,.25,-.2)
                else:p(brass([n,n[:-1]+str(int(n[-1])-1)],d*.98,.03),t,.34);p(choir([n],d,.05),t,.42);p(pluck(hz(n),.6),t,.28,.2)
            t+=l*B
    Y=m.X[:,:L].copy();w=m.X[:,L:];Y[:,:w.shape[1]]+=w;Y=room(Y,L,.10,True);Y/=np.abs(Y).max()/1.7;Y=np.tanh(Y)*.86
    a=int(.5*SR);return np.concatenate([Y[:,-a:],Y,Y[:,:a]],1),L/SR
def save(k,w):
    f=tempfile.mktemp('.wav');wavfile.write(f,SR,(w.T.clip(-1,1)*32767).astype('int16'));subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-b:a','112k',f'{OUT}{k}.mp3'],check=True);os.remove(f)
if __name__=='__main__':
    save('oni',entrance());w,L=fight();save('onib',w);j=json.load(open(OUT+'audio.json'));j['onib']=L;json.dump(j,open(OUT+'audio.json','w'));print(L)
