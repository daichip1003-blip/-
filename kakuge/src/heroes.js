// ---------- the friends: wind, iron, ice and yarn
Object.assign(PAL,{wind:[[.88,1,.9],[.35,.95,.6],[.05,.4,.3]],iron:[[1,.95,.85],[.85,.78,.62],[.35,.3,.3]],ice:[[.95,1,1],[.45,.82,1],[.1,.35,.85]],yarn:[[1,.9,.96],[1,.42,.72],[.55,.08,.4]]});for(const k of['ice','wind','iron','yarn'])PAL[k].cold=1;
Object.assign(CH,{
m:{name:'めぐる',hero:1,hp:960,walk:17.2,back:13,jump:29,dash:44,w:64,h:510,pal:'wind',line:'このお煎餅うまっ!',sup:'大旋風',sup2:'天空八艘'},
a:{name:'たいせい',hero:1,hp:1150,walk:12,back:9,jump:25,dash:36,w:90,h:560,pal:'iron',line:'…効かん',sup:'鉄山崩し',sup2:'鉄人大車輪',heavy:1},
i:{name:'せいじ',hero:1,hp:950,walk:13.6,back:10.4,jump:27,dash:39,w:66,h:560,pal:'ice',line:'お前ら頭悪っ',sup:'絶対零度',sup2:'氷河砲'},
e:{name:'けいと',hero:1,hp:1040,walk:14.2,back:10.8,jump:27,dash:39,w:68,h:530,pal:'yarn',line:'もっとアグレッシブに行けよ!',sup:'操り人形',sup2:'大玉ころがし'}});
const mvs=(d,o)=>{const r=JSON.parse(JSON.stringify(MV.k));for(const k in o)r[k]={...r[k],...o[k]};for(const k in r)if(r[k].h)for(const h of r[k].h)h.d=Math.round(h.d*d);return r};
const land={d:0,k:'m',hs:24,bs:15,kb:10};
MV.m=mvs(.8,{s1:{p:[[0,'11'],[8,'12']],T:34,name:'風刃'},
 s2:{p:[[0,'20'],[5,'30'],[13,'12'],[19,'30'],[27,'13']],T:48,name:'つむじ風',h:[[6,9],[14,17],[20,23]].map(q=>hb(...q,-150,260,120,520,26,'m',{kb:12})).concat([hb(28,33,0,330,220,540,56,'h',{up:19,kb:14})])},
 s3:{p:[[0,'20'],[4,'22']],T:99,name:'上昇気流',h:[hb(4,9,-120,210,80,700,50,'h',{up:28,kb:3}),hb(11,20,-140,220,80,760,40,'h',{up:22,kb:3})]},
 s4:{p:[[0,'21'],[7,'23']],T:99,name:'急降下',h:[hb(8,60,-40,250,-40,260,50,'m',{kb:8})]},
 s5:{p:[[0,'11'],[7,'30']],T:32,name:'追い風'},su:{p:[[0,'20'],[6,'30']],T:74,sp:1}});
MV.a=mvs(1.16,{a1:{p:[[0,'11'],[5,'10']],T:22,h:[hb(6,9,10,300,330,540,30,'l',{hs:20,bs:13,kb:9})]},a3:{p:[[0,'11'],[11,'13']],T:44,h:[hb(12,16,0,300,160,440,70,'h',{up:12,kb:18})]},fk:{p:[[0,'11'],[13,'12']],T:42,arm:1,h:[hb(14,18,0,330,280,540,76,'h',{up:11,kb:24})]},
 s1:{p:[[0,'30'],[19,'20']],T:52,name:'地鳴り',h:[hb(19,23,-160,280,-10,260,56,'h',{up:18,kb:10})]},
 s2:{p:[[0,'03'],[12,'11'],[17,'12']],T:54,arm:1,name:'鉄の突進',h:[hb(13,34,0,290,200,540,78,'h',{up:14,kb:27})]},
 s3:{p:[[0,'20'],[8,'22']],T:46,arm:1,name:'引っこ抜き',h:[hb(8,17,-90,240,150,780,82,'h',{up:28,kb:4})]},
 s4:{p:[[0,'23'],[12,'20']],T:99,name:'鉄塊落とし',h:[hb(12,60,-140,160,-60,220,56,'h',{up:9,kb:8})]},
 s5:{p:[[0,'20'],[8,'31']],T:34,arm:1,name:'鋼体'},su:{p:[[0,'30'],[22,'20']],T:86,sp:1,arm:1}});
MV.i=mvs(.98,{s1:{p:[[0,'11'],[11,'30']],T:42,name:'氷槍'},s2:{p:[[0,'20']],T:44,name:'氷上滑走',h:[hb(7,26,-20,270,-10,190,58,'h',{up:16,kb:10})]},
 s3:{p:[[0,'11'],[7,'22']],T:44,name:'氷柱'},s4:{p:[[0,'21'],[8,'23']],T:42,name:'つらら落とし'},s5:{p:[[0,'11'],[9,'10']],T:40,name:'氷壁'},su:{p:[[0,'31'],[18,'30']],T:82,sp:1}});
MV.e=mvs(1.32,{s1:{p:[[0,'11'],[9,'10'],[24,'30']],T:46,name:'糸引き'},s2:{p:[[0,'10'],[9,'21'],[20,'13']],T:46,name:'飛び糸',h:[hb(20,25,-20,320,200,540,66,'h',{up:13,kb:14})]},
 s3:{p:[[0,'20'],[6,'22']],T:46,name:'糸つり',h:[hb(7,16,-60,340,100,860,64,'h',{up:31,kb:2})]},s4:{p:[[0,'21'],[7,'23']],T:99,name:'糸すべり',h:[hb(9,60,-30,270,-40,280,54,'h',{up:12,kb:10})]},
 s5:{p:[[0,'20']],T:30,name:'毛糸の罠'},su:{p:[[0,'30'],[84,'20']],T:122,sp:1}});
// where a hand really is right now (0: the one further forward, 1: the other)
const palm=(f,i=0)=>{const J=f.rs&&f.rs.k==f.pose&&f.rs.s||RIG.j[f.pose];if(!J)return[f.x+f.face*120,GY-f.y-430];const a=J[8]>=J[14]?4:7,j=i?11-a:a,s=f.sc||1;return[f.x+f.face*J[j*2]*s,GY-f.y-J[j*2+1]*s]};
const strand=(x0,y0,x1,y1,w=5,c=PAL.yarn[1],a=1)=>{const L=Math.hypot(x1-x0,y1-y0);cellQ(WHITE,(x0+x1)/2,(y0+y1)/2,L,w,Math.atan2(y1-y0,x1-x0),...c,a,1);cellQ(WHITE,(x0+x1)/2,(y0+y1)/2,L,w*.4,Math.atan2(y1-y0,x1-x0),1,1,1,a*.8,1)};
const hurtable=o=>o.inv<=0&&o.hp>0&&!['down','getup','thrown'].includes(o.st);
function bind(a,d,n){d.mv=d.m=null;d.set('hurt');d.stun=n;d.bnd=n;d.vx=0;sfx('throw',.8,1.3,d.x);UI.say('引っかかった!','just',50,a.side)}
function freeze(a,d,n){n=Math.round(n*(1+.6*AB.has(a,'i1')));d.mv=d.m=null;d.set('hurt');d.stun=n;d.ice=n;d.frz=0;d.frc=n+150;d.vx=0;sfx('just',.9,.8,d.x);sfx('cut',.4,1.8,d.x);UI.say('凍った!','just',50,a.side);ring(d.x,GY-d.y-280,360,PAL.ice,20,1);shards(d.x,GY-d.y-200,14,[.7,.92,1],.8);G.stop=Math.max(G.stop,10)}
function thaw(d){if(!d.ice)return;d.ice=0;sfx('hanabi',.35,1.8,d.x);shards(d.x,GY-d.y-280,26,[.72,.92,1],1.2);ring(d.x,GY-d.y-280,300,PAL.ice,14,.6)}
function hAtk(f,o){const t=f.t,m=f.mv,F_=f.face,c=f.ch,pal=pal0(f),X=f.x,Y=GY-f.y;
 if(m=='su2'){if(t==1)sfx('dash',1,.8);if(t>4&&t<24&&!f.touch){f.vx=F_*36;if(t%5==0)jet(X+F_*120,GY-300,F_,900,560,pal,16)}if(f.touch==2&&o.hp>0&&(o.st=='hurt'||o.st=='launch')){thaw(o);f.set('rush');f.mv=f.m=null;o.mv=o.m=null;o.set('thrown');o.held=1;o.y=0;o.vx=o.vy=0;o.rot=0}return}
 if(c=='m'){const gust=(n,s)=>{for(let i=0;i<n;i++)P({x:X+rnd(-150,150),y:Y-rnd(40,560),vx:F_*rnd(4,22),vy:-rnd(0,9),l:rnd(9,18),s0:rnd(120,260)*s,s1:60,asp:.16,rot:rnd(-.3,.3),k:STREAK,pal:[[.8,.86,.84],[.6,.7,.66],[.4,.5,.46]],a:.5})};
  if(m=='s1'){if(t==9){const n=1+AB.has(f,'multi');for(let i=0;i<n;i++)shoot(f,'blade',{x:X+F_*170,y:390+(i%2?1:-1)*i*48,vx:F_*(30-i),bk:F_,hits:AB.has(f,'m2')?4:2,life:76});sfx('swH',.9,1.4,X);f.vx=-F_*4}}
  if(m=='s2'){if([6,14,20,28].includes(t)){f.hitIx=[6,14,20,28].indexOf(t)-1;sfx('swL',.8,1.2)}if(t==4)vfx('swirl',0,0,520,680,32,pal,{fol:f,dx:F_*50,dy:290});if(t>4&&t<34){f.vx=F_*(Math.abs(o.x-X)>150?18:7);gust(2,1)}}
  if(m=='s3'){if(t==1)f.inv=8;if(t==4){f.vy=31;f.y=3;f.vx=F_*5;sfx('swH',1,1.3);sfx('tornado',.35,1.7);vfx('swirl',X+F_*40,GY-420,560,900,30,pal);vfx('dust',X,GY-70,560,190,34,PAL.iron)}if(t>3&&t<26){gust(1,.8);if(t%2)ring(X,Y-60,200,pal,14,0,.3)}if(t>22&&!f.gr){f.mv=f.m=null;f.set('air');f.ads=0;return}if(t>8&&f.gr){f.set('land');f.stun=12;f.mv=f.m=null}}
  if(m=='s4'){if(t<7){f.vx*=.8;f.vy=2.2}else{f.vx=F_*21;f.vy=-21;gust(1,.8)}if(t==7){sfx('dash',.9,1.2);vfx('swirl',0,0,380,620,16,pal,{fol:f,dx:-F_*150,dy:480,rot:-F_*.8})}if(t>7&&f.touch){f.vy=20;f.y+=8;f.vx=-F_*4;f.ads=0;f.mv=f.m=null;f.set('air');ring(X,Y-80,220,pal,14,.4);return}if(t>7&&f.gr){f.vx=0;dust(X,5);f.set('land');f.stun=12;f.mv=f.m=null}}
  if(m=='s5'){if(t==8){f.hst=360;sfx('tornado',.6,1.4);ring(X,GY-280,560,pal,24,1);gust(10,1.4);for(const q of[0,1])vfx('swirl',X+F_*(230+q*190),GY-300,430-q*80,620-q*90,28,pal,{rot:F_*Math.PI/2,vx:F_*(20+q*8),dl:q*4});shoot(f,'nova',{x:X+F_*160,y:260,r:300,life:9,h:{d:22,k:'h',hs:26,bs:12,kb:32,up:9}});UI.say('追い風!','just',50,f.side)}}
  if(m=='su'&&t==6){shoot(f,'tornado',{x:X+F_*220,y:200,vx:F_*10,hits:11,life:140});vfx('shock',X,GY-260,1300,1300,30,pal);sfx('tornado',1,1.2);rgbF(pal[1],.35);shake(24)}
 }else if(c=='a'){const slam_=(x,R)=>{sfx('quake',.9);shake(26);dust(x,16,1.7);shards(x,GY-10,20,[.4,.36,.36],1);ring(x,GY-20,440*R,pal,20,1.3);G.crack={x,t:0};scorch(x,200,pal,150);spikes('rock',x,3,230*R,PAL.fire,46,{sp:190})};
  if(m=='s1'&&t==19){const x=X+F_*150;slam_(x,1);for(const s of AB.has(f,'a1')?[F_,-F_]:[F_])for(let i=0;i<=AB.has(f,'multi');i++)G.later.push({t:1+i*9,f:()=>shoot(f,'wave',{x:x+s*90,y:30,vx:s*16,life:64})})}
  if(m=='s2'){if(t==12)sfx('dash',1,.7);if(t>12&&t<34){f.vx=F_*(f.touch?6:22);if(t%3==0)dust(X-F_*60,1,1);if(t%6==1)jet(X+F_*150,GY-330,F_,700,460,pal,14)}}
  if(m=='s3'&&t==8)f.vx=F_*9;
  if(m=='s4'){if(t<12){f.vx*=.7;f.vy=2.6}if(t==12)sfx('grav',.8,1.5);if(t>=12)f.vy=-37;if(t>12&&f.gr){slam_(X,1.1);shoot(f,'nova',{x:X,y:80,r:290,life:10,h:{d:62,k:'h',hs:24,bs:16,kb:10,up:18}});f.set('land');f.stun=22;f.mv=f.m=null}}
  if(m=='s5'&&t==12){f.ste=330;sfx('guard',1,.6);sfx('just',.6,.7);impact(X,GY-330,2,pal[0],.06);ring(X,GY-300,420,pal,22,1);sparks(X,GY-320,0,50,1,pal);UI.say('鋼体!','just',50,f.side)}
  if(m=='su'){if(t<20&&t%2)flames(X+rnd(-140,140),GY-rnd(500,760),1,70,pal,3,3,18);if(t==22){slam_(X+F_*150,1.7);rgbF([1,.95,.8],.4);impact(X+F_*150,GY-60,5,pal[0],.16);boom(X+F_*200,GY-80,560,PAL.fire,40);spikes('rock',X+F_*230,5,360,PAL.fire,80,{back:true});for(let i=0;i<9;i++)shoot(f,'rock',{x:X+F_*(260+i*200),y:0,dl:3+i*4,life:80,big:i%3==2})}}
 }else if(c=='i'){
  if(m=='s1'&&t==12){for(let i=0;i<=AB.has(f,'multi');i++)for(const v of[-3.2,0,3.2])shoot(f,'ice',{x:X+F_*200,y:400+v*12+i*30,vx:F_*(22-i*1.5),vy:v,sm:1,life:80});sfx('cut',.5,1.6,X);flashAt(X+F_*200,GY-430,60,pal)}
  if(m=='s2'){if(t==6)sfx('dash',.9,1.3);if(t>5&&t<28){f.vx=F_*23;for(let i=0;i<2;i++)P({x:X-F_*rnd(20,130),y:GY-rnd(16),vx:-F_*rnd(4,14),vy:-rnd(2,9),g:.5,l:22,s0:rnd(14,30),s1:4,k:SHARD,pal,fl:1});cellQ&&t%2&&scorch(X,110,pal,40)}}
  if(m=='s3'&&t==9){for(let i=0;i<2+AB.has(f,'multi');i++)shoot(f,'pillar',{x:X+F_*(190+i*170),y:0,dl:i*7,life:60})}
  if(m=='s4'){if(t<10){f.vx*=.8;f.vy=2.6}if(t==9){for(let i=0;i<3;i++)shoot(f,'ice',{x:X+F_*90,y:f.y+330,vx:F_*(9+i*6),vy:-17,life:60});sfx('cut',.5,1.7);f.vy=9;f.vx=-F_*5}if(f.gr&&t>10){f.set('land');f.stun=8;f.mv=f.m=null}}
  if(m=='s5'&&t==10){G.pj=G.pj.filter(p=>!(p.kind=='wall'&&p.own==f.side));shoot(f,'wall',{x:cl(X+F_*230,-STG,STG),y:0,life:270,wh:4});sfx('cut',.7,1.2);sfx('guard',.6,1.3);dust(X+F_*230,5,.8,[.8,.95,1])}
  if(m=='su'){if(t>4&&t<60)for(let i=0;i<5;i++)P({x:CAM.x+rnd(-1100,1100),y:GY-rnd(1000),vx:F_*rnd(12,34),vy:rnd(2,9),l:rnd(14,30),s0:rnd(8,26),s1:4,k:i%2?GLOW:SHARD,pal,a:.9});if(t==5)sfx('tornado',.8,1.8);if(t==30){impact(o.x,GY-o.y-300,6,pal[0],.12);rgbF([.75,.92,1],.5);sfx('explode',.7,1.5);if(hurtable(o)){const g=hurt(f,o,{d:200,k:'h',hs:30,bs:30,kb:2},o.x,GY-o.y-300,{sp:1,px:X,stop:16});if(g=='hit'&&o.hp>0&&!o.dead)freeze(f,o,100)}spikes('crystal',o.x,7,700,pal,86,{back:true});spikes('crystal',o.x,9,760,pal,86,{sp:560});vfx('shock',o.x,GY-280,1500,1500,34,pal);vfx('dust',o.x,GY-260,1700,760,50,pal)}}
 }else if(c=='e'){
  if(m=='s1'&&t==10){for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'yarn',{x:X+F_*200,y:430+i*70*(i%2?1:-1),vx:F_*30,life:24});sfx('swL',1,1.4,X)}
  if(m=='s2'){if(t==9){f.zx=cl(o.x-F_*170,-STG,STG);sfx('swH',.8,1.5);f.inv=9}if(t>8&&t<20){f.vx=(f.zx-X)*.3;f.y=Math.max(f.y,1);f.vy=t<15?5:-6}}
  if(m=='s3'&&t==6){const x=o.x,d=Math.abs(x-X);if(d>190&&d<760&&(x-X)*F_>0){for(const s of[-26,26])slit(x+s,GY-1300,x+s*.4,GY-160,pal,9,20);G.later.push({t:9,f:()=>{if(G.phase!='fight'||Math.abs(o.x-x)>130||!hurtable(o))return;hurt(f,o,{d:58,k:'h',hs:28,bs:18,kb:-7,up:29},o.x,GY-o.y-420,{sp:1,px:X})}})}}
  if(m=='s4'){if(t<7){f.vx*=.8;f.vy=2}else{f.vx=F_*24;f.vy=-20}if(t==7)sfx('swH',.8,1.5);if(t>8&&f.gr){f.vx=F_*6;f.set('land');f.stun=12;f.mv=f.m=null}}
  if(m=='s5'&&t==10){const mine=G.pj.filter(p=>p.kind=='trap'&&p.own==f.side),mx=3+3*AB.has(f,'e1');if(mine.length>=mx)mine[0].dead=1;shoot(f,'trap',{x:cl(X+F_*140,-STG,STG),y:0,life:720});sfx('move',1,.8,X);sfx('swL',.6,1.6)}
  if(m=='su'){if(t==1)f.cg=0;if(t==12){sfx('throw',1,1.2);sfx('cut',.7,1.3);if(hurtable(o)&&!(o.st=='guard'||o.st=='gstun')){f.cg=1;thaw(o);o.mv=o.m=null;o.set('thrown');o.held=1;o.vx=o.vy=0;o.rot=0;f.inv=110}else if(hurtable(o))hurt(f,o,{d:90,k:'h',hs:26,bs:26,kb:12},o.x,GY-300,{sp:1,px:X})}
   if(f.cg&&t>12){const hit=(d,big)=>{const v=Math.round(d*(f.dm||1)*AB.mul(f,o,{d,k:'h'},{sp:1}));o.hp=Math.max(1,o.hp-v);f.st_.dealt+=v;f.combo++;f.comboT=90;f.cd=(f.cd||0)+v;o.sinceHit=0;f.st_.max=Math.max(f.st_.max,f.combo);UI.combo(f);sfx('quake',.7,1.3);sfx('hitH');shake(24);dust(o.x,10,1.4);ring(o.x,GY-30,420,pal,18,1);o.fl=4;G.stop=8};
    const q=[[12,34,460],[34,42,0],[42,58,520],[58,66,0],[66,82,620]].find(z=>t>=z[0]&&t<z[1]);if(q)o.y=mix(o.y,q[2],q[2]?.16:.5);if(t<82)o.x=mix(o.x,cl(X+F_*(q&&q[2]?330:430),-STG,STG),.12);o.rot=.18*Math.sin(t*.4);o.face=-F_;if(t==42)hit(62);if(t==66)hit(72);if(t==86){o.held=0;o.st='hurt';o.rot=0;o.inv=0;o.jug=0;o.y=300;hurt(f,o,{d:150,k:'h',hs:30,bs:20,kb:16,up:16,dn:1},o.x,GY-o.y-250,{sp:1,stop:18});impact(o.x,GY-300,5,pal[0],.15);f.cg=0}}}
 }}
// projectiles of the four. returns the hit description like the older ones
function hPj(p,a,d,pal,Y){const u=p.t-(p.dl||0);
 if(p.kind=='blade'){if(p.bk)p.vx-=p.bk*.86;if(G.tick%2)P({x:p.x,y:Y+rnd(-60,60),vx:p.vx*.3,l:12,s0:100,s1:30,asp:.1,k:STREAK,pal,a:.4});return{r:84,ev:p.bk?22:4,h:{d:p.bk?30:44,k:'m',hs:24,bs:14,kb:11}}}
 if(p.kind=='ice'){if(G.tick%2)P({x:p.x,y:Y,vx:rnd(-2,2),vy:rnd(-2,2),l:18,s0:rnd(14,34),s1:4,k:STAR,pal,a:.8});if(p.vy&&p.y<20){p.dead=1;shards(p.x,GY-10,6,[.7,.92,1],.6)}return{r:58,h:{d:p.sm?24:46,k:'m',hs:25,bs:15,kb:11}}}
 if(p.kind=='yarn')return{r:60,pull:1,h:{d:32,k:'m',hs:34,bs:13,kb:0}};
 if(p.kind=='pillar'){if(u==0){sfx('cut',.6,1.3,p.x);shards(p.x,GY-20,9,[.7,.92,1],.9);shake(6)}if(u>40)p.dead=1;return u>=0&&u<9?{r:80,tall:1,H:520,h:{d:58,k:'h',hs:26,bs:16,kb:4,up:21}}:null}
 if(p.kind=='rock'){if(u==0&&p.big)boom(p.x,GY-70,300,PAL.fire,34);if(u<0){if(G.tick%3==0)dust(p.x,1,.5);return null}if(u==0){sfx('quake',.5,1.2+rnd(.3),p.x);shards(p.x,GY-20,10,[.45,.4,.4],1.2);dust(p.x,5,1.3);shake(p.big?18:10)}if(u>44)p.dead=1;return u<10?{r:110,tall:1,H:p.big?640:480,h:{d:p.big?96:74,k:'h',hs:28,bs:18,kb:7,up:p.big?24:20}}:null}
 if(p.kind=='trap'){if(d.gr&&Math.abs(d.x-p.x)<90&&hurtable(d)&&p.t>14&&G.phase=='fight'){p.dead=1;a.trp=(a.trp||0)+1;const v=AB.has(a,'e1')?90:30;hurt(a,d,{d:v,k:'m',hs:24,bs:20,kb:0},p.x,GY-120,{sp:1,px:p.x-(d.x-p.x)*.01});if(d.hp>0&&d.st!='gstun')bind(a,d,64);if(AB.has(a,'e1')){flames(p.x,GY-60,12,110,pal,9,5);ring(p.x,GY-60,340,pal,16,1);sfx('explode',.5,1.4)}}return null}
 if(p.kind=='wall'){if(p.t<8)return null;const dx=d.x-p.x;if(Math.abs(dx)<d.c.w+44&&d.y<430&&d.st!='thrown'){d.x=p.x+(sgn(dx)||1)*(d.c.w+44);if(Math.abs(d.vx)>14&&!p.hh){p.hh=20;p.wh--;sfx('guard',.6,1.4,p.x);shards(p.x,GY-260,8,[.7,.92,1],.8)}}if(p.hh)p.hh--;for(const q of G.pj)if(q.own!=p.own&&!q.dead&&!['rain','nova','nasu','wall','trap'].includes(q.kind)&&Math.abs(q.x-p.x)<100){if(q.kind=='tornado'){p.wh-=.2;continue}q.dead=1;p.wh--;sfx('guard',.7,1.5,p.x);shards(p.x,GY-q.y,9,[.7,.92,1],.8)}if(p.wh<=0)p.dead=1;if(p.dead||p.t>=p.life){shards(p.x,GY-250,26,[.72,.92,1],1.1);sfx('hanabi',.35,1.7,p.x)}return null}
 return null}
function hHitPj(p,a,d){if(p.kind=='yarn'&&d.hp>0&&d.st!='gstun'){d.vx=sgn(a.x-d.x)*Math.min(34,Math.max(0,Math.abs(a.x-d.x)-210)*.16);d.pul=14;if(d.st=='hurt')d.stun=Math.max(d.stun,30);sfx('throw',.7,1.4)}}
function hDraw(p){const y=GY-p.y,a=G.f[p.own],pal=pal0(a),s=sgn(p.vx)||1,u=p.t-(p.dl||0);
 if(p.kind=='blade'){for(let i=0;i<2;i++)drawV(VM.slash,p.x-s*(60+i*90),y,s*420,460-i*90,0,i*.35,pal,1.55,.3+i*.2);cellQ(GLOW,p.x,y,320,260,0,...pal[1],.25,1)}
 if(p.kind=='ice'){const r=Math.atan2(-p.vy,p.vx);cellQ(GLOW,p.x,y,420,220,r,...pal[1],.25,1);cellQ(17,p.x,y,170,430,r+Math.PI/2,1.1,1.1,1.1,1,0);cellQ(STAR,p.x+Math.cos(r)*150,y+Math.sin(r)*150,150,150,p.t*.2,...pal[0],.9,1)}
 if(p.kind=='yarn'){strand(...palm(a),p.x,y,7);cellQ(GLOW,p.x,y,150,150,0,...pal[1],.8,1);cellQ(RING,p.x,y,80,80,0,...pal[0],1,1)}
 if(p.kind=='pillar'&&u>=0)still(p.x%2>1?'ice1':'ice2',p.x,GY+26,400,600,0,rise(u,40),1,p.x%3>1.5);
 if(p.kind=='rock'&&u>=0){const H=p.big?700:510;still(p.x%2>1?'rock1':'rock2',p.x,GY+30,H*.68,H,0,rise(u,44),1,p.x%3>1.5)}
 if(p.kind=='trap'){const g=cl(p.t/10),z=.7+.3*Math.sin(p.t*.12);cellQ(GLOW,p.x,GY,260,60,0,...pal[1],.55*z*g,1);for(let i=0;i<3;i++)cellQ(RING,p.x,GY-4,(70+i*56)*g,(18+i*13)*g,0,...pal[i%2],.9*z,1);for(let i=0;i<6;i++){const an=i/6*Math.PI;strand(p.x-Math.cos(an)*92*g,GY-4-Math.sin(an)*20,p.x+Math.cos(an)*92*g,GY-4+Math.sin(an)*20,3,pal[1],.6*z)}}
 if(p.kind=='wall'){const g=ss(0,9,p.t)*(p.life-p.t<12?cl((p.life-p.t)/12):1);still('ice1',p.x,GY+30,560,840,0,g);for(let i=0;i<Math.ceil(4-p.wh);i++)cellQ(WHITE,p.x-20+i*20,GY-120-i*110,120,4,.8-i*.7,1,1,1,.9*g,1)}}
// what sits on top of a fighter: ice block, binding threads
function hOver(f){const y=GY-f.y,h=f.c.h;if(f.ice>0){const a=.8,w=f.c.w*2+130;cellQ(GLOW,f.x,y-h*.5,w*2,h*1.7,0,...PAL.ice[1],.4,1);still('ice2',f.x,y+22,h*.86,h*1.3,0,1,.80)}
 if(f.bnd>0)for(let i=0;i<6;i++){const q=y-h*(.2+i*.11),z=f.c.w+26+8*Math.sin(G.tick*.5+i);strand(f.x-z,q+14*Math.sin(i*2),f.x+z,q-14*Math.sin(i*2.4),6)}
 if(f.frz>0&&!f.ice)for(let i=0;i<f.frz;i++)cellQ(STAR,f.x+(i-.5)*54,y-h-50,70,70,G.tick*.04,...PAL.ice[0],1,1);
 const o=f.op;if(f.ch=='e'&&f.st=='atk'){const[hx,hy]=palm(f);if(f.mv=='s2'&&f.t>5&&f.t<21)strand(hx,hy,o.x,GY-o.y-420,7*cl((21-f.t)/5));if(f.mv=='s3'&&f.t>5&&f.t<20)for(let i=0;i<3;i++)strand(hx,hy,f.x+f.face*(120+i*80),GY-f.y-900,5);if(f.mv=='s4'&&f.t>6)strand(...palm(f,1),f.x-f.face*600,GY-f.y-1000,5);if(f.mv=='su'&&f.cg)for(let i=0;i<7;i++)strand(...palm(f,i%2),o.x+(i-3)*34,GY-o.y-120-i*62,5);if(f.mv=='su'&&!f.cg&&f.t>8&&f.t<22)for(let i=0;i<7;i++)strand(hx,hy,hx+f.face*(f.t-8)*70,GY-160-i*80,5)}}
// per hit and per step
function hAfter(a,d,h,o){const pal=pal0(a);STY.hit(a,o);if(d.st_&&d.side==0)d.sty=(d.sty||0)*.62;if(a.hp<=0||d.hp<=0)return;if(a.ch=='i'&&!d.ice&&!(d.frc>0)&&!(a.mv||'').startsWith('su')){d.frz=(d.frz||0)+1;d.frt=260;if(d.frz>=3)freeze(a,d,56)}}
function hStep(f){if(f.hst>0){f.hst--;if(G.tick%4==0)P({x:f.x-f.face*rnd(20,120),y:GY-f.y-rnd(60,520),vx:-f.vx*.3,l:12,s0:150,s1:40,asp:.08,k:STREAK,pal:pal0(f),a:.35})}if(f.ste>0){f.ste--;if(G.tick%5==0)P({x:f.x+rnd(-90,90),y:GY-f.y-rnd(80,520),l:14,s0:rnd(20,60),s1:4,k:STAR,pal:PAL.iron})}
 if(f.ice>0){if(f.st!='hurt')thaw(f);else if(--f.ice<=0){f.ice=1;thaw(f)}}if(f.frc>0)f.frc--;if(f.frt>0&&!--f.frt)f.frz=0;if(f.bnd>0){f.bnd--;if(f.st!='hurt')f.bnd=0}if(f.pul>0){f.pul--;if(f.st=='hurt'&&Math.abs(f.op.x-f.x)>220)f.vx/=.86;else f.vx*=.6}STY.step(f)}
const hMul=(a,d)=>{let m=1;if(d.ste>0)m*=.55;if(d.ice>0){m*=1.25+.55*AB.has(a,'i2');thaw(d)}if(d.bnd>0)m*=1.1+.45*AB.has(a,'e2');if(a.ste>0&&AB.has(a,'a2'))m*=1.35;return m*hMul2(a,d)};
// ---- style: new moves raise the rank, repeating yourself lets it fall
const SRK=['','D','C','B','A','S','SS','SSS'],STH=[0,8,20,34,50,66,82,95];
const STY={rk:f=>{let r=0;while(r<7&&(f.sty||0)>=STH[r+1])r++;return r},hit(a,o){if(a.c.sh)return;const k=a.mv||(o.px!=null?'pj':a.st),h=a.his||(a.his=[]);const r0=this.rk(a);let g=1;if(a.sid!=a.mvId||k=='pj'){a.sid=a.mvId;const i=h.lastIndexOf(k);g=i<0?8.5:Math.min(8,(h.length-1-i)*2);h.push(k);if(h.length>6)h.shift()}a.sty=Math.min(100,(a.sty||0)+g);a.sth=0;const r=this.rk(a);if(r>r0){if(r>(a.sbest||0))a.sbest=r;if(r>=5&&a.side==0){sfx('gold',.35,1+r*.08);ring(a.x,GY-a.y-300,420+r*40,PAL.gold,20,.8)}}},
 step(f){if(!f.sty)return;f.sth=(f.sth||0)+1;f.sty=Math.max(0,f.sty-(f.sth>150?.22:f.sth>70?.09:.015))}};
// ---- finishers
function hFin(t,a,d,pal){const F=G.fin,c=a.ch,mid=(a.x+d.x)/2;F.cam=t<14?[mid,GY-300,1.35]:F.cam;const say=()=>UI.talk(a,CH[c].line);
 if(c=='m'){if(t==1){d.st='down';d.y=0;d.rot=0;a.fp='00'}if(t==14){a.fp='30';UI.name('空の彼方・旋風送り',a);sfx('cut',.8);sfx('tornado',.9,1.2)}
  if(t>14&&t<120){const u=(t-14)/106;if(t<100){d.st='launch';d.y=mix(d.y,260+u*200,.06);d.rot+=.05+u*.5}for(let i=0;i<4;i++){const q=rnd(TAU),r=60+Math.random()*190;P({x:d.x+Math.cos(q)*r,y:GY-rnd(0,900),vx:-Math.sin(q)*22,vy:-rnd(6,20),l:16,s0:rnd(150,300),s1:60,asp:.12,rot:rnd(-.3,.3),k:STREAK,pal,a:.4})}shake(8);G.dark=mix(G.dark,.45,.05);F.cam=[d.x,GY-420,1.05]}
  if(t==100){a.fp='22';sfx('launch',1);impact(d.x,GY-400,5,pal[0],.18);shake(38);d.vy=30}
  if(t>=100&&t<170){d.vy+=2;d.y+=d.vy;d.rot+=.5;d.sc=Math.max(.04,1-(t-100)/46);F.cam=[d.x,GY-Math.min(d.y,1500),1];if(t>146)d.gone=1}
  if(t==176){flashAt(d.x,GY-1650,200,PAL.gold,26);sfx('just',1,1.6)}if(t>=176&&t<200)P({x:d.x,y:GY-1650,l:10,s0:260,s1:60,k:STAR,rot:t*.1,pal:PAL.hit});if(t==215){F.cam=[a.x,GY-330,1.25];a.fp='31';say()}}
 if(c=='a'){if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00'}if(t==14){a.fp='11';UI.name('鉄拳・地平線',a);sfx('grav',.8,.8)}
  if(t>14&&t<70){d.pose=d.ch+'32';G.dark=mix(G.dark,.8,.08);const q=rnd(TAU),r=rnd(200,420),x=a.x-a.face*110,y=GY-380;P({x:x+Math.cos(q)*r,y:y+Math.sin(q)*r,vx:-Math.cos(q)*r*.06,vy:-Math.sin(q)*r*.06,l:16,s0:80,s1:14,k:GLOW,pal});if(t%6==0)ring(x,y,300-t*2,pal,12,0);shake(t*.12);F.cam=[mid,GY-330,1.3+t*.003]}
  if(t==70){a.fp='12';a.x=d.x-a.face*210;sfx('ko',1);sfx('hitH');impact(d.x,GY-380,9,[1,1,1],.25);shake(50);rgbF([1,1,1],.8);sparks(d.x,GY-380,a.face,160,1.8,pal);F.hx=d.x}
  if(t==80||t==90)impact(d.x,GY-380,4,pal[0],.16);
  if(t>70&&t<128){d.st='launch';const u=(t-70)/58;d.x=F.hx+a.face*u*420;d.y=200+Math.sin(u*2.2)*330;d.rot+=.6;d.sc=Math.max(.03,(1-u)**1.6);F.cam=[mix(a.x,d.x,.5),GY-420,1.05];if(t%2)P({x:d.x,y:GY-d.y-60,l:20,s0:90*d.sc+10,s1:4,k:GLOW,pal})}
  if(t==128){d.gone=1;const x=d.x,y=GY-d.y-20;flashAt(x,y,170,PAL.gold,22);ring(x,y,420,PAL.fire,30,1.6);sfx('explode',.9,.7);shake(20);flames(x,y,18,90,PAL.fire,8,4,36)}if(t==150){sfx('quake',.7);shake(18)}if(t==215){F.cam=[a.x,GY-330,1.25];a.fp='31';say()}}
 if(c=='i'){if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00';F.ice=0}if(t==14){a.fp='30';UI.name('永久凍土',a);sfx('cut',.9)}d.pose=d.ch+'32';
  if(t>14&&t<200&&!d.gone){for(let i=0;i<3;i++)P({x:CAM.x+rnd(-1000,1000),y:GY-rnd(900),vx:a.face*rnd(4,16),vy:rnd(1,6),l:30,s0:rnd(6,20),s1:3,k:GLOW,pal,a:.8});G.dark=mix(G.dark,.55,.05);F.cam=[mid,GY-340,1.25]}
  if(t>20&&t<80){F.ice=ss(20,78,t);if(t%6==0){sfx('guard',.35,1.4+F.ice);shards(d.x,GY-30,5,[.7,.92,1],.8);shake(5)}}
  if(t==96){a.face*=-1;a.fp='31'}if(t==128)say();if(t==182){sfx('just',1,1.4);flashAt(a.x+a.face*60,GY-480,60,pal)}
  if(t==192){d.gone=1;F.ice=0;sfx('hanabi',1,1.5);sfx('explode',1,1.4);impact(d.x,GY-330,6,pal[0],.2);rgbF([.8,.95,1],.7);shake(40);for(let i=0;i<4;i++)shards(d.x+rnd(-90,90),GY-120-i*150,24,[[.7,.92,1],[.45,.75,1]][i%2],1.6);ring(d.x,GY-330,900,pal,34,2.2);sparks(d.x,GY-330,0,120,1.5,pal);F.cam=[mid,GY-380,1.05]}}
 if(c=='e'){if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00';F.ball=null}if(t==14){a.fp='30';UI.name('毛糸玉の刑',a);sfx('throw',1,1.3)}if(!d.gone)d.pose=d.ch+'32';
  if(t>14&&t<92){const u=(t-14)/78;F.ball={x:d.x,y:GY-60-u*110-d.c.h*.3*(1-u),r:60+u*130,a:t*.35,u};if(t%7==0)sfx('swL',.5,1+u);d.sc=1-.4*u;F.cam=[mid,GY-320,1.3];if(t==91)d.gone=1}
  if(t==92){d.gone=1;sfx('poof',1);F.ball.y=GY-190;F.ball.u=1}const b=F.ball;
  if(b&&t==122){a.x=b.x-a.face*260;a.fp='13';b.vx=a.face*34;b.vy=-17;sfx('hitH',1);sfx('launch',.8);impact(b.x,b.y,5,pal[0],.16);shake(30);UI.big('GOAL','ft',60)}
  if(b&&t>122){b.x+=b.vx;b.vy+=1.3;b.y+=b.vy;b.a+=b.vx*.006;if(b.y>GY-190){b.y=GY-190;b.vy*=-.55;if(Math.abs(b.vy)>4){sfx('land',.8);dust(b.x,5);shake(10)}b.vx*=.94}if(Math.abs(b.x)>STG+150){b.x=sgn(b.x)*(STG+150);b.vx*=-.62;sfx('land',1);shake(16)}F.cam=t<215?[mix(a.x,b.x,.5),GY-380,1]:[a.x,GY-330,1.2]}
  if(t==205){a.fp='31';say()}}
 if(t==330)finishGame()}
function hFinDraw(){const F=G.fin;if(!F)return;const a=G.f[F.own],d=a.op;if(F.ice>0){const H=(d.c.h+190)*F.ice,p=PAL.ice;cellQ(GLOW,d.x,GY-H*.45,760,H*1.8,0,...p[1],.3,1);still('iceF',d.x,GY+30,1300,650,0,F.ice);still('ice1',d.x,GY+30,(d.c.h+190)*.72,d.c.h+190,0,F.ice,.86)}
 const b=F.ball;if(b){const p=PAL.yarn;cellQ(GLOW,b.x,GY+4,b.r*2.4,60,0,0,0,0,.8,0);if(b.u>.25){for(let i=0;i<3;i++)cellQ(GLOW,b.x,b.y,b.r*3.1*Math.min(1,b.u*1.1),b.r*3.1*Math.min(1,b.u*1.1),0,.75-i*.02,.16,.42,cl(b.u*1.3),0)}for(let i=0;i<54;i++){const q=b.a+i*2.4,o=((i*7)%13-6)*.15,L=b.r*Math.sqrt(1-o*o)*.97,x=b.x-Math.sin(q)*o*b.r,y=b.y+Math.cos(q)*o*b.r;if(i<b.u*54)cellQ(WHITE,x,y,L*2,9,q,...[[.95,.35,.62],[.72,.14,.42],[1,.58,.78]][i%3],.9,0)}cellQ(GLOW,b.x-b.r*.3,b.y-b.r*.4,b.r*1.3,b.r*1.1,0,1,.8,.9,.35,1);if(b.u<1)for(let i=0;i<5;i++)strand(...palm(a,i%2),b.x+(i-2)*30,b.y+(i-2)*50,5)}}
