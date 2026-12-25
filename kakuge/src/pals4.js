// ---------- the cook (Z). blows with the meat hammer bring in ingredients, and he eats what he has got together. written in the format of moves.js
Object.assign(PAL,{cook:[[1,.95,.84],[.96,.56,.22],[.40,.10,.02]]});PAL.cook.cold=1;PAL.cook.puff=[.84,.79,.72];
Object.assign(CH,{Z:{name:'しげき',hero:1,hp:1130,walk:13.4,back:9.8,jump:25.5,dash:37,w:70,h:508,pal:'cook',line:'おかわり、あるで',sup:'特製ハンバーグ',sup2:'フルコース'}});
MASS.Z=1.14;MK.Z=1.3;BAL.Z=.91;
// the menu: name, picture, how wide in the game, when it is swallowed, health back, how much harder he hits and for how long
const DISH=[['おにぎり','zon',118,20,45,1,0],['ラーメン','zra',168,26,70,1.15,480],['ステーキ','zst',200,32,110,1.3,600]],
 // food held at the mouth: it comes down into the hands and gets smaller bite by bite
 dishAt=(f,i,t)=>{const q=DISH[i],[W,H]=FXD[q[1]],e=q[3];if(t<2||t>e)return;const u=cl((t-2)/7),b=t<9?1:[1,.82,.62][Math.min(2,Math.floor((t-9)/((e-9)/3)))],w=q[2]*b*(.6+.4*u),[x,y]=onPic(f,'Z30',.80,.255);fxp(q[1],x,y-150*(1-u)**2,w,w*H/W,0,cl(u*3))},
 gulp=(f,i,z=1)=>{const q=DISH[i],h=Math.round(q[4]*z*(1+.3*AB.has(f,'Z1')));f.hp=Math.min(f.max,f.hp+h);if(q[5]>1)f.eat={m:q[5],t:q[6]};sfx('just',.8,1+i*.16,f.x);for(let j=0;j<6+i*3;j++)P({x:f.x+rnd(-110,110),y:GY-f.y-rnd(120,480),vy:-rnd(2,5),l:26,s0:rnd(20,40),s1:4,k:STAR,pal:PAL.green})},
 // the big one. y = how far its underside is above the floor
 burger=(x,y,w,a=1)=>{const[W,H]=FXD.zhb;cellQ(GLOW,x,GY+6,w*1.15*cl(1.1-y/1800,.3,1),w*.17,0,0,0,0,.7*a*cl(1.1-y/1500,.2,1),0);fxp('zhb',x,GY-y-w*H/W*.47,w,w*H/W,0,a)},
 dropBurger=(x,w,fall,stay)=>fxl(fall+stay+12,(e,u)=>{const k=cl(e.t/fall),q=e.t-fall,b=q>0&&q<14?34*Math.sin(q/14*Math.PI):0;burger(x,(1-k*k)*1500+b,w,cl((fall+stay+12-e.t)/12))},{kp:1}); // what squashes them comes down in front of them
{const at=(t,...l)=>l.includes(t),puff=(x,n=5,p=1)=>dust(x,n,p),
 S=o=>{for(const k in o){const m=o[k];m.nu=1;if(m.h)for(const h of m.h){if(m.h.length>2&&h.d<=20)h.k='l';h.d=Math.round(h.d*MK.Z)}if(m.air)m.T=m.T||60;MV.Z[k]=m}},
 pound=(x,R=1)=>{sfx('quake',.8*R,1.1,x);sfx('hitH',.7,.7,x);shake(20*R);puff(x,Math.round(8*R),1.3);shards(x,GY-10,Math.round(9*R),[.42,.40,.42],1);G.crack={x,t:0};fx2(22,(e,u,hf)=>{const g=1-(1-u)**2.2,w=(240+520*g)*R;turnRing('ar',x,GY+2,w,w*.17,hf,.42*cl((1-u)*1.5)*cl(u*8),{t:e.t/90})})},
 land=(f,n,fn)=>{fn&&fn();f.set('land');f.stun=n;f.mv=f.m=null};
 MV.Z=mvs(1,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'42'],[8,'13']]},a3:{hm:1,p:[[0,'41'],[8,'12']]},fk:{hm:1,p:[[0,'20'],[8,'56']],h:[HB(9,14,0,340,-10,220,58,'h',{hs:26,bs:16,kb:9,up:13})]},up:{hm:1,p:[[0,'56'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{hm:1,p:[[0,'24'],[4,'64']]},hv:{hm:1,p:[[0,'71'],[5,'72']]},ch:{hm:1,p:[[0,'71']]}});
 const eatM=i=>({name:DISH[i][0],sp:1,nu:1,p:[[0,'30'],[DISH[i][3]+1,'73']],T:DISH[i][3]+15,nw:1,fx(f,o,t){f.vx=0;const e=DISH[i][3];if(t==3)sfx('swL',.6,1.6);if(at(t,9,Math.round(9+(e-9)/3),Math.round(9+(e-9)*2/3)))sfx('land',.5,1.9);if(t==e){f.ing=0;gulp(f,i);UI.say(DISH[i][0]+(i?'　攻撃アップ':''),i>1?'ctr':'just',50,f.side)}},dr(f,o,t){dishAt(f,i,t)}});
 MV.Z.e1=eatM(0);MV.Z.e2=eatM(1);MV.Z.e3=eatM(2);
 S({
 s1:{name:'おむすびころりん',sp:1,p:[[0,'20'],[11,'56'],[27,'00']],T:40,fx(f,o,t,X,Y,F){if(t==10)sfx('swH',1,1.2);if(t==12){for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'omu',{x:X+F*(210-i*90),y:62,vx:F*(23-i*3),s:F,life:80});sfx('guard',.5,.8,X);puff(X+F*190,4)}}},
 s2:{name:'おなかタックル',sp:1,p:[[0,'20'],[9,'63'],[30,'25']],T:49,h:[HB(10,24,0,290,40,470,82,'h',{up:14,kb:27})],fx(f,o,t,X,Y,F){if(t==9){sfx('dash',1,.8);puff(X,6,1.2)}if(t>9&&t<25){f.vx=F*(f.touch?5:29);if(t%4==0)puff(X,1,1)}if(f.touch&&!f.kn){f.kn=1;sfx('quake',.6,1.4);shake(12)}if(t==1)f.kn=0}},
 s3:{name:'かち上げハンマー',hm:1,sp:1,p:[[0,'56'],[7,'22'],[30,'24']],T:48,h:[HB(8,17,-70,300,120,920,78,'h',{up:28,kb:4})],nw:1,fx(f,o,t,X){if(t==6){f.vx=f.face*8;sfx('swH',1,.8);puff(X,5)}}},
 s5:{name:'ぶん回し',hm:1,sp:1,p:[[0,'41'],[8,'12'],[17,'75'],[22,'12'],[31,'41'],[36,'52']],T:58,nw:1,h:[HB(9,13,-60,370,120,520,24,'m',{hs:34,kb:0}),HB(23,27,-60,370,120,520,24,'m',{hs:36,kb:0}),HB(37,42,-40,370,80,540,50,'h',{up:16,kb:22})],fx(f,o,t,X,Y,F){if(at(t,8,22,36)){sfx('swH',.9,t==36?.8:1.05);f.vx=F*11;puff(X,2)}}},
 s4:{name:'肉たたき落とし',hm:1,sp:1,p:[[0,'71'],[9,'64']],T:99,h:[HB(10,60,-40,290,-70,380,70,'h',{up:12,kb:10})],fx(f,o,t,X){if(t<9){f.vx*=.8;f.vy=2.6}else{f.vx=f.face*10;f.vy=-35}if(t==9)sfx('swH',1,.7);if(t>9&&f.gr)land(f,22,()=>{pound(X+f.face*120,.9);blast(f,X+f.face*110,80,220,30,'h',{up:16,kb:9})})}},
 su:{sp:1,T:148,p:[[0,'73'],[6,'63'],[18,'71'],[26,'72'],[36,'71'],[46,'72'],[56,'71'],[66,'72'],[82,'73'],[122,'31']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=80;f.gt=0;f.hzx=null;sfx('grav',.8,1.2)}if(t<118)G.dark=Math.max(G.dark,.4);
   if(t==6)sfx('dash',1,.8);if(t>5&&t<18&&s2ok(o)){rushTo(f,o,235,.24);if(t%4==0)puff(X,1,1)}
   if(at(t,26,46,66)){const x=X+F*235;pound(x,.75+t*.006);if(s2ok(o)&&Math.abs(o.x-x)<260&&o.y<430&&o.y>-300){const g=s2gd(o);if(hurt(f,o,{d:Math.round((g?11:27)*MK.Z),k:'m',hs:40,bs:24,kb:0,up:0,nj:1},o.x,GY-o.y-330,{sp:1,px:X,stop:8})){f.touch=g?1:2;f.gt=g?0:1}}}
   if(t>26&&t<104&&f.gt&&s2ok(o)&&(o.st=='hurt'||o.st=='launch')){o.vx=0;if(o.st=='launch'){o.y=Math.max(o.y,40);o.vy=Math.max(o.vy,1)}else o.stun=Math.max(o.stun,4)}
   if(t==82){sfx('just',1,1.2);UI.say('お待ちどう!','just',50,f.side)}if(t==90){f.hzx=cl(o.x,-STG,STG);dropBurger(f.hzx,650,14,24)}
   if(t==104){const x=f.hzx;sfx('explode',1,.7,x);sfx('quake',1,.9,x);shake(48);rgbF(q[0],.4);puff(x-230,10,1.9);puff(x+230,10,1.9);G.crack={x,t:0};impact(x,GY-260,6,q[0],.16);if(s2ok(o)&&Math.abs(o.x-x)<330&&o.y<760&&o.y>-300){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?58:135)*MK.Z),k:'h',hs:32,bs:32,kb:13,up:29},o.x,GY-o.y-280,{sp:1,px:X,stop:18})}}}},
 bk:{name:'下がりハンマー',hm:1,p:[[0,'62'],[9,'12']],T:36,iv:[1,8],v:[[1,-20],[8,0],[11,12],[17,1]],h:[HB(12,17,0,370,180,520,56,'h',{up:12,kb:17})],sw:'swH',fx(f,o,t,X){if(t==1)puff(X,3)}},
 da:{name:'足もとハンマー',hm:1,p:[[0,'61'],[6,'56'],[24,'46']],T:34,v:[[1,26],[16,8],[21,0]],run:1,h:[HB(7,16,-20,350,-10,230,60,'h',{up:15,kb:9})],sw:'swH',fx(f,o,t,X){if(t>4&&t<18&&t%3==0)puff(X,1,.9)}},
 ef:{name:'下ごしらえ',hm:1,p:[[0,'11'],[5,'10'],[12,'41'],[17,'12'],[24,'71'],[29,'72']],T:46,v:[[3,11],[8,2],[14,10],[18,1],[25,11],[30,1]],h:[HB(6,9,0,320,200,500,20,'m',{hs:33,kb:0}),HB(17,20,0,360,160,500,22,'m',{hs:36,kb:0}),HB(30,35,0,350,0,560,54,'h',{up:15,kb:18})],fx(f,o,t,X,Y,F){if(at(t,5,16,28))sfx(t==5?'swL':'swH',.9,t==5?1.2:.9);if(t==31)pound(X+F*230,.5)}},
 af:{name:'空中おなか',air:1,p:[[0,'21'],[4,'63']],T:32,h:[HB(5,16,-20,280,-20,440,54,'h',{up:12,kb:16})],sw:'swH'},
 ad:{name:'まな板落とし',hm:1,air:1,dv:34,dt:8,dx:5,ls:15,p:[[0,'71'],[8,'64']],h:[HB(8,60,-60,270,-80,340,64,'h',{up:12,dn:1,gbn:1,kb:5})],fx(f,o,t){if(t==8)sfx('swH',1,.8)},ld(f){pound(f.x+f.face*110,.55)}},
 jg:{name:'フライ返し風',hm:1,p:[[0,'56'],[4,'22'],[12,'71'],[14,'22']],T:37,h:[HB(5,9,-60,310,120,930,24,'m',{...SOFT,up:13}),HB(14,20,-70,330,150,980,46,'h',{up:19,kb:7})],fx(f,o,t){if(at(t,4,13))sfx('swL',1,1.1)}},
 wl:{name:'仕込み三連',hm:1,p:[[0,'11'],[4,'10'],[11,'42'],[16,'13'],[23,'71'],[29,'72']],T:47,v:[[1,6],[4,0]],h:[HB(5,8,0,320,180,520,20,'m',{hs:32,kb:0}),HB(16,19,0,330,160,520,22,'m',{hs:36,kb:0}),HB(30,35,0,350,60,560,54,'h',{up:18,kb:8})],fx(f,o,t,X,Y,F){if(at(t,4,15,29))sfx('swH',.8,1.05);if(t==31)pound(X+F*220,.45)}},
 x:{name:'追いハンマー',hm:1,sp:1,p:[[0,'61'],[8,'12'],[14,'56'],[22,'22']],T:45,iv:[1,8],h:[HB(9,12,-100,420,0,900,22,'m',{hs:36,kb:0}),HB(23,29,-110,380,0,960,58,'h',{up:23,kb:8})],nw:1,fx(f,o,t){if(t<8||t>13&&t<21)rushTo(f,o,215,.3);if(at(t,9,22))sfx('swH',.9,1)}}});
 // the whole menu, one after the other, and then the belly
 S2T('Z',{T:138,p:[[0,'30'],[60,'73'],[74,'61'],[80,'63'],[106,'25'],[116,'31']],nw:1,fx(f,o,t,X,Y,F,q){if(t<80)f.vx=0;if(t==1){f.inv=98;f.gt=0;sfx('grav',.7,1.3)}if(t<100)G.dark=Math.max(G.dark,.35);
   if(at(t,8,12,16,28,33,38,50,54,58))sfx('land',.5,1.8);if(at(t,20,40,60)){const i=t/20-1;gulp(f,i,.36);shake(5+i*5);puff(X,3+i*2);UI.say(DISH[i][0],'just',22,f.side)}
   if(t==62){UI.say('満腹!!','ctr',46,f.side);sfx('quake',.8,1.2);rgbF(q[0],.35);shake(20);impact(X,GY-300,4,q[0],.1)}
   if(t==74)f.faceOp();if(t==80){sfx('dash',1,.7);sfx('explode',.6,1.3);puff(X,9,1.5)}
   if(t>=80&&t<104){f.vx=f.gt?F*3:F*46;if(!f.gt){if(t%2)puff(X-F*60,2,1.2);if(s2ok(o)&&(o.x-f.x)*F>-120&&Math.abs(o.x-f.x)<250&&o.y<450&&o.y>-300){f.gt=1;const g=s2gd(o);f.touch=2;f.vx=F*3;sfx('quake',1,.9);sfx('explode',.9,.9);shake(46);rgbF(q[0],.45);hurt(f,o,{d:Math.round((g?62:152)*MK.Z),k:'h',hs:32,bs:32,kb:44,up:19},o.x-F*60,GY-o.y-280,{sp:1,px:X,stop:20});impact(o.x-F*60,GY-o.y-280,7,q[0],.16)}}}
   if(t==104)f.vx=0},
  dr(f,o,t){if(t<60){const i=Math.floor(t/20),e=DISH[i][3];dishAt(f,i,(t%20)*e/19)}}});
 MV.Z.su2=S2.Z}
LNP.Z={24:'23',25:'20',34:'11',35:'31',41:'11',52:'12',71:'31',72:'20',73:'31',74:'10',75:'12',82:'00',83:'10'};
CPY.omu={y:62,vx:23,life:80};CPN.omu='おむすび';SHOT.add('omu');RFL.add('omu');
hPj=(old=>(p,a,d,pal,Y)=>{if(p.kind!='omu')return old(p,a,d,pal,Y);p.y=62+70*Math.abs(Math.sin(p.t*.17))*Math.exp(-p.t*.02);if(p.t%9==0)dust(p.x,1,.6);return{r:64,h:{d:Math.round(46*(MK[a.ch]||1)),k:'m',hs:26,bs:15,kb:11,up:d.gr?6:0}}})(hPj);
hHitPj=(old=>(p,a,d)=>{old(p,a,d);if(p.kind=='omu'){sfx('land',.8,1.3,p.x);if(a.ch=='Z')stock(a)}})(hHitPj);
hDraw=(old=>p=>{if(p.kind!='omu')return old(p);const s=sgn(p.vx)||1,u=p.t+AL,[W,H]=FXD.zon,w=136*cl(u/4);cellQ(GLOW,p.x,GY+4,150,26,0,0,0,0,.55,0);fxp('zon',p.x,GY-p.y,w,w*H/W,s*u*.2,1)})(hDraw);
// ---- the larder: three at most, one for each move that lands
const stock=f=>{if((f.ing||0)>=3)return;f.ing=(f.ing||0)+1;sfx('move',.9,1+f.ing*.2,f.x);if(f.ing==3)UI.say('材料そろった!','just',40,f.side)};
hAfter=(old=>(a,d,h,o)=>{old(a,d,h,o);if(a.ch=='Z'&&a.st=='atk'&&a.m&&a.m.hm&&!a.cg&&!/^su/.test(a.mv||'')&&a.igk!==a.mvId){a.igk=a.mvId;stock(a)}})(hAfter);
hMulJ=(old=>(a,d)=>old(a,d)*(a.eat?a.eat.m:1))(hMulJ);
hStep=(old=>f=>{old(f);if(f.eat){if(--f.eat.t<=0)f.eat=null;else if(G.tick%14==0)P({x:f.x+rnd(-90,90),y:GY-f.y-rnd(80,440),vy:-rnd(1,3),l:22,s0:rnd(14,28),s1:4,k:STAR,pal:PAL.gold})}})(hStep);
F.prototype.reset=(old=>function(){old.call(this);this.ing=0;this.eat=null;this.igk=undefined})(F.prototype.reset);
F.prototype.start=(old=>function(m,x){old.call(this,m,x);if(this.ch=='Z'&&m=='s1'&&this.ing>0)this.m=MV.Z['e'+this.ing]})(F.prototype.start);
// ---- the last blow of the match
hFin=(old=>(t,a,d,pal)=>{if(a.ch!='Z')return old(t,a,d,pal);const F=G.fin,s=a.face,mid=(a.x+d.x)/2;if(t<14)F.cam=[mid,GY-300,1.35];
 if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00';F.dn=0}if(!d.gone)d.pose=d.ch+(F.dn?'33':F.up?flyK(d):'32');if(t>14&&t<150)G.dark=mix(G.dark,.45,.07);if(t>150)G.dark=mix(G.dark,.2,.07);
 if(t==14){UI.name('仕上げの一品',a);a.fp='71';F.cam=[mid,GY-300,1.15]}if(t>14&&t<30)a.x=mix(a.x,d.x-s*245,.25);
 if(at3(t,34,58,82)){a.fp='72';sfx('quake',.9,1.1,d.x);sfx('hitH',.9,.8,d.x);shake(20);dust(d.x,8,1.4);G.crack={x:d.x,t:0};hitFx(d.x,GY-360,s,'h',pal);d.rot=.09*s}if(at3(t,48,72)){a.fp='71';d.rot=0}
 if(t==98){a.fp='73';d.rot=0;sfx('grav',1,1.2);F.cam=[mid,GY-420,.95]}if(t==102){F.x=d.x;dropBurger(d.x,760,14,56)}
 if(t==116){sfx('ko',1);sfx('hitH',1);sfx('explode',1,.7);impact(d.x,GY-260,9,pal[0],.2);rgbF(pal[0],.6);shake(54);dust(d.x-280,14,2);dust(d.x+280,14,2);G.crack={x:d.x,t:0};F.up=1;d.st='launch';d.y=300;d.vy=34;F.to=cl(F.x+s*(Math.abs(F.x+s*430)>STG-40?-430:430),-STG+40,STG-40)}
 if(t>116&&F.up&&!F.dn){d.rot+=.13;d.x=mix(d.x,F.to,.045);F.cam=[mix(a.x,F.x,.6),GY-Math.max(360,Math.min(760,d.y*.55)),.82];d.vy-=1.15;d.y=Math.max(0,d.y+d.vy);if(d.y<=0){d.rot=0;d.st='down';sfx('land',1);dust(d.x,9);shake(10);F.dn=1}}
 if(t==205){F.cam=[a.x,GY-370,1.2];a.fp='31';UI.talk(a,CH.Z.line)}if(t==330)finishGame()})(hFin);
