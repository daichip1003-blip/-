// ---------- the big brawl: up to four at once on a wide place with ledges to stand on, open edges and a camera that takes everybody in.
// every fighter keeps the moves they have. each stands on a floor of their own (bs = how high it lies), and while one is being worked out
// the whole world is moved down by that much, so "the ground" of every move is the ledge under their feet
// in the brawl one jump carries everybody up to the lowest ledge, which hangs above their heads: from 860 for the heavy ones to 980 for the light ones, and it is over no later than before
const JV=c=>G&&G.br?Math.sqrt(3.41*(860+(c.jump*c.jump*.718-450)*.8)):c.jump,meI=()=>G&&G.br?BR.me:NET.on?NET.me:0;
const BR={me:0,W:6400,LOW:-1900,HPX:1.5,TM:60*180,G1:2660,h:0,P:[],S0:[-1800,-620,620,1800],COL:['#f0382c','#3f8cff','#ffe04a','#3ddcae'],LIVES:2,DROP:.3,
 // ---- the places. P = the ground and the ledges [left, right, height, {a: how far it slides, s: how fast}], SET = what stands behind the fighters,
 // FAR = what floats far away (never the same left and right), k = its pictures, G2 = the light at both ends
 // Every place is a painting far behind (hz = how far down its horizon lies) and a solid thing to stand on. LP = a lamp at both ends
 ST:[
  // the ruin above the clouds: three ledges, the classic
  {k:'br',dm:0.8,hz:.555,P:[[-2660,2660,0],[-2110,-990,800],[990,2110,800],[-560,560,1240]],G2:[1,.78,.36],E:[.62,.58,.52],LP:1,dust:[.72,.62,.55],
   SET:[['pil',-1620,430,1320,1,[.86,.82,.76]],['pil2',1400,470,430,1,[.84,.80,.74]],['pil',2390,470,900,-1,[.80,.76,.70]]],FAR:[['isl',-3300,-260,6500,2300,1,[.92,.86,.78]]]},
  // the roofs at night: one ledge slides from side to side, one hangs still above it
  {k:'bc',dm:0.92,hz:.51,P:[[-2660,2660,0],[-560,560,800,{a:1610,s:.0052}],[-520,520,1590]],G2:[1,.42,.16],E:[.5,.5,.56],dust:[.55,.58,.70],
   SET:[['pil',1880,450,1400,1,[.74,.76,.90]],['pil2',-1790,470,460,1,[.72,.74,.86]]],FAR:[]},
  // the valley of fire: two ledges that reach out over the edge, one low in the middle
  {k:'bv',dm:0.8,hz:.52,P:[[-2660,2660,0],[-3150,-1790,800],[1790,3150,800],[-730,730,860]],G2:[1,.42,.10],E:[.7,.55,.5],dust:[.62,.42,.36],
   SET:[['pil',-1470,440,900,1,[1.05,.95,.90]],['pil2',1120,470,430,1,[.92,.84,.82]],['pil',2240,480,760,-1,[.95,.86,.82]]],FAR:[]},
  // the roof of the school after class: a wide one on either side, nothing in the middle
  {k:'bs',dm:0.8,hz:.505,P:[[-2660,2660,0],[-2030,-830,800],[830,2030,800]],G2:[1,.74,.40],E:[.66,.58,.50],dust:[.72,.64,.55],
   SET:[['pil',-230,480,1420,1,[1.02,.92,.80]],['pil2',1400,440,300,1,[1,.90,.78]],['pil2',-1610,460,300,-1,[.96,.86,.76]]],FAR:[]},
  // the shrine in the snow: three steps, each higher than the last
  {k:'bn',dm:0.86,hz:.50,P:[[-2660,2660,0],[-2310,-1120,800],[-680,550,1160],[1070,2240,1520]],G2:[1,.74,.36],E:[.52,.58,.72],LP:1,dust:[.86,.92,1],
   SET:[['pil',1400,500,1120,1,[.80,.84,1]],['pil2',-730,470,620,1,[.80,.84,.98]]],FAR:[]},
  // the harbour on the night of the festival: a ship's deck, two planks on ropes that swing past each other
  {k:'bh',dm:0.86,hz:.525,P:[[-2660,2660,0],[-550,550,800,{a:1400,s:.0047}],[-490,490,1590,{a:-1070,s:.0047}]],G2:[1,.70,.30],E:[.55,.44,.36],LP:1,dust:[.62,.56,.50],
   SET:[['pil',-1170,520,2100,1,[.92,.84,.78]],['pil2',1530,460,480,1,[.90,.80,.72]]],FAR:[['isl',4300,-420,8200,2500,1,[.80,.78,.86]]]}],
 si:-1,al_:1,S:null,
 // which one: never the same twice in a row. a match with friends names it beforehand
 roll(){let i;do i=Math.random()*this.ST.length|0;while(i===this.wt_);return this.wt_=i},
 // the ledge that slides takes along whoever stands on it. counted in whole steps, the same on every phone
 ride(){G.mt=(G.mt|0)+1;for(let i=1;i<this.P.length;i++){const p=this.P[i],m=p[3];if(!m)continue;const h=this.S.P[i],x=Math.round(m.a*Math.sin(G.mt*m.s)),d=h[0]+x-p[0];if(d)for(const f of G.f)if(!f.dead&&!f.gone&&!f.out&&f.gr&&f.bs_===p[2]&&f.x>p[0]-46&&f.x<p[1]+46)f.x+=d;if(d){/* what was set down on it rides along too */for(const q of G.pj)if(!q.vx&&q.bs===p[2]&&q.y<p[2]+90&&q.x>p[0]-30&&q.x<p[1]+30)q.x+=d;for(const e of VF)if(e.bh===p[2]&&!e.fn&&!e.fol&&e.x>p[0]-30&&e.x<p[1]+30)e.x+=d}p[4]=p[0];p[0]+=d;p[1]+=d}},
 // ---- the floor under a point: the highest ledge that is not above it
 fl(x,y,w=0,no){let b=-6000;for(const[a,z,t]of this.P)if(t!==no&&x>a-w&&x<z+w&&t<=y+2&&t>b)b=t;return b},
 // everything goes down by h (and the ground line with it). out() puts it back
 pin(q){if(!G.br)return;if(this.h)this.out();const h=q.bs||0;if(h){this.note(0);this.mv(this.h=h)}},
 // whatever is painted later (or happens later) remembers which floor it was begun on
 note(h){for(const l of[VF,DEC,G.later])for(const e of l)if(e.bh===undefined)e.bh=h;if(G.crack&&G.crack.bh===undefined)G.crack.bh=h},
 // do something with the ground where it was back then
 at_(h,f){if(!h||!G||!G.br||this.h)return f();this.pin({bs:h});try{return f()}finally{this.out()}},
 mv(h){for(const f of G.f){f.y-=h;f.oy-=h;f.bs=(f.bs||0)-h}for(const p of G.pj){p.y-=h;p.oy-=h;p.bs=(p.bs||0)-h}GY-=h},
 out(){const h=this.h;if(h){this.note(h);this.h=0;this.mv(-h)}},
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
  G.t++;for(const q of G.later)q.t--;for(const q of G.later.filter(q=>q.t<=0)){this.at_(q.bh,q.f.bind(q));if(!G)return}G.later=G.later.filter(q=>q.t>0);
  if(G.phase=='intro'){if(G.t==1)for(const f of G.f)f.set('intro');if(G.t==24){UI.big('READY','rd',50);sfx('round')}if(G.t==84){UI.big('FIGHT!','ft',46);sfx('fight');G.phase='fight';G.t=0;for(const f of G.f)f.set('idle');SND.music('battle',.05)}}
  else if(G.phase=='fight'){G.time=Math.max(0,G.time-1);WHL.tick();if(G.opt.tr){/* practice: nobody runs out of anything */G.time=BR.TM;const m=G.f[this.me];m.gauge=100;if(m.hp>0)m.hp=Math.max(m.hp,m.max*.3);for(const f of G.f)f.lives=BR.LIVES}if(!G.time&&!RL.over())this.fin(1)}
  else if(last){{const w=G.f[G.kow];if(G.t>=78&&!w.out&&!w.wn_&&w.gr&&free(w)){w.wn_=1;w.set('win')}}if(G.t==200){G.over=true;later(()=>this.res(),60)}}
  for(const f of G.f){if(f.out)continue;if(!this.live(f))continue;if(f.fz_>0){f.fz_--;if(f.fl>0)f.fl--;continue}
   if(f.tst>0){f.ts0=Math.max(f.ts0||0,f.tst);if(--f.tst<=0)f.ts0=0;f.lag=Math.max(f.lag,f.hp);continue}
   /* a blow without its description would stop the whole match: back on their feet instead */if(f.st=='atk'&&!f.m)f.set(f.gr?'idle':'air');this.aim(f);this.pin(f);if(f.dead)f.inp=blank();else if(f.ctl=='cpu')this.ai(f);else if(f.ctl=='p')this.inp(f);else if(f.ctl!='x')f.inp=blank();
   {const d=f.inp.r-f.inp.l;f.sdn=d&&d===f.sdr?(f.sdn||0)+1:0;f.sdr=d}
   // these two know real heights only
   this.out();if(f.rsp>0&&KX.perch(f)||!f.dead&&RL.hang(f))continue;const g0=Math.abs(f.y)<3&&Math.abs(f.x)<=this.G1,gp=f.bs_>0&&Math.abs(f.y-f.bs_)<3?this.P.find((p,i)=>i&&p[2]===f.bs_&&f.x>p[0]-46&&f.x<p[1]+46):0;this.pin(f);
   /* a dash is about a tenth of the ground, not a fifth: whatever carries its owner along fast on the floor does so a good deal less here (a super keeps all of it) */const x0=f.x;step(f);{const d=f.x-x0,v=Math.abs(d);if(v>12&&v<70&&f.gr&&!f.held&&!f.touch&&(f.st=='dash'||f.st=='atk'&&!/^su/.test(f.mv||'')))f.x=x0+sgn(d)*(12+(v-12)*.55)}this.more(f);this.out();
   // a blow or a dash made on the ground stops at the brink: nobody is thrown out by their own swing. walking, jumping and moves in the air may go out
   // and the stick, still held from the dash, does not carry them over either: it has to be let go once, then a walk goes out
   {const L=g0?[-this.G1+14,this.G1-14]:gp,dr=f.inp.r-f.inp.l;if(f.st=='dash'&&dr)f.pb_=dr;if(f.pb_&&(dr!==f.pb_||!f.gr&&f.y>f.bs_+60))f.pb_=0;
    const mine=f.st=='atk'||f.st=='dash'||f.st=='getup';if(L&&!f.held&&f.y<(gp?gp[2]:0)+40&&(f.x<L[0]||f.x>L[1])){const s=f.x<L[0]?-1:1,e=s<0?L[0]:L[1];if(Math.abs(f.x-e)<120&&(mine||f.pe_||f.pb_===s)&&!/^(hurt|launch|down|thrown|js)$/.test(f.st)&&f.vy<=0){f.x=e;if(f.vx*s>0)f.vx=0;if(gp)f.y=gp[2];else f.y=0;if(f.st=='air')f.set('idle');f.pe_=1;if(dr===s)f.pb_=s}else if(!mine)f.pe_=0}else if(f.pe_&&!mine&&Math.abs(f.vx)<1)f.pe_=0}
   if(G.stop>0){f.fz_=Math.max(f.fz_||0,Math.min(9,G.stop));G.stop=0}}
  this.push();stepPj();this.pout();G.stop=0;stepFx(1)},
 // the floor under each of them, falling off the edge, coming back
 live(f){if((f.dead||f.fw_>0)&&f.lag>f.hp)f.lag=Math.max(f.hp,f.lag-f.max*.018);if(f.fw_>0){/* fallen out: gone for a good second and a half, like one who was beaten. the eye lets go of them, and then the step brings them back */f.fw_--;f.dd_++;if(f.fw_>0&&G.phase=='fight')return false;const h=f.hp;f.fw_=0;this.back(f,1);f.hp=h;return true}if(f.dead){if(f.dd_===undefined)f.dd_=0;f.dd_++;if(!f.gone){poseOf(f);const w=KX.leave(f);if(!w){/* beaten by blows: an ordinary body, it flies, bounces and lies there */if(f.kw!='b')return false}else{f.alpha=1;f.gone=1;if(f.lives<1){f.out=1;f.dd_=undefined;return false}}}if(f.gone&&f.dd_>=170&&f.lives>0&&G.phase=='fight'){this.back(f);return true}if(f.gone)return false}
  // hurt and held ones hang on to nothing: only what they really stand on counts
  let Y=f.y;/* a super that leaps comes down where the foe is, not on a ledge that happens to hang in between */if((f.st=='atk'||f.st=='rush')&&(/^su/.test(f.mv||'')||f.ch=='p'&&f.mv=='s3')){if(f.sbi!==f.mvId){f.sbi=f.mvId;f.sb0=f.bs_}const o=f.tgt;Y=Math.min(Y,Math.max(f.sb0,o&&this.al(o)?o.bs_:-6000,-3000))}let b=this.fl(f.x,Y,f.gr?46:30);if(f.st=='thrown'||f.held)b=Math.max(b,f.bs>-3000?f.bs:b);f.bs=b;f.bs_=b;
  if(!(f.rsp>0)&&f.y>b+3&&['idle','walk','crouch','guard','dash','land','getup','down'].includes(f.st)&&!(f.st=='down'&&f.vy>0)){if(f.st=='down')f.set('launch');else{f.vx=cl(f.vx,-19,19);f.set('air')}}
  /* the sky ends somewhere: nobody hangs above the picture */if(f.y>2700&&!f.dead&&!(f.rsp>0)){f.y=2700;f.vy=f.vy>0?f.vy*(f.st=='launch'?-.55:0):f.vy}
  if(!f.dead&&!(f.rsp>0)&&(f.y<this.LOW||Math.abs(f.x)>=5800)){this.fall(f);if(f.fw_>0)return false}return true},
 fall(f){sfx('explode',.8,.7,f.x);const X=cl(f.x,-this.W,this.W);for(let i=0;i<3;i++)P({x:X,y:GY+900,vy:-rnd(20,40),l:26,s0:rnd(260,420),s1:60,k:STREAK,st:1,pal:pal0(f)});G.shk=Math.max(G.shk,14);const a=f.lby&&G.tick-f.lbt<300&&!f.lby.out?f.lby:null,v=Math.round(f.max*this.DROP);f.hp-=v;f.sinceHit=0;if(f.hp<=0){f.hp=0;this.ko(a||f,f,0)}else{f.fw_=100;f.dd_=55;f.gone=1;f.inv=999;f.vx=f.vy=0;f.hg=0;f.set('air');f.mv=f.m=null;f.y=f.oy=Math.max(f.y,this.LOW+10);if(f.combo)f.combo=0}},
 back(f,keep){const g=f.gauge,hp=f.hp,t=f.tgt,w=f.wins,x=cl(f.x*.4,-1500,1500);f.dead=0;f.dd_=undefined;f.gone=0;f.reset();WHL.dress(f);if(keep){f.hp=hp;f.lag=hp}f.gauge=Math.max(g,f.gauge);f.wins=w;f.tgt=t;f.x=f.ox=x;f.y=f.oy=1750;f.vy=-4;f.bs=0;f.set('air');f.inv=f.sv_=130;f.fz_=0;ring(f.x,GY-f.y-250,400,pal0(f),22,1)},
 ko(a,d,dir){d.lives--;d.dead=1;d.dd_=0;if(a!==d){a.kos=(a.kos||0)+1;a.gauge=Math.min(100,a.gauge+20)}d.gold=0;d.held=0;d.set('launch');d.vy=30;d.vx=(dir||0)*30;d.y=Math.max(d.y,(d.bs>-3000?d.bs:d.y)+4);d.bounce=0;d.inv=0;if(d.lives<1)d.rk=G.f.filter(f=>f.lives>0).length+1;sfx('ko',.9);rgbF([1,1,1],.4);shake(26);ring(d.x,GY-d.y-330,620,PAL.hit,30,2);sparks(d.x,GY-d.y-330,dir||1,110,1.6);impact(d.x,GY-d.y-330,5,[1,1,1],.12);
  for(const f of G.f)if(f.tgt===d)f.tgt=null;this.say(d,a);const L=G.f.filter(f=>f.lives>0);if(L.length<2&&G.phase=='fight')this.fin(0,L[0]||a)},
 score:f=>f.lives*10+f.hp/f.max+(f.kos||0)*.01,
 fin(tm,w){const L=[...G.f].filter(f=>f.lives>0).sort((a,b)=>this.score(b)-this.score(a));w=w||L[0]||G.f[0];L.forEach((f,i)=>f.rk=i+1);w.rk=1;G.phase='ko';G.t=0;G.kow=w.side;G.last=1;tm?UI.big('TIME UP','rd',100):G.later.push({t:16,f(){UI.big('K.O.','ko',100)}});sfx('round');SND.music(null,.4)},
 // bodies shove each other on the same floor only
 push(){const F=G.f.filter(f=>this.al(f));for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j];if(Math.abs(a.y-b.y)>150||!a.gr||!b.gr||[a,b].some(f=>['thrown','throw','down','launch','rush'].includes(f.st)||f.alpha<.9||f.thru>0||f.held))continue;const d=b.x-a.x,m=a.c.w+b.c.w+60;if(Math.abs(d)<m){const q=(m-Math.abs(d))/2*.7*(d<0?-1:1),ma=mass(a),mb=mass(b);a.x-=q*2*mb/(ma+mb);b.x+=q*2*ma/(ma+mb)}}},
 // one swing goes through everybody it reaches, not only the one it was meant for
 more(f){if(f.st!='atk'||!f.m||!f.m.h||G.phase!='fight')return;if(f.mh_!=f.mvId){f.mh_=f.mvId;f.mh={}}for(const d of G.f){if(d===f||d===f.tgt||!this.al(d)||d.inv>0||d.held||Math.abs(d.x-f.x)>900)continue;f.m.h.forEach((h,i)=>{if(f.st!='atk'||f.t<h.a||f.t>h.b||(f.mh[d.side]??-1)>=i)return;const b=hitbox(f,EXT(f,h)),u=hurtbox(d);if(!over(b,u))return;const q=h.x[0]<=-100?null:meet(f,d,f.y+h.y[0]-50,f.y+h.y[1]+70);if(q&&(q.o<14||q.n===0))return;const t=f.touch;if(hurt(f,d,h,q?q.x:(f.x+d.x)/2,GY-(q?q.y:cl((b[2]+b[3])/2,u[2]+60,u[3]-50))))f.mh[d.side]=i;f.touch=t})}},
 // a shot looks for the nearest one that is not its owner
 pj(p){if(!G.br)return;this.pout();
  // what is laid beyond the end of a ledge lies on the floor below it (over the void it is gone)
  if(p.bs>0&&!p.vx&&/^(btrap|mtrap|trap|cdm)$/.test(p.kind)){const b=this.fl(p.x,p.bs,30);if(b<p.bs){if(b<-3000)p.dead=1;else{if(p.kind!='cdm')p.y-=p.bs-b;p.bs=b}}}
  // what stands upright stays on the ledge it was set up on: at the very end, never in the air beyond it
  if(!p.vx&&(p.kind=='rod'||p.kind=='wall')&&this.fl(p.x,p.bs||0,2)<(p.bs||0)-2){let m=1e9,X=p.x;for(const[q,z,t]of this.P){if(Math.abs(t-(p.bs||0))>4)continue;const x=cl(p.x,q+45,z-45),d=Math.abs(x-p.x);if(d<m){m=d;X=x}}if(m<700)p.x=X;else p.dead=1}
  const a=G.f[p.own];this.pin(p);a.ptg=this.near(a,p.x,p.y+(p.y<200?0:-200))||a.tgt;this.pa=a},
 pout(){if(!G.br)return;if(this.pa){this.pa.ptg=null;this.pa=null}this.out()},
 // ---- the hands
 inp(f){if(BN.play)return BN.inp(f);if(f.side!=this.me)return void(f.inp=blank());readInp(f)},
 ai(f){{const d=G.opt.tr?store.d.dmy|0:3;if(d<3){f.inp=blank();if(d==1)f.inp.g=1;if(d==2&&G.tick%80<4)f.inp.u=1;return}}const o=f.op,lv=G.opt.lv||AI[1];if(!o||!this.al(o)){f.inp=blank();return}aiS(f,o,lv);const I=f.inp,A=f.ai,dx=o.x-f.x,dy=(o.y-Math.max(-300,0))-f.y,X=f.x,top=f.bs_>0;if(G.phase!='fight')return;const st=v=>{I.l=v<0?1:0;I.r=v>0?1:0},R=Math.random;
  // up to them, down to them
  if(free(f)&&!I.a&&!I.k&&!I.s&&!I.g){if(dy>260&&Math.abs(dx)<760){st(Math.abs(dx)<70?0:dx);if(f.gr&&R()<.10)I.u=1}else if(dy<-260&&top){/* a ledge holds from above: walk off its nearer side, never the one over the void */const p=this.P.find((p,i)=>i&&p[2]==f.bs_&&X>p[0]-60&&X<p[1]+60),E=this.G1-80;let d=dx;if(p){d=X-(p[0]+p[1])/2||dx||1;if(d>0&&p[1]>E)d=-1;if(d<0&&p[0]<-E)d=1}st(d||1)}else if(A.apx=Math.abs(dx)>(A.apx?700:900)?1:0/* once on the way, keep going */)st(dx)}
  // with nobody close by they take to the ledges too, now that one jump is enough to be up there
  if(free(f)&&f.gr&&f.bs_>-3000&&!I.a&&!I.k&&!I.s&&!I.g&&Math.abs(dx)>420&&R()<.035*lv.sp&&this.P.some((p,i)=>i&&p[2]>f.bs_+300&&p[2]<f.bs_+880&&X>p[0]-120&&X<p[1]+120)){I.u=1;f.old.u=0}
  // the one whose shout clears the whole ring uses it when two or more stand around
  if(f.ch=='D'&&free(f)&&f.gr&&!I.s&&!I.k&&RL.near(f,f.x,f.y,540).length>1&&R()<.05*lv.sp){I.l=I.r=I.u=I.d=I.a=I.g=I.q=0;I.k=1;f.old.k=0}
  if(f.st=='launch'&&(Math.abs(X)>900||f.bs_<-3000||f.hz>75))st(-X||1);
  if(f.st=='air'){if(dy>150&&f.vy<4&&f.vy>-14&&R()<.2){I.u=1;f.old.u=0}if(dy>120)st(Math.abs(dx)<70?0:dx)}
  // never over the edge on purpose, and back when it happens
  const E=this.G1;if(f.bs_<-3000){I.d=I.a=I.k=0;st(-X);if(f.vy<0){if(!f.ads||(f.aj||0)<1){I.u=1;f.old.u=0}if(f.y<200&&R()<.2){I.q=1;f.old.q=0}}}else if(Math.abs(X)>E-230&&sgn(I.r-I.l||f.vx)==sgn(X)&&(!top||1)){/* at the brink stand still instead of turning to and fro */if(Math.abs(X)<E-120&&f.gr&&f.st!='dash')I.l=I.r=0;else st(-X);if(I.q)I.q=0}},
 // ---- the eye
 // the free strip between the stick and the buttons, in the units of the picture: one's own hero stays inside it
 clear(){if(!touch)return null;const f=G.f[this.me];if(!f||f.out||f.gone)return null;let c=this.cl_;const k=innerWidth+'/'+innerHeight+VW;if(!c||c.k!=k||G.tick%120==0){const S=document.querySelector('#stk'),B=[...document.querySelectorAll('#pad .tb')].filter(b=>b.offsetWidth),W=document.querySelector('#pad').offsetWidth;if(!S||!W||!B.length)return null;const H=Math.min(...B.map(b=>b.offsetLeft));c=this.cl_={k,l:(S.offsetLeft+S.offsetWidth)/W*VW+90,r:H/W*VW-90}}return c.r-c.l>200?{f,l:c.l,r:c.r}:null},
 cam(){const F=G.f.filter(f=>!f.out&&!(f.gone&&f.dd_>90));if(!F.length)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const f of F){const w=f.gone?3600:4700,x=cl(f.x,-w,w),y=cl(f.y+(f.dead?0:cl((f.y-650)/350)*340)/* somebody high up: their head and mark stay clear of the gauges */,-500,f.dead?1200:f.rsp>0?2950:2100);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  /* on a phone the thumbs cover both lower corners: keep people out from under them */const w=x1-x0+(touch&&!WT.on?1480:1080),h=y1-y0+960,M=this.clear(),z0=cl(Math.min(VW/w,1080/h),.36,1.12);let z=z0,X=(x0+x1)/2;
  if(M){const me=M.f.x,mid=X,o=M.f.tgt,ox=o&&this.al(o)&&Math.abs(o.x-me)<1300?o.x:null;for(let i=0;i<3;i++){X=mid;/* the one I fight stays clear of the thumbs too, but I come first */if(ox!=null)X=cl(X,ox-(M.r-VW/2)/z,ox-(M.l-VW/2)/z);X=cl(X,me-(M.r-VW/2)/z,me-(M.l-VW/2)/z);z=cl(Math.min(z0,(VW/2-90)/Math.max(1,x1-X,X-x0)),.36,1.12)}}
  const lx=Math.max(0,5600-VW/2/z),vh=540/z;let Y=GY-(y0+y1)/2-250;Y=Math.min(Y,GY+(y0<-60?700:330)/Math.max(.6,z)-vh);const k=G.phase=='intro'?.05:.075,q=G.t<2&&G.phase=='intro'?1:k;
  if(G.phase=='ko'&&G.f[G.kow]&&!G.f[G.kow].out&&G.t>(G.f.some(f=>f.dead&&!f.out)?92:58)){const f=G.f[G.kow];CAM.x=mix(CAM.x,f.x,.07);CAM.y=mix(CAM.y,GY-f.y-320,.07);CAM.z=mix(CAM.z,1.3,.05)}else{CAM.x=mix(CAM.x,cl(X,-lx,lx),q);CAM.y=mix(CAM.y,Y,q);CAM.z=mix(CAM.z,z,q>.9?1:z<CAM.z?.09:.035)}
  /* four people hit something all the time: small blows leave the picture still, big ones shake it as before */const s=G.shk*cl((G.shk-3)/9)*(calm?.35:.5)/CAM.z;CAM.sx=Math.sin(G.tick*1.45)*s;CAM.sy=Math.sin(G.tick*1.9+1)*s*.7},
 ord:()=>G.f.map((f,i)=>i).sort((a,b)=>(a==BR.me)-(b==BR.me)||(G.f[a].st=='atk')-(G.f[b].st=='atk')),
 // ---- the place is solid. the eye has a lens of 30 degrees and stands D away; whatever lies Z further back shrinks towards the middle of the
 // picture. so the floor has a front and a far edge with nothing but air behind it, and far things pass slower than near ones by themselves
 /* deep enough that the foot set furthest back still stands on it */Z0:-250,Z1:980,D:()=>540/CAM.z/Math.tan(Math.PI/12),
 at(x,y,Z){const D=this.D_,k=D/(D+Z);return[CAM.x+(x-CAM.x)*k,CAM.y+(GY-y-CAM.y)*k]},
 // an upright picture standing Z back: middle, foot, width, height
 bill(t,x,y,Z,w,h,c,a=1,add=0){const D=this.D_;if(D+Z<200)return;const k=D/(D+Z),[X,Y]=this.at(x,y,Z);if(Math.abs(X-CAM.x)-w*k/2>VW/2/CAM.z*1.05)return;quad(t,X,Y-h*k/2,w*k,h*k,0,0,0,1,1,c[0],c[1],c[2],a,add)},
 // a lying face from Z0 to Z1, cut into tiles so the picture on it keeps its true perspective
 flat(t,x0,x1,y,Z0,Z1,c,nx,nz,u0=0,u1=1,vs=1,up=0){for(let j=nz-1;j>=0;j--){const za=mix(Z0,Z1,j/nz),zb=mix(Z0,Z1,(j+1)/nz),q=1-.22*(j/nz),ya=y+up*j/nz,yb=y+up*(j+1)/nz;for(let i=0;i<nx;i++){const u=i/nx,v=(i+1)/nx,a=mix(x0,x1,u),b=mix(x0,x1,v);quad4(t,[this.at(a,yb,zb),this.at(b,yb,zb),this.at(a,ya,za),this.at(b,ya,za)],[mix(u0,u1,u),1-vs*(j+1)/nz,mix(u0,u1,v),1-vs*j/nz],c[0]*q,c[1]*q,c[2]*q,1,0)}}},
 wall(t,x0,x1,y0,y1,Z,c,v0=0,v1=1,u0=0,u1=1){const a=this.at(x0,y0,Z),b=this.at(x1,y1,Z);quad4(t,[[a[0],a[1]],[b[0],a[1]],[a[0],b[1]],[b[0],b[1]]],[u0,v0,u1,v1],c[0],c[1],c[2],1,0)},
 end(t,x,y0,y1,Z0,Z1,c,v=1,up=0){const a=this.at(x,y0+up,Z1),b=this.at(x,y0,Z0),d=this.at(x,y1+up,Z1),e=this.at(x,y1,Z0);if(x<0?b[0]<=a[0]:b[0]>=a[0])return;quad4(t,[a,b,d,e],[.03,0,.2,v],c[0],c[1],c[2],1,0)},
 bg(b){const T=this.tex(),z=CAM.z,t=G.tick,S=this.S;this.D_=this.D();b=.45+.55*b;const C=(r,g,B)=>[r*b,g*b,B*b];
  // the painting: so far off that it hardly gets smaller when the eye draws back, its horizon as high as the eye of someone standing
  gl.disable(gl.BLEND);{const Z=12000,k=this.D_/(this.D_+Z),w=Math.max(24600*k,VW/z*1.10),h=w*9/16,W=VW/2/z+50/z,H=540/z+40/z,cx=CAM.x*(1-k),cy=CAM.y+(GY-430-CAM.y)*k+(.5-S.hz)*h;quad(T.sky,cl(cx,CAM.x+W-w/2,CAM.x-W+w/2),cl(cy,CAM.y+H-h/2,CAM.y-H+h/2),w,h,0,0,0,1,1,b*S.dm,b*S.dm,b*S.dm,1,0)}flush();gl.enable(gl.BLEND);
  for(const o of S.FAR){const h=o[4],u=o[2]+(o[0]=='isl'?26*Math.sin(t*.011):0);this.bill(T[o[0]],o[1],u,o[3],h/T[o[0]].r*o[5],h,C(...o[6]))}
  const[x0,x1]=this.P[0],Z0=this.Z0,Z1=this.Z1,e=C(1,1,1),E=C(...S.E),n=7,w=(x1-x0)/n;
  for(let i=0;i<n;i++)this.flat(T.top,x0+w*i,x0+w*(i+1),0,Z0,Z1,e,3,5,i&1,1-(i&1));
  // what stands along the back edge
  for(const o of S.SET){const h=o[3];this.bill(T[o[0]],o[1],-4,o[2],h/T[o[0]].r*o[4],h,C(...o[5]))}
  if(S.LP)for(const s of[-1,1]){const x=(x1-90)*s,p=this.at(x,300,Z1-70),g=.8+.2*Math.sin(t*.06+s);this.bill(T.lmp,x,-4,Z1-70,-420/T.lmp.r*s,420,e);cellQ(GLOW,p[0],p[1],520,460,0,1*b,.62*b,.26*b,.42*g,1)}
  this.end(T.side,x0,0,-420,Z0,Z1,E,.34);this.end(T.side,x1,0,-420,Z0,Z1,E,.34);
  this.wall(T.side,x0-14,x1+14,6,6-(x1-x0+28)*T.side.r,Z0,e);
  for(let i=1;i<this.P.length;i++){const p=this.P[i],k=p[3]&&p[4]!=null?(p[4]-p[0])*(1-this.al_):0,a=p[0]+k,q=p[1]+k,y=p[2],za=-170,zb=340,top=this.at(a,y,za)[1]-this.at(a,y,zb)[1],/* a high ledge is tipped a little towards the eye: its upper face always shows as much depth as two feet need */up=Math.max(0,84-top)*(this.D_+zb)/this.D_,cu=T.lside.r<.1?.325:.5,H=(q-a+16)*T.lside.r*.5/cu;
   this.end(T.lside,a,y,y-H*.5,za,zb,E,.5,up);this.end(T.lside,q,y,y-H*.5,za,zb,E,.5,up);this.flat(T.top,a,q,y,za,zb,e,4,3,0,1,.5,up);/* a slim one is made of its two ends, without the middle: thicker, and nothing in it is stretched */if(cu<.5){const m=(a+q)/2;this.wall(T.lside,a-8,m,y+4,y+4-H,za,e,0,1,0,cu);this.wall(T.lside,m,q+8,y+4,y+4-H,za,e,0,1,1-cu,1)}else this.wall(T.lside,a-8,q+8,y+4,y+4-H,za,e);this.rim(a-4,q+4,y+3,za,.85)}
  this.rim(x0,x1,4,Z0,.45);
  // a light at both ends of the ground: where it stops must be plain at a glance
  const L=S.G2,g=.75+.25*Math.sin(t*.05);for(const x of[x0,x1]){const p=this.at(x,-20,Z0);cellQ(GLOW,p[0],p[1],340,300,0,L[0]*b,L[1]*b,L[2]*b,.5*g,1);cellQ(GLOW,p[0],p[1],110,90,0,1*b,.92*b,.7*b,.9*g,1)}},
 // the front edge of whatever can be stood on catches the light
 rim(a,q,y,Z,k){const u=this.at(a,y,Z),v=this.at(q,y,Z),L=this.S.G2,m=(u[0]+v[0])/2,w=v[0]-u[0];cellQ(WHITE,m,u[1],w,5,0,.5+L[0]*.5,.5+L[1]*.5,.5+L[2]*.5,.62*k,1);cellQ(GLOW,m,u[1],w*1.15,54,0,L[0],L[1],L[2],.55*k,1)},
 // in front of everything, low: mist that slides by
 front(){this.D_=this.D()},
 T:null,
 // fetched when that place comes up; the one before it is thrown away
 async load(i){if(this.T&&this.si===i)return;const k=this.ST[i].k,g='g_'+k;await pack(g);const T={},N=Object.keys(DATA.im).filter(n=>n.startsWith(k+'_'));for(const n of N){const m=await pict(DATA.im[n]);const e=n.endsWith('_sky')?this.mute(m,.20,.03):m;T[n.slice(3)]=tex(e,{mip:1});if(e!==m)shut(e);T[n.slice(3)].r=m.height/m.width;shut(m)}T.ltop=T.top;
  T.tag=this.COL.map(c=>{const e=document.createElement('canvas');e.width=e.height=64;const x=e.getContext('2d');x.beginPath();x.moveTo(8,14);x.lineTo(56,14);x.lineTo(32,54);x.closePath();x.lineJoin='round';x.lineWidth=12;x.strokeStyle='#000';x.stroke();x.fillStyle=c;x.fill();return tex(e,{mip:1})});const lab=(t,w)=>{const e=document.createElement('canvas');e.width=w;e.height=80;const x=e.getContext('2d');x.font='900 62px NJ,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=15;x.strokeStyle='#0b0c11';x.strokeText(t,w/2,42,w-16);x.fillStyle='#fff';x.fillText(t,w/2,42,w-16);return tex(e,{mip:1})};T.you=lab('あなた',256);this.free();this.T=T;this.si=i;if(MB)toss(g,n=>n.startsWith(k+'_'))},
 tex(){return this.T},
 // what lies far off loses some of its colour, so that people and blows are what the eye goes to
 mute(m,s,k){const e=document.createElement('canvas');e.width=m.width;e.height=m.height;const x=e.getContext('2d');x.drawImage(m,0,0);x.globalCompositeOperation='saturation';x.globalAlpha=s;x.fillStyle='#808080';x.fillRect(0,0,e.width,e.height);x.globalCompositeOperation='source-over';x.globalAlpha=k;x.fillStyle='#0b0d18';x.fillRect(0,0,e.width,e.height);return e},
 free(){const T=this.T;if(!T)return;this.T=null;this.si=-1;for(const n in T)if(n!='tag')gl.deleteTexture(T[n]);T.tag.forEach(t=>gl.deleteTexture(t))},
 // the shadow a body throws along the ground, away from the light of the place. never longer than the floor behind it is deep, and gone near the ends
 SH_:{br:.5,bc:.42,bv:-.42,bs:-.55,bn:.5,bh:-.42},
 cast(f,D){if(LOW||f.gone||G.field||f.st=='down'||this.fl(f.x,f.y,0)!=0)return;const k=picK(f);if(!k)return;const s=this.SH_[this.S.k],q=cl(1-f.y/600)*cl((this.G1-Math.abs(f.x)-(f.x*s>0?330:60))/160);if(q<=0)return;const d=D(f,0),y=cl((this.at(0,0,this.Z0)[1]-this.at(0,0,this.Z1)[1]-70)/700,.03,.17);sprite(k,{...d,shd:1,shk:s,shy:y,alpha:(d.alpha??1)*q*.85,tint:[0,0,0,1],flash:0,lit:0,gp:0})},
 shd(f){if(f.gone)return;/* a breath of dark behind the body lifts it off whatever is painted there */{const n='iyDV'.includes(f.ch),l=this.S.E,q=n?.62:0;/* whoever wears dark gets a breath of the place's own light instead */cellQ(GLOW,f.x,GY-f.y-(f.st=='down'?90:290),f.st=='down'?760:n?640:560,f.st=='down'?300:880,0,l[0]*q,l[1]*q,l[2]*q+.02,(n?.55:.42)*(f.alpha??1),0)}const b=this.fl(f.x,f.y,0);if(b<-3000)return;const u=f.y-b,s=cl(1-u/900,.2,1),w=(f.st=='down'?520:380),q=cl((this.at?(CAM.y-(GY-b)):0)/-900,-1,1),h=w*mix(.07,.16,cl(-q*-1,0,1));{const o=u<90&&f.st!='down'?.3:1;/* standing, the soles carry the shadow; the wide one only binds them together, a little further back */cellQ(GLOW,f.x,GY-b+(o<1?-8:4),w*s*(o<1?1.15:1),h*s,0,0,0,0,.9*s*o*(f.alpha??1),0);cellQ(GLOW,f.x,GY-b+(o<1?-8:4),w*.7*s,h*.7*s,0,0,0,0,.7*s*o*(f.alpha??1),0)}tread(f,GY-b,u)},
 // only for somebody new: how to come back, said at the very moment it is needed (three times each, then never again)
 tip(f){const k=!f.dead&&!(f.rsp>0)&&G.phase=='fight'&&!WT.on?f.hg>0?'h':Math.abs(f.x)>this.G1+20&&f.y<60&&f.y>-1000&&/^(air|launch)$/.test(f.st)?f.x>0?'l':'r':'':'';if((this.tk||'')==k)return;this.tk=k;const q=this.E&&this.E[G.f.length+1],i=k=='h'?1:0,b=[0,1].map(j=>+((store.d.brt||[])[j]||0));if(!q)return;if(!k||b[i]>2){if(q.classList.contains('tip'))q.className='';return}b[i]++;store.d.brt=b;store.save();q.className='tip';q.textContent=k=='h'?'台の方へ倒すと、のぼれる':`${k=='l'?'左上':'右上'}に倒すと、もどれる`},
 tags(){this.front();const z=CAM.z;for(const f of G.f){if(f.gone||f.out||f.dead||G.phase=='ko')continue;const me=f.side==this.me,s=(me?46:30)/z,y=GY-f.y-(f.c.H||560)*(f.sc||1)-40/z-(me?8*Math.sin(G.tick*.12)/z:0);if(me&&BX.T.arw){cellQ(GLOW,f.x,y,s*2.6,s*2.8,0,0,0,0,.5,0);BX.q('arw',f.x,y-s*.35,s*1.75,1,0,0,KX.rgb(this.COL[f.side]).map(v=>.25+.8*v))}else quad(this.T.tag[f.side],f.x,y,s,s,0,0,0,1,1,1,1,1,1,0);/* which of the four is me: while it begins, and each time one comes back */if(me)this.tip(f);if(me&&(G.phase=='intro'||G.t<150||f.sv_>0)){const a=G.phase=='intro'?cl(G.t/10):f.sv_>0?cl(f.sv_/20):cl((150-G.t)/20);quad(this.T.you,f.x,y-78/z,122/z,38/z,0,0,0,1,1,1,1,1,a,0)}}},
 // ---- the bars. four plates along the top
 el(){let e=$('#brh');if(!e){e=document.createElement('div');e.id='brh';$('#ui').prepend(e)}return e},
 hud(){const e=this.el(),n=G.f.length;document.body.classList.add('brw');$('#hud').classList.add('off');$('#pad').classList.remove('cin');e.className='on n'+n;e.innerHTML=G.f.map((f,i)=>`<div class="pl ${i<n/2?'p0':'p1'}${i==this.me?' me':''}" style="--pc:${this.COL[i]};--i:${i<n/2?i:n-1-i}"><span class="bar"><i class="lag"></i><i class="fill"></i></span><span class="face"><img alt=""></span><span class="gg"><u></u><b><i></i></b></span><b class="nn">${this.nm(f)}</b><s></s></div>`).join('')+'<em></em><q></q>';[...e.children].slice(0,n).forEach((d,i)=>{const f=G.f[i],c=el(f.ch);d.querySelector('.face').innerHTML=faceImg(f.ch,f.alt,168,176,1.02);d.style.setProperty('--sc',c[2]);d.style.setProperty('--sd',c[3])});this.E=[...e.children];const p=document.querySelector('.tb[data-k=k] path'),d=GL_[G.f[this.me].ch]||PIC.star;if(p&&p._d!==d){p._d=d;p.setAttribute('d',d)}this.L={};if(G.opt.tr){const q=e.querySelector('q');q.textContent='何回やられても終わらない練習';q.className='rule'}else if(+(store.d.brn||0)<3){store.d.brn=+(store.d.brn||0)+1;store.save();const q=e.querySelector('q');q.innerHTML='最後の1人になったら勝ち。<i></i>は残りの回数';q.className='rule'}},
 nm(f){return f.nm||(f.side==this.me?store.d.nick||'あなた':f.ctl=='cpu'?'CPU':'ゲスト')},
 once(k,v,f){if(this.L[k]!==v){this.L[k]=v;f(v)}},
 tick(){if(!this.L||!this.E)return;for(const f of G.f){const i=f.side,e=this.E[i],o=(k,v,g)=>this.once(k+i,v,g),h=cl(f.hp/f.max);o('h',h.toFixed(3),v=>{const w=e._h;e._h=+v;if(w-v>.008&&e.animate){const k=Math.min(14,5+(w-v)*70);e.animate([{transform:`translate(${k}px,${-k*.6}px)`},{transform:`translate(${-k}px,${k*.5}px)`},{transform:`translate(${k*.5}px,${k*.3}px)`},{transform:'none'}],{duration:190})}e.querySelector('.fill').style.transform=`scaleX(${v})`;e.querySelector('.bar').classList.toggle('low',v<.25)});o('l',cl(f.lag/f.max).toFixed(2),v=>e.querySelector('.lag').style.transform=`scaleX(${v})`);o('g',(f.gauge/100).toFixed(2),v=>{e.querySelector('.gg i').style.transform=`scaleX(${v})`;e.classList.toggle('full',v>=1)});o('s',Math.max(0,f.lives),v=>{const s=e.querySelector('s'),n=s.childElementCount;s.innerHTML='<i></i>'.repeat(v);if(n>v)re(e,'kod')});o('o',f.out?1:0,v=>e.classList.toggle('out',!!v))}
  this.once('t',G.opt.tr?'∞':Math.ceil(G.time/60),v=>this.E[G.f.length].innerHTML=dgt(v));
  if(touch){const f=G.f[this.me],v=f.gauge>=100;once('sg',Math.floor(f.gauge),v=>{const e=document.querySelector('.tb[data-k=s]');e.style.setProperty('--g',v*3.6+'deg');e.querySelector('em').textContent=v<100?v+'%':'いける'});once('rdy',v,v=>{const e=document.querySelector('.tb[data-k=s]');e.classList.toggle('rdy',v);if(v)kick(e,[{transform:'scale(1.4)'},{transform:'none'}],320)});once('og',false,()=>document.querySelector('.tb[data-k=o]').style.display='none')}},
 say(d,a){const q=this.E&&this.E[G.f.length+1];if(!q)return;q.textContent=a===d?`${this.nm(d)} 落下`:`${this.nm(a)} が ${this.nm(d)} をたおした`;q.classList.remove('tip');re(q,'on')},
 // ---- coming and going
 HINT:['落ちそうな時は、台の端へ。つかまれる','自分をたおした相手をたおすと、1回復活','ふっ飛んだら、行きたい方向を押す','落ちても終わりじゃない。体力がへるだけ','体力がへった相手ほど、遠くへ飛ぶ','足場は、下からならすりぬけて乗れる','3人がかたまった所に、超必殺'],
 async start(o){if(this.ld)return;this.ld=1;const tok=this.tok={};SAY.off();NET.note('じゅんび中…　'+this.HINT[this.hn_=((this.hn_??(Math.random()*8|0))+1)%this.HINT.length]);G=null;uiT=[];RUN.s=null;
  // four at once must not weigh more than two: everybody is loaded smaller, since the eye is further away
  if(MB&&BRS==1){BRS=.58;for(const c of[...LRU])dropCh(c);aq()}
  try{await this.load(o.st,o.p);/* one after another: four at the same time pile up on a phone */for(let i=1;i<=o.p.length;i++){await loadCh(o.p.slice(0,i));if(this.tok!==tok)break}}catch(e){this.ld=0;NET.note('');toast('読みこめなかった。電波を見て、もう1回');return title()}
  this.ld=0;NET.note('');if(this.tok!==tok)return;LASTO=o;const go=()=>{if(this.tok===tok){launch(o,true);if(o.bn)BN.armed()}};if(o.wh&&!o.wn)WHL.play(o.wh-1,()=>this.tok===tok,go);else go()},
 // the big pictures come back when the brawl is left
 leave(){this.tok=null;document.body.classList.remove('brw');document.querySelector('#res').classList.remove('br4');this.L=this.E=null;const e=$('#brh');if(e)e.className='';if(BRS!=1){BRS=1;for(const c of[...LRU])dropCh(c);aq()}if(this.T&&!(G&&G.br))this.free()},
 solo(c){const l=HERO.filter(k=>k!=c&&k!='n').sort(()=>Math.random()-.5).slice(0,3),p=[c,...l];this.me=0;BN.play=0;return this.start({p,ctl:['p','cpu','cpu','cpu'],br:1,need:9,nofin:true,quick:true,eq:true,mode:'br',lv:AI[store.d.lv],alt:0,tr:this.tr_,wh:this.tr_?0:WHL.roll(),st:this.roll()})},
 res(){if(!G||!G.br)return;const me=G.f[this.me],w=G.f[G.kow],L=[...G.f].sort((a,b)=>(a.rk||9)-(b.rk||9)),win=w===me;$('#brh').className='';show('res');document.querySelector('#res').classList.add('ov','br4');const s=document.querySelector('#res .w span');s.textContent=win?'勝ち!':`${me.rk||4}位`;s.className=win?'wd win':'';document.querySelector('#res .tip').textContent=win?'最後まで残った!':`勝ったのは ${this.nm(w)}`;
  document.querySelector('#res table').innerHTML=(t_=>L.map((f,i)=>`<tr${f===me?' class="mine"':''} style="--pc:${this.COL[f.side]}"><td>${i+1}位</td><td><span class="fc">${faceImg(f.ch,f.alt,78,70,1.05)}</span>${this.nm(f)}${BN.tw(f)}</td><td>${t_[f.side]}</td><td>${f.kos||0} KO</td></tr>`).join(''))(RL.title(L));SKIN.el(w.ch);const mo=this.podium(L,win);SND.music('menu',.5);setTimeout(()=>{if(scr=='res'&&G&&G.br)this.word(w.ch,mo)},420);
  if(BN.on)return BN.after_();menu('#res',[{t:'もう1回',f:()=>this.solo(me.ch)},{t:'たおした記録',f:()=>BR.log()},{t:'キャラ変更',f:()=>this.pick()},{t:'タイトル',f:title}],{row:1});resT=30},
 // the line must not lie over the heading: to the right of the face, else to the left, else in smaller letters
 word(c,mo){const H=document.querySelector('#res .w span').getBoundingClientRect();let best=null;for(const[d,lo]of document.querySelector('#res').classList.contains('pod')?[[1,1],[1,0],[-1,1],[-1,0]]:[[1,0],[1,1],[-1,0],[-1,1]]){SAY.off();const mx=mo[0]-(d<0?150:0);SAY.put(c,mx,mo[1],d,lo?'wn lo':'wn',0);const e=[...SAY.l].pop();if(!e)return;e.style.animation='none';const B=e.getBoundingClientRect();e.style.animation='';const v=Math.max(0,Math.min(B.right,H.right)-Math.max(B.left,H.left))*Math.max(0,Math.min(B.bottom,H.bottom)-Math.max(B.top,H.top))/(H.width*H.height),x=e.offsetLeft-(d>0?mx+34:mx-34-e.offsetWidth),q=v+(Math.abs(x)>60?.2:0)+lo*.02+(d<0?.05:0);if(!best||q<best[0]-.001)best=[q,d,lo];if(q<=.021)return}
  SAY.off();SAY.put(c,mo[0]-(best[1]<0?150:0),mo[1],best[1],best[2]?'wn lo':'wn',0)},
 pick(tr){if(tr!=null||scr!='res')this.tr_=tr?1:0;this.leave();twoP=false;GH.w=null;ONI=0;select('br')}};
let BRS=1;
F.prototype.faceOp=(old=>function(){if(G&&G.br&&BR.turn(this))return;old.call(this)})(F.prototype.faceOp);
AB.spd=(old=>f=>old(f)*(G.br?1.45:1))(AB.spd);
AB.jump=(old=>f=>{if(old(f))return true;if(G.br&&(f.aj||0)<1+(f.ch=='m'?2:0)){f.aj=(f.aj||0)+1;return true}return false})(AB.jump);
newGame=(old=>o=>{old(o);if(!o.br){STG=1180;ART.at=PLACES[stI];return}STG=BR.W;G.br=1;BR.S=BR.ST[o.st];BR.P=BR.S.P.map(p=>[...p]);G.time=BR.TM;G.f=[];o.p.forEach((c,i)=>{const n=o.p.slice(0,i).filter(k=>k==c).length;const f=new F(c,i,c=='k'?n:0,o.ctl[i]);/* the second one of the same figure leans towards the colour of its own mark */if(n&&c!='k')(G.tn||(G.tn=[]))[i]=[[1.12,.89,.89],[.82,.92,1.17],[1.11,1.05,.78],[.85,1.09,.87]][i];G.f.push(f);f.nm=o.nm&&o.nm[i]||''});G.f.forEach((f,i)=>{f.reset();f.lives=o.lives||BR.LIVES;f.kos=0;f.rk=0;f.x=f.ox=BR.S0[i];f.face=f.x>0?-1:1;f.tgt=null;f.bs=0});ART.at={br:1,dust:BR.S.dust,rf:0,amb:0}})(newGame);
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
