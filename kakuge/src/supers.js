// ---------- forward + super: one of a kind for each friend. nobody else rushes in and punches; that one belongs to こうせい
// written in the format of moves.js (fx = one step, dr = what is painted over the fighter)
const S2={};
const s2ok=o=>hurtable(o)&&G.phase=='fight',s2gd=o=>o.st=='guard'||o.st=='gstun';
function s2take(f,o){thaw(o);f.cg=1;f.tg=f.t;o.mv=o.m=null;o.set('thrown');o.held=2;o.vx=o.vy=0;o.rot=0;f.inv=Math.max(f.inv,130);sfx('throw',1,1.1,o.x)}
// a blow while they are held: it can never finish them, the last one does
function s2nib(f,o,d,big){const pal=pal0(f),v=Math.max(1,Math.round(d*(f.dm||1)*(o.gold>0?.5:1)*AB.mul(f,o,{d,k:'m'},{sp:1})*hMul(f,o)));o.hp=Math.max(1,o.hp-v);f.st_.dealt+=v;f.combo++;f.comboT=90;f.cd=(f.cd||0)+v;o.sinceHit=0;f.st_.max=Math.max(f.st_.max,f.combo);UI.combo(f);const y=GY-o.y-rnd(200,420);sfx(big?'hitH':'hitM',.8,rnd(.9,1.2),o.x);hitFx(o.x,y,f.face,big?'h':'m',pal);sparks(o.x,y,f.face,14,.8,pal);shake(big?22:7);o.fl=3;G.stop=Math.max(G.stop,big?8:2)}
function s2end(f,o,h,x=o.x){f.cg=0;o.held=0;o.st='hurt';o.rot=0;o.inv=0;o.jug=0;hurt(f,o,{k:'h',hs:30,bs:20,...h},x,GY-o.y-280,{sp:1,stop:20,px:h.px});impact(o.x,GY-o.y-280,5,pal0(f)[0],.15);shake(36)}
const s2stop=(f,n)=>{f.y=0;f.vy=0;f.alpha=1;f.cg=0;f.set('land');f.stun=n;f.mv=f.m=null};
const S2T=(c,m)=>{S2[c]=Object.assign({sp:1,nu:1},m)};
// ---- めぐる: gone into the sky, then down again and again from both sides
S2T('m',{T:130,p:[[0,'20'],[6,'22'],[15,'23'],[88,'21'],[95,'23']],fx(f,o,t,X,Y,F,q){f.vy=0;f.inv=Math.max(f.inv,t<98?3:0);
 if(t==6){sfx('swH',1,1.4);sfx('tornado',.5,1.7);vfx('dust',X,GY-70,620,200,34,PAL.iron);vfx('swirl',X,GY-420,520,900,28,q)}
 if(t<6)return;if(t<15){f.y=(t-5)*105;f.alpha=cl((16-t)/4);return}
 if(t<87){const n=(t-15)/12|0,u=((t-15)%12)/10,s=n%2?-1:1;if((t-15)%12==0){f.dv0=o.x;f.dvh=0;sfx('dash',.8,1.2+n*.06)}if(u>1){f.alpha=0;return}f.alpha=1;f.face=s;f.x=cl(f.dv0+s*(u-.5)*1300,-STG,STG);f.y=70+Math.abs(u-.5)*1500;P({x:f.x,y:GY-f.y-240,l:12,s0:420,s1:120,asp:.13,rot:Math.atan2(u<.5?1.15:-1.15,s),k:STREAK,pal:q,a:.5});
  if(!f.dvh&&u>=.4&&Math.abs(o.x-f.dv0)<230&&o.y<420){f.dvh=1;if(hurt(f,o,{d:36,k:'m',hs:30,bs:20,kb:0,up:o.gr?0:7,nj:1},o.x,GY-o.y-320,{sp:1,px:o.x+o.face*200,stop:6}))f.touch=2}return}
 if(t<95){f.alpha=0;f.x=cl(o.x,-STG,STG);f.y=1100;return}
 f.alpha=1;f.y=Math.max(1,1100-(t-94)*150);gustS2(f,q);if(f.y<=1){sfx('quake',.8,1.2);vfx('swirl',f.x,GY-330,760,900,36,q);vfx('shock',f.x,GY-120,1100,620,28,q);dust(f.x,14,1.6);shake(28);blast(f,f.x,120,270,125,'h',{up:24,kb:12});s2stop(f,18)}}});
const gustS2=(f,q)=>P({x:f.x+rnd(-90,90),y:GY-f.y-rnd(200,600),vy:16,l:12,s0:380,s1:80,asp:.12,rot:Math.PI/2,k:STREAK,pal:q,a:.5});
// ---- たいせい: a grab no guard helps against. round and round, up, and into the ground
S2T('a',{T:52,arm:1,p:[[0,'03'],[8,'11'],[14,'30']],fx(f,o,t,X,Y,F,q){
 if(!f.cg){if(t==1)f.inv=26;if(t==9)sfx('dash',1,.6);if(t>8&&t<30){f.vx=F*20;if(t%4==0)dust(X-F*60,2,1);const dx=(o.x-X)*F;if(dx>-80&&dx<255&&o.y<160&&s2ok(o)){s2take(f,o);UI.say('つかんだ!','just',50,f.side);f.m={...f.m,T:200,p:[[0,'30']]}}}return}
 const u=t-f.tg;f.vx=0;
 if(u<60){const w=u*u*.0072,a=w+(F<0?Math.PI:0);if(!f.s2f)f.s2f=F;const c=Math.cos(a);f.face=c>=0?1:-1;o.x=cl(mix(o.x,f.x+c*300,.6),-STG-60,STG+60);o.y=mix(o.y,150+40*Math.sin(a),.4);o.rot=-f.face*1.25;o.face=-f.face;if(u%9==8){s2nib(f,o,24);sfx('swH',.8,.7+u*.008);vfx('swirl',f.x,GY-230,900,300,16,q)}if(u%5==0)dust(f.x+c*200,2,1)}
 else if(u<76){if(u==60){f.face=f.s2f;f.s2f=0;sfx('jump',1,.7);dust(f.x,10,1.6);shake(14)}f.vy=0;f.y=Math.sin((u-59)/17*Math.PI/2)*430;o.x=f.x+f.face*40;o.y=f.y+210;o.rot=Math.PI*.9*f.face*Math.min(1,(u-60)/12)}
 else{f.vy=0;f.y=Math.max(0,430-(u-75)*85);o.x=f.x+f.face*60;o.y=Math.max(4,f.y-10);if(f.y<=0){const x=o.x;sfx('quake',1);sfx('explode',.9,.8);dust(x,24,2);shards(x,GY-10,30,[.4,.36,.36],1.4);ring(x,GY-20,820,q,26,1.8);G.crack={x,t:0};scorch(x,300,q,200);spikes('rock',x,5,330,PAL.fire,70,{sp:330,back:true});s2end(f,o,{d:330,kb:14,up:22});s2stop(f,24)}}}});
// ---- せいじ: one long ray of ice
S2T('i',{T:104,p:[[0,'20'],[12,'11'],[26,'30'],[88,'00']],fx(f,o,t,X,Y,F,q){const hx=X+F*190,hy=GY-430;
 if(t<28){if(t==2)sfx('grav',.8,1.7);const a=rnd(TAU),r=rnd(160,420);P({x:hx+Math.cos(a)*r,y:hy+Math.sin(a)*r,vx:-Math.cos(a)*r*.07,vy:-Math.sin(a)*r*.07,l:13,s0:rnd(16,40),s1:4,k:SHARD,pal:q});return}
 if(t==28){sfx('explode',.8,1.5);sfx('tornado',.8,1.9);rgbF([.75,.92,1],.35);f.vx=-F*8}
 if(t<82){shake(7);if(t%3==0){P({x:hx+F*rnd(100,1500),y:hy+rnd(-60,60),vx:F*rnd(20,40),vy:rnd(-5,5),l:16,s0:rnd(20,60),s1:4,k:SHARD,pal:q});scorch(X+F*rnd(300,1500),90,q,50)}
  if((t-29)%6==0&&(o.x-X)*F>40&&o.y<620&&s2ok(o)){const L=t>=77;if(hurt(f,o,{d:L?120:27,k:L?'h':'m',hs:26,bs:16,kb:L?26:o.gr?5:1,up:L?17:o.gr?0:5,nj:1},o.x,GY-cl(o.y+260,330,520),{sp:1,px:X,stop:L?14:2}))f.touch=2;if(L)spikes('crystal',o.x,4,420,q,60,{back:true})}}
 },dr(f,o,t,X,Y,F){const q=pal0(f),hx=X+F*170,hy=GY-430;if(t<28){const g=t/28;cellQ(GLOW,hx,hy,360*g,360*g,0,...q[1],.9,1);cellQ(STAR,hx,hy,240*g,240*g,t*.12,...q[0],.9,1);return}const g=t<82?ss(27,32,t):cl(1-(t-82)/8);if(g<=0)return;const L=2600,x=hx+F*L/2,w=1+.12*Math.sin(t*1.9);const H=330*g*w;sculpt('ib',x-F*40,hy,F*L,H,0,2,1,{S:L/(H*2.864),t:t/60});cellQ(GLOW,hx,hy,420*g,420*g,0,...q[1],.9,1);}});
// ---- けいと: a ball of wool that grows, rolls over them and takes them along to the wall
S2T('e',{T:62,p:[[0,'20'],[10,'22'],[22,'13'],[36,'31']],fx(f,o,t,X,Y,F,q){if(t==4)sfx('swL',1,.8);if(t==22){sfx('throw',1,.7);sfx('swH',1,.7);G.pj=G.pj.filter(p=>!(p.kind=='kball'&&p.own==f.side));shoot(f,'kball',{x:X+F*230,y:150,s:F,vx:0,r:120,rl:0,life:190,hits:0});shake(12)}},
 dr(f,o,t,X,Y,F){if(t<22){const g=ss(3,20,t);woolBall(X+F*(60+130*ss(16,22,t)),GY-mix(660,150,ss(17,22,t)),120*g,t*.2,pal0(f))}}});
function woolBall(x,y,R,a,pal){if(R<4)return;const n=Math.min(64,Math.ceil(R/3));for(let i=0;i<n;i++){const v=(i+.5)/n*2-1,w=Math.sqrt(1-v*v)*2*R,k=.62+.38*(1-(v+1)/2);cellQ(WHITE,x,y+v*R,w,R*2/n+1.5,0,pal[1][0]*k*.95,pal[1][1]*k*.9,pal[1][2]*k*.95,1,0)}
 cellQ(RING,x,y,R*2.1,R*2.1,0,...pal[2],.9,0);
 for(let j=0;j<9;j++){const d=(j-4)*.21,h=Math.sqrt(1-d*d);for(const z of[0,1.9]){const c=Math.cos(a+z),s=Math.sin(a+z),L=1.86*R*h;cellQ(WHITE,x-s*d*R,y+c*d*R,L,R*.028,a+z,...(z?pal[2]:pal[0]),z?.55:.75,0)}}}
// ---- こうしろう: one cut, as long as the whole stage
S2T('o',{T:96,p:[[0,'20'],[10,'11'],[38,'13'],[39,'12'],[70,'31']],fx(f,o,t,X,Y,F,q){if(t==1){f.inv=44;sfx('grav',.8,1.3)}if(t<44){G.dark=Math.max(G.dark,.75);f.vx=0;if(t%2)P({x:X+rnd(-300,300),y:GY-rnd(500),vy:-rnd(5,12),l:22,s0:rnd(14,34),s1:4,k:STAR,pal:q})}if(t==34)sfx('just',1,.8);
 if(t==44){sfx('cut',1,.7);sfx('swH',1,.7);sfx('quake',1);sfx('explode',.8,1.1);rgbF([1,1,1],.55);shake(44);if(!SHT.os)slit(X,GY-30,X+F*2500,GY-40,q,22,30);for(let i=0;i<8;i++)G.later.push({t:1+i*2,f:()=>{const x=X+F*(230+i*190);dust(x,5,1.6);shards(x,GY-10,8,[.4,.38,.42],1.2)}});G.crack={x:X+F*420,t:0};if((o.x-X)*F>-40&&s2ok(o)){const g=s2gd(o);if(hurt(f,o,{d:g?300:330,gb:1,k:'h',hs:34,bs:30,kb:12,up:22},o.x,GY-o.y-300,{sp:1,px:X,stop:24})){f.touch=2;impact(o.x,GY-300,7,q[0],.18)}}}},
 dr(f,o,t,X,Y,F){if(t<8||t>58)return;const q=pal0(f),g=ss(8,30,t)*cl((58-t)/10),a=t<40?-1.95+.1*Math.sin(t*.9)*.2:mix(-1.95,.02,ss(40,45,t)),x=X+F*40,y=GY-430*(1-ss(40,45,t)*.82),L=(t<40?1150:2300)*g,c=Math.cos(a)*F,s=Math.sin(a),r=Math.atan2(s,c),cx=x+c*L/2,cy=y+s*L/2;cellQ(GLOW,cx,cy,L*1.15,340,r,...q[1],.7*g,1);cellQ(WHITE,cx,cy,L,46*g,r,...q[1],.9,0);cellQ(WHITE,cx,cy,L,20*g,r,1,1,1,1,0);cellQ(STAR,x+c*L,y+s*L,260*g,260*g,t*.1,...q[0],.9,1)}});
// ---- みらい: a clock is hung on them. five seconds later it pays back what they took in the meantime
S2T('r',{T:46,p:[[0,'31'],[13,'30'],[34,'00']],fx(f,o,t,X,Y,F,q){if(t==3)sfx('just',.8,.6);if(t==15){sfx('don',.9,.9);f.clk=50;if(o.hp>0&&o.st!='down'){o.tb=300;o.tbh=o.hp;o.tbr=G.round;UI.say('5秒後に爆発','just',80,f.side);ring(o.x,GY-o.y-300,460,q,22,1);if(s2ok(o)&&hurt(f,o,{d:46,k:'m',hs:34,bs:18,kb:6},o.x,GY-o.y-300,{sp:1,px:X}))f.touch=2}else UI.say('届かない','ctr',40,f.side)}}});
hStep=(old=>f=>{if(f.ln){if(f.st=='rush'||f.st=='atk'&&f.mv=='su2'||G.pj.some(p=>p.own==f.side&&LNK.has(p.kind)))f.lnt=20;else if(--f.lnt<=0)f.ln=null}
 if(f.tb>0&&G.phase=='fight'){const a=f.op,q=a.c.sh?pal0(a):PAL.time;if(f.tbr!=G.round||f.hp<=0)f.tb=0;else{if(f.tb>1){f.tb--;if(f.tb%60==0)sfx('move',1,f.tb<100?1.5:1.1,f.x);if(f.tb<60&&f.tb%12==0)sfx('move',.8,1.9,f.x)}if(f.tb==1&&hurtable(f)&&!(a.tst>0)){f.tb=0;const back=Math.min(f.max*.22,Math.max(0,f.tbh-f.hp)*.5);if(f.hp-back>1)AB.raw(a,f,back);const y=GY-f.y-290;sfx('explode',1,.9);sfx('just',1,.6);rgbF([.8,.7,1],.5);boom(f.x,y,520,q,40);{const x=f.x;fxl(30,(e,u)=>{const z=.75+.75*(1-(1-u)**3);fxp(e.t<4?'rc2':'rc3',x,y,(e.t<4?753:934)*z,(e.t<4?692:730)*z,0,cl((1-u)*2))})}vfx('shock',f.x,y,1300,1100,32,q);hurt(a,f,{d:165+Math.round(back*.15),gb:1,k:'h',hs:30,bs:20,kb:14,up:22},f.x,y,{sp:1,px:a.x,stop:20});impact(f.x,y,6,q[0],.16);shake(38);UI.say(back>20?`時間切れ! +${Math.round(back)}`:'時間切れ!','ctr',70,a.side)}}}old(f)})(hStep);
// ---- たっぴー: calls a train of lightning
S2T('p',{T:66,p:[[0,'11'],[10,'31'],[52,'00']],fx(f,o,t,X,Y,F,q){if(t==2)sfx('fire',.6,1.8);if(t==11){sfx('don',.8,1.5);UI.say('出発進行!','just',60,f.side);shoot(f,'train',{x:cl(X-F*900,-STG,STG),q:X-F*1700,s:F,y:200,life:150,hits:0});f.inv=30}}});
function trainDraw(p,pal){const s=p.s,g=cl(p.t/8);for(let i=0;i<4;i++){const L=430,x=p.q-s*(L*.5+i*(L+22)),y=GY-215;if(Math.abs(x-CAM.x)>2100)continue;cellQ(GLOW,x,GY,L*1.3,120,0,...pal[1],.6,1);cellQ(WHITE,x,y,L,330,0,.10,.11,.17,g,0);cellQ(WHITE,x,y+62,L,44,0,1,.80,.08,g,0);cellQ(WHITE,x,y-158,L,16,0,.34,.37,.48,g,0);for(let j=0;j<4;j++)cellQ(WHITE,x+(j-1.5)*100,y-62,74,104,0,1,.95,.66,g,0);for(const j of[-1,1])cellQ(WHITE,x+j*130,GY-28,120,34,0,.05,.05,.08,g,0);
  if(i==0){cellQ(WHITE,x+s*(L/2-18),y-62,40,120,0,.55,.85,1,g,0);cellQ(GLOW,x+s*L/2,y+60,520,420,0,1,.95,.6,.9,1);cellQ(STAR,x+s*L/2,y+60,300,300,p.t*.2,1,1,.85,1,1);cellQ(STREAK,x+s*(L/2+330),y+60,760,190,s<0?Math.PI:0,1,.95,.6,.5,1)}}}
// ---- ひでいち: borrows it. against a friend it is their own, against a shadow somebody else's each time
const LEND='mkaieorp';
// ... and does it in a pose of his own that goes with it: the one the owner strikes -> his
const LNK=new Set(['kball','train','cap','stove']),LNP={m:{20:'45'},k:{11:'44'},a:{'03':'43',11:'44',30:'51'},i:{20:'43',30:'10'},e:{20:'51',22:'51',13:'12'},o:{20:'61',11:'51',13:'12'},r:{30:'56'},p:{31:'10','00':'31'},H:{30:'10'},B:{30:'12'},U:{41:'43',30:'10'},D:{11:'44',30:'43','03':'43',13:'12',22:'51',20:'45'}},
 lnPose=(f,p)=>f.ln=='H'&&p=='30'?f.t%8<4?'12':'10':(LNP[f.ln]||{})[p]||p;
S2T('k',{T:58,p:[[0,'11'],[6,'10']],h:JSON.parse(JSON.stringify(MV.k.su2.h)),fx(f,o,t,X,Y,F,q){if(t==1)sfx('dash',1,.8);if(t>4&&t<24&&!f.touch){f.vx=F*36;if(t%5==0)jet(X+F*120,GY-300,F,900,560,q,16)}if(f.touch==2&&o.hp>0&&(o.st=='hurt'||o.st=='launch')){thaw(o);f.set('rush');f.mv=f.m=null;o.mv=o.m=null;o.set('thrown');o.held=1;o.y=0;o.vx=o.vy=0;o.rot=0}}});
S2T('y',{T:60,p:[[0,'30']],fx(f,o,t,X,Y,F,q){if(t!=1)return;f.ln2=(f.ln2??-1)+1;const c=!o.c.sh&&S2[o.ch]&&o.ch!='y'?o.ch:LEND[(f.ln2*3)%8];f.m=S2[c];f.ln=c;f.lnt=20;sfx('grav',.6,1.6);flames(X,GY-260,14,130,q,6,4,26);UI.say('借りるぞ「'+CH[c].sup2+'」','just',80,f.side)}});
for(const c of'maieorpy')MV[c].su2=S2[c];
hPj=(old=>(p,a,d,pal,Y)=>{
 if(p.kind=='kball'){const s=p.s;if(p.dead)return null;p.sp=Math.min(17,(p.sp||7)+.35);p.x+=s*p.sp;p.r=Math.min(250,p.r+2);p.y=p.r;p.rl+=s*p.sp/p.r;if(p.t%6==0)dust(p.x-s*p.r*.6,1,1);
  if(!p.cg&&s2ok(d)&&Math.abs(d.x-p.x)<p.r+d.c.w*.6&&d.y<p.r*2){if(s2gd(d)){hurt(a,d,{d:90,k:'h',hs:30,bs:26,kb:24},d.x,GY-280,{sp:1,px:p.x-s*200});p.burst=1}else{thaw(d);p.cg=1;p.ct=p.t;d.mv=d.m=null;d.set('thrown');d.held=2;d.vx=d.vy=0;sfx('throw',1,.9,p.x);UI.say('まきこんだ!','just',50,a.side)}}
  if(p.cg){if(d.st!='thrown'){p.cg=0;p.burst=1}else{const an=p.rl;d.x=cl(p.x+Math.cos(an)*p.r*.3,-STG,STG);d.y=Math.max(0,p.r*.55+Math.sin(an)*p.r*.3);d.rot=an;const n=p.t-p.ct;if(n%9==4)s2nib(a,d,15)}}
  const wall=Math.abs(p.x)>STG-90&&sgn(p.x)==s;if(wall||p.t>150||p.cg&&p.t-p.ct>80||p.burst){p.dead=1;const y=GY-p.r;sfx('explode',.9,1.2,p.x);boom(p.x,y,420,pal,34);vfx('shock',p.x,y,1000,900,28,pal);shake(30);for(let i=0;i<14;i++){const q=rnd(TAU);P({x:p.x,y,vx:Math.cos(q)*rnd(8,26),vy:Math.sin(q)*rnd(8,26),l:rnd(20,36),s0:rnd(200,340),s1:80,asp:.05,rot:q,k:STREAK,pal})}if(p.cg){d.y=Math.max(d.y,60);s2end(a,d,{d:210,kb:wall?6:16,up:23,px:p.x-s*200})}}return null}
 if(p.kind=='train'){const s=p.s;p.q+=s*48;p.x=cl(p.q-s*300,-STG,STG);const tail=p.q-s*1790;if(p.t%2==0)bolt(p.q-s*rnd(1700),GY-390,p.q-s*rnd(1700),GY-rnd(420,640),pal,.6,8);shake(9);if(p.t%14==1)sfx('quake',.5,1.7,p.x);
  const in_=(p.q-d.x)*s>-60&&(d.x-tail)*s>0;if(in_&&d.y<470&&s2ok(d)&&!p.fin){if((d.x-tail)*s<330){p.fin=1;hurt(a,d,{d:130,k:'h',hs:30,bs:20,kb:18,up:25},d.x,GY-d.y-260,{sp:1,px:d.x-s*300,stop:16});impact(d.x,GY-300,5,pal[0],.14);sky(d.x,pal,1.6)}else if(p.t-p.last>=5){p.last=p.t;hurt(a,d,{d:30,k:'m',hs:26,bs:14,kb:6,up:d.gr?0:6,nj:1},d.x,GY-d.y-280,{sp:1,px:d.x-s*300,stop:2});bolt(d.x,GY-d.y-280,d.x+rnd(-300,300),GY-rnd(700),pal,.8,9)}}
  if((tail-CAM.x)*s>1500)p.dead=1;return null}
 return old(p,a,d,pal,Y)})(hPj);
hDraw=(old=>p=>{if(p.kind=='kball')return woolBall(p.x,GY-p.y,p.r,p.rl,pal0(G.f[p.own]));if(p.kind=='train')return trainDraw(p,pal0(G.f[p.own]));old(p)})(hDraw);
hOver=(old=>f=>{old(f);if(f.tb>0&&!G.fin){const u=1-f.tb/300,y=GY-f.y-f.c.h-120,b=f.tb<60?1+.18*Math.sin(f.tb*.9):1;cellQ(WHITE,f.x,y,2,2,0,0,0,0,0,0);cellQ(GLOW,f.x,y,220*b,220*b,0,.05,.02,.12,.8,0);clockF(f.x,y,66*b,1,u*TAU*5,f.tb<60?PAL.fire:PAL.time)}})(hOver);
// ---- めぐる's 大旋風 is no longer a thing he throws: he is the eye of it
MV.m.su=Object.assign({},{sp:1,nu:1,T:88,p:[[0,'20'],[6,'30'],[24,'22'],[64,'13'],[74,'00']],tw:[[22,0],[64,5]],fx(f,o,t,X,Y,F,q){if(t==1)f.inv=70;f.vx=0;
 if(t==6){sfx('tornado',1,1.2);rgbF(q[1],.35);shake(24);vfx('shock',X,GY-260,1300,1300,30,q)}if(t>5&&t<66){if(t==6){fxl(62,e=>windTw(f.x,e.t,e.l-e.t),{back:true});fxl(62,e=>windTw(f.x,e.t+3,e.l-e.t,.42))}if(t%2){const u=Math.random(),a=rnd(TAU);P({x:X+Math.cos(a)*(120+u*300),y:GY-u*900,vx:-Math.sin(a)*26,vy:-rnd(5,15),l:rnd(18,30),s0:rnd(10,24),s1:3,k:GLOW,pal:q,back:Math.sin(a)>0?1:0})}if(t%9==0)vfx('dust',X,GY-80,860,260,34,PAL.iron);shake(6);
  if(!f.cg&&s2ok(o)&&t<50){const dx=X-o.x,g=s2gd(o);if(!g&&Math.abs(dx)>230)o.x+=sgn(dx)*Math.min(24,Math.abs(dx)-200);if(Math.abs(dx)<300){if(g){if(t%12==0)hurt(f,o,{d:34,k:'m',hs:20,bs:16,kb:8},o.x,GY-300,{sp:1,px:X,stop:3})}else s2take(f,o)}}
  if(f.cg){const u=t-f.tg,a=u*.33;o.x=cl(mix(o.x,X+Math.cos(a)*260,.35),-STG,STG);o.y=mix(o.y,110+u*8,.2);o.rot=a;if(u%6==5)s2nib(f,o,19)}}
 if(t==66){f.vx=0;if(f.cg){boom(o.x,GY-o.y-250,520,q,40);sfx('explode',.9,1.1);s2end(f,o,{d:150,kb:18,up:25})}}}});
// ---- down + special used to be the same uppercut for everybody. now only the ones it suits keep it
{const re=(c,k,m)=>{MV[c][k]=Object.assign({},MV[c][k],{nu:1},m)};
 // たいせい: whoever is in the air gets plucked out of it. on the ground it is still the armoured upper
 re('a','s3',{name:'引っこ抜き',fx(f,o,t,X,Y,F,q){
  if(!f.cg){if(t==8)f.vx=F*9;if(t==5)sfx('swH',.9,.7);if(t>5&&t<20&&!f.touch&&o.y>45&&o.y<680&&!o.gr&&s2ok(o)&&(o.x-X)*F>-110&&(o.x-X)*F<350){const j=o.jug;s2take(f,o);f.inv=24;f.jg0=j;f.touch=2;UI.say('引っこ抜き!','just',44,f.side);f.m={...f.m,h:null,T:90,p:[[0,'30']]}}return}
  const u=t-f.tg;f.vx=0;if(u<13){o.x=mix(o.x,cl(X+F*30,-STG,STG),.35);o.y=mix(o.y,500,.35);o.rot=-F*1.4*Math.min(1,u/8)}else{if(u==13){f.m={...f.m,p:[[0,'20']]};sfx('swH',1,.6)}const w=Math.min(1,(u-12)/5);o.x=cl(X+F*(30+230*w),-STG,STG);o.y=500*(1-w*w);o.rot=-F*(1.4+1.2*w);
   if(w>=1){f.cg=0;o.held=0;o.st='hurt';o.rot=0;o.y=2;o.jug=f.jg0||0;hurt(f,o,{d:112,k:'h',hs:28,bs:16,kb:9,up:15},o.x,GY-120,{sp:1,px:X,stop:15});sfx('quake',.9);dust(o.x,14,1.6);shards(o.x,GY-10,14,[.4,.36,.36],1);ring(o.x,GY-20,460,q,20,1.2);G.crack={x:o.x,t:0};shake(26);s2stop(f,16)}}}});
 // こうしろう: a full circle. what is behind him is cut as well
 re('o','s3',{name:'円月',p:[[0,'20'],[4,'30'],[11,'12'],[20,'20'],[34,'00']],tw:[[4,0],[17,1]],nw:1,h:[HB(5,9,-340,340,20,640,56,'h',{up:24,kb:3}),HB(12,17,-360,360,60,820,47,'h',{up:22,kb:6})],fx(f,o,t,X,Y,F,q){if(t==4){sfx('swH',1,1.3);sfx('cut',.6,1.1)}if(t==4||t==11){const s=t==4?F:-F;vfx('slash',X+s*120,GY-300,s*760,360,15,q,{rot:-s*.12});vfx('slash',X-s*120,GY-260,-s*760,320,15,q,{rot:s*.12,back:true});slit(X-420,GY-(t==4?240:330),X+420,GY-(t==4?290:260),q,12,12);ring(X,GY-40,420,q,16,.6)}}});
 // みらい: the pendulum comes back
 re('r','s3',{T:54,p:[[0,'20'],[6,'22'],[19,'30'],[30,'13']],nw:1,h:[HB(6,13,-130,340,60,840,38,'h',{up:19,kb:2}),HB(22,29,-160,350,40,860,48,'h',{up:26,kb:4})],fx(f,o,t,X,Y,F,q){if(t==5||t==20){sfx('swH',1,t==5?.8:1);sfx('guard',.5,.8)}if(t>14&&t<24&&f.touch==2&&o.st=='launch'){o.vy=Math.max(o.vy,1.5);o.x=mix(o.x,cl(X+F*180,-STG,STG),.12)}}});
 // たっぴー: gone, and already above them
 re('p','s3',{name:'雷跳び',T:99,p:[[0,'20'],[6,'21'],[13,'23']],nw:1,h:[HB(14,60,-130,220,-60,420,70,'h',{up:25,kb:4})],fx(f,o,t,X,Y,F,q){if(t==3)sfx('fire',.5,2);if(t==6){const x=cl(Math.abs(o.x-X)<950?o.x-F*40:X+F*900,-STG,STG),y=Math.max(520,o.y+300);for(let i=0;i<3;i++)bolt(X,GY-250,x,GY-y-250,q,1,13);f.x=x;f.y=y;f.vx=0;f.vy=0;f.inv=8;f.thru=20;f.trail.push({x:X,y:0,k:f.pose,f:F,a:.7});flashAt(x,GY-y-280,120,q,10);sfx('dash',.9,1.7)}
  if(t>6&&t<13){f.vx=0;f.vy=1.4}if(t>=13){if(t==13)sfx('explode',.5,1.9);f.vx=0;f.vy=f.touch==2?-20:-38;if(t%2)bolt(X,Y-480,X+rnd(-80,80),Y-820,q,.7,8);if(f.gr&&t>13){sky(X,q,1.5);shake(14);dust(X,6,1.1);s2stop(f,14)}}}});
 // ひでいち: out of the ground right under their feet
 re('y','s3',{h:MV.y.s3.h.map(h=>({...h,d:44})),fx(f,o,t,X,Y,F,q){if(t==3){f.zx=cl(Math.abs(o.x-X)<900?o.x:X+F*400,-STG,STG);sfx('grav',.5,1.8)}if(t>2&&t<14)flames(f.zx+rnd(-80,80),GY-6,1,60,q,2,4,18);if(t==9){for(let i=0;i<2+AB.has(f,'multi');i++)shoot(f,'spine',{x:cl(f.zx+(i?(i%2?1:-1)*F*165*Math.ceil(i/2):0),-STG,STG),y:0,dl:5+i*7,life:60});sfx('quake',.5,1.4)}}})}
