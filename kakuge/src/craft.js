// ---------- fine work for the later fighters. every one has a set of pieces of their own, painted once when the fighter is loaded:
// 0 = the round emblem, 1 = the small piece that gathers, 2 = one more for those who have it.
// a move is told in three steps: something gathers, the blow, and what is left of it. only pictures: nothing here touches the fight itself.
// the emblem lies on the floor or stands behind the bodies, never on top of them
const CRF=(()=>{
const C={ // dark, middle, light, edge
H:['#1d4f7a','#7fd0ee','#f3fdff','#0c2038'],B:['#33204a','#8d6bb0','#eadcff','#150a22'],U:['#a83c06','#ffa42a','#fff3c0','#3d1403'],D:['#5e0d0c','#dd3a2a','#ffd9c4','#1f0405'],
J:['#4b3b33','#a98a72','#eddcc8','#1c1411'],Q:['#3f7a10','#a9e02e','#f8ffd2','#17300a'],L:['#23546e','#7ccbe6','#f2fcff','#0a1c28'],V:['#8a5d10','#e9bd52','#fffbe6','#2e1d05'],
X:['#8f6a05','#ffd433','#fffdea','#302303'],W:['#125a86','#56bfe4','#f0fdff','#06243a'],Z:['#9c2f08','#ff8a26','#ffeeb4','#381003'],F:['#6a1a96','#cf72f5','#fff2d4','#230634']};
const T=TAU,cs=Math.cos,sn=Math.sin,NM=c=>'cr'+c;let g,K,sd=1;const R=(a,b)=>{sd=(sd*16807)%2147483647;return a+(b-a)*sd/2147483647};
// a solid thing: dark edge, light from the upper left, a bright line inside the upper edge and a dark one inside the lower
const solid=(fn,o={})=>{const c=o.c||K,r=o.r||230,G=g.createLinearGradient(-r*.5,-r,r*.5,r);G.addColorStop(0,c[2]);G.addColorStop(.42,c[1]);G.addColorStop(1,c[0]);const P=new Path2D;fn(P);g.lineJoin='round';g.strokeStyle=c[3];g.lineWidth=o.e??12;g.stroke(P);g.fillStyle=G;g.fill(P,o.eo?'evenodd':'nonzero');g.save();g.clip(P,o.eo?'evenodd':'nonzero');g.lineWidth=o.b??9;g.translate(3,4);g.strokeStyle='rgba(255,255,255,.75)';g.stroke(P);g.translate(-7,-9);g.strokeStyle='rgba(0,0,0,.28)';g.stroke(P);g.restore()},
 poly=(P,l)=>{l.forEach(([x,y],i)=>i?P.lineTo(x,y):P.moveTo(x,y));P.closePath()},
 ring=(a,b,o)=>solid(P=>{P.arc(0,0,a,0,T);P.moveTo(b,0);P.arc(0,0,b,0,T,true)},{eo:1,...o}),
 line=(fn,w,col)=>{const P=new Path2D;fn(P);g.lineCap='round';g.lineJoin='round';g.strokeStyle=K[3];g.lineWidth=w+6;g.stroke(P);g.strokeStyle=col||K[1];g.lineWidth=w;g.stroke(P);g.strokeStyle=K[2];g.lineWidth=w*.35;g.stroke(P)},
 // a crescent: thick in the middle, two points
 moon=(r,th,a0,a1,o)=>solid(P=>{const n=22;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P[i?'lineTo':'moveTo'](cs(a)*r,sn(a)*r)}for(let i=n;i>=0;i--){const u=i/n,a=a0+(a1-a0)*u,q=r-th*sn(u*Math.PI)**.8;P.lineTo(cs(a)*q,sn(a)*q)}P.closePath()},o),
 tongue=(P,x,y,w,h,k=0)=>{P.moveTo(x-w/2,y);P.bezierCurveTo(x-w*.75,y-h*.45,x-w*.05+k*w,y-h*.5,x+k*w,y-h);P.bezierCurveTo(x+w*.25+k*w,y-h*.55,x+w*.8,y-h*.4,x+w/2,y);P.quadraticCurveTo(x,y+w*.35,x-w/2,y)},
 // a stone with flat faces
 rock=(x,y,r,q=1,rot=0)=>{const n=7,l=[];for(let i=0;i<n;i++){const a=i/n*T+rot,d=r*R(.78,1.1);l.push([x+cs(a)*d,y+sn(a)*d*q])}const m=[x+R(-.2,.2)*r,y-r*q*.18];g.lineJoin='round';g.strokeStyle=K[3];g.lineWidth=10;const P=new Path2D;poly(P,l);g.stroke(P);for(let i=0;i<n;i++){const a=l[i],b=l[(i+1)%n],u=cl(.5+((m[1]-(a[1]+b[1])/2)+(m[0]-(a[0]+b[0])/2)*.6)/r*.55);const mixc=(p,q2,t)=>'rgb('+[1,3,5].map(k=>Math.round(mix(parseInt(p.substr(k,2),16),parseInt(q2.substr(k,2),16),t)))+')';g.fillStyle=u<.5?mixc(K[0],K[1],u*2):mixc(K[1],K[2],u*2-1);const F_=new Path2D;poly(F_,[a,b,m]);g.fill(F_);g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=2;g.stroke(F_)}},
 spin=(n,fn)=>{for(let i=0;i<n;i++){g.save();g.rotate(i/n*T);fn(i);g.restore()}},
 note=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);solid(P=>{P.ellipse(-20,52,34,25,-.35,0,T);P.moveTo(8,50);P.lineTo(8,-78);P.quadraticCurveTo(24,-40,56,-26);P.quadraticCurveTo(42,-12,20,-34);P.lineTo(20,50);P.closePath()},{r:90,e:10,b:5});g.restore()},
 gear=(r,n,h)=>{solid(P=>{for(let i=0;i<n;i++){const a=i/n*T,w=T/n;for(const[k,q]of[[0,1],[.12,1.17],[.42,1.17],[.54,1]])P[i||k?'lineTo':'moveTo'](cs(a+w*k)*r*q,sn(a+w*k)*r*q)}P.closePath();P.moveTo(h,0);P.arc(0,0,h,0,T,true)},{eo:1,r});spin(6,()=>solid(P=>P.arc(0,-(r+h)/2,r*.07,0,T),{r:20,e:4,b:2,c:[K[2],K[0],K[3],K[3]]}))},
 fishy=(s)=>solid(P=>{P.moveTo(-95*s,0);P.bezierCurveTo(-50*s,-48*s,40*s,-44*s,62*s,-4*s);P.lineTo(104*s,-36*s);P.lineTo(92*s,2*s);P.lineTo(104*s,38*s);P.lineTo(62*s,6*s);P.bezierCurveTo(40*s,44*s,-50*s,46*s,-95*s,0);P.closePath()},{r:80*s,e:8,b:5});
// the pieces, one after another
const ART={
H:[()=>{ring(236,214);spin(3,()=>{moon(200,74,-.2,1.5)});for(let i=0;i<36;i++){const a=i/36*T;line(P=>{P.moveTo(cs(a)*225,sn(a)*225);P.lineTo(cs(a+.07)*225,sn(a+.07)*225)},4)}solid(P=>P.arc(0,0,44,0,T),{r:44})},
 ()=>solid(P=>poly(P,[[0,-190],[58,-20],[22,170],[-36,120],[-60,-40]]))],
B:[()=>{ring(238,206);spin(18,()=>solid(P=>poly(P,[[-28,-208],[28,-208],[0,-138]]),{r:200,e:7,b:5}));ring(92,70);spin(4,()=>solid(P=>poly(P,[[-9,-92],[9,-92],[6,-140],[-6,-140]]),{e:6,b:3}));solid(P=>P.arc(0,0,34,0,T),{r:34})}],
U:[()=>{ring(180,140,{c:['#3a3230','#8c7f78','#efe6dc','#140d0a']});spin(16,i=>solid(P=>tongue(P,0,-168,48,i%2?52:70,.18),{r:230,e:6,b:4}));spin(4,()=>solid(P=>poly(P,[[-10,-140],[10,-140],[8,-52],[-8,-52]]),{e:7,b:3,c:['#3a3230','#8c7f78','#efe6dc','#140d0a']}));ring(60,36,{c:['#3a3230','#8c7f78','#efe6dc','#140d0a']})}],
J:[()=>{for(let i=0;i<13;i++){const a=i/13*T;rock(cs(a)*186,sn(a)*186,i%2?50:40,1,a)}for(let i=0;i<8;i++){const a=i/8*T+.2;rock(cs(a)*98,sn(a)*98,24,1,a)}},
 ()=>{rock(0,0,175,.92,.4)}],
Q:[()=>{spin(5,()=>moon(230,70,0,1.12));spin(5,()=>moon(140,42,.4,1.5,{e:8}))},
 ()=>{solid(P=>{P.moveTo(0,-190);P.bezierCurveTo(120,-90,100,80,0,190);P.bezierCurveTo(-100,80,-120,-90,0,-190)});line(P=>{P.moveTo(0,-150);P.lineTo(0,170);for(const y of[-70,0,70]){P.moveTo(0,y+26);P.lineTo(50,y-16);P.moveTo(0,y+26);P.lineTo(-50,y-16)}},7)}],
L:[()=>{ring(236,222,{e:6,b:3});for(let i=0;i<60;i++){const a=i/60*T,k=i%5?200:182;line(P=>{P.moveTo(cs(a)*214,sn(a)*214);P.lineTo(cs(a)*k,sn(a)*k)},i%5?2:5)}ring(150,138,{e:6,b:3});spin(4,()=>{solid(P=>poly(P,[[-15,-172],[15,-172],[0,-118]]),{e:6,b:3});moon(122,18,-1.15,-.42,{e:5,b:3})});solid(P=>P.arc(0,0,12,0,T),{r:12,e:5,b:2})},
 ()=>{solid(P=>{for(let i=0;i<6;i++){const a=i/6*T+T/12;P[i?'lineTo':'moveTo'](cs(a)*180,sn(a)*180)}P.closePath();P.moveTo(100,0);P.arc(0,0,100,0,T,true)},{eo:1});solid(P=>P.arc(0,0,58,0,T),{r:58})},
 ()=>gear(196,14,86)],
V:[()=>{for(let i=0;i<5;i++)line(P=>P.arc(0,0,132+i*24,0,T),4);spin(8,i=>note(0,-(148+[40,10,58,24,46,4,60,30][i]),.62));ring(104,88,{e:7});note(4,8,1)},
 ()=>note(-8,18,2.0)],
X:[()=>{ring(238,226,{e:5,b:3});for(let i=0;i<72;i++){const a=i/72*T,k=i%6?212:200;line(P=>{P.moveTo(cs(a)*222,sn(a)*222);P.lineTo(cs(a)*k,sn(a)*k)},i%6?2:4)}line(P=>{for(let i=0;i<3;i++){const a=i/3*T-T/4;P[i?'lineTo':'moveTo'](cs(a)*194,sn(a)*194)}P.closePath()},8);line(P=>{for(let i=0;i<4;i++){const a=i/4*T;P[i?'lineTo':'moveTo'](cs(a)*194,sn(a)*194)}P.closePath()},4);line(P=>P.arc(0,0,97,0,T),6);spin(3,()=>solid(P=>P.arc(0,-194,13,0,T),{r:13,e:5,b:2}))},
 ()=>{solid(P=>{poly(P,[[-150,150],[170,150],[-150,-170]]);P.moveTo(-92,92);P.lineTo(-92,-34);P.lineTo(36,92);P.closePath()},{eo:1})}],
W:[()=>{ring(236,218,{e:7,b:4});ring(66,52,{e:6,b:3});spin(2,()=>{g.translate(0,-142);fishy(1.12)});spin(2,()=>{g.rotate(1.57);moon(190,22,-1.95,-1.2,{e:6,b:4})})},
 ()=>solid(P=>{P.moveTo(0,-180);P.bezierCurveTo(20,-80,120,0,110,80);P.bezierCurveTo(100,200,-100,200,-110,80);P.bezierCurveTo(-120,0,-20,-80,0,-180)})],
Z:[()=>{const I=['#3a3430','#9b9189','#f3ece3','#15100d'];spin(18,i=>solid(P=>tongue(P,0,-176,46,i%3?46:66,-.2),{r:230,e:6,b:4}));ring(186,150,{c:I});for(const k of[-.78,.78]){g.save();g.rotate(k);solid(P=>P.rect(-9,-70,18,200),{e:7,b:3,c:['#5d3312','#b67a3c','#f0c48a','#22100a']});solid(P=>P.rect(-46,-128,92,64),{r:90,e:8,b:5,c:I});for(let i=0;i<4;i++)for(let j=0;j<2;j++)solid(P=>P.rect(-38+i*21,-118+j*24,12,14),{r:20,e:2,b:2,c:I});g.restore()}}]};
const bake=c=>{const n=NM(c);if(SHT[n]||!ART[c])return;const S=LITE?320:512,A=ART[c],cv=document.createElement('canvas');cv.width=S*A.length;cv.height=S;g=cv.getContext('2d');K=C[c];A.forEach((fn,i)=>{sd=77+i;g.save();g.beginPath();g.rect(i*S,0,S,S);g.clip();g.translate((i+.5)*S,S/2);g.scale(S/512,S/512);fn();g.restore()});SHT[n]={t:tex(cv)};cv.width=cv.height=0;g=null},
 uv=(c,i)=>{const n=ART[c].length;return[(i+.004)/n,.004,(i+.996)/n,.996]},
 pc=(c,i,x,y,w,h,r,a)=>{const s=SHT[NM(c)];if(!s||a<.01||!ART[c][i])return;quad(s.t,x,y,w,h,r,...uv(c,i),1,1,1,a,0)},
 // the emblem as a plate in the room: sq = how far it is turned away, up = lying on the floor instead of standing
 flo=(c,x,w,r,a,y=GY+8,sq=.24)=>{const s=SHT[NM(c)];if(!s||a<.01)return;const C_=cs(r)*w/2,S_=sn(r)*w/2,p=(u,v)=>[x+u*C_-v*S_,y+(u*S_+v*C_)*sq];quad4(s.t,[p(-1,-1),p(1,-1),p(-1,1),p(1,1)],uv(c,0),1,1,1,a,0)},
 out=u=>1-(1-u)**3,has=c=>c=='D'||!!SHT[NM(c)],mid=f=>GY-f.y-f.c.h*.55,HOT={U:'pan',Z:'fire',D:'roar',B:'trap'},pic=(n,x,y,w,r,a,fl=1)=>{const[W,H]=FXD[n];fxp(n,x,y,w*fl,w*H/W,r,a)};
// ---- the steps. n = how long
const S={
 // it comes in from all round and meets at the hand
 gather:(f,n,R0=210,k=6)=>{const c=f.ch,s0=rnd(TAU),F=f.face;if(HOT[c]){const pl=PAL[HOT[c]]||PAL.fire;fxl(n,e=>{if(G.stop>0||e.t===e.lt||e.t>n-5)return;e.lt=e.t;const p=palm(f);for(let i=0;i<2;i++){const a=rnd(TAU),r=R0*rnd(.6,1.05),l=11;P({x:p[0]+cs(a)*r,y:p[1]+sn(a)*r,vx:-cs(a)*r/l+f.vx,vy:-sn(a)*r/l,l,s0:rnd(26,40),s1:8,rot:a+1.57,k:c=='D'||c=='B'?STREAK:FLAME+(Math.random()*4|0),pal:pl,a:.8,...(c=='D'||c=='B'?{st:1}:{})})}},{kp:1});return}
  fxl(n,(e,u)=>{const p=palm(f);for(let i=0;i<k;i++){const v=cl(u*1.25-i*.035),a=s0+i/k*T+v*1.9,r=R0*(1-v)**1.4*(.8+.2*(i%3)),z=(i%2?40:54)*(1-v*.5);pc(c,1,p[0]+cs(a)*r,p[1]+sn(a)*r*.8,z*F,z,c=='V'||c=='W'?.15*sn(a):a+1.57,.85*cl(v*5)*cl((1-v)*6))}},{kp:1})},
 // the emblem on the floor under them (or at x)
 floor:(f,n,w=520,x=null)=>{const c=f.ch,d=f.face;if(c=='D')return S.up(f,n,'ac',w*.9,0,{dy:w*.12,a:.85});if(c=='Q')return S.swirl(f,n,w*1.1);fxl(n,(e,u)=>{const z=out(cl(u*3.2));flo(c,x??f.x,w*(.5+.5*z),d*(e.t*.035+z*1.2),.72*cl(u*9)*cl((1-u)*3.2))},{back:true,kp:1})},
 // standing in front of the hand, seen half from the side: what is thrown goes through it
 gate:(f,n,w=330,dx=70)=>{const c=f.ch;let p0=null;fxl(n,(e,u)=>{const p=palm(f);if(u<.45||!p0)p0=[p[0]+f.face*dx,p[1]];const z=out(cl(u*3)),k=1+.35*cl((u-.45)/.55),s_=SHT[NM(c)];if(!s_)return;for(const[q,s]of[[1,1],[.55,-1]]){const W=w*q*z*k,r=s*e.t*.09,C_=cs(r)*W/2,S_=sn(r)*W/2,P_=(a,b)=>[p0[0]+(a*C_-b*S_)*.36+(s<0?f.face*34:0),p0[1]+a*S_+b*C_];quad4(s_.t,[P_(-1,-1),P_(1,-1),P_(-1,1),P_(1,1)],uv(c,0),1,1,1,.7*cl(u*8)*cl((1-u)*2.6),0)}},{back:true,kp:1})},
 // a picture that rides along behind the body while they rush, and stays a moment longer in the air
 ride:(f,n,p,o={})=>{const F=f.face,w=o.w||380,L=[];fxl(n+9,(e,u)=>{const live=e.t<n&&f.st=='atk'&&!f.touch;if(live){if(e.t%4==1&&L.length<3)L.push([f.x,f.y,e.t]);e.px=f.x;e.py=f.y}const W=w*(.75+.25*out(cl(e.t/6)));for(const[x,y,t]of L){const v=cl((e.t-t)/13);pic(p,x+F*(o.dx||0)-F*36*v,GY-y-(o.dy||300),W*(.85-.15*v),(o.r||0)*F,.3*(1-v)*(e.t>t?1:0),F*(o.fl||1))}pic(p,(e.px??f.x)+F*(o.dx||0),GY-(e.py??f.y)-(o.dy||300),W,(o.r||0)*F,(o.a||.8)*cl(e.t/2)*(live?1:cl((n+9-e.t)/9)),F*(o.fl||1))},{back:!o.front,kp:1})},
 // pushed up out of the floor, a moment there, and gone
 up:(f,n,p,w,dx=110,o={})=>{const F=f.face,x=f.x+F*dx,[W,H]=FXD[p];fxl(n,(e,u)=>{const z=e.t<6?.25+.83*sn(e.t/6*1.57):1.08-.08*cl((e.t-6)/4),h=w*H/W*z;pic2(p,x,GY+(o.dy??26)-h/2,w*(1.1-.1*z)*F,h,(o.a||.88)*cl(e.t/2)*cl((1-u)*2.6))},{back:true,kp:1})},
 // stone in three steps, each a picture of its own
 stone:(f,n,h,dx)=>{const x=f.x+f.face*dx;fxl(n,(e,u)=>burstUp('as',e.t,n,h,x,f.face<0),{back:true,kp:1})},
 // a low whirl of air round the feet
 swirl:(f,n,w)=>fxl(n,(e,u)=>{const k=1+(e.t>>1)%3,q=out(cl(u*3.5));pic2('mt'+k,f.x,GY+20-w*.24*q,w*q,w*.52*q,.62*cl(e.t/2)*cl((1-u)*3))},{back:true,kp:1}),
 // small things of their own circling the body, behind it and in front of it
 orbit:(f,n,i,k,o={})=>{const c=f.ch,w=o.w||90,r=o.r||230,dy=o.dy||330,sp=o.sp||.12;for(const hf of[0,1])fxl(n,(e,u)=>{const z0=out(cl(u*3));for(let j=0;j<k;j++){const a=e.t*sp*f.face+j/k*T,z=sn(a);if((z>0?1:0)!=hf)continue;const q=(.8+.24*z)*(j%2?.8:1),y=GY-f.y-dy*z0-(j%3)*60+z*52;pc(c,i,f.x+cs(a)*r,y,w*q,w*q,e.t*.05*(j%2?1:-1),(hf?.95:.7)*cl(e.t/3)*cl((1-u)*4))}},{back:!hf,kp:1})},
 // left on the floor: small pieces lie down and go
 rest:(f,x,k=5)=>{const c=f.ch,L=[...Array(k)].map((_,i)=>[(i-(k-1)/2)*74+rnd(-20,20),rnd(70,190),rnd(TAU),rnd(30,50)]);fxl(34,(e,u)=>{for(const[a,h,r,z]of L){const v=cl(e.t/15),y=h*4*v*(1-v);pc(c,1,x+a*(.35+.65*v),GY-10-y,z,z*(v<1?1:.55),r+(1-v)*3.2,.9*cl((1-u)*3))}},{back:true,kp:1})},
 // water: the wind pictures in the colour of the sea, and drops that fall back
 drops:(x,y,k=7,p=1)=>{for(let i=0;i<k;i++)P({x:x+rnd(-60,60),y:y-10,vx:rnd(-8,8)*p,vy:-rnd(8,20)*p,g:.75,l:34,s0:rnd(20,36),s1:12,k:GLOW,add:0,a:.9,pal:[[.72,.92,1],[.72,.92,1],[.72,.92,1]]})},
 spout:(x,n,w,h)=>{fxl(n,(e,u)=>{const z=e.t<7?.3+.78*sn(e.t/7*1.57):1.08-.08*cl((e.t-7)/4),k=1+(e.t>>2)%3,al=.85*cl(e.t/2)*cl((1-u)*2.6);tin('mt'+k,x,GY+24-h*z/2,w*(1.15-.15*z)*(k==2?-1:1),h*z,0,al,SEA)},{back:true,kp:1});S.drops(x,GY,10)},
 wave:(f,n,o={})=>{const F=f.face,w=o.w||420;fxl(n+8,(e,u)=>{const live=e.t<n&&f.st=='atk';if(live){e.px=f.x;e.py=f.y}const W=w*(.7+.3*out(cl(e.t/6)));tin('mb',(e.px??f.x)+F*(o.dx||0),GY-(e.py??f.y)-(o.dy||250),W*F,W*1.05,((o.r||0)+(o.vr||0)*e.t)*F,.8*cl(e.t/2)*(live?1:cl((n+8-e.t)/8)),SEA)},{back:true,kp:1})}},
 SEA=[.50,.86,1.25],tin=(n,x,y,w,h,r,a,c)=>{if(SHT[n]&&a>.01)quad(SHT[n].t,x,y,w,h,r,0,0,1,1,...c,a,0)},
 pic2=(n,x,y,w,h,a)=>fxp(n,x,y,w,h,0,a);
// ---- the mark each of them leaves where a heavy blow lands: behind the one who is hit. thin lines for those who draw, their own stuff for the rest
const em=(c,z0,z1,sp)=>(e,u,x,y,d)=>{const z=z0+(z1-z0)*out(cl(u*2.2));flo(c,x,z,e.t*sp*d,.55*cl(e.t/2)*cl((1-u)*2.4),y,1)},
 two=(col)=>(e,u,x,y,d)=>{const z=440*(.7+.3*out(u)),a=.7*cl(e.t/2)*cl((1-u)*2.4);for(const k of[1,-1])tin('mb',x-d*30*k,y,z*d*k,z*1.05,(.7+e.t*.07)*d*k,a,col)},
 HIT={L:em('L',720,500,.07),V:em('V',330,600,.03),X:em('X',700,500,.08),Q:two([1,1,1]),W:two(SEA),
 H:(e,u,x,y,d)=>pic('hc6',x,y,470*(.6+.5*out(u)),e.t*.02*d,.7*cl(e.t/2)*cl((1-u)*2.2),d),
 U:(e,u,x,y,d)=>pic('uf2',x+d*40,y,430*(.7+.4*out(u)),(-.5+e.t*.05)*d,.75*cl(e.t/2)*cl((1-u)*2.2),d),
 D:(e,u,x,y,d)=>pic('ds1',x+d*150*out(u),y,430*(.6+.6*out(u)),0,.7*cl(e.t/2)*cl((1-u)*2.2),d),
 J:(e,u,x,y,d)=>{for(let i=0;i<7;i++){const v=e.t,a=-.4+i*.62,q=26+i%3*12;pc('J',1,x+cs(a)*(60+v*15),y-sn(a)*(50+v*13)+v*v*.55,q,q,v*.13*(i%2?1:-1),.95*cl((1-u)*3))}},
 B:(e,u,x,y,d)=>0,Z:(e,u,x,y,d)=>0},
 HITP={W:(x,y)=>S.drops(x,y,8),J:(x,y)=>dust(x,4,1.2),Z:(x,y)=>flames(x,y,7,95,PAL.fire,9,5,26),B:(x,y)=>smoke(x,y,7,120,[.40,.32,.50],.5,7)};
for(const k of['up','floor','ride','swirl','wave','stone'])S[k]=(old=>(f,...a)=>PLM.takes(f)?0:old(f,...a))(S[k]);
const at=(c,m,fn)=>{const M_=MV[c]&&MV[c][m];if(!M_)return;const old=M_.fx;M_.fx=function(f,o,t,X,Y,F,q){old&&old.call(this,f,o,t,X,Y,F,q);if(has(c)&&f.ch==c)fn(f,o,t,X,F)}},
 w=(o)=>(f,O,t,X,F)=>{for(const k in o)if(t==k)o[k](f,O,X,F)};
at('H','s1',w({1:f=>S.gather(f,11),10:f=>S.gate(f,18)}));at('H','s2',w({1:f=>S.gather(f,8,170,5)}));at('H','s3',w({4:f=>S.up(f,26,'hc5',560,40),5:(f,o,X,F)=>S.floor(f,24,420,X+F*40)}));at('H','s5',w({9:(f,o,X,F)=>S.floor(f,40,380,X+F*250)}));
at('B','s1',w({8:(f,o,X,F)=>S.floor(f,34,380,X+F*230)}));at('B','s2',w({3:f=>S.floor(f,16,420),13:f=>S.floor(f,24,420)}));at('B','s3',w({1:f=>S.gather(f,8,190),14:(f,o,X,F)=>S.floor(f,26,460,X+F*150)}));at('B','s5',w({2:f=>S.floor(f,40),8:f=>S.gather(f,26,260)}));
at('U','s1',w({1:f=>S.gather(f,11,190)}));at('U','s2',w({2:f=>S.floor(f,28,440)}));at('U','s3',w({3:f=>S.floor(f,28,440,f.x+f.face*110),6:f=>S.up(f,26,'uf6',330,115)}));at('U','s5',w({1:f=>S.gather(f,11,170),10:(f,o,X,F)=>S.floor(f,40,400,X+F*240)}));
at('D','s1',w({1:f=>S.gather(f,13,230),13:f=>S.ride(f,8,'ds1',{w:420,dx:190,dy:430})}));at('D','s2',w({1:f=>S.gather(f,11,230),11:f=>S.ride(f,14,'ds6',{w:400,dx:-70,dy:270,r:-.5,a:.7})}));at('D','s3',w({6:f=>S.up(f,26,'ds6',400,130)}));at('D','s5',w({1:f=>S.gather(f,16,260)}));
at('J','s1',w({2:f=>S.floor(f,18,420),12:(f,o,X,F)=>S.rest(f,X+F*170,4)}));at('J','s2',w({1:f=>S.floor(f,18,480),2:f=>S.orbit(f,18,1,4,{w:70,r:190,dy:260,sp:.3}),11:(f,o,X)=>S.up(f,22,'ac',420,-20,{dy:60,a:.8})}));at('J','s3',w({5:f=>S.stone(f,34,430,120),18:(f,o,X,F)=>S.rest(f,X+F*90,5)}));at('J','s5',w({2:f=>S.floor(f,42,560),3:f=>S.orbit(f,38,1,5,{w:92,r:260,dy:250,sp:.11}),36:(f,o,X)=>S.rest(f,X,6)}));
at('Q','s1',w({5:f=>S.ride(f,13,'mb',{w:400,dx:-120,dy:130,fl:1}),20:f=>S.ride(f,8,'mb',{w:380,dx:80,dy:260,r:-.9})}));at('Q','s2',w({5:f=>S.ride(f,19,'mb',{w:420,dx:-110,dy:110})}));at('Q','s3',w({1:f=>S.gather(f,8,200),4:f=>S.up(f,28,'mt2',460,20)}));at('Q','s5',w({4:f=>S.floor(f,34,560)}));
at('L','s1',w({1:f=>S.gather(f,11,190,6),9:f=>S.gate(f,20)}));at('L','s2',w({1:f=>S.gather(f,13,220,7),2:f=>S.floor(f,24,440),12:f=>S.gate(f,18,400,40)}));at('L','s3',w({3:f=>S.floor(f,30,460),4:f=>S.orbit(f,24,2,2,{w:110,r:170,dy:180,sp:.2})}));
at('L','s5',w({2:f=>S.floor(f,30,460),4:(f,o)=>{fxl(30,(e,u)=>{const z=900-420*out(cl(u*2)),y=mid(o);flo('L',o.x,z,(1-out(cl(u*2)))*2,.8*cl(e.t/4)*cl((1-u)*4),y,1)},{back:true,kp:1});fxl(30,(e,u)=>{for(let i=0;i<2;i++)pc('L',2,f.x+(i?-70:70),GY-f.y-600-i*44,i?78:112,i?78:112,(i?-1.4:1)*e.t*.12+i*.2,.85*cl(e.t/3)*cl((1-u)*4))},{back:true,kp:1})}}));
at('V','s1',w({1:f=>S.gather(f,11),9:f=>S.gate(f,20)}));at('V','s2',w({1:f=>S.floor(f,26,460),11:f=>S.gate(f,22,420,90)}));at('V','s3',w({5:(f,o,X,F)=>S.floor(f,34,520,X+F*105)}));at('V','s5',w({4:f=>S.floor(f,36,600)}));
at('X','s1',w({1:f=>S.gather(f,11,190,5),9:f=>S.gate(f,20)}));at('X','s2',w({1:f=>S.floor(f,28,460),9:f=>S.gate(f,18,340,90)}));at('X','s3',w({2:f=>S.floor(f,34,480),3:f=>S.orbit(f,26,1,3,{w:100,r:220,dy:240,sp:.24})}));
at('W','s1',w({8:f=>S.floor(f,36,380)}));at('W','s2',w({1:f=>S.gather(f,8,190,6),6:f=>S.wave(f,13,{w:460,dx:170,dy:330,r:-.5,vr:.06})}));at('W','s3',w({3:f=>S.floor(f,30,440),6:(f,o,X,F)=>PLM.takes(f)?S.drops(X+F*110,GY,10):S.spout(X+F*110,28,470,560)}));at('W','s5',w({4:(f,o,X)=>{S.wave(f,17,{w:420,dx:-90,dy:150});S.drops(X,GY,5,.7)},12:(f,o,X)=>S.drops(X,GY,5,.7),20:(f,o,X)=>S.drops(X,GY,5,.7),26:f=>S.wave(f,9,{w:380,dx:130,dy:300,r:-.3})}));
at('Z','s2',w({1:f=>S.gather(f,9,190),2:f=>S.floor(f,24,440)}));at('Z','s3',w({3:f=>S.floor(f,30,460),6:(f,o,X,F)=>{for(let i=0;i<3;i++)flames(X+F*(190+i*20),GY-60-i*170,4,110-i*18,PAL.fire,5,9,28)}}));at('Z','s5',w({2:f=>S.floor(f,50,560)}));
for(const c in C){FXC[c]=[...(FXC[c]||[]),NM(c)];for(const m of['su','su2'])at(c,m,w({1:f=>{S.floor(f,46,820);S.gather(f,18,300,9)}}))}
loadCh=(old=>l=>old(l).then(r=>{for(const c of l)if(ART[c]&&LC[c])bake(c);return r}))(loadCh);
hAfter=(old=>(a,d,h,o)=>{old(a,d,h,o);if(h.k!='h'||a.gold>0||G.tick-(a.crT??-99)<9)return;if(PLM.has(a.ch)){a.crT=G.tick;PLM.hit(a,d);HITP[a.ch]&&HITP[a.ch](d.x,cl(GY-d.y-d.c.h*.56,120,GY-60));return}if(!HIT[a.ch]||!has(a.ch))return;a.crT=G.tick;const x=d.x,y=cl(GY-d.y-d.c.h*.56,120,GY-60),q=a.x<d.x?1:-1;fxl(22,(e,u)=>HIT[a.ch](e,u,x,y,q),{back:true,kp:1});HITP[a.ch]&&HITP[a.ch](x,y)})(hAfter);
return{bake,S,HIT,ART}})();
