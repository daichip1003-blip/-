// ---------- show: how big a blow looks. weak ones stay quick, medium ones bend the body, heavy ones stop the world, push the picture and throw the other one across the stage.
// a shadow or a move needs nothing special: everything here reads the hit itself (kind, push, launch), so new ones join in by themselves.
// what decides the fight (speed, bounce, G.stop) is set the same way on both devices; everything else is only for the eye
const SHW=()=>G.sw||(G.sw={x:0,y:0,z:1,r:0,r0:0,vx:0,vy:0,vz:0,vr:0,kx:0,kv:0,ax:0,ay:0,az:1,ev:null,qk:0,dk:0,ph:0,cr:[],hb:0});
const shF=f=>f.q_||(f.q_={r:0,r0:0,rn:0,sp:0,x:null,y:0,x0:0,y0:0,cx:0,cy:0,n:0,s:0,sv:0,hv:0,h:0,h0:0,hn:0,w:0,sq:0,tr:[],tier:0,bo:0,st:'',vy:0,cb:0});
let AL=1;
const lowQ=()=>Q.parts<.45;
// ---- how heavy was it? 0 light, 1 medium, 2 heavy, 3 the ones that send you flying, 4 the last blow of the match
hurt=(old=>(a,d,h,hx,hy,o={})=>{const r=old(a,d,h,hx,hy,o);if(r=='hit'&&G.mode!='sim')shHit(a,d,h,hx,hy,o);return r})(hurt);
function shHit(a,d,h,hx,hy,o){const s=SHW(),q=shF(d),big=h.k=='h',fly=d.st=='launch',dir=-d.face,last=d.dead&&G.last,sm=big&&fly&&!d.dead&&(h.gb||h.kb>=20),T=last?4:sm||d.dead?3:big?2:h.k=='m'?1:0;
 q.tier=fly?T:0;
 if(sm){d.vx*=1.4;if(d.vy>0)d.vy=Math.max(d.vy,14)+5;d.bounce=1;G.stop=Math.max(G.stop,o.stop&&o.stop<6?13:20)}
 if(last){d.vx=dir*21;d.vy=19;G.stop=Math.max(G.stop,30)}
 q.sv+=[.012,.045,.05,.03,.03][T];q.sp=fly&&T>=3&&!(d.vy<0)?1:0;
 // the sound grows with the combo and with the weight
 const c=a.combo;if(c>2&&T<3)sfx('hitL',.22,Math.min(2,1+c*.06),d.x);if(c>4&&c%5==0){sfx('don',.5,1+c*.02);sfx('swH',.35,1.5)}
 if(T==2){sfx('land',.8,.75,d.x);sfx('explode',.16,1.5,d.x)}if(T>2){sfx('hitH',.9,.66,d.x);sfx('land',1,.55,d.x);sfx('explode',.34,.8,d.x)}if(T>3)sfx('quake',.8,.8);
 if(T<2)return;const pw=[0,0,.34,1,1.7][T];if(!s.ev||s.ev.t>14||pw>=s.ev.pw)s.ev={t:0,x:hx,y:hy,dir,pw,d,rel:0,last};if(T>2)s.qk=Math.max(s.qk,.55);s.dk=Math.max(s.dk,T>3?.8:T>2?.42:0);if(last)POST.flash[3]=0}
// ---- one step of each body, called once per tick
moStep=(old=>f=>{old(f);shStep(f)})(moStep);
function shStep(f){const s=SHW(),q=shF(f),fin=!!G.fin,o=f.op,g=GR*.92;q.r0=q.r;q.h0=q.h;q.x0=q.x??f.x;q.y0=q.y;
 // slow motion moves the fight every third tick; glide between so it never stutters
 const slow=G.slow>0||G.slowE>0&&f.side==1;if(q.cx!=f.x||q.cy!=f.y){q.cx=f.x;q.cy=f.y;q.n=0}else q.n++;
 if(q.x==null||!slow||Math.abs(q.x-f.x)>160||Math.abs(q.y-f.y)>160){q.x=f.x;q.y=f.y}else{const k=1/Math.max(1,3-q.n);q.x+=(f.x-q.x)*k;q.y+=(f.y-q.y)*k}
 if(f.st!=q.st){const w=q.st;q.st=f.st;if(f.st=='intro'){q.r=q.r0=q.h=q.h0=q.hv=q.s=q.sv=0;q.tr=[];q.tier=0}
  if(f.st=='down'&&w=='launch'&&!fin){if(q.tier>1)shLand(f,q);if(f.c.sh&&f.sk&&!f.c.sh.po){const r=q.r*f.face,c=Math.cos(r),z=Math.sin(r),k=f.sk;for(let i=0;i<14;i+=2){const x=k[i],y=k[i+1]-.45;k[i]=x*c+y*z;k[i+1]=Math.max(.02,-x*z+y*c+.16)}}q.r=q.r0=0}if(f.st=='win'){q.hv=15;q.wn=3}}
 const step=G.t!=q.gt;q.gt=G.t;
 if(step){
  // in the air the body turns, and always comes down on its back
  if(f.st=='launch'&&!fin&&!G.stop){const dir=-f.face,near=G.pj.some(p=>p.kind=='tornado'&&Math.abs(p.x-f.x)<270&&p.hits>1);if(near)q.r+=dir*.17;else{const tl=Math.max(1,(f.vy+Math.sqrt(Math.max(0,f.vy*f.vy+2*g*f.y)))/g);const T0=f.c.sh&&!picK(f)?1.12:flyT(f);if(q.sp==1){q.sp=2;q.T=0}if(q.sp!=2||!q.T){q.T=T0;while(q.T<q.r*dir-.35)q.T+=TAU}q.r+=(q.T*dir-q.r)*Math.min(1,(f.vy<0?1.25:q.sp?.8:.42)/tl)}
   if(q.tier>1||near){q.tr.push([f.x,f.y+f.c.h*.45]);if(q.tr.length>13)q.tr.shift();if(G.t%(Q.parts<.6?4:2)==0&&f.y>30){const c=ART.at.dust.map(v=>v*1.15);P({x:f.x-f.vx*1.5+rnd(-24,24),y:GY-f.y-f.c.h*.42+rnd(-40,40),vx:f.vx*.12,vy:rnd(-.8,.4),dr:.05,l:rnd(20,34),s0:rnd(44,70),s1:rnd(120,180),rot:rnd(TAU),vr:rnd(-.03,.03),k:SMOKE+(Math.random()*4|0),add:0,a:.42,back:1,pal:[c,c,c]})}}}
  else if(f.st!='launch'){if(q.tr.length)q.tr.splice(0,3);if(q.r){q.r=wrapA(q.r)*.6;if(Math.abs(q.r)<.03)q.r=0}}
  if(f.st=='down'&&Math.abs(f.vx)>4&&f.t%3==0)brake(f,.7)}
 // thrown against the edge of the stage
 if(q.bo&&!f.bounce&&f.st=='launch'&&Math.abs(f.x)>STG-60&&!fin)shWall(f,q);q.bo=f.bounce;
 // small bounces after the fall, only for the eye
 if(q.hv||q.h>0){q.h+=q.hv;q.hv-=1.35;if(q.h<=0){q.h=0;const v=-q.hv;q.hv=0;if(f.st=='down'){sfx('land',.5,.9,f.x);dust(f.x,3,.8);if(v>7)q.hv=v*.42}else if(f.st=='win'&&q.wn-->0){moSet(f,'land',MO.land,.6);q.hv=q.wn?13:0}else if(f.st=='win')moSet(f,'land',MO.land,.5)}}
 if(!['down','win','getup'].includes(f.st)){q.h=q.hv=0}
 // weight: sink back before a heavy blow, then throw the whole body through it
 let t=0;if(f.st=='atk'&&f.m&&f.m.h&&f.gr){const h=f.m.h[0].k=='h'?f.m.h[0]:null;if(h)t=f.t<h.a-1?-.07:f.t<=h.b+3?.13:.02}else if(f.st=='atk'&&f.mv=='ch')t=-.09;q.sv+=((t-q.s)*.20-q.sv*.62);q.s+=q.sv*(G.stop&&f.st!='atk'?.5:1);
 if(f.st=='hurt')q.s=Math.min(q.s,.3);q.w*=G.stop>2?.99:.84;if(q.w>.5&&f.st=='launch')q.r=mix(q.r,-f.face*.12,.55);q.sq=mix(q.sq,G.stop>4&&(f.st=='launch'||f.st=='hurt')&&q.tier>1?1:0,.22);
 shMood(f,q,s)}
// hits the ground hard: cracks, stones that hop, a long low cloud
function shLand(f,q){const s=SHW(),b=q.tier>2;q.hv=b?13:7.5;sfx('land',1,b?.6:.8,f.x);if(!b)return;sfx('quake',.55,1.25,f.x);shake(22);s.qk=1;crackAt(f.x,1.35);stones(f.x);puff(f.x,1);if(!s.ev||s.ev.t>20)s.ev={t:0,x:f.x,y:GY-90,dir:-f.face,pw:.42,d:f,rel:0,gr:1};q.tier=1}
function shWall(f,q){const s=SHW(),d=sgn(f.x),y=GY-f.y-f.c.h*.45;G.stop=Math.max(G.stop,16);q.w=1;q.tr=[];q.r=wrapA(q.r);q.sp=0;s.qk=1;s.dk=Math.max(s.dk,.36);s.ev={t:0,x:f.x,y,dir:d,pw:.85,d:f,rel:0};sfx('quake',.7,1.35,f.x);sfx('hitH',.8,.6,f.x);sfx('explode',.3,1,f.x);
 const n=Math.ceil(12*Q.parts);for(let i=0;i<n;i++)P({x:f.x+d*40,y:y+rnd(-230,230),vx:-d*rnd(4,17),vy:-rnd(-2,13),g:.8,dr:.01,l:rnd(34,56),s0:rnd(14,40),s1:rnd(12,28),rot:rnd(TAU),vr:rnd(-.3,.3),k:24+(Math.random()*8|0),add:0,fl:1,pal:[[1,1,1]]});
 for(let i=0;i<n;i++){const v=i/n*2-1,c=ART.at.dust;P({x:f.x+d*70,y:y+v*150,vx:-d*rnd(1,5),vy:v*rnd(6,15),dr:.09,l:rnd(30,48),s0:rnd(70,110),s1:rnd(180,280),rot:rnd(TAU),vr:rnd(-.03,.03),k:SMOKE+(Math.random()*4|0),add:0,a:.5,back:1,pal:[c,c,c]})}stones(f.x,.7)}
// a low wave of dust that rolls out to both sides, bright enough to be seen on a dark floor
const puff=(x,k)=>{const c=ART.at.dust.map(v=>Math.min(1,v*1.2+.06)),n=Math.ceil(16*Q.parts*k)+2;for(let i=0;i<n;i++){const r=(i+.5)/n*2-1;P({x:x+r*110,y:GY+rnd(-14,16),vx:r*rnd(14,27),vy:-rnd(0,3.4)*(1.3-Math.abs(r)),dr:.085,l:rnd(30,50),s0:rnd(60,90),s1:rnd(150,250),rot:rnd(TAU),vr:r*.03,k:SMOKE+(Math.random()*4|0),add:0,a:.55,back:i%3?1:0,pal:[c,c,c]})}};
const stones=(x,k=1)=>{const n=Math.ceil(16*Q.parts*k);for(let i=0;i<n;i++){const r=rnd(-1,1);P({x:x+r*620,y:GY+rnd(-26,16),vx:r*2.4,vy:-rnd(7,17)*(1.15-Math.abs(r)*.6),g:.85,dr:.004,l:rnd(28,44),s0:rnd(10,30),s1:rnd(9,22),rot:rnd(TAU),vr:rnd(-.25,.25),k:24+(Math.random()*8|0),add:0,fl:1,pal:[[.95,.95,.95]],back:Math.random()<.65?1:0})}};
// cracks in the floor: thin dark lines with a pale lip, worked out once
function crackAt(x,k){const s=SHW(),L=[],n=lowQ()?7:11;for(let i=0;i<n;i++){let a=i/n*TAU+rnd(-.2,.2),X=x,Y=GY+8,w=rnd(4.5,6.5)*k;for(let j=0;j<4;j++){const l=rnd(34,74)*k;a+=rnd(-.45,.45);const nx=X+Math.cos(a)*l*1.35,ny=Y+Math.sin(a)*l*.27;L.push([(X+nx)/2,(Y+ny)/2,Math.hypot(nx-X,ny-Y)+3,w*(1-j*.22),Math.atan2(ny-Y,nx-X),j]);X=nx;Y=ny}}s.cr.push({t:0,L});if(s.cr.length>2)s.cr.shift()}
// ---- mood: a long combo warms the ground under the one who is winning, a nearly empty bar makes the heart beat
function shMood(f,q,s){const on=G.phase=='fight'&&f.combo>3&&f.comboT>0;q.cb=mix(q.cb,on?Math.min(1,(f.combo-2)/12):0,on?.12:.05);if(q.cb>.08&&!G.stop&&G.tick%(q.cb>.6?5:9)==0&&!lowQ())P({x:f.x+rnd(-190,190),y:GY-rnd(4,60),vx:rnd(-.4,.4),vy:-rnd(2,5),dr:.01,l:rnd(34,60),s0:rnd(6,13),s1:2,pal:pal0(f),a:.8,back:1});
 q.lo=mix(q.lo||0,G.phase=='fight'&&f.hp>0&&f.hp<f.max*.25?1:0,.05);if(q.lo>.5&&f.ctl!='cpu'&&!G.stop){q.ht=(q.ht||0)+1;const n=62;if(q.ht%n==1)sfx('don',.30,1.25);if(q.ht%n==14)sfx('don',.18,1.1)}
 // a super gathers the ground around the feet before it goes
 if(f.st=='atk'&&f.sup&&f.t==1&&step1(f)){s.qk=Math.max(s.qk,.8);lift(f.x,Math.ceil(12*Q.parts));crackAt(f.x,.7)}}
const step1=f=>f.q_.su!=f.mvId&&(f.q_.su=f.mvId,true);
// ---- how the body is laid on the screen
function shPose(f,d){if(!f||d.f===0)return;d.f=0;const q=f.q_;if(!q)return;const fl=!G.fin;
 if(fl){const r=mix(q.r0,q.r,AL);if(f.st=='launch'||r)d.rot=r;if(r){const H=(f.c.sh?picK(f)?(META[picK(f)].h||560)*.45:f.c.sh.H*.45:266)*(d.sc||1),w=Math.sin(r)**2*cl(1-f.y/460)*(q.sp&&f.vy>0?0:1);d.y-=(H-(f.c.sh&&!picK(f)?150:122))*w}
  // while the hit holds the picture, the body folds around the fist
  const z=q.sq*(f.st=='launch'?1:.6);if(z>.01){d.sx=(d.sx??1)*(1-.07*z);d.sy=(d.sy??1)*(1+.035*z);d.x-=f.face*9*z}
  if(q.w>.02){d.sx=(d.sx??1)*(1-.26*q.w);d.sy=(d.sy??1)*(1+.09*q.w)}}
 d.lean=(d.lean||0)+(f.st=='hurt'||f.st=='launch'?-Math.abs(q.s):q.s);
 if(q.cb>.05&&d.lit&&d.lit[3]<q.cb*.10){const c=pal0(f)[1];d.lit=[c[0],c[1],c[2],q.cb*.10]}}
sprite=(old=>(k,d)=>{if(d.f)shPose(d.f,d);old(k,d)})(sprite);
body=(old=>(f,d)=>{if(d.f)shPose(f,d);old(f,d)})(body);
// ---- camera: a spring on top of the old one, so nothing ever jumps. it leans in on the blow, follows the one who flies, then lets go
const spr=(s,k,v,T,w)=>{s[v]+=(T-s[k])*w*w-2*w*s[v];s[k]+=s[v]};
camera=(old=>()=>{const s=SHW();CAM.x-=s.ax;CAM.y-=s.ay;CAM.z/=s.az;old();shCam(s)})(camera);
function shCam(s){const[a,b]=G.f,e=s.ev,live=!G.fin&&!G.cine&&!G.bonus&&G.phase!='intro',cm=calm?.35:1;let tz=1,tx=0,ty=0,tr=0,w=.13;s.r0=s.r;
 if(live){tz*=1-cl((Math.max(a.y,b.y)-300)/1500,0,.13);
  if(e){e.t++;const p=e.pw,d=e.d;if(e.t==1)s.kv+=-e.dir*13*Math.min(1.3,p)*cm;const hold=G.stop>0||e.t<4||e.last&&e.t<44;
   if(hold){tz*=1+.17*p;tx=(e.x-CAM.x)*Math.min(.8,.42*p);ty=(e.y-CAM.y)*Math.min(.6,.34*p);tr=e.gr?0:e.dir*.0125*Math.min(1.5,p)*cm;w=e.last?.20:.27}
   else if((d.st=='launch'||d.st=='down'&&d.t<22)&&e.t<90&&p>.4){if(!e.rel){e.rel=1;s.kv+=-e.dir*9*cm}const k=cl(d.vx/14,-1,1);tx=(d.x-CAM.x)*.34+k*50;ty=(GY-d.y-300-CAM.y)*.2;tz*=1.05;tr=-e.dir*.003*cm;w=.15}
   else s.ev=null}}
 spr(s,'z','vz',tz,w);spr(s,'x','vx',tx,w);spr(s,'y','vy',ty,w);spr(s,'r','vr',tr,w);spr(s,'kx','kv',0,.24);
 const z0=CAM.z,x0=CAM.x,y0=CAM.y;let z=cl(z0*s.z,VW/2838,Math.max(z0,2.15)),x=x0+s.x+s.kx,y=y0+s.y;if(G.phase=='intro'||G.fin||G.bonus){z=z0*s.z}else{const lx=1420-VW/2/z;x=cl(x,-Math.max(0,lx),Math.max(0,lx))}y=Math.min(y,GY+176-540/z);
 s.ax=x-x0;s.ay=y-y0;s.az=z/z0;CAM.x=x;CAM.y=y;CAM.z=z;
 // the shake swings instead of rattling
 s.ph+=1.45;const m=G.shk*(calm?.35:.62)/z;CAM.sx=Math.sin(s.ph)*m;CAM.sy=Math.sin(s.ph*1.31+1)*m*.7;
 s.dk=s.dk>.01?s.dk*(G.stop>0?.985:.90):0;s.qk*=.955;if(s.rd)s.rd=G.stop>0?1:s.rd>.03?s.rd*.86:0;for(const c of s.cr)c.t++;s.cr=s.cr.filter(c=>c.t<190);if(s.qk>.25&&!G.fin&&!G.field)shFall(s)}
// ---- the place answers. u,v on the painting, size, colour. the lights swing and dip when the ground is struck; at rest nothing is drawn
const LAMPS=[[[.13,.34,620,[1,.32,.14]],[.87,.34,620,[.25,.5,1]]],[[.72,.11,460,[.8,.95,1]],[.108,.44,420,[.8,.95,1]],[.44,.336,300,[.8,.95,1]],[.60,.336,300,[.8,.95,1]]],[[.45,.455,330,[1,.66,.28]],[.55,.455,330,[1,.66,.28]],[.118,.49,340,[1,.66,.28]],[.885,.49,340,[1,.66,.28]]],[[.56,.12,620,[.9,.92,.85]]],[[.68,.39,300,[1,.36,.14]],[.732,.35,320,[1,.36,.14]],[.448,.285,300,[.8,.9,1]]],[[.60,.03,700,[.4,.55,.9]]],[[.355,.43,460,[1,.86,.6]],[.645,.43,460,[1,.86,.6]]],[]];
// what shakes loose: how it falls, how big, colour
const FALL=[[.62,.58,.66],[.66,.66,.64],[.95,.97,1.02],[.60,.48,.38],[.62,.64,.68],[.36,.5,.22],[.74,.64,.5],[.7,.64,.58]];
function shFall(s){if(G.tick%(lowQ()?5:2))return;const i=stI,c=FALL[i]||ART.at.dust,x=CAM.x+rnd(-1,1)*VW*.55/CAM.z,y=Math.max(GY-1500,CAM.y-560/CAM.z);if(i==5)P({x,y:GY-rnd(260,620),vx:rnd(-2.5,2.5),vy:rnd(-3,1),g:.09,dr:.03,l:rnd(50,80),s0:rnd(16,28),s1:rnd(14,22),asp:.42,rot:rnd(TAU),vr:rnd(-.16,.16),k:SHARD,add:0,back:1,fl:1,pal:[c]});
 else if(i==2)P({x,y,vx:rnd(-.6,.6),vy:rnd(7,12),g:.12,l:rnd(60,80),s0:rnd(20,46),s1:rnd(14,30),k:GLOW,add:0,a:.9,back:1,pal:[c]});else P({x,y,vx:rnd(-.5,.5),vy:rnd(5,11),g:.2,l:rnd(50,70),s0:rnd(26,60),s1:rnd(60,120),rot:rnd(TAU),k:SMOKE+(Math.random()*4|0),add:0,a:.2,back:1,pal:[c]})}
// behind the fighters
drawDec=(old=>()=>{old();const s=G.sw;if(!s)return;
 // the blow that decides it: while the world stands still the place behind them turns to one deep red
 if(s.ev&&s.ev.last&&!G.fin&&s.rd!==0){const a=s.rd??(s.rd=1),c=camU();cellQ(WHITE,c[0],c[1],(VW+700)/CAM.z,1700/CAM.z,0,.30,.012,.02,.86*a,0)}
 const D=1-G.dark*.7;
 if(s.qk>.04&&!G.field){const L=LAMPS[stI]||[],t=G.tick,q=Math.min(1,s.qk*1.2);for(let i=0;i<L.length;i++){const[u,v,w,c]=L[i],x=(u-.5)*BGW,y=GY+(v-.885)*BGH,sw=Math.sin(t*.21+i*1.7),fl=calm?0:.35*Math.max(0,Math.sin(t*.47+i*2.1));if(Math.abs(x-CAM.x)>VW/2/CAM.z+w*.4)continue;if(fl*q>.03)cellQ(GLOW,x,y,w*.6,w*.6,0,0,0,0,fl*q,0);cellQ(GLOW,x+sw*60*q,y+18,w*1.05,w*.95,0,c[0],c[1],c[2],.55*q*D,1);cellQ(GLOW,x*.86+sw*150*q,GY+30,w*2,w*.24,0,c[0],c[1],c[2],.30*q*D,1)}}
 for(const c of s.cr){const a=cl((190-c.t)/60),n=c.t<8?Math.ceil(c.t/2):4;for(const l of c.L){if(l[5]>=n)continue;cellQ(WHITE,l[0],l[1]+2.4,l[2],l[3]*.7,l[4],.75,.72,.70,a*.20,0);cellQ(WHITE,l[0],l[1],l[2],l[3],l[4],.02,.015,.02,a*.82,0)}}
 for(const f of G.f){const q=f.q_;if(!q||f.gone)continue;if(q.cb>.05){const c=pal0(f)[1];cellQ(GLOW,q.x,GY+8,760+520*q.cb,150+60*q.cb,0,c[0],c[1],c[2],.85*q.cb,1)}shWind(q)}})(drawDec);
// thin lines of air behind somebody who flies
function shWind(q){const T=q.tr,n=T.length;if(n<3)return;const m=lowQ()?1:3,c=[.82,.86,.92];for(let i=1;i<n;i++){const[x,y]=T[i-1],[X,Y]=T[i],l=Math.hypot(X-x,Y-y);if(l<2)continue;const r=Math.atan2(y-Y,X-x),u=i/n,nx=Math.sin(r),ny=-Math.cos(r);for(let k=0;k<m;k++){const o=(k-(m-1)/2)*92*(.55+.45*u);cellQ(GLOW,(x+X)/2+nx*o,GY-(y+Y)/2+ny*o,l*4.4,(k==1||m==1?70:42)*(.25+u),r,...c,.50*u*(1-Math.max(0,u-.8)*2),1)}}}
// ---- one picture: smooth places, darker air while a big blow lands, a slight tilt done by the browser so no shader has to know
let TILT=0;const setTilt=r=>{if(Math.abs(r)<.0004)r=0;if(r==TILT)return;TILT=r;cv.style.transform=r?`rotate(${r.toFixed(5)}rad) scale(${(1+Math.abs(r)*2.3).toFixed(5)})`:''};
drawGame=(old=>al=>{const s=SHW(),dk=G.dark,S=[],vg=POST.vig;AL=al??1;if(!G.fin)for(const f of G.f){const q=f.q_;if(!q||q.x==null)continue;S.push([f,f.x,f.y]);if(G.slow>0||G.slowE>0){f.x=mix(q.x0,q.x,AL);f.y=mix(q.y0,q.y,AL)}f.y+=mix(q.h0,q.h,AL);if(f.ctl!='cpu'&&q.lo>.05)POST.vig=Math.max(POST.vig,vg+q.lo*(.20+(calm?0:.07*Math.sin(G.tick*.10))))}
 G.dark=Math.max(dk,s.dk);old(al);G.dark=dk;POST.vig=vg;for(const[f,x,y]of S){f.x=x;f.y=y}setTilt(mix(s.r0,s.r,AL))})(drawGame);
setTimeout(()=>{SKIN.frame=(old=>function(...a){setTilt(0);return old.apply(this,a)})(SKIN.frame)});
