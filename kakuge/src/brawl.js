// ---------- the big brawl: up to four at once on a wide place with ledges to stand on, open edges and a camera that takes everybody in.
// every fighter keeps the moves they have. each stands on a floor of their own (bs = how high it lies), and while one is being worked out
// the whole world is moved down by that much, so "the ground" of every move is the ledge under their feet
const JK=()=>G&&G.br?1.4:1,meI=()=>G&&G.br?BR.me:NET.on?NET.me:0;
const BR={me:0,W:3700,G1:2050,h:0,P:[],S0:[-1400,-480,480,1400],COL:['#ff4a3d','#3f8cff','#ffd23a','#45d06a'],LIVES:2,DROP:.3,
 // ---- the places. P = the ground and the ledges [left, right, height, {a: how far it slides, s: how fast}], SET = what stands behind the fighters,
 // FAR = what floats far away (never the same left and right), k = its pictures, G2 = the light at both ends
 ST:[{k:'br',P:[[-2050,2050,0],[-1620,-760,540],[760,1620,540],[-430,430,1040]],G2:[1,.72,.30],E:[.6,.55,.6],R:[[-260,-1560,500,3500,1500,.38,.38,.50],[120,-1660,170,3900,1600,.50,.48,.56],[0,-1720,-180,4060,1560,.74,.70,.74]],dust:[.72,.62,.55],
   SET:[['pil',-1690,470,250,760,[.80,.78,.86]],['pil2',-1330,500,240,330,[.76,.74,.84]],['pil',1500,500,-270,640,[.78,.76,.86]]],
   FAR:[['isl',2300,2500,30000,3000,3000,[.96,.86,.88]],['cl',-6000,-5200,26000,17000,5200,[1,.96,.95],2,.9],['cl2',9000,-4600,21000,15000,4600,[1,.95,.93],3,.9],['isl',-7800,900,19000,4300,4300,[.86,.76,.86]],['isl',8900,-500,14000,-3900,3900,[.80,.70,.80]],['cl2',-2000,-4300,12000,12000,3600,[1,.94,.92],4,.85],['cl',4000,-3900,8000,10000,3000,[1,.93,.92],6,.8],['isl',-6100,-2600,7600,2500,2500,[.70,.60,.72]]],
   FR:[[-3000,-1500,-500,5200,1300,2.2],[2600,-1650,-700,4700,1200,3]],fc:[1,.95,.94,.55]},
  // the roofs at night: one ledge slides from side to side, one hangs still above it
  {k:'bc',P:[[-2050,2050,0],[-430,430,540,{a:1240,s:.0062}],[-400,400,1060]],G2:[.25,.75,1],E:[.7,.7,.8],R:[[0,-1720,-180,4060,1560,.80,.80,.92]],dust:[.55,.58,.70],
   SET:[['pil2',-1300,480,760,340,[.62,.62,.76]],['pil',1560,500,330,1000,[.66,.62,.74]]],
   FAR:[['isl',-15000,-9500,36000,15000,14000,[.60,.46,.72]],['isl2',2000,-10500,34000,15000,14500,[.60,.46,.72]],['isl',17000,-9000,33000,-15000,14000,[.58,.45,.70]],['isl2',-9800,-7600,20000,10500,10500,[.62,.55,.80]],['isl',9600,-8200,18000,-10000,10500,[.64,.56,.80]],['cl',-3000,-5600,15000,16000,3600,[.75,.62,.95],3,.45],['isl2',-7200,-6100,9500,-6400,7000,[.62,.60,.80]],['isl',6900,-6700,8200,6200,7000,[.58,.56,.78]]],
   FR:[],fc:[.8,.75,1,.3]},
  // the valley of fire: two ledges that reach out over the edge, one low in the middle
  {k:'bv',P:[[-2050,2050,0],[-2420,-1380,500],[1380,2420,500],[-560,560,620]],G2:[1,.42,.10],E:[.8,.6,.5],R:[[-200,-1560,480,3500,1500,.42,.34,.36],[0,-1720,-180,4060,1560,.92,.86,.84]],dust:[.62,.42,.36],sea:-3300,
   SET:[['pil2',-980,520,900,400,[.60,.54,.56]],['pil',-1250,470,250,760,[.92,.84,.80]],['pil',1180,500,220,670,[.88,.80,.78]],['pil2',860,520,-620,300,[.56,.50,.52]]],
   FAR:[['isl',4200,-3300,33000,13000,13000,[.62,.40,.38]],['cl2',2500,5200,31000,15000,5200,[.85,.62,.56],2,.8],['cl',4300,-4900,30500,21000,4600,[1.5,.62,.34],0,1],['cl2',900,-4500,29500,16000,3400,[1.3,.5,.28],0,.9],['isl2',-11500,-3300,24000,10500,9500,[.56,.36,.34]],['isl2',11800,-3300,17000,-8500,7600,[.48,.32,.32]],['cl',-3000,-4300,16000,14000,3600,[1,.62,.45],4,.5],['isl2',-7200,-3500,10500,5600,5200,[.42,.30,.32]]],
   FR:[],fc:[1,.7,.6,.4]}],
 si:-1,al_:1,S:null,
 // which one: never the same twice in a row. a match with friends names it beforehand
 roll(){let i;do i=Math.random()*this.ST.length|0;while(i===this.wt_);return this.wt_=i},
 // the ledge that slides takes along whoever stands on it. counted in whole steps, the same on every phone
 ride(){G.mt=(G.mt|0)+1;for(let i=1;i<this.P.length;i++){const p=this.P[i],m=p[3];if(!m)continue;const h=this.S.P[i],x=Math.round(m.a*Math.sin(G.mt*m.s)),d=h[0]+x-p[0];if(d)for(const f of G.f)if(!f.dead&&!f.gone&&!f.out&&f.gr&&f.bs_===p[2]&&f.x>p[0]-46&&f.x<p[1]+46)f.x+=d;p[4]=p[0];p[0]+=d;p[1]+=d}},
 // ---- the floor under a point: the highest ledge that is not above it
 fl(x,y,w=0,no){let b=-6000;for(const[a,z,t]of this.P)if(t!==no&&x>a-w&&x<z+w&&t<=y+2&&t>b)b=t;return b},
 // everything goes down by h (and the ground line with it). out() puts it back
 pin(q){if(!G.br)return;if(this.h)this.out();const h=q.bs||0;if(h)this.mv(this.h=h)},
 mv(h){for(const f of G.f){f.y-=h;f.oy-=h;f.bs=(f.bs||0)-h}for(const p of G.pj){p.y-=h;p.oy-=h;p.bs=(p.bs||0)-h}GY-=h},
 out(){const h=this.h;if(h){this.h=0;this.mv(-h)}},
 // ---- who fights whom
 al:f=>!f.gone&&!f.out&&f.hp>0,
 near(f,x,y,dir){let b=null,m=1e9;for(const o of G.f){if(o===f||!this.al(o))continue;const dx=o.x-x;let d=Math.abs(dx)+Math.abs(o.y-y)*1.3;if(dir&&sgn(dx)!=dir)d=d*2+400;if(o===f.tgt)d*=.8;if(d<m){m=d;b=o}}return b},
 op(f){return f.ptg||f.tgt||(f.tgt=this.near(f,f.x,f.y))||G.f[f.side?0:1]},
 busy:f=>f.st=='throw'||f.st=='rush'||f.st=='thrown'||f.held||f.ice>0||f.bnd>0||f.st=='atk'&&(f.touch||/^su/.test(f.mv||'')),
 aim(f){if(this.busy(f)&&f.tgt&&!f.tgt.gone&&!f.tgt.out)return;const o=this.near(f,f.x,f.y,f.ctl=='cpu'?0:f.sdr);if(o)f.tgt=o},
 // whoever holds the stick one way looks that way. a short push away still means "back + button"
 turn(f){const d=f.sdr;if(f.ctl=='cpu'||f.st=='guard')return false;if(d&&f.sdn>=6){f.face=d;return true}return!d&&f.tgt&&Math.abs(f.tgt.x-f.x)+Math.abs(f.tgt.y-f.y)>1100},
 // ---- one tick
 game(){this.ride();G.dark=Math.min(G.dark,.3);G.slow=0;G.slowE=0;G.z0=0;const last=G.phase=='ko';if(last&&G.t<12&&G.tick%3){stepFx(.4);return}
  G.t++;for(const q of G.later)q.t--;for(const q of G.later.filter(q=>q.t<=0))q.f();if(!G)return;G.later=G.later.filter(q=>q.t>0);
  if(G.phase=='intro'){if(G.t==1)for(const f of G.f)f.set('intro');if(G.t==24){UI.big('READY','rd',50);sfx('round')}if(G.t==84){UI.big('FIGHT!','ft',46);sfx('fight');G.phase='fight';G.t=0;for(const f of G.f)f.set('idle');SND.music('battle',.05)}}
  else if(G.phase=='fight'){G.time=Math.max(0,G.time-1);WHL.tick();if(!G.time)this.fin(1)}
  else if(last){{const w=G.f[G.kow];if(G.t>=78&&!w.out&&!w.wn_&&w.gr&&free(w)){w.wn_=1;w.set('win')}}if(G.t==200){G.over=true;later(()=>this.res(),60)}}
  for(const f of G.f){if(f.out)continue;if(!this.live(f))continue;if(f.fz_>0){f.fz_--;if(f.fl>0)f.fl--;continue}
   if(f.tst>0){f.ts0=Math.max(f.ts0||0,f.tst);if(--f.tst<=0)f.ts0=0;f.lag=Math.max(f.lag,f.hp);continue}
   this.aim(f);this.pin(f);if(f.ctl=='cpu')this.ai(f);else if(f.ctl=='p')this.inp(f);else if(f.ctl!='x')f.inp=blank();
   {const d=f.inp.r-f.inp.l;f.sdn=d&&d===f.sdr?(f.sdn||0)+1:0;f.sdr=d}
   // down and jump: through the ledge
   if((f.bs_||0)>0&&f.gr&&f.inp.d&&(f.inp.u||f.sdd>26)&&free(f)&&G.phase=='fight'){f.inp.u=0;f.buf.u=0;f.old.u=1;f.drp=f.bs_;f.drt=26;f.set('air');f.vy=-6;f.y-=4;f.sdd=0;f.bs=-9999}
   f.sdd=f.inp.d&&f.gr?(f.sdd||0)+1:0;
   step(f);this.more(f);this.out();if(G.stop>0){f.fz_=Math.max(f.fz_||0,Math.min(9,G.stop));G.stop=0}}
  this.push();stepPj();this.out();G.stop=0;stepFx(1)},
 // the floor under each of them, falling off the edge, coming back
 live(f){if(f.dead){if(f.dd_===undefined)f.dd_=0;f.dd_++;if(!f.gone){poseOf(f);const w=KX.leave(f);if(!w)return false;if(w==1&&f.kw=='b')KX.pillar(f.x,GY-f.y-200,f.kd_>0?Math.PI-.16:.16,f);f.gone=1;if(f.lives<1){f.out=1;f.dd_=undefined;return false}}if(f.dd_>=118&&f.lives>0&&G.phase=='fight'){this.back(f);return true}if(f.gone)return false}
  if(f.drt>0&&!--f.drt)f.drp=null;
  // hurt and held ones hang on to nothing: only what they really stand on counts
  let b=this.fl(f.x,f.y,f.gr?46:30,f.drp??undefined);if(f.st=='thrown'||f.held)b=Math.max(b,f.bs>-3000?f.bs:b);f.bs=b;f.bs_=b;
  if(f.y>b+3&&['idle','walk','crouch','guard','dash','land','getup','down'].includes(f.st)&&!(f.st=='down'&&f.vy>0)){if(f.st=='down')f.set('launch');else{f.vx=cl(f.vx,-19,19);f.set('air')}}
  if(f.y<-1250&&!f.dead)this.fall(f);return true},
 fall(f){sfx('explode',.8,.7,f.x);const X=cl(f.x,-this.W,this.W);for(let i=0;i<3;i++)P({x:X,y:GY+900,vy:-rnd(20,40),l:26,s0:rnd(260,420),s1:60,k:STREAK,st:1,pal:pal0(f)});G.shk=Math.max(G.shk,14);const a=f.lby&&G.tick-f.lbt<300&&!f.lby.out?f.lby:null,v=Math.round(f.max*this.DROP);f.hp-=v;f.sinceHit=0;if(f.hp<=0){f.hp=0;this.ko(a||f,f,0)}else{const h=f.hp;this.back(f,1);f.hp=h}},
 back(f,keep){const g=f.gauge,hp=f.hp,t=f.tgt,w=f.wins,x=cl(f.x*.4,-1200,1200);f.dead=0;f.dd_=undefined;f.gone=0;f.reset();WHL.dress(f);if(keep){f.hp=hp;f.lag=hp}f.gauge=Math.max(g,f.gauge);f.wins=w;f.tgt=t;f.x=f.ox=x;f.y=f.oy=1750;f.vy=-4;f.bs=0;f.drp=null;f.set('air');f.inv=f.sv_=130;f.fz_=0;ring(f.x,GY-f.y-250,400,pal0(f),22,1)},
 ko(a,d,dir){d.lives--;d.dead=1;d.dd_=0;if(a!==d){a.kos=(a.kos||0)+1;a.gauge=Math.min(100,a.gauge+20)}d.gold=0;d.held=0;d.set('launch');d.vy=30;d.vx=(dir||0)*30;d.y=Math.max(d.y,(d.bs>-3000?d.bs:d.y)+4);d.bounce=0;d.inv=0;if(d.lives<1)d.rk=G.f.filter(f=>f.lives>0).length+1;sfx('ko',.9);rgbF([1,1,1],.4);shake(26);ring(d.x,GY-d.y-330,620,PAL.hit,30,2);sparks(d.x,GY-d.y-330,dir||1,110,1.6);impact(d.x,GY-d.y-330,5,[1,1,1],.12);
  for(const f of G.f)if(f.tgt===d)f.tgt=null;this.say(d,a);const L=G.f.filter(f=>f.lives>0);if(L.length<2&&G.phase=='fight')this.fin(0,L[0]||a)},
 score:f=>f.lives*10+f.hp/f.max+(f.kos||0)*.01,
 fin(tm,w){const L=[...G.f].filter(f=>f.lives>0).sort((a,b)=>this.score(b)-this.score(a));w=w||L[0]||G.f[0];L.forEach((f,i)=>f.rk=i+1);w.rk=1;G.phase='ko';G.t=0;G.kow=w.side;G.last=1;tm?UI.big('TIME UP','rd',100):G.later.push({t:16,f(){UI.big('K.O.','ko',100)}});sfx('round');SND.music(null,.4)},
 // bodies shove each other on the same floor only
 push(){const F=G.f.filter(f=>this.al(f));for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j];if(Math.abs(a.y-b.y)>150||!a.gr||!b.gr||[a,b].some(f=>['thrown','throw','down','launch','rush'].includes(f.st)||f.alpha<.9||f.thru>0||f.held))continue;const d=b.x-a.x,m=a.c.w+b.c.w+60;if(Math.abs(d)<m){const q=(m-Math.abs(d))/2*.7*(d<0?-1:1),ma=mass(a),mb=mass(b);a.x-=q*2*mb/(ma+mb);b.x+=q*2*ma/(ma+mb)}}},
 // one swing goes through everybody it reaches, not only the one it was meant for
 more(f){if(f.st!='atk'||!f.m||!f.m.h||G.phase!='fight')return;if(f.mh_!=f.mvId){f.mh_=f.mvId;f.mh={}}for(const d of G.f){if(d===f||d===f.tgt||!this.al(d)||d.inv>0||d.held||Math.abs(d.x-f.x)>900)continue;f.m.h.forEach((h,i)=>{if(f.st!='atk'||f.t<h.a||f.t>h.b||(f.mh[d.side]??-1)>=i)return;const b=hitbox(f,EXT(f,h)),u=hurtbox(d);if(!over(b,u))return;const q=meet(f,d,f.y+h.y[0]-50,f.y+h.y[1]+70);if(q&&(q.o<14||q.n===0))return;const t=f.touch;if(hurt(f,d,h,q?q.x:(f.x+d.x)/2,GY-(q?q.y:cl((b[2]+b[3])/2,u[2]+60,u[3]-50))))f.mh[d.side]=i;f.touch=t})}},
 // a shot looks for the nearest one that is not its owner
 pj(p){if(!G.br)return;this.pout();const a=G.f[p.own];this.pin(p);a.ptg=this.near(a,p.x,p.y+(p.y<200?0:-200))||a.tgt;this.pa=a},
 pout(){if(!G.br)return;if(this.pa){this.pa.ptg=null;this.pa=null}this.out()},
 // ---- the hands
 inp(f){if(BN.play)return BN.inp(f);if(f.side!=this.me)return void(f.inp=blank());readInp(f)},
 ai(f){const o=f.op,lv=G.opt.lv||AI[1];if(!o||!this.al(o)){f.inp=blank();return}aiS(f,o,lv);const I=f.inp,A=f.ai,dx=o.x-f.x,dy=(o.y-Math.max(-300,0))-f.y,X=f.x,top=f.bs_>0;if(G.phase!='fight')return;const st=v=>{I.l=v<0?1:0;I.r=v>0?1:0},R=Math.random;
  // up to them, down to them
  if(free(f)&&!I.a&&!I.k&&!I.s&&!I.g){if(dy>260&&Math.abs(dx)<760){st(dx);if(f.gr&&R()<.10)I.u=1}else if(dy<-260&&top){if(Math.abs(dx)<420&&R()<.06){I.d=1;I.u=1}else st(dx||1)}else if(Math.abs(dx)>900)st(dx)}
  if(f.st=='air'){if(dy>150&&f.vy<4&&f.vy>-14&&R()<.2){I.u=1;f.old.u=0}if(dy>120)st(dx)}
  // never over the edge on purpose, and back when it happens
  const E=this.G1;if(f.bs_<-3000){I.d=I.a=I.k=0;st(-X);if(f.vy<0){if(!f.ads||(f.aj||0)<1){I.u=1;f.old.u=0}if(f.y<200&&R()<.2){I.q=1;f.old.q=0}}}else if(Math.abs(X)>E-230&&sgn(I.r-I.l||f.vx)==sgn(X)&&(!top||1)){st(-X);if(I.q)I.q=0}},
 // ---- the eye
 cam(){const F=G.f.filter(f=>!f.out&&!(f.gone&&f.dd_>90));if(!F.length)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const f of F){const w=f.dead?2300:3000,x=cl(f.x,-w,w),y=cl(f.y,-500,f.dead?1200:1900);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const w=x1-x0+1000,h=y1-y0+1160,z=cl(Math.min(VW/w,1080/h),.36,.98),X=(x0+x1)/2,lx=Math.max(0,3700-VW/2/z),vh=540/z;let Y=GY-(y0+y1)/2-250;Y=Math.min(Y,GY+(y0<-60?700:330)/Math.max(.6,z)-vh);const k=G.phase=='intro'?.05:.075,q=G.t<2&&G.phase=='intro'?1:k;
  if(G.phase=='ko'&&G.f[G.kow]&&!G.f[G.kow].out&&G.t>(G.f.some(f=>f.dead&&!f.out)?92:58)){const f=G.f[G.kow];CAM.x=mix(CAM.x,f.x,.07);CAM.y=mix(CAM.y,GY-f.y-320,.07);CAM.z=mix(CAM.z,1.3,.05)}else{CAM.x=mix(CAM.x,cl(X,-lx,lx),q);CAM.y=mix(CAM.y,Y,q);CAM.z=mix(CAM.z,z,q>.9?1:z<CAM.z?.09:.035)}
  const s=G.shk*(calm?.35:.5)/CAM.z;CAM.sx=Math.sin(G.tick*1.45)*s;CAM.sy=Math.sin(G.tick*1.9+1)*s*.7},
 ord:()=>G.f.map((f,i)=>i).sort((a,b)=>(a==BR.me)-(b==BR.me)||(G.f[a].st=='atk')-(G.f[b].st=='atk')),
 // ---- the place is solid. the eye has a lens of 30 degrees and stands D away; whatever lies Z further back shrinks towards the middle of the
 // picture. so the floor has a front and a far edge with nothing but air behind it, and far things pass slower than near ones by themselves
 Z0:-250,Z1:560,D:()=>540/CAM.z/Math.tan(Math.PI/12),
 at(x,y,Z){const D=this.D_,k=D/(D+Z);return[CAM.x+(x-CAM.x)*k,CAM.y+(GY-y-CAM.y)*k]},
 // an upright picture standing Z back: middle, foot, width, height
 bill(t,x,y,Z,w,h,c,a=1,add=0){const D=this.D_;if(D+Z<200)return;const k=D/(D+Z),[X,Y]=this.at(x,y,Z);if(Math.abs(X-CAM.x)-w*k/2>VW/2/CAM.z*1.05)return;quad(t,X,Y-h*k/2,w*k,h*k,0,0,0,1,1,c[0],c[1],c[2],a,add)},
 // a lying face from Z0 to Z1, cut into tiles so the picture on it keeps its true perspective
 flat(t,x0,x1,y,Z0,Z1,c,nx,nz,u0=0,u1=1){for(let j=nz-1;j>=0;j--){const za=mix(Z0,Z1,j/nz),zb=mix(Z0,Z1,(j+1)/nz),q=1-.22*(j/nz);for(let i=0;i<nx;i++){const u=i/nx,v=(i+1)/nx,a=mix(x0,x1,u),b=mix(x0,x1,v);quad4(t,[this.at(a,y,zb),this.at(b,y,zb),this.at(a,y,za),this.at(b,y,za)],[mix(u0,u1,u),1-(j+1)/nz,mix(u0,u1,v),1-j/nz],c[0]*q,c[1]*q,c[2]*q,1,0)}}},
 wall(t,x0,x1,y0,y1,Z,c,v0=0,v1=1,u0=0,u1=1){const a=this.at(x0,y0,Z),b=this.at(x1,y1,Z);quad4(t,[[a[0],a[1]],[b[0],a[1]],[a[0],b[1]],[b[0],b[1]]],[u0,v0,u1,v1],c[0],c[1],c[2],1,0)},
 end(t,x,y0,y1,Z0,Z1,c){const a=this.at(x,y0,Z1),b=this.at(x,y0,Z0),d=this.at(x,y1,Z1),e=this.at(x,y1,Z0);if(x<0?b[0]<=a[0]:b[0]>=a[0])return;quad4(t,[a,b,d,e],[.0,0,.2,1],c[0],c[1],c[2],1,0)},
 bg(b){const T=this.tex(),z=CAM.z,W=VW/z,t=G.tick;this.D_=this.D();b=.45+.55*b;const C=(r,g,B)=>[r*b,g*b,B*b];
  gl.disable(gl.BLEND);{const w=W*1.12,h=Math.max(1080/z*1.12,w*9/16);quad(T.sky,CAM.x-CAM.x/3700*W*.05,CAM.y-(CAM.y-(GY-500))*.05,w,h,0,0,0,1,1,b,b,b,1,0)}flush();gl.enable(gl.BLEND);
  const S=this.S;if(S.sea)this.sea(T.sea,S.sea,b,t);
  for(const o of S.FAR)this.bill(T[o[0]],o[1]+(o[7]?((t*o[7]+o[1]*3)%30000)-15000:0),o[2],o[3],o[4],o[5],C(...o[6]),o[8]||1);
  const[x0,x1]=this.P[0],Z0=this.Z0,Z1=this.Z1,e=C(1,1,1),E=C(...S.E),rk=q=>this.bill(T.rock,q[0],q[1],q[2],q[3],q[4],C(q[5],q[6],q[7]));
  S.R.slice(0,-1).forEach(rk);this.flat(T.top,x0,x1,0,Z0,Z1,e,12,6);
  for(const o of S.SET)this.bill(T[o[0]],o[1],0,o[2],o[3],o[4],C(...o[5]));
  this.end(T.side,x0,0,-190,Z0,Z1,E);this.end(T.side,x1,0,-190,Z0,Z1,E);
  rk(S.R[S.R.length-1]);this.wall(T.side,x0-14,x1+14,6,-196,Z0,e);
  for(let i=1;i<this.P.length;i++){const p=this.P[i],k=p[3]&&p[4]!=null?(p[4]-p[0])*(1-this.al_):0,a=p[0]+k,q=p[1]+k,y=p[2],za=-170,zb=230,top=this.at(a,y,za)[1]-this.at(a,y,zb)[1];
   if(top<0)this.flat(T.ltop,a,q,y-70,za,zb,C(.34,.32,.42),4,2);this.end(T.lside,a,y,y-76,za,zb,E);this.end(T.lside,q,y,y-76,za,zb,E);if(top>0)this.flat(T.ltop,a,q,y,za,zb,e,4,3);this.wall(T.lside,a-8,q+8,y+4,y-80,za,e)}
  // a light at both ends of the ground: where it stops must be plain at a glance
  const L=S.G2,g=.75+.25*Math.sin(t*.05);for(const x of[x0,x1]){const p=this.at(x,-20,Z0);cellQ(GLOW,p[0],p[1],340,300,0,L[0]*b,L[1]*b,L[2]*b,.55*g,1);cellQ(GLOW,p[0],p[1],110,90,0,1*b,.92*b,.7*b,.9*g,1)}},
 // the sea of fire far below: the picture lies flat, mirrored from tile to tile, and creeps
 sea(t,y,b,tk){const W=9000,D=this.D_,zs=[3200,5000,8000,13000,21000,34000,60000];for(let j=zs.length-2;j>=0;j--){const za=zs[j],zb=zs[j+1],w=VW/2/CAM.z*(D+zb)/D+W,s=(tk*3)%(W*2),n0=Math.floor((CAM.x-w-s)/W),n1=Math.ceil((CAM.x+w-s)/W),q=1+.55*j/5;for(let n=n0;n<n1;n++){const a=n*W+s,c=n&1;quad4(t,[this.at(a,y,zb),this.at(a+W,y,zb),this.at(a,y,za),this.at(a+W,y,za)],[c,j&1,1-c,1-(j&1)],q*b,q*b*(.9+.1*j),q*b,1,0)}}},
 // in front of everything, low: mist that slides by
 front(){const T=this.T;this.D_=this.D();const t=G.tick;const c=this.S.fc;for(const[x,y,Z,w,h,v]of this.S.FR)this.bill(T.cl,((x+t*v+9000)%18000)-9000,y,Z,w,h,c,c[3])},
 T:null,
 // fetched when that place comes up; the one before it is thrown away
 async load(i){if(this.T&&this.si===i)return;const k=this.ST[i].k,g='g_'+k;await pack(g);const T={},N=Object.keys(DATA.im).filter(n=>n.startsWith(k+'_'));for(const n of N){const m=new Image();m.src=DATA.im[n];await m.decode();T[n.slice(3)]=tex(m,{mip:1})}
  T.tag=this.COL.map(c=>{const e=document.createElement('canvas');e.width=e.height=64;const x=e.getContext('2d');x.beginPath();x.moveTo(8,14);x.lineTo(56,14);x.lineTo(32,54);x.closePath();x.lineJoin='round';x.lineWidth=12;x.strokeStyle='#000';x.stroke();x.fillStyle=c;x.fill();return tex(e,{mip:1})});this.free();this.T=T;this.si=i;if(MB)toss(g,n=>n.startsWith(k+'_'))},
 tex(){return this.T},
 free(){const T=this.T;if(!T)return;this.T=null;this.si=-1;for(const n in T)if(n!='tag')gl.deleteTexture(T[n]);T.tag.forEach(t=>gl.deleteTexture(t))},
 shd(f){if(f.gone)return;const b=this.fl(f.x,f.y,0);if(b<-3000)return;const u=f.y-b,s=cl(1-u/900,.2,1),w=(f.st=='down'?520:380),q=cl((this.at?(CAM.y-(GY-b)):0)/-900,-1,1),h=w*mix(.07,.16,cl(-q*-1,0,1));cellQ(GLOW,f.x,GY-b+4,w*s,h*s,0,0,0,0,.9*s,0);cellQ(GLOW,f.x,GY-b+4,w*.7*s,h*.7*s,0,0,0,0,.7*s,0)},
 tags(){this.front();const z=CAM.z;for(const f of G.f){if(f.gone||f.out||G.phase=='ko')continue;const me=f.side==this.me,s=(me?46:30)/z,y=GY-f.y-(f.c.H||560)*(f.sc||1)-40/z-(me?8*Math.sin(G.tick*.12)/z:0);quad(this.T.tag[f.side],f.x,y,s,s,0,0,0,1,1,1,1,1,1,0);if(f.sv_>0){f.sv_--;cellQ(RING,f.x,GY-f.y-270,620,680,0,.55,.85,1,.35+.2*Math.sin(G.tick*.3),1)}}},
 // ---- the bars. four plates along the top
 el(){let e=$('#brh');if(!e){e=document.createElement('div');e.id='brh';$('#ui').prepend(e)}return e},
 hud(){const e=this.el(),n=G.f.length;document.body.classList.add('brw');$('#hud').classList.add('off');$('#pad').classList.remove('cin');e.className='on n'+n;e.innerHTML=G.f.map((f,i)=>`<div class="pl ${i<n/2?'p0':'p1'}${i==this.me?' me':''}" style="--pc:${this.COL[i]};--i:${i<n/2?i:n-1-i}"><span class="bar"><i class="lag"></i><i class="fill"></i></span><span class="face"><img alt=""></span><span class="gg"><u></u><b><i></i></b></span><b class="nn">${this.nm(f)}</b><s></s></div>`).join('')+'<em></em><q></q>';[...e.children].slice(0,n).forEach((d,i)=>{const f=G.f[i],c=el(f.ch);d.querySelector('.face').innerHTML=faceImg(f.ch,f.alt,168,176,1.02);d.style.setProperty('--sc',c[2]);d.style.setProperty('--sd',c[3])});this.E=[...e.children];const p=document.querySelector('.tb[data-k=k] path'),d=GL_[G.f[this.me].ch]||PIC.star;if(p&&p._d!==d){p._d=d;p.setAttribute('d',d)}this.L={}},
 nm(f){return f.nm||(f.side==this.me?store.d.nick||'あなた':f.ctl=='cpu'?'CPU':'ゲスト')},
 once(k,v,f){if(this.L[k]!==v){this.L[k]=v;f(v)}},
 tick(){if(!this.L||!this.E)return;for(const f of G.f){const i=f.side,e=this.E[i],o=(k,v,g)=>this.once(k+i,v,g),h=cl(f.hp/f.max);o('h',h.toFixed(3),v=>{e.querySelector('.fill').style.transform=`scaleX(${v})`;e.querySelector('.bar').classList.toggle('low',v<.25)});o('l',cl(f.lag/f.max).toFixed(2),v=>e.querySelector('.lag').style.transform=`scaleX(${v})`);o('g',(f.gauge/100).toFixed(2),v=>{e.querySelector('.gg i').style.transform=`scaleX(${v})`;e.classList.toggle('full',v>=1)});o('s',Math.max(0,f.lives),v=>{const s=e.querySelector('s'),n=s.childElementCount;s.innerHTML='<i></i>'.repeat(v);if(n>v)re(e,'kod')});o('o',f.out?1:0,v=>e.classList.toggle('out',!!v))}
  this.once('t',Math.ceil(G.time/60),v=>this.E[G.f.length].innerHTML=dgt(v));
  if(touch){const f=G.f[this.me],v=f.gauge>=100;once('sg',Math.floor(f.gauge),v=>{const e=document.querySelector('.tb[data-k=s]');e.style.setProperty('--g',v*3.6+'deg');e.querySelector('em').textContent=v<100?v+'%':'いける'});once('rdy',v,v=>{const e=document.querySelector('.tb[data-k=s]');e.classList.toggle('rdy',v);if(v)kick(e,[{transform:'scale(1.4)'},{transform:'none'}],320)});once('og',false,()=>document.querySelector('.tb[data-k=o]').style.display='none')}},
 say(d,a){const q=this.E&&this.E[G.f.length+1];if(!q)return;q.textContent=a===d?`${this.nm(d)} 落下`:`${this.nm(a)} が ${this.nm(d)} をたおした`;re(q,'on')},
 // ---- coming and going
 async start(o){if(this.ld)return;this.ld=1;const tok=this.tok={};SAY.off();NET.note('じゅんび中…');G=null;uiT=[];RUN.s=null;
  // four at once must not weigh more than two: everybody is loaded smaller, since the eye is further away
  if(MB&&BRS==1){BRS=.74;for(const c of[...LRU])dropCh(c)}
  try{await Promise.all([loadCh(o.p),this.load(o.st)])}catch(e){this.ld=0;NET.note('');toast('読みこめなかった。電波を見て、もう1回');return title()}
  this.ld=0;NET.note('');if(this.tok!==tok)return;LASTO=o;const go=()=>{if(this.tok===tok){launch(o,true);if(o.bn)BN.armed()}};if(o.wh&&!o.wn)WHL.play(o.wh-1,()=>this.tok===tok,go);else go()},
 // the big pictures come back when the brawl is left
 leave(){this.tok=null;document.body.classList.remove('brw');document.querySelector('#res').classList.remove('br4');this.L=this.E=null;const e=$('#brh');if(e)e.className='';if(BRS!=1){BRS=1;for(const c of[...LRU])dropCh(c)}if(this.T&&!(G&&G.br))this.free()},
 solo(c){const l=HERO.filter(k=>k!=c&&k!='n').sort(()=>Math.random()-.5).slice(0,3),p=[c,...l];this.me=0;BN.play=0;return this.start({p,ctl:['p','cpu','cpu','cpu'],br:1,need:9,nofin:true,quick:true,eq:true,mode:'br',lv:AI[store.d.lv],alt:0,wh:WHL.roll(),st:this.roll()})},
 res(){if(!G||!G.br)return;const me=G.f[this.me],w=G.f[G.kow],L=[...G.f].sort((a,b)=>(a.rk||9)-(b.rk||9)),win=w===me;$('#brh').className='';show('res');document.querySelector('#res').classList.add('ov','br4');const s=document.querySelector('#res .w span');s.textContent=win?'勝ち!':`${me.rk||4}位`;s.className=win?'wd win':'';document.querySelector('#res .tip').textContent=win?'最後まで残った!':`勝ったのは ${this.nm(w)}`;
  document.querySelector('#res table').innerHTML=L.map((f,i)=>`<tr${f===me?' class="mine"':''} style="--pc:${this.COL[f.side]}"><td>${i+1}位</td><td>${this.nm(f)}</td><td>${CH[f.ch].name}</td><td>${f.kos||0} KO</td></tr>`).join('');resArt(w.ch,w.alt,win);const mo=resWin(w.ch,w.ch+'66',w.alt);SND.music('menu',.5);setTimeout(()=>{if(scr=='res'&&G&&G.br)SAY.put(w.ch,...mo,1,'wn',0)},420);
  if(BN.on)return BN.after_();menu('#res',[{t:'もう1回',f:()=>this.solo(me.ch)},{t:'キャラ変更',f:()=>this.pick()},{t:'タイトル',f:title}],{row:1});resT=30},
 pick(){this.leave();twoP=false;GH.w=null;ONI=0;select('br')}};
let BRS=1;
F.prototype.faceOp=(old=>function(){if(G&&G.br&&BR.turn(this))return;old.call(this)})(F.prototype.faceOp);
AB.spd=(old=>f=>old(f)*(G.br?1.45:1))(AB.spd);
AB.jump=(old=>f=>{if(old(f))return true;if(G.br&&(f.aj||0)<1+(f.ch=='m'?2:0)){f.aj=(f.aj||0)+1;return true}return false})(AB.jump);
newGame=(old=>o=>{old(o);if(!o.br){STG=1180;ART.at=PLACES[stI];return}STG=BR.W;G.br=1;BR.S=BR.ST[o.st];BR.P=BR.S.P.map(p=>[...p]);G.time=60*120;G.f=[];o.p.forEach((c,i)=>{const n=o.p.slice(0,i).filter(k=>k==c).length;const f=new F(c,i,c=='k'?n%3:0,o.ctl[i]);G.f.push(f);f.nm=o.nm&&o.nm[i]||''});G.f.forEach((f,i)=>{f.reset();f.lives=o.lives||BR.LIVES;f.kos=0;f.rk=0;f.x=f.ox=BR.S0[i];f.face=f.x>0?-1:1;f.tgt=null;f.bs=0});ART.at={br:1,dust:BR.S.dust,rf:0,amb:0}})(newGame);
hurt=(old=>(a,d,h,hx,hy,o={})=>{if(!G.br)return old(a,d,h,hx,hy,o);if(d.dead||d.out||(d.held||d.st=='thrown')&&d.hby&&d.hby!==a||d.st=='throw'||d.st=='rush'||inSu(d)&&d.touch)return false;const s=G.stop,t=a.ptg;G.stop=0;const b=d.tgt;if(!BR.busy(d))d.tgt=a;const r=old(a,d,h,hx,hy,o),v=Math.min(9,G.stop);G.stop=s;G.slow=0;if(r){d.lby=a;d.lbt=G.tick;d.fz_=Math.max(d.fz_||0,v);if(o.px==null)a.fz_=Math.max(a.fz_||0,v);if(r=='hit'&&d.st=='launch'&&h.k=='h'&&!d.dead){d.vx*=1.4;d.vy*=1.1}}else d.tgt=b;return r})(hurt);
ko=(old=>(a,d,dir)=>G.br?BR.ko(a,d,dir):old(a,d,dir))(ko);
camera=(old=>()=>G.br?BR.cam():old())(camera);
for(const k of['say','move','combo'])UI[k]=(old=>function(...a){if(!G||!G.br)return old.apply(this,a);const i=k=='say'?3:0,s=i?a[3]:a[0].side;if(s!=BR.me||k!='say')return;return}) (UI[k]);
UI.hud=(old=>function(){if(G&&G.br)return BR.hud();const e=$('#brh');if(e)e.className='';document.body.classList.remove('brw');return old.call(this)})(UI.hud);
UI.tick=(old=>function(){if(G&&G.br)return BR.tick();return old.call(this)})(UI.tick);
UI.cut=(old=>function(f){if(G&&G.br)return;return old.call(this,f)})(UI.cut);
choose=(old=>()=>{if(SL.mode!='br')return old();if(SL.lock)return;SL.lock=1;SND.play('ok',.9);const c=SL.cur;if(c!='n'){store.d.lc=c;store.save()}SAY.pic(c,$('#art'),-1,'pk',1000);setTimeout(()=>{SL.lock=0;if(scr=='sel'&&SL.mode=='br')BN.on?BN.picked(c):BR.solo(c)},700)})(choose);
title=(old=>()=>{if(BN.on)BN.quit();const b=G&&G.br;if(b)G=null;BR.leave();old()})(title);

// the season's snow falls everywhere but into the fire
amb=(old=>()=>G&&G.br&&BR.S.k=='bv'?0:old())(amb);
