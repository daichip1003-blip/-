// ---------- the magician (F). throws cards, changes places with the one lying on the floor, and has a stick that gets longer. written in the format of moves.js
Object.assign(PAL,{show:[[1,.95,1],[.80,.36,.96],[.30,.05,.42]]});PAL.show.cold=1;PAL.show.puff=[.82,.76,.86];
Object.assign(CH,{F:{name:'Jake',hero:1,hp:990,walk:15.2,back:11.6,jump:28,dash:41,w:60,h:568,pal:'show',line:'Hello, everybody Jake here',sup:'大脱出の箱',sup2:'スターカード'}});
MASS.F=.97;MK.F=1.2;BAL.F=1.4;
const jkMark=f=>G.pj.find(p=>p.kind=='cdm'&&p.own==f.side&&!p.dead),
 jkDrop=(f,x,y)=>{const q=jkMark(f);if(q)q.dead=1;shoot(f,'cdm',{x:cl(x,-STG+30,STG-30),y:Math.max(30,y),vy:0,hits:0,life:330})},
 // a card seen while it turns over: its width goes to nothing and the other side comes up
 jkCard=(x,y,w,turn,r=0,a=1)=>{const c=Math.cos(turn),n=c>0?'fcb':'fcf',[W,H]=FXD[n];fxp(n,x,y,Math.max(.03,Math.abs(c))*w,w*H/W,r,a)},
 jkSmoke=(x,y,R=1)=>{smoke(x,y,Math.round(8*R),120*R,[.80,.70,.88],.5,7);sfx('poof',.8,1.1,x);sparks(x,y,0,Math.round(16*R),.8,PAL.show)},
 // doves come out of (x,y) and fly up and away
 jkDoves=(x,y,F,n=3,z=1)=>{for(let i=0;i<n;i++){const vx=F*(5+i*4.5)*(i%3==2?-.6:1),vy=15+((i*7)%4)*2.6,w=(150+((i*5)%3)*24)*z,s=vx>0?1:-1;fxl(40,(e,u)=>{const t=e.t-i*2.2;if(t<0)return;const[W,H]=FXD.fdv,g=cl(t/6),b=Math.sin(t*.75+i)*.10,h=w*H/W*(1+b*.9);cellQ(GLOW,x+vx*t,y-vy*t,w*1.1,w*1.1,0,...PAL.show[1],.16*g*cl((1-u)*3),1);fxp('fdv',x+vx*t,y-vy*t*(1-t*.004),w*s*(.45+.55*g),h*(.45+.55*g),-s*(.34+b),cl((1-u)*3.4))},{kp:i<3})}},
 jkBox=(n,x,w,a=1,r=0,dy=0)=>{const[W,H]=FXD[n],h=w*H/W;cellQ(GLOW,x,GY+6,w*1.12,w*.15,0,0,0,0,.7*a,0);fxp(n,x+Math.sin(r)*h*.5,GY+26-h/2-dy,w,h,r,a)};
{const at=(t,...l)=>l.includes(t),puff=(x,n=5,p=1)=>dust(x,n,p),
 S=o=>{for(const k in o){const m=o[k];m.nu=1;if(m.h)for(const h of m.h){if(m.h.length>2&&h.d<=20)h.k='l';h.d=Math.round(h.d*MK.F)}if(m.air)m.T=m.T||60;MV.F[k]=m}},
 land=(f,n,fn)=>{fn&&fn();f.set('land');f.stun=n;f.mv=f.m=null},
 stick=(f,L)=>{const[x,y]=onPic(f,'F56',.797,.702),F=f.face,a=-.047,T=SHT.fst;if(!T||L<4)return;const len=60+L,h=13,cx=Math.cos(a),sy=Math.sin(a),q=(l,w,u0,u1)=>quad(T.t,x+F*(l+w/2)*cx,y+(l+w/2)*sy,w*F,h,a*F,u0,0,u1,1,1,1,1,1,0);q(0,len-25,.02,.72);q(len-26,26,.745,1)};
 MV.F=mvs(1,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'71'],[8,'72']]},a3:{p:[[0,'41'],[8,'12']]},fk:{p:[[0,'20'],[8,'56']],h:[HB(9,14,0,330,-10,200,56,'h',{hs:26,bs:16,kb:9,up:13})]},up:{p:[[0,'20'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{p:[[0,'24'],[4,'64']]},hv:{p:[[0,'42'],[5,'13']]},ch:{p:[[0,'41']]}});
 S({
 s1:{name:'カード投げ',sp:1,p:[[0,'71'],[10,'72'],[27,'00']],T:38,fx(f,o,t,X,Y,F){if(t==2&&(f.crd||0)>1)UI.say('星のカード!','ctr',36,f.side);if(t!=11)return;const st=(f.crd||0)>1;f.crd=st?0:(f.crd||0)+1;sfx('swH',.9,st?.9:1.5,X);if(st)sfx('gold',.5,1.6,X);for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'card',{x:X+F*200,y:(st?400:430)+i*74,vx:F*(st?26:31),st:st?1:0,life:st?46:36})}},
 s2:{name:'のびるステッキ',sp:1,p:[[0,'20'],[10,'56'],[34,'20']],T:46,h:[HB(11,14,40,420,0,130,34,'m',{hs:30,kb:0}),HB(15,22,60,720,0,130,56,'h',{up:13,kb:10})],nw:1,fx(f,o,t,X,Y,F){if(t==10){sfx('swH',1,1.25,X);sfx('cut',.5,1.7,X)}if(t==24)sfx('swL',.8,1.5,X)},dr(f,o,t){const n=G.stop>0?t:t-1+AL;if(n>=10&&n<33)stick(f,430*(n<16?1-(1-cl((n-10)/6))**3:1-ss(23,32,n)))}},
 s3:{name:'ハトふんすい',sp:1,p:[[0,'20'],[7,'30'],[20,'74'],[36,'00']],T:47,h:[HB(8,18,-90,300,100,960,76,'h',{up:27,kb:5})],nw:1,fx(f,o,t,X,Y,F){if(t==7){sfx('just',.8,1.5,X);jkSmoke(X+F*95,GY-470,.8);jkDoves(X+F*95,GY-430,F,5)}}},
 // where the card lies he comes out; no card, and he only slips away backwards and leaves one behind
 s5:{name:'いれかわり',sp:1,iv:[3,20],p:[[0,'30'],[14,'41'],[21,'12'],[34,'00']],T:46,nw:1,h:[HB(21,26,-30,390,120,560,66,'h',{up:15,kb:17})],fx(f,o,t,X,Y,F){f.vx=0;if(t==1){f.jk=0;sfx('swL',.7,1.7,X)}
   if(t==8){jkSmoke(X,GY-300,1.2);f.alpha=.02}
   if(t==13){const q=jkMark(f),x0=f.x;if(q){let x=q.x;if(Math.abs(x-o.x)<175)x=o.x+(sgn(o.x-x0)||F)*(Math.abs(o.x)>STG-230&&sgn(o.x)==sgn(o.x-x0)?-190:190);f.x=wrapS(x);q.dead=1;f.jk=1}else{f.x=wrapS(x0-F*300);jkDrop(f,x0,280)}f.faceOp();jkSmoke(f.x,GY-300,1.2);sfx('dash',.8,1.6,f.x)}
   if(t>8&&t<14)f.alpha=.02;if(t==14)f.alpha=1;if(t==20)sfx('swH',1,1.1,f.x);if(t==20&&f.jk)f.vx=f.face*12}},
 s4:{name:'トランプの雨',sp:1,p:[[0,'21'],[8,'64'],[30,'24']],T:99,fx(f,o,t,X,Y,F){if(t<18){f.vx*=.8;f.vy=Math.max(f.vy,1.6)}if(at(t,9,12,15)){const i=(t-9)/3;sfx('swH',.8,1.4+i*.15,X);for(let k=0;k<=AB.has(f,'multi');k++)shoot(f,'card',{x:X+F*110,y:f.y+300,vx:F*(11+i*8+k*4),vy:-25+i*3,sm:1,life:90})}if(t>18&&f.gr)land(f,12,()=>puff(X,4))}},
 // the big box: they are inside it, he knocks on it, and out come doves - and they
 su:{sp:1,T:156,box:1,p:[[0,'74'],[14,'52'],[30,'30'],[44,'73'],[58,'52'],[66,'73'],[76,'52'],[84,'73'],[98,'52'],[110,'30'],[118,'74'],[142,'31']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t<124)G.dark=Math.max(G.dark,.42);
   if(t==1){f.inv=46;f.gt=0;f.hzx=o.x;sfx('grav',.8,1.3);fxl(156,()=>boxDraw(f,0),{back:true,kp:1});fxl(156,()=>boxDraw(f,1),{kp:1})}
   if(t<26)f.hzx=mix(f.hzx,cl(o.x+o.vx*3,-STG+60,STG-60),.4);if(t==14)sfx('swH',.8,.8,X);if(t>12&&t<30&&Math.abs(o.x-X)<460&&(o.x-X)*F>0)f.vx=-F*13;
   if(t==30){const x=f.hzx;sfx('just',1,1.4,X);jkSmoke(x-150,GY-200,1.3);jkSmoke(x+150,GY-300,1.3);sfx('quake',.7,1.2,x);shake(16);puff(x,9,1.6);
     if(s2ok(o)&&Math.abs(o.x-x)<230&&o.y<420&&o.y>-300){if(s2gd(o)){f.touch=1;hurt(f,o,{d:Math.round(88*MK.F),k:'h',hs:26,bs:30,kb:26},o.x,GY-330,{sp:1,px:X,stop:10})}else{f.touch=2;f.gt=1;s2take(f,o);f.inv=100}}}
   if(t==38){sfx('guard',1,.7,f.hzx);sfx('hitH',.6,1.2,f.hzx);shake(12);if(f.gt)UI.say('さあ、中の人は?','just',56,f.side)}
   if(at(t,48,68,86)){const x=f.hzx;sfx('hitH',.7,1.3,x);sfx('swH',.8,1.4,X);shake(12);flashAt(x-F*230,GY-330,110,PAL.show,8);if(f.gt)s2nib(f,o,Math.round(30*MK.F),1)}
   if(t==112){const x=f.hzx;sfx('just',1,1.6,X);sfx('explode',1,1,x);sfx('gold',.7,1.3,x);rgbF(q[0],.45);shake(34);impact(x,GY-330,6,q[0],.16);jkSmoke(x,GY-300,2);jkDoves(x,GY-330,F,8,1.15);puff(x,12,1.8);if(f.gt){o.rot=0;o.y=0;s2end(f,o,{d:Math.round(150*MK.F),kb:14,up:27});f.cg=0;f.gt=0}}
   if(t==142)jkSmoke(f.hzx,GY-300,1.4);
   if(f.gt&&f.cg){f.cg=1;o.held=2;o.vx=o.vy=0;o.x=f.hzx;o.y=0;o.rot=0;o.face=-F}}},
 bk:{name:'下がりステッキ',p:[[0,'62'],[9,'12']],T:36,iv:[1,8],v:[[1,-20],[8,0],[11,12],[17,1]],h:[HB(12,17,0,400,180,540,54,'h',{up:12,kb:17})],sw:'swH',fx(f,o,t,X){if(t==1)puff(X,3)}},
 da:{name:'足ばらい',p:[[0,'61'],[6,'56'],[24,'46']],T:34,v:[[1,27],[16,8],[21,0]],run:1,h:[HB(7,16,-20,360,-10,210,58,'h',{up:15,kb:9})],sw:'swH',fx(f,o,t,X){if(t>4&&t<18&&t%3==0)puff(X,1,.9)}},
 ef:{name:'指ならし三連',p:[[0,'71'],[5,'72'],[12,'41'],[17,'12'],[24,'30'],[30,'74']],T:46,v:[[3,11],[8,2],[14,10],[18,1]],h:[HB(6,9,0,330,200,520,20,'m',{hs:33,kb:0}),HB(17,20,0,380,180,540,22,'m',{hs:37,kb:0}),HB(31,36,-40,380,80,640,54,'h',{up:16,kb:18})],fx(f,o,t,X,Y,F){if(at(t,5,16))sfx(t==5?'swL':'swH',.9,1.2);if(t==30){sfx('just',.8,1.5,X);jkSmoke(X+F*230,GY-340,.8);jkDoves(X+F*200,GY-330,F,2)}}},
 af:{name:'空中キック',air:1,p:[[0,'21'],[4,'23']],T:32,h:[HB(5,16,-20,320,-20,360,54,'h',{up:12,kb:16})],sw:'swH'},
 ad:{name:'ステッキ落とし',air:1,dv:34,dt:8,dx:5,ls:15,p:[[0,'21'],[8,'64']],h:[HB(8,60,-60,250,-80,360,62,'h',{up:12,dn:1,gbn:1,kb:5})],fx(f,o,t){if(t==8)sfx('swH',1,1)},ld(f){puff(f.x+f.face*70,6,1.1);shake(9)}},
 jg:{name:'ばんざいハト',p:[[0,'20'],[4,'22'],[12,'71'],[14,'74']],T:37,h:[HB(5,9,-60,310,120,960,24,'m',{...SOFT,up:13}),HB(14,20,-90,330,150,980,46,'h',{up:19,kb:7})],fx(f,o,t,X,Y,F){if(t==4)sfx('swL',1,1.2);if(t==13){sfx('swH',.8,1.4);jkDoves(X+F*120,GY-420,F,2)}}},
 wl:{name:'かべぎわ三連',p:[[0,'11'],[4,'10'],[11,'42'],[16,'13'],[23,'41'],[29,'12']],T:47,v:[[1,6],[4,0]],h:[HB(5,8,0,330,180,520,20,'m',{hs:32,kb:0}),HB(16,19,0,350,160,520,22,'m',{hs:36,kb:0}),HB(30,35,0,390,120,560,54,'h',{up:18,kb:8})],fx(f,o,t){if(at(t,4,15,29))sfx('swH',.8,1.15)}},
 x:{name:'アンコール',sp:1,p:[[0,'61'],[8,'12'],[14,'30'],[23,'74']],T:45,iv:[1,8],h:[HB(9,12,-100,420,0,900,22,'m',{hs:36,kb:0}),HB(24,30,-120,400,0,960,58,'h',{up:23,kb:9})],nw:1,fx(f,o,t,X,Y,F){if(t<8||t>13&&t<22)rushTo(f,o,215,.3);if(t==9)sfx('swH',.9,1.1);if(t==23){sfx('just',.8,1.5);jkSmoke(o.x,GY-330,.9);jkDoves(o.x,GY-330,F,3)}}}});
 const boxDraw=(f,front)=>{if(f.st!='atk'||!f.m||!f.m.box)return;const t=G.stop>0?f.t:f.t-1+AL,x=f.hzx;if(t<30||t>=146)return;const a=1-ss(140,146,t),shut=t>=36&&t<112,g=Math.min(1,.55+.45*cl((t-30)/5));let r=0;for(const h of[48,68,86])if(t>=h&&t<h+12)r=.055*Math.sin((t-h)*1.3)*(1-(t-h)/12)*(h==68?-1:1);if(t>98&&t<112)r=.02*Math.sin(t*2.6);
   if(!shut&&!front)jkBox('fbo',x,790*g,a);if(shut&&front){jkBox('fbx',x,590,1,r,0);if(t>98)cellQ(GLOW,x,GY-390,560,860,0,...PAL.show[1],.42*ss(98,112,t),1)}};
 // five big cards slap onto them from both sides, then the biggest one comes down, turns over, and it is the star
 S2T('F',{T:148,p:[[0,'71'],[12,'72'],[22,'71'],[28,'72'],[36,'71'],[42,'72'],[52,'52'],[84,'73'],[100,'30'],[118,'74'],[136,'31']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t<120)G.dark=Math.max(G.dark,.48);
   if(t==1){f.inv=60;f.gt=0;f.hzx=o.x;sfx('grav',.8,1.6)}if(t<72)f.hzx=mix(f.hzx,cl(o.x,-STG+40,STG-40),t<10?.3:f.gt?.3:.10);const near=()=>s2ok(o)&&Math.abs(o.x-f.hzx)<215&&o.y<760;
   if(at(t,14,22,30,38,46)){const i=(t-14)/8,s=i%2?-1:1,r1=(-.5+i*.25),dx=(i-2)*62,y1=GY-300-(2-Math.abs(i-2))*42;sfx('swH',.8,1.3+i*.08,X);fxl(66-i*8,(e,u)=>{const k=cl(e.t/6),m=k*k,x=f.hzx+dx+s*(1-m)*1000,off=ss(.86,1,u);jkCard(x,y1-(1-m)*160+off*off*500,176,(1-k)*9.4,r1+(1-k)*s*2+off*s*1.5,1-off)},{kp:1})}
   if(at(t,20,28,36,44,52)){const i=(t-20)/8;sfx('cut',.7,1.4+i*.1,f.hzx);sfx('hitM',.6,1.2,f.hzx);shake(8+i*2);if(near()){const g=s2gd(o);if(hurt(f,o,{d:Math.round((g?10:22)*MK.F),k:'m',hs:38,bs:24,kb:0,up:o.gr?0:7,nj:1},o.x,GY-o.y-300,{sp:1,px:X,stop:5})){f.touch=g?1:2;f.gt=g?0:1}}}
   if(t>20&&t<116&&f.gt&&s2ok(o)&&(o.st=='hurt'||o.st=='launch')){o.vx=0;if(o.st=='launch'){o.y=Math.max(o.y,60);o.vy=Math.max(o.vy,1)}else o.stun=Math.max(o.stun,4)}
   if(t==72){const x=f.hzx;sfx('swH',1,.6,X);fxl(110,()=>{if(f.st!='atk'||f.mv!='su2'||f.t<72)return;const T=(G.stop>0?f.t:f.t-1+AL)-72,k=cl(T/11),y=GY-370-(1-k*k)*1500+(T>11&&T<23?-16*Math.sin((T-11)/12*3.14):0),turn=Math.PI*ss(24,36,T),a=1-ss(45,54,T);cellQ(GLOW,x,GY+6,560*k,90*k,0,0,0,0,.65*a,0);if(T>30)cellQ(GLOW,x,y,900,1100,0,...PAL.gold[1],.45*ss(30,44,T)*a,1);jkCard(x,y,500*(1+.07*ss(40,44,T)+.25*ss(45,54,T)),turn,0,a)},{kp:1})}
   if(t==83){const x=f.hzx;sfx('quake',1,1,x);sfx('hitH',.9,.9,x);shake(26);puff(x-180,8,1.5);puff(x+180,8,1.5);G.crack={x,t:0};if(near()&&f.gt)s2nib(f,o,Math.round(24*MK.F),1)}
   if(t==98)sfx('swL',1,1.2,f.hzx);if(t==108){sfx('gold',1,1.3,f.hzx);UI.say('スター!','ctr',44,f.side)}
   if(t==117){const x=f.hzx;sfx('explode',1,1,x);sfx('quake',.9,1.2,x);rgbF(PAL.gold[0],.5);shake(42);impact(x,GY-320,7,PAL.gold[0],.18);scorch(x,260,PAL.gold,150);puff(x,12,1.8);jkDoves(x,GY-360,F,6);for(let i=0;i<14;i++)P({x:x+rnd(-160,160),y:GY-rnd(120,620),vx:rnd(-14,14),vy:-rnd(2,13),l:34,s0:rnd(30,64),s1:4,k:STAR,pal:PAL.gold});if(near()){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?64:142)*MK.F),k:'h',hs:32,bs:32,kb:17,up:27},o.x,GY-o.y-300,{sp:1,px:X,stop:18})}}}});
 MV.F.su2=S2.F}
LNP.F={24:'23',25:'20',34:'11',35:'31',41:'11',52:'12',71:'31',72:'20',73:'31',74:'10',75:'12',82:'00',83:'10'};
CPY.card={y:430,vx:31,life:36};CPN.card='カード';SHOT.add('card');RFL.add('card');
hPj=(old=>(p,a,d,pal,Y)=>{if(p.kind=='cdm'){if(p.y>30){p.vy-=.9;if(p.y+p.vy<=30){p.y=30;p.vy=0;sfx('land',.4,2,p.x)}}return}
 if(p.kind!='card')return old(p,a,d,pal,Y);if(p.t%4==0)P({x:p.x-sgn(p.vx)*40,y:Y+rnd(-20,20),l:16,s0:rnd(14,26),s1:2,k:STAR,pal:p.st?PAL.gold:PAL.show});
 if(!p.dead&&(p.y<44&&p.vy<0||p.t>=(p.life||90)-1)&&a.ch=='F'){p.dead=1;if(!p.st)jkDrop(a,p.x,p.y);return}
 const k=(MK[a.ch]||1)*(a.ch=='F'?1+.3*AB.has(a,'F1'):1);return p.st?{r:92,h:{d:Math.round(84*k),k:'h',hs:28,bs:22,kb:16,up:17}}:{r:58,h:{d:Math.round((p.sm?27:44)*k),k:'m',hs:26,bs:15,kb:p.sm?4:11,up:d.gr?0:7}}})(hPj);
hHitPj=(old=>(p,a,d)=>{old(p,a,d);if(p.kind!='card')return;if(p.st){sfx('explode',.8,1.2,p.x);sfx('gold',.5,1.5,p.x);impact(p.x,GY-p.y,4,PAL.gold[0],.12);for(let i=0;i<9;i++)P({x:p.x,y:GY-p.y,vx:rnd(-11,11),vy:-rnd(-4,12),l:28,s0:rnd(26,52),s1:4,k:STAR,pal:PAL.gold})}else{sfx('cut',.6,1.6,p.x);if(a.ch=='F'&&(!p.sm||!jkMark(a)))jkDrop(a,d.x-sgn(p.vx)*(d.c.w+50),p.y)}})(hHitPj);
hDraw=(old=>p=>{if(p.kind=='cdm'){const u=p.t+AL,a=cl(((p.life||330)-u)/20),on=p.y<=31;if(on){cellQ(GLOW,p.x,GY+4,230,44,0,...PAL.show[1],(.42+.14*Math.sin(u*.14))*a,1);jkCard(p.x,GY-62+Math.sin(u*.08)*6,74,0,.12,a)}else jkCard(p.x,GY-p.y-40,74,u*.35,u*.1,a);return}
 if(p.kind!='card')return old(p);const s=sgn(p.vx)||1,u=p.t+AL,y=GY-p.y;cellQ(GLOW,p.x,GY+4,150,26,0,0,0,0,.45*cl(1-p.y/1100,.2,1),0);if(p.st){cellQ(GLOW,p.x,y,330,330,0,...PAL.gold[1],.55,1);jkCard(p.x,y,150,Math.PI,s*u*.30)}else jkCard(p.x,y,p.sm?84:100,0,s*(p.sm?u*.42:u*.55))})(hDraw);
F.prototype.reset=(old=>function(){old.call(this);this.crd=0;this.jk=0})(F.prototype.reset);
// ---- the last blow of the match: they go into the box and fall out of the sky
hFin=(old=>(t,a,d,pal)=>{if(a.ch!='F')return old(t,a,d,pal);const F=G.fin,s=a.face,mid=(a.x+d.x)/2;if(t<14)F.cam=[mid,GY-300,1.35];
 if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00';F.dn=0}if(!d.gone)d.pose=d.ch+(F.dn?'33':F.up?flyK(d):'32');if(t>14&&t<150)G.dark=mix(G.dark,.45,.07);if(t>150)G.dark=mix(G.dark,.2,.07);
 if(t==14){UI.name('消えるマジック',a);a.fp='74';F.cam=[mid,GY-330,1.1]}if(t>14&&t<34)a.x=mix(a.x,d.x-s*430,.2);
 if(t==36){a.fp='30';F.x=d.x;sfx('just',1,1.4);jkSmoke(d.x-150,GY-200,1.3);jkSmoke(d.x+150,GY-300,1.3);sfx('quake',.7,1.2,d.x);shake(16);dust(d.x,9,1.6);const x=d.x;fxl(118,(e,u)=>{const q=e.t,o=q>=70;let r=0;for(const h of[18,40])if(q>=h&&q<h+12)r=.06*Math.sin((q-h)*1.3)*(1-(q-h)/12);if(o)jkBox('fbo',x,790,cl((1-u)*5));else jkBox('fbx',x,590*Math.min(1,.55+q*.1),1,r)},{kp:1})}
 if(t==40)sfx('guard',1,.7,d.x);if(at3(t,50,72)){a.fp='73';sfx('hitH',.9,1.2,F.x);shake(14);flashAt(F.x-s*230,GY-330,110,PAL.show,8)}if(at3(t,64,86))a.fp='52';
 if(t==104){a.fp='30';sfx('just',1,1.6)}if(t==106){sfx('gold',.8,1.3);jkDoves(F.x,GY-330,s,8,1.15);jkSmoke(F.x,GY-300,1.6);d.y=1700;d.vy=0;d.st='launch';F.up=1;F.to=cl(F.x+s*60,-STG+40,STG-40);d.x=F.to;UI.say('いない!?','just',50,a.side)}
 if(t==126)a.fp='74';if(F.up&&!F.dn&&t>=140){d.rot+=.10;d.vy-=1.6;d.y=Math.max(0,d.y+d.vy);if(d.y<=0){d.rot=0;d.st='down';sfx('ko',1);sfx('explode',1,.8);impact(d.x,GY-120,8,pal[0],.2);rgbF(pal[0],.5);shake(48);dust(d.x-200,12,2);dust(d.x+200,12,2);G.crack={x:d.x,t:0};F.dn=1}}else if(F.up&&!F.dn)d.y=1700;
 if(t==205){F.cam=[a.x,GY-370,1.2];a.fp='31';UI.talk(a,CH.F.line)}if(t==330)finishGame()})(hFin);
