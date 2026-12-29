// ---------- the big head (J) and the tiny one (Q). written in the format of moves.js
Object.assign(PAL,{head:[[1,.95,.88],[.96,.56,.36],[.40,.16,.08]],tiny:[[.97,1,.84],[.70,.90,.22],[.20,.34,.04]]});for(const[k,c]of[['head',[.80,.72,.64]],['tiny',[.80,.84,.70]]]){PAL[k].cold=1;PAL[k].puff=c}
Object.assign(CH,{
J:{name:'いとしゅん',hero:1,hp:1150,walk:13.6,back:10.2,jump:26,dash:39,w:74,h:590,pal:'head',line:'頭、かしたろか？',sup:'大回転石頭',sup2:'いん石あたま'},
Q:{name:'こてら',hero:1,hp:930,walk:18.4,back:13.4,jump:29,dash:45,w:56,h:392,pal:'tiny',line:'ちっさい言うな!',sup:'かたぐるま連打',sup2:'今日だけ巨人'}});

Object.assign(MASS,{J:1.12,Q:.74});Object.assign(MK,{J:1.22,Q:1.36});Object.assign(BAL,{J:1.13,Q:1.11});
Object.assign(FRD,{Q:{a1:[4,1],a2:[9,-2],a3:[13,-8]}});
// a skull hits something hard: a dull knock, a burst of little stars and bits of stone
const gon=(x,y,z=1)=>{sfx('ko',.45*z,1.45,x);sfx('hitH',.8,.75,x);flashAt(x,y,110*z,PAL.hit,9);sparks(x,y,0,26*z,1,PAL.hit);for(let i=0;i<5;i++){const a=i/5*TAU+x;P({x:x+Math.cos(a)*50*z,y:y+Math.sin(a)*40*z,vx:Math.cos(a)*7*z,vy:Math.sin(a)*6*z-3,g:.35,l:26,s0:62*z,s1:16,rot:a,vr:.12,k:STAR,pal:PAL.gold})}shards(x,y,4,[.44,.38,.34],.8)},
 // a hard landing: the air goes out flat in a ring, stone comes up
 quake2=(x,R=1)=>{sfx('quake',.8,1,x);sfx('explode',.5,.8,x);shake(24*R);dust(x,Math.round(10*R),1.5);shards(x,GY-10,14,[.42,.37,.34],1.1);G.crack={x,t:0};scorch(x,190*R,PAL.iron,150);pop4('ac',x,GY-52*R,480*R,24,{s0:.6});fx2(24,(e,u,hf)=>{const g=1-(1-u)**2.2,w=(260+720*g)*R;turnRing('ar',x,GY+2,w,w*.17,hf,.5*cl((1-u)*1.5)*cl(u*8),{t:e.t/90})})},
 // the rush of air behind something small and quick
 zip=(f,n=2)=>{dust(f.x,n,.8);for(let i=0;i<2;i++)P({x:f.x-f.face*rnd(40,150),y:GY-f.y-rnd(60,300),vx:-f.face*rnd(4,12),l:12,s0:rnd(5,9),s1:2,k:STREAK,st:1,pal:PAL.tiny,a:.6})};
{const S=(c,o)=>{for(const k in o){const m=o[k];m.nu=1;if(m.h)for(const h of m.h){if(m.h.length>2&&h.d<=20)h.k='l';h.d=Math.round(h.d*MK[c])}if(m.air)m.T=m.T||60;MV[c][k]=m}},at=(t,...l)=>l.includes(t),puff=(x,n=5,p=1)=>dust(x,n,p),
 // shots that meet the forehead go home
 nod=(f,R=250)=>{for(const p of G.pj)if(p.own!=f.side&&!p.dead&&RFL.has(p.kind)&&(p.x-f.x)*f.face>-70&&Math.abs(p.x-f.x)<R&&p.y<f.y+760){p.own=f.side;p.vx=f.face*Math.max(27,Math.abs(p.vx)*1.15);p.vy=0;p.y=Math.max(p.y,330);p.t=Math.min(p.t,3);p.s=f.face;p.rt=0;p.hits=1;p.last=-99;p.d=Math.round((p.d||40)*1.2);if(p.vv)p.vv=p.vx;gain(f,8);G.stop=9;gon(p.x,GY-p.y);sfx('just',.8,1.2,p.x);UI.say('頭ではね返した!','just',45,f.side)}},
 knock=(f,o,t,a)=>{if(t==a)f.kn=0;if(t>=a&&f.touch&&!f.kn){f.kn=1;gon(o.x-f.face*46,GY-o.y-Math.min(410,o.c.h*.72))}};
 // ==== いとしゅん: everything he does, he does with the heaviest thing he owns
 MV.J=mvs(1.06,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'41'],[6,'12']]},a3:{p:[[0,'71'],[9,'72']],h:[HB(9,14,0,320,200,560,68,'h',{hs:26,bs:17,kb:17,up:13})]},fk:{p:[[0,'42'],[8,'13']]},up:{p:[[0,'20'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{p:[[0,'21'],[4,'64']]},hv:{p:[[0,'71'],[5,'72']]},ch:{p:[[0,'71']]},s5b:{p:[[0,'71'],[4,'72']]}});
 S('J',{
 s1:{name:'ヘディングシュート',sp:1,p:[[0,'20'],[6,'71'],[12,'72'],[28,'00']],T:44,fx(f,o,t,X,Y,F){if(t==3){sfx('swL',.7,.7);puff(X+F*120,2,.7)}if(t==13){for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'iwa',{x:X+F*(190-i*60),y:430+i*60,vx:F*(25-i*3),vy:3+i*4,s:F,life:80,n:(f.mvId+i)%8});gon(X+F*170,GY-430,.8);f.vx=-F*4}},
  dr(f,o,t,X,y,F){if(t>1&&t<13){const u=t/13,h=150+1180*u-900*u*u;cellQ(24+f.mvId%8,X+F*175,y-h,96,96,t*.3,1.25,1.15,1.08,1,0)}}},
 s2:{name:'ロケット頭突き',sp:1,p:[[0,'71'],[11,'72'],[27,'46']],T:50,h:[HB(12,24,0,300,140,560,82,'h',{up:13,kb:25})],fx(f,o,t,X,Y,F){if(t==10)sfx('dash',1,.8);if(t>9&&t<25){f.vx=F*(f.touch?4:29);nod(f);if(t%4==0)puff(X,1,.9)}knock(f,o,t,11)}},
 s3:{name:'かち上げ頭突き',sp:1,p:[[0,'20'],[6,'22'],[30,'25']],T:47,h:[HB(7,16,-110,250,120,860,78,'h',{up:28,kb:4})],yo:[[0,0],[6,0],[13,170],[22,150],[31,0]],fx(f,o,t,X,Y,F){if(t==5){f.vx=F*9;sfx('swH',1,.9);puff(X,4)}if(t>5&&t<17)nod(f);knock(f,o,t,6);if(t==31)puff(X,3)}},
 s5:{name:'仁王立ち',sp:1,p:[[0,'31']],T:46,fx(f,o,t,X){if(t==2){sfx('just',.5,.7);flashAt(X+f.face*20,GY-540,70,PAL.gold,12)}if(t>2&&t<34)nod(f,190)}},
 s4:{name:'まっさかさま',sp:1,p:[[0,'21'],[8,'64']],T:99,h:[HB(9,60,-120,200,-60,330,72,'h',{up:12,kb:11})],fx(f,o,t,X){if(t<8){f.vx*=.8;f.vy=2.4}else{f.vx=f.face*9;f.vy=-33;nod(f,200)}if(t==8)sfx('swH',1,.7);if(t>8&&f.gr){quake2(X+f.face*30,.8);blast(f,X,80,210,30,'h',{up:16,kb:9});f.set('land');f.stun=22;f.mv=f.m=null}}},
 su:{sp:1,T:136,p:[[0,'73'],[18,'63'],[90,'71'],[102,'72'],[122,'46']],r:[[18,0],[88,7],[89,7],[90,0]],nw:1,fx(f,o,t,X,Y,F,q){if(t==1){f.inv=44;f.kn=0;sfx('grav',.8,1.2)}if(t<18)f.vx=0;
   if(t==18){sfx('dash',1,.6);sfx('quake',.6,1.3);f.vv=F}
   if(t>=18&&t<88){f.vx=f.vv*31;f.thru=4;f.inv=Math.max(f.inv,2);if(t%3==0)puff(X,2,1.1);if(t%6==0){sfx('land',.6,.8,X);shards(X,GY-10,3,[.42,.37,.34],.9);shake(6)}if((o.x-X)*f.vv<-330||Math.abs(X)>STG-30){f.vv=sgn(o.x-X)||-f.vv;f.face=f.vv}
    if(s2ok(o)&&Math.abs(o.x-X)<190&&o.y<520&&o.y>-300&&t-(f.lz??-99)>=9){f.lz=t;const g=s2gd(o);if(hurt(f,o,{d:Math.round((g?16:30)*MK.J),k:'m',hs:36,bs:16,kb:g?2:0,up:o.gr?0:9,nj:1},o.x,GY-o.y-220,{sp:1,px:X,stop:3}))f.touch=2;o.vx*=.3}}
   if(t==88){f.lz=-99;f.vx=0;f.faceOp();sfx('grav',.6,1.5);if(Math.abs(o.x-X)>300)f.x=mix(X,wrapS(o.x-f.face*240),.5)}
   if(t>96&&t<112){f.vx=f.face*(f.kn?3:30);const d=(o.x-f.x)*f.face;if(!f.kn&&d<290&&d>-90&&o.y<620&&o.y>-300&&s2ok(o)){f.kn=1;const g=s2gd(o);f.touch=2;f.t=Math.max(f.t,103);gon(o.x-f.face*50,GY-o.y-400,1.8);rgbF(q[0],.4);hurt(f,o,{d:Math.round((g?70:150)*MK.J),k:'h',hs:30,bs:26,kb:36,up:17},o.x,GY-o.y-340,{sp:1,px:f.x-f.face*40,stop:18})}}if(t==101)sfx('swH',1,.6)}},
 bk:{name:'下がり頭突き',p:[[0,'62'],[9,'71'],[14,'72']],T:38,iv:[1,8],v:[[1,-19],[8,0],[12,17],[18,1]],h:[HB(14,19,0,310,180,560,58,'h',{up:12,kb:17})],sw:'swH',fx(f,o,t,X){if(t==1)puff(X,3);knock(f,o,t,13)}},
 da:{name:'すべりこみ',p:[[0,'61'],[5,'54'],[24,'46']],T:33,v:[[1,27],[16,8],[21,0]],run:1,h:[HB(6,16,-20,330,-10,220,60,'h',{up:15,kb:9})],sw:'swH',fx(f,o,t,X){if(t>4&&t<18&&t%3==0)puff(X,1,.9)}},
 ef:{name:'右、からの頭',p:[[0,'41'],[7,'12'],[14,'71'],[22,'72']],T:42,v:[[3,11],[8,2],[19,14],[24,1]],h:[HB(8,12,0,320,220,540,34,'m',{hs:34,kb:0}),HB(23,28,0,320,200,560,56,'h',{up:14,kb:21})],fx(f,o,t){if(at(t,7,21))sfx('swH',.8,t==7?1.2:.9);if(t==20)f.kn=0;if(t>22&&f.hitIx>0)knock(f,o,t,99)}},
 af:{name:'空中でんぐり',air:1,p:[[0,'21'],[3,'63'],[24,'21']],T:34,r:[[2,0],[24,2]],nw:1,h:[HB(4,8,-150,200,-20,360,24,'m',{...SOFT,up:9,hs:26}),HB(12,16,-150,200,-20,360,24,'m',{...SOFT,up:9,hs:26}),HB(19,24,-150,210,-20,360,36,'h',{up:13,kb:12})],fx(f,o,t){if(t<22)f.vy=Math.max(f.vy,-2);if(at(t,3,11,18))sfx('swL',.9,1)}},
 ad:{name:'頭から着地',air:1,dv:35,dt:9,dx:4,ls:17,p:[[0,'63'],[9,'64']],r:[[0,0],[8,1],[9,0]],h:[HB(9,60,-110,190,-80,330,68,'h',{up:12,dn:1,gbn:1,kb:5})],fx(f,o,t){if(t==9)sfx('swH',1,.7)},ld(f){quake2(f.x+f.face*20,.6)}},
 jg:{name:'空中ヘッド',p:[[0,'20'],[4,'22'],[12,'71'],[18,'72']],T:38,yo:[[0,0],[9,130],[20,90],[29,0]],h:[HB(4,9,-90,300,150,960,26,'m',{...SOFT,up:13}),HB(19,24,-90,340,120,1000,50,'h',{up:15,kb:15})],fx(f,o,t){if(at(t,4,18))sfx('swH',.8,1.1);if(t==19&&f.touch)gon(o.x,GY-o.y-280,.9)}},
 wl:{name:'壁ドン頭突き',p:[[0,'71'],[4,'72'],[11,'71'],[17,'72'],[24,'71'],[31,'72']],T:48,v:[[1,6],[4,0]],h:[HB(5,8,0,330,180,560,22,'m',{hs:34,kb:0}),HB(18,21,0,330,180,560,22,'m',{hs:36,kb:0}),HB(32,37,0,340,160,600,56,'h',{up:18,kb:8})],fx(f,o,t){if(at(t,5,18,32)&&Math.abs(o.x-f.x)<340)gon(o.x-f.face*46,GY-400,t==32?1.3:.8)}},
 x:{name:'もう一発いくで',sp:1,p:[[0,'71'],[8,'72'],[14,'71'],[23,'72']],T:44,iv:[1,8],h:[HB(9,12,-100,420,0,900,24,'m',{hs:36,kb:0}),HB(24,30,-100,440,0,900,60,'h',{up:18,kb:24})],nw:1,fx(f,o,t){if(t<8||t>13&&t<22)rushTo(f,o,215,.3);if(at(t,9,24))gon(o.x-f.face*40,GY-o.y-370,t==24?1.4:.9)}}});
 S2T('J',{T:150,cap:420,p:[[0,'20'],[8,'22'],[44,'64'],[112,'46']],nw:1,yo:[[0,0],[62,0],[65,-54],[110,-54],[113,0]],fx(f,o,t,X,Y,F,q){f.vx=0;f.vy=0;if(t==1){f.inv=68;sfx('grav',.7,1.6)}if(t==8){sfx('launch',.9,1.1);puff(X,9,1.4);shake(14)}
  if(t>=8&&t<30){f.y=(t-7)*88;f.gx=null}if(t>=30&&t<56){f.y=1900;f.x=mix(X,wrapS(o.x+o.vx*4),t<46?.3:0);G.dark=Math.max(G.dark,.7);if(t%6==0)sfx('move',.7,.6+(t-30)*.02)}
  if(t>=56&&t<62){f.y=Math.max(0,1900-(t-55)*330);if(t==56)sfx('drop',1,.7)}
  if(t==62){f.y=0;quake2(X,1.5);sfx('explode',1,.7);gon(X,GY-60,1.6);rgbF(q[0],.45);impact(X,GY-120,6,q[0],.16);G.stop=10;const d=Math.abs(o.x-X);fxl(46,(e,u)=>{for(const s of[-1,1])burstUp('as',e.t,46,330,X+s*330,s<0)});if(s2ok(o)&&d<430&&o.y<420&&o.y>-300){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?95:275-d*.14)*MK.J),k:'h',hs:30,bs:30,kb:17,up:25},o.x,GY-o.y-260,{sp:1,px:X,stop:18})}}
  if(t>62&&t<110&&t%16==0){puff(X,2,.7);sfx('swL',.3,1.6)}if(t==111){sfx('poof',.7,1.2);puff(X,6,1);shards(X,GY-20,6,[.42,.37,.34],.8)}},
  dr(f,o,t,X){if(t>=30&&t<62){const u=(t-30)/32;cellQ(GLOW,X,GY+4,(200+520*u),(200+520*u)*.17,0,0,0,0,.55+.4*u,0)}}});
 // ==== こてら: too low to hit, too quick to hold, and always behind you
 MV.Q=mvs(1.02,{a1:{p:[[0,'11'],[3,'10']],h:[HB(4,7,10,250,170,400,30,'l',{hs:19,bs:12,kb:7})]},a2:{p:[[0,'41'],[6,'12']],h:[HB(7,10,0,300,170,400,44,'m',{hs:24,bs:14,kb:9})]},a3:{p:[[0,'42'],[8,'13']],h:[HB(9,13,10,290,170,430,66,'h',{hs:26,bs:17,kb:15,up:13})]},fk:{p:[[0,'11'],[8,'56']],h:[HB(9,14,0,290,-10,220,58,'h',{hs:26,bs:16,kb:9,up:13})]},up:{p:[[0,'20'],[5,'22']],h:[HB(5,14,-80,190,160,640,62,'h',{hs:26,bs:16,kb:4,up:25})]},aj:{p:[[0,'21'],[4,'23']]},aj2:{p:[[0,'21'],[4,'64']]},hv:{p:[[0,'41'],[5,'52']],h:[HB(6,11,0,320,150,420,86,'h',{hs:28,bs:20,kb:27,up:14,gb:1})]},ch:{p:[[0,'41']]}});
 S('Q',{
 s1:{name:'股くぐり',sp:1,p:[[0,'20'],[6,'54'],[18,'11'],[22,'55'],[34,'20']],T:48,h:[HB(22,28,-40,300,60,520,70,'h',{up:16,kb:15})],fx(f,o,t,X,Y,F){if(t==5){sfx('dash',1,1.3);f.zx=F;f.inv=Math.max(f.inv,15)}if(t>5&&t<18){f.thru=4;f.vx=f.zx*(((o.x-X)*f.zx<-120)?6:43);if(t%2)zip(f,1)}if(t==18){f.vx*=.2;f.faceOp()}if(t==21){f.vx=f.face*(Math.abs(o.x-f.x)>190?13:3);sfx('swH',.9,1.3)}if(t==23)pop4('mb',f.x+f.face*190,GY-330,250,13,{f:f.face,r:-.9*f.face})}},
 s2:{name:'スライディング',sp:1,p:[[0,'20'],[6,'54'],[24,'56'],[31,'46']],T:46,h:[HB(7,14,0,300,-10,210,34,'m',{hs:30,kb:4}),HB(25,29,-20,300,-10,230,48,'h',{up:16,kb:12})],fx(f,o,t,X,Y,F){if(t==6)sfx('dash',.9,1.2);if(t>5&&t<23){f.vx=F*(f.touch?14:31);if(t%3==0)puff(X,1,.9)}if(t==24)sfx('swH',.9,1.2)}},
 s3:{name:'ちびアッパー',sp:1,p:[[0,'20'],[4,'22'],[30,'24']],T:46,h:[HB(5,9,-90,210,120,560,30,'m',{up:20,kb:3,nj:1}),HB(12,18,-100,220,240,860,48,'h',{up:22,kb:5})],yo:[[0,0],[4,0],[16,330],[24,320],[36,0]],nw:1,fx(f,o,t,X,Y,F){if(t==4){f.vx=F*10;sfx('swH',.9,1.4);puff(X,4);f.inv=Math.max(f.inv,6)}if(t>4&&t<18&&t%2)P({x:X+rnd(-60,60),y:GY-rnd(60,300),vy:rnd(3,9),l:14,s0:7,s1:2,k:STREAK,st:1,pal:PAL.tiny,a:.6})}},
 s5:{name:'足もとグルグル',sp:1,p:[[0,'20'],[6,'56'],[26,'56'],[34,'20']],T:46,tw:[[5,0],[29,3]],nw:1,h:[HB(7,10,-230,270,-10,210,24,'m',{hs:30,kb:0}),HB(15,18,-230,270,-10,210,24,'m',{hs:30,kb:0}),HB(24,29,-240,290,-10,240,42,'h',{up:18,kb:10})],fx(f,o,t,X){if(at(t,6,14,23)){sfx('swH',.8,1.2+t*.01);puff(X,3,1.1);f.vx=f.face*12}}},
 s4:{name:'ふんづけ三連',sp:1,p:[[0,'21'],[6,'64']],T:140,fx(f,o,t,X,Y,F){if(t==1)f.kn=0;if(t<6){f.vx*=.8;f.vy=2.4;return}const top=o.y+o.c.h*(o.gr?.8:.7),dx=o.x-X;if(f.zy>0){f.zy--;f.vx=mix(f.vx,cl(dx*.09,-13,13),.3);return}f.vy=Math.min(f.vy,-27);f.vx=cl(dx*.12,-15,15);
   if(f.kn<3&&s2ok(o)&&Math.abs(dx)<135&&f.y<top+40&&f.y>o.y+o.c.h*.16){f.kn++;f.y=Math.max(f.y,top-60);const e=f.kn==3,r=hurt(f,o,{d:Math.round((e?46:28)*MK.Q),k:e?'h':'m',hs:32,bs:16,kb:e?12:0,up:e?14:o.gr?0:8,nj:!e},o.x,GY-o.y-o.c.h*.85,{sp:1,px:X,stop:7});if(r){f.touch=r=='hit'?2:1;f.vy=e?17:15;f.zy=e?22:16;sfx('jump',.8,1.2+f.kn*.12);if(e){f.vx=-F*9;f.mv=f.m=null;f.set('air');f.ads=0;f.zy=0;return}}}
   if(f.gr){f.zy=0;puff(X,5,1.1);f.set('land');f.stun=13;f.mv=f.m=null}}},
 su:{sp:1,T:60,p:[[0,'73'],[9,'61'],[34,'46']],fx(f,o,t,X,Y,F,q){if(!f.cg){if(t==1)f.inv=36;if(t<9)f.vx=0;if(t==9)sfx('dash',1,1.3);if(t>8&&t<32){f.vx=F*36;zip(f,1);const dx=(o.x-X)*F;if(dx>-90&&dx<230&&o.y<320&&o.y>-300&&s2ok(o)){if(s2gd(o)){f.touch=1;f.vx=-F*9;hurt(f,o,{d:Math.round(82*MK.Q),k:'h',hs:26,bs:26,kb:14},o.x,GY-300,{sp:1,px:X});f.t=36}else{f.touch=2;s2take(f,o);f.s2f=F;f.m={...f.m,T:220,p:[[0,'21']]}}}}else f.vx*=.7;return}
   const u=t-f.tg,H=o.c.h*(o.sc||1)*.70;f.vx=0;f.vy=0;f.face=f.s2f;
   if(u<14){const w=u/14;f.y=mix(0,H,w)+260*w*(1-w)*2;f.x=mix(f.x,o.x-F*10,.3);if(u==1)sfx('jump',.9,1.3)}
   else if(u<92){const n=(u-14)%7,i=(u-14)/7|0;o.x=wrapS(o.x+Math.sin(u*.16)*7.5);o.rot=.10*Math.sin(u*.32);o.y=0;f.x=o.x-F*16+Math.sin(u*.32)*20;f.y=H+5*Math.sin(u*1.4);f.m.p=[[0,n<3?'11':i%2?'10':'12']];if(n==3){s2nib(f,o,15);P({x:o.x+rnd(-70,70),y:GY-o.y-o.c.h*.95,vx:rnd(-6,6),vy:-6,g:.4,l:24,s0:70,s1:14,k:STAR,pal:PAL.gold})}if(u%14==0)puff(o.x,2,.8)}
   else if(u<116){if(u==92){f.m.p=[[0,'21']];sfx('launch',.7,1.4);o.rot=0}const w=(u-92)/24;f.y=mix(H,820,1-(1-w)**2);G.dark=Math.max(G.dark,.7)}
   else if(u<122){if(u==116){f.m.p=[[0,'64']];sfx('drop',.8,1.3)}f.y=mix(820,H,(u-115)/7)}
   else if(u==122){quake2(o.x,1.1);gon(o.x,GY-H,1.5);rgbF(q[0],.35);s2end(f,o,{d:Math.round(150*MK.Q),kb:9,up:20});f.y=H}
   else{f.y=Math.max(0,f.y-(u-122)*3.4);f.x=wrapS(f.x-F*7);if(u>130)f.m.p=[[0,'24']];if(f.y<=0&&u>132){puff(f.x,4);s2stop(f,9)}}}},
 bk:{name:'ちょい引き足ばらい',p:[[0,'62'],[8,'20'],[12,'56']],T:34,iv:[1,9],v:[[1,-24],[8,0],[11,15],[16,1]],h:[HB(12,17,0,290,-10,220,52,'h',{up:13,kb:10})],sw:'swH',fx(f,o,t,X){if(t==1)puff(X,3,.8)}},
 da:{name:'ダッシュげんこつ',p:[[0,'61'],[6,'52'],[19,'25']],T:31,v:[[1,32],[14,9],[19,0]],run:1,h:[HB(5,14,0,310,140,420,58,'h',{up:13,kb:20})],sw:'swH',fx(f,o,t){if(t<14&&t%3==0)zip(f,1)}},
 ef:{name:'もも、もも、けり',p:[[0,'11'],[5,'10'],[11,'41'],[16,'12'],[22,'42'],[27,'13']],T:42,v:[[3,12],[7,2],[14,12],[18,1],[25,13],[29,1]],h:[HB(5,8,0,280,160,400,20,'m',{hs:30,kb:0}),HB(16,19,0,300,160,400,22,'m',{hs:32,kb:0}),HB(28,33,0,310,160,440,50,'h',{up:14,kb:18})],fx(f,o,t){if(at(t,4,15,27))sfx('swL',.9,1.2+t*.01)}},
 af:{name:'空中きりもみ',air:1,p:[[0,'21'],[3,'23'],[20,'24']],T:32,tw:[[3,0],[19,2]],nw:1,h:[HB(4,7,-180,270,-40,360,22,'m',{...SOFT,up:9,hs:26}),HB(11,14,-180,270,-40,360,22,'m',{...SOFT,up:9,hs:26}),HB(17,21,-60,290,-40,360,34,'h',{up:13,kb:13})],fx(f,o,t){if(t<20)f.vy=Math.max(f.vy,-1.8);if(at(t,3,10,16))sfx('swL',.9,1.4)}},
 ad:{name:'両足ストン',air:1,dv:34,dt:7,dx:6,ls:10,p:[[0,'63'],[7,'64']],h:[HB(7,60,-110,170,-80,260,56,'h',{up:12,dn:1,gbn:1,kb:5})],ld(f){puff(f.x,6,1.1);shake(8)}},
 jg:{name:'とび蹴りあげ',p:[[0,'20'],[4,'22'],[12,'55']],T:33,yo:[[0,0],[4,60],[12,240],[20,220],[29,0]],nw:1,h:[HB(4,8,-90,280,150,950,22,'m',{...SOFT,up:13}),HB(13,19,-90,300,150,1000,46,'h',{up:19,kb:8})],fx(f,o,t,X,Y,F){if(at(t,4,12))sfx('swL',1,1.4);if(t==13)pop4('mb',o.x,GY-o.y-240,250,13,{f:F,r:-1.2*F})}},
 wl:{name:'壁けり三角とび',p:[[0,'11'],[4,'10'],[11,'41'],[16,'12'],[23,'20'],[27,'55']],T:42,v:[[1,7],[4,0]],h:[HB(5,8,0,280,150,400,20,'m',{hs:32,kb:0}),HB(16,19,0,300,150,400,22,'m',{hs:34,kb:0}),HB(27,32,-20,310,80,600,54,'h',{up:20,kb:6})],fx(f,o,t){if(at(t,4,15,26))sfx('swL',1,1.2)}},
 x:{name:'もういっぺん!',sp:1,p:[[0,'61'],[8,'12'],[14,'20'],[20,'22']],T:42,iv:[1,8],h:[HB(8,11,-120,340,0,900,24,'m',{hs:36,kb:0}),HB(21,27,-140,320,0,960,56,'h',{up:23,kb:6})],nw:1,fx(f,o,t){if(t<8)rushTo(f,o,170,.35);if(t>12&&t<20)rushTo(f,o,140,.3);if(at(t,8,20))sfx('swH',.9,1.4)}}});
 // for once he looks down on everybody
 S2T('Q',{T:142,arm:1,p:[[0,'73'],[8,'31'],[36,'20'],[42,'21'],[60,'64'],[76,'41'],[88,'52'],[108,'31']],fx(f,o,t,X,Y,F,q){f.vx=0;if(t<8&&!f.sc0){f.inv=44;f.sc0=f.sc||1;f.gz=f.ch=='Q'?2.35:1.75;sfx('grav',.8,1.7)}if(!f.sc0)return;
  if(t>=8&&t<34){const u=(t-8)/26;f.sc=f.sc0*(1+(f.gz-1)*cl(u*1.05+.10*Math.sin(u*22)*(1-u)));if(t%5==3){sfx('just',.5,.6+u*.5);shake(6)}if(t%3==0)puff(X,2,1.2)}if(t==34){f.sc=f.sc0*f.gz;UI.say('でっか!','just',55,f.side);sfx('quake',.6,1)}
  if(t==42){f.zx=cl(o.x-X,-900,900)/18;sfx('jump',1,.5);puff(X,9,1.6)}if(t>=42&&t<60){const u=(t-41)/18;f.vx=f.zx;f.vy=0;f.y=430*4*u*(1-u)}
  if(t==60){f.y=0;f.vy=0;quake2(X,1.6);if(s2ok(o)&&Math.abs(o.x-X)<420&&o.y<300&&o.y>-300){const g=s2gd(o);f.touch=g?1:2;hurt(f,o,{d:Math.round((g?45:85)*MK.Q),k:'h',hs:34,bs:34,kb:3,up:21,nj:1},o.x,GY-200,{sp:1,px:X,stop:12})}f.faceOp()}
  if(t==80)sfx('grav',.7,1.3);if(t>=80&&t<88)f.x=mix(X,wrapS(o.x-F*420),.12);if(t==88){f.vx=F*20;sfx('swH',1,.5);const d=(o.x-X)*F;if(s2ok(o)&&d>-160&&d<780&&o.y<900&&o.y>-300){const g=s2gd(o);f.touch=2;sfx('explode',1,.8);rgbF(q[0],.45);hurt(f,o,{d:Math.round((g?65:165)*MK.Q),k:'h',hs:30,bs:28,kb:38,up:17},o.x,GY-o.y-300,{sp:1,px:X,stop:18});impact(o.x,GY-o.y-280,6,q[0],.16)}}
  if(t>=112){f.sc=f.sc0*mix(f.gz,1,ss(112,134,t));if(t==112)sfx('poof',.9,.8);if(t%6==0)smoke(X+rnd(-90,90),GY-rnd(80,500),2,80,[.8,.82,.74],.35,3)}if(t==135){f.sc=f.sc0;f.sc0=0}}});
}
for(const c of'JQ')MV[c].su2=S2[c];
Object.assign(LNP,{J:{64:'20',46:'11'},Q:{73:'20',64:'20',52:'12',41:'11',21:'10'}});
Object.assign(CPY,{iwa:{y:430,vx:25,vy:3,life:80}});CPN.iwa='ヘディングシュート';SHOT.add('iwa');
// the stone he heads across the stage: it drops, bounces once or twice and rolls
hPj=(old=>(p,a,d,pal,Y)=>{if(p.kind!='iwa')return old(p,a,d,pal,Y);p.vy-=.62;if(p.y<74&&p.vy<0){p.y=74;p.vy*=-.62;sfx('land',.6,1.1,p.x);dust(p.x,3,.9);shards(p.x,GY-10,2,[.42,.37,.34],.7)}if(p.t%5==0)dust(p.x,1,.4);return{r:66,h:{d:Math.round((p.d||48)*(MK[a.ch]||1)),k:'m',hs:26,bs:15,kb:13}}})(hPj);
hHitPj=(old=>(p,a,d)=>{old(p,a,d);if(p.kind=='iwa'){shards(p.x,GY-p.y,10,[.44,.39,.35],1);sfx('quake',.4,1.6,p.x)}})(hHitPj);
hDraw=(old=>p=>{if(p.kind!='iwa')return old(p);const y=GY-p.y,s=sgn(p.vx)||1;cellQ(GLOW,p.x,GY+4,150,26,0,0,0,0,.6*cl(1-p.y/900,.2,1),0);cellQ(24+(p.n||0)%8,p.x,y,150,150,s*(p.t+AL)*.24,1.3,1.2,1.12,1,0)})(hDraw);
// ---- what each is good at: a harder skull when it lands, and whoever stands behind you
hMulJ=(a,d)=>{let m=1;if(a.ch=='J'&&a.st=='atk'&&/^J(71|72|22|63|64)$/.test(a.pose))m*=1+.25*AB.has(a,'J1');if(a.ch=='Q'&&d.st!='launch'&&sgn(a.x-d.x)==-d.face&&Math.abs(a.x-d.x)>12&&!a.cg){m*=1.25+.2*AB.has(a,'Q1');if(G.tick-(a.bhT??-99)>50)UI.say('うしろや!','just',42,a.side);a.bhT=G.tick}return m};
hStep=(old=>f=>{if(f.cg&&(f.st!='atk'||f.t<2))f.cg=0;if(f.sc0&&!(f.st=='atk'&&f.mv=='su2')){f.sc=f.sc0;f.sc0=0}old(f)})(hStep);
// ---- the last blow of the match
// the picture of somebody flying is not the same number for everybody
const flyK=d=>POS[d.ch]&&POS[d.ch].st.fly||'32';
hFin=(old=>(t,a,d,pal)=>{const F=G.fin,c=a.ch,s=a.face,mid=(a.x+d.x)/2;if(c!='J'&&c!='Q')return old(t,a,d,pal);F.cam=t<14?[mid,GY-300,1.35]:F.cam;
 const say=()=>{F.cam=[a.x,GY-(c=='Q'?300:400),1.2];a.fp='31';UI.talk(a,CH[c].line)},fall=(g=1.2)=>{d.vy-=g;d.y=Math.max(0,d.y+d.vy);if(d.y<=0){d.rot=0;d.st='down';sfx('land',1);dust(d.x,9);shake(10);return 1}};
 if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00';F.dn=0}if(!d.gone)d.pose=d.ch+(F.dn?'33':F.up?flyK(d):'32');
 if(c=='J'){if(t==14){UI.name('ヘディング三連発',a);a.fp='71';sfx('grav',.8,1.4)}if(t>14&&t<170)G.dark=mix(G.dark,.42,.07);
  // three times up, and the last one is a shot at goal
  const hit=(p,vy,z)=>{const y=F.up?d.y+60:470;a.fp=p;gon(d.x,GY-y,z);sfx('hitH',1);impact(d.x,GY-y,3,pal[0],.12);shake(18*z);d.st='launch';F.up=1;d.vy=vy;d.y=Math.max(d.y,420)};
  if(t==20)a.x=cl(d.x-s*120,-STG,STG);if(t==32)hit('22',27,1);if(t==33)F.on=1;
  if(F.on&&!F.dn&&t<122){a.x=mix(a.x,-s*300,.035);d.vy-=1.35;d.y+=d.vy;d.rot+=.16;d.x=mix(d.x,a.x+s*46,.12);F.cam=[a.x,GY-Math.max(330,d.y*.6),.95];if(d.y<=560&&d.vy<0&&(F.n||0)<2){F.n=(F.n||0)+1;hit('22',F.n==1?29:33,1+F.n*.15)}if(d.y>700)a.fp='20'}
  if(F.n==2&&!F.sh&&d.vy<0&&d.y<700)a.fp='71';if(F.n==2&&!F.sh&&d.vy<0&&d.y<470||!F.sh&&t==140){F.sh=t;a.fp='72';gon(d.x,GY-d.y,2.2);sfx('ko',1);sfx('explode',1,.9);impact(d.x,GY-d.y,8,pal[0],.2);rgbF(pal[0],.7);shake(50);F.vx=s*44;d.vy=9;F.on=0}
  if(F.sh&&!F.dn){d.x+=F.vx;d.rot+=s*.4;F.cam=[mix(a.x,d.x,.5),GY-380,.95];if(Math.abs(d.x)>STG-50&&F.vx*d.x>0){F.vx*=-.12;sfx('quake',1);shake(34);dust(d.x,12,1.6);shards(d.x,GY-d.y-100,18,[.42,.37,.34],1.4)}if(fall())F.dn=1}
  if(t>150)G.dark=mix(G.dark,.2,.07);if(t==212)say()}
 if(c=='Q'){if(t==14){UI.name('見おろす日',a);a.fp='73';sfx('grav',.8,1.6);F.k0=a.sc||1}if(t>14&&t<150)G.dark=mix(G.dark,.42,.07);
  if(t>22&&t<=62){const u=(t-22)/40;a.fp='31';a.sc=F.k0*(1+1.7*cl(u+.07*Math.sin(u*26)*(1-u)));a.x=mix(a.x,cl(d.x-s*400,-STG,STG),.08);if(t%8==0){sfx('just',.6,.6+u*.5);shake(7+u*8);dust(a.x,4,1.4)}F.cam=[mix(a.x,d.x,.4),GY-300-u*150,1.3-.48*u]}
  if(t==72){a.fp='42';sfx('swH',.8,.5)}if(t>72&&t<104)a.x=mix(a.x,cl(d.x-s*150,-STG,STG),.12);if(t==84)sfx('grav',1,.9);
  if(t==104){a.fp='00';sfx('ko',1);sfx('hitH',1);impact(d.x,GY-160,9,pal[0],.2);shake(54);rgbF(pal[0],.75);quake2(d.x,1.7);d.gone=1}
  if(t>104&&t<136)F.cam=[a.x,GY-420,.86];if(t==138)sfx('poof',1,.8);if(t>138&&t<=164){a.sc=F.k0*mix(2.7,1,ss(138,162,t));a.fp='00';a.x=mix(a.x,cl(d.x-s*330,-STG,STG),.12);if(t%4==0)smoke(a.x+rnd(-120,120),GY-rnd(80,700),2,100,[.8,.82,.74],.4,3);F.cam=[mid,GY-320,1.05]}
  if(t==146){d.gone=0;F.dn=1;d.st='down';d.rot=0;d.sq=.5}if(t>150)G.dark=mix(G.dark,.2,.07);if(t==165)a.sc=F.k0;if(t==205)say()}
 if(t==330)finishGame()})(hFin);
// nobody stands about at a slant: whatever tilt a blow or a thaw left behind goes away on the feet
hStep=(old=>f=>{old(f);if(f.rot&&!f.held&&(f.st=='idle'||f.st=='walk'||f.st=='guard'||f.st=='crouch')){f.rot=Math.atan2(Math.sin(f.rot),Math.cos(f.rot))*.72;if(Math.abs(f.rot)<.01)f.rot=0}})(hStep);
// a hold without a holder ends: the held one drops instead of hanging in the air
hStep=(old=>f=>{old(f);if(f.held&&f.st!='thrown')f.held=0;if(f.st!='thrown'||G.br&&f.held)f.nhl=0;else{const o=G.br&&f.hby||f.op;if(['atk','throw','rush'].includes(o.st)&&o.hp>0||G.fin||G.cine||G.pj.some(p=>p.own==o.side&&p.kind=='kball'&&p.cg)){f.nhl=0;return}if((f.nhl=(f.nhl||0)+1)>6){f.nhl=0;f.held=0;f.rot=0;f.y=Math.max(f.y,4);f.set('launch');f.vy=7;f.vx=0;f.t=30}}})(hStep);
