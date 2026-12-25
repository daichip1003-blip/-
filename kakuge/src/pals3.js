// ---------- the glove (L), the piano (V), the compass (X) and the rod (W). written in the format of moves.js
const SQ3={};
Object.assign(PAL,{glove:[[.86,.97,1],[.30,.70,.95],[.05,.22,.42]],note:[[1,.97,.86],[.90,.74,.36],[.34,.22,.05]],calc:[[1,.96,.72],[.95,.76,.14],[.36,.24,.02]],sea:[[.90,1,1],[.26,.74,.72],[.02,.26,.30]]});
for(const[k,c]of[['glove',[.74,.80,.86]],['note',[.82,.80,.72]],['calc',[.82,.80,.70]],['sea',[.76,.84,.84]]]){PAL[k].cold=1;PAL[k].puff=c}
Object.assign(CH,{
L:{name:'りょうすけ',hero:1,hp:1050,walk:14.6,back:11,jump:27,dash:40,w:62,h:565,pal:'glove',line:'計算どおりや',sup:'巨大アーム起動',sup2:'全方位レーザー'},
V:{name:'たなしゅん',hero:1,hp:980,walk:15.4,back:11.6,jump:28,dash:41,w:60,h:575,pal:'note',line:'そういうことですねー',sup:'超絶技巧',sup2:'ジャジャジャジャーン'},
X:{name:'あきまさ',hero:1,hp:1040,walk:14.4,back:10.8,jump:27,dash:40,w:62,h:562,pal:'calc',line:'机の隙間は心の隙間',sup:'大円陣',sup2:'証明終了'},
W:{name:'たかし',hero:1,hp:1090,walk:14,back:10.4,jump:26,dash:39,w:66,h:562,pal:'sea',line:'Would you go up?',sup:'一本釣り',sup2:'大漁祭り'}});
Object.assign(MASS,{L:1,V:.92,X:1,W:1.08});Object.assign(MK,{L:1.24,V:1.3,X:1.3,W:1.3});Object.assign(BAL,{L:1.29,V:1.52,X:1.43,W:1.28});
// what たかし may pull out: picture, length in the game, weight of the blow, out of a hundred
const FSH=[['長靴','wbt',215,.5,10],['イワシ','wiw',290,1,33],['タイ','wta',285,1.5,27],['カツオ','wka',340,2,17],['マグロ','wmg',420,3,8],['サメ','wsh',520,5,5]],
 fshPick=()=>{let r=grnd(0,100);for(let i=0;i<6;i++)if((r-=FSH[i][4])<0)return i;return 1},
 // a point of a picture (0..1 from its top left) in the game
 onPic=(f,k,u,v)=>{const m=META[k];return[f.x+f.face*(u*m.w-m.ax),GY-f.y-(1-v)*m.h]},
 // a line of light from a to b
 ray=(x0,y0,x1,y1,w,c,a=1,add=0)=>cellQ(WHITE,(x0+x1)/2,(y0+y1)/2,Math.hypot(x1-x0,y1-y0)+w*.5,w,Math.atan2(y1-y0,x1-x0),...c,a,add),
 // a circle on the ground, drawn as far as g (0..1), as a compass draws it
 floorRing=(x,R,g,a,c=PAL.calc,w=7)=>{const n=44,m=Math.floor(n*g),k=.17;for(let i=0;i<m;i++){const p=i/n*TAU-Math.PI/2,q=(i+1)/n*TAU-Math.PI/2;const x0=x+Math.cos(p)*R,y0=GY+4+Math.sin(p)*R*k,x1=x+Math.cos(q)*R,y1=GY+4+Math.sin(q)*R*k;ray(x0,y0,x1,y1,w*(1+.35*Math.sin(p)),[.10,.09,.05],.45*a);ray(x0,y0-2,x1,y1-2,w*.55*(1+.35*Math.sin(p)),c[0],a)}},
 // flat rings of sound running out over the ground
 hum=(x,w=700,l=26,a=.9)=>fxl(l,(e,u)=>{const g=1-(1-u)**2.2,W=w*(.35+.65*g);fxp('vrg',x,GY+4,W,W*.24,0,.55*a*cl(e.t/3)*cl((1-u)*1.6))},{back:true}),
 // the push of the glove: a hard ring of air seen from the side
 puffRing=(x,y,F,w,l=16)=>fxl(l,(e,u)=>{const g=1-(1-u)**2,z=w*(.5+.7*g);cellQ(RING,x+F*g*90,y,z*.42,z,0,...PAL.glove[1],.55*(1-u),1);cellQ(RING,x+F*g*90,y,z*.36,z*.9,0,1,1,1,.7*(1-u),0)});
{const S=(c,o)=>{for(const k in o){const m=o[k];m.nu=1;if(m.h)for(const h of m.h){if(m.h.length>2&&h.d<=20)h.k='l';h.d=Math.round(h.d*MK[c])}if(m.air)m.T=m.T||60;MV[c][k]=m}},at=(t,...l)=>l.includes(t),puff=(x,n=5,p=1)=>dust(x,n,p),
 slam=(x,R=1,q=PAL.iron)=>{sfx('quake',.8,1,x);sfx('explode',.5,.9,x);shake(22*R);puff(x,Math.round(9*R),1.4);shards(x,GY-10,12,[.42,.40,.42],1);G.crack={x,t:0};scorch(x,180*R,q,140);fx2(24,(e,u,hf)=>{const g=1-(1-u)**2.2,w=(260+640*g)*R;turnRing('ar',x,GY+2,w,w*.17,hf,.45*cl((1-u)*1.5)*cl(u*8),{t:e.t/90})})},
 land=(f,n,fn)=>{fn&&fn();f.set('land');f.stun=n;f.mv=f.m=null},
 // ==== りょうすけ: the left hand reads them, the right hand settles it
 clink=(x,y,z=1)=>{sfx('explode',.6*z,1.3,x);sfx('hitH',.9,.8,x);flashAt(x,y,110*z,PAL.glove,9);shards(x,y,6,[.62,.68,.74],.9)};
 MV.L=mvs(1,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'42'],[8,'13']]},a3:{gl:1,p:[[0,'41'],[8,'12']]},fk:{p:[[0,'20'],[8,'56']],h:[HB(9,14,0,330,-10,220,58,'h',{hs:26,bs:16,kb:9,up:13})]},up:{gl:1,p:[[0,'72'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{gl:1,p:[[0,'21'],[4,'64']]},hv:{gl:1,p:[[0,'73'],[5,'52']]},ch:{p:[[0,'73']]}});
 S('L',{
 s1:{name:'空気砲',sp:1,p:[[0,'71'],[7,'30'],[27,'00']],T:41,fx(f,o,t,X,Y,F){if(t==3)sfx('just',.4,1.6);if(t==12){for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'lsh',{x:X+F*(230-i*50),y:430-i*80,vx:F*(27-i*3),s:F,life:62});sfx('swH',1,1.4,X);sfx('explode',.35,1.8,X);puffRing(X+F*250,GY-430,F,150);f.vx=-F*5}}},
 s2:{name:'ロケットナックル',gl:1,sp:1,p:[[0,'73'],[13,'52'],[32,'46']],T:52,h:[HB(14,25,40,370,200,560,84,'h',{up:13,kb:26})],fx(f,o,t,X,Y,F){if(t==2)sfx('grav',.6,1.6);if(t<12&&t%3==0)P({x:X-F*rnd(40,150),y:GY-rnd(240,420),vx:F*rnd(3,8),l:12,s0:26,s1:4,k:GLOW,pal:PAL.glove,a:.6});if(t==12){sfx('dash',1,.8);sfx('explode',.5,1.5)}if(t>12&&t<26){f.vx=F*(f.touch?4:28);if(t%2)smoke(X-F*110,GY-430,1,60,[.86,.88,.92],.4,3);if(t%4==0)puff(X,1,.9)}if(t==14||f.touch&&!f.kn){f.kn=1;puffRing(X+F*330,GY-430,F,260)}if(t==1)f.kn=0}},
 s3:{name:'ジェットアッパー',gl:1,sp:1,p:[[0,'72'],[6,'22'],[30,'24']],T:48,h:[HB(7,16,-90,260,140,900,78,'h',{up:28,kb:4})],yo:[[0,0],[6,0],[14,230],[24,210],[34,0]],fx(f,o,t,X,Y,F){if(t==5){f.vx=F*9;sfx('swH',1,.9);sfx('explode',.5,1.5);puff(X,5)}if(t>5&&t<18&&t%2)smoke(X+F*110,GY-420-(t-6)*16,1,54,[.86,.88,.92],.4,2);if(t==34)puff(X,3)}},
 s5:{name:'計算中',sp:1,p:[[0,'71']],T:34,fx(f,o,t,X,Y,F){if(t==2)sfx('move',.8,1.4);if(at(t,8,14,20)){f.cal=Math.min(3,(f.cal||0)+1);sfx('just',.5,.9+t*.03);flashAt(X+F*70,GY-540,54,PAL.glove,10)}if(t==20)UI.say('計算完了!','just',45,f.side)}},
 s4:{name:'メテオナックル',gl:1,sp:1,p:[[0,'21'],[8,'64']],T:99,h:[HB(9,60,-60,250,-70,360,70,'h',{up:12,kb:12})],fx(f,o,t,X){if(t<8){f.vx*=.8;f.vy=2.4}else{f.vx=f.face*11;f.vy=-33;if(t%2)smoke(X,GY-f.y-520,1,56,[.86,.88,.92],.4,2)}if(t==8)sfx('explode',.6,1.4);if(t>8&&f.gr)land(f,21,()=>{slam(X+f.face*70,.8,PAL.glove);blast(f,X+f.face*60,80,210,30,'h',{up:16,kb:9})})}},
 bk:{name:'下がり空気砲',p:[[0,'62'],[9,'30']],T:33,iv:[1,8],v:[[1,-20],[8,0]],fx(f,o,t,X,Y,F){if(t==1)puff(X,3);if(t==10){shoot(f,'lsh',{x:X+F*220,y:430,vx:F*23,d:32,s:F,life:40});sfx('swL',1,1.5,X)}}},
 da:{name:'もぐりこみ足ばらい',p:[[0,'61'],[5,'56'],[24,'46']],T:33,v:[[1,27],[16,8],[21,0]],run:1,h:[HB(6,16,-20,340,-10,220,60,'h',{up:15,kb:9})],sw:'swH',fx(f,o,t,X){if(t>4&&t<18&&t%3==0)puff(X,1,.9)}},
 ef:{name:'左、左、右',gl:1,p:[[0,'11'],[5,'10'],[12,'42'],[17,'13'],[23,'41'],[28,'12']],T:44,v:[[3,11],[8,2],[14,11],[18,1],[25,13],[30,1]],h:[HB(6,9,0,320,220,540,20,'m',{hs:32,kb:0}),HB(17,20,0,320,180,540,22,'m',{hs:34,kb:0}),HB(29,34,0,330,200,560,54,'h',{up:14,kb:21})],fx(f,o,t){if(at(t,5,16,28))sfx(t==28?'swH':'swL',.9,t==28?.9:1.2);if(t==29&&f.touch)clink(o.x-f.face*40,GY-420)}},
 af:{name:'空中まわしげり',air:1,p:[[0,'21'],[4,'23']],T:32,h:[HB(5,16,-20,300,-20,360,54,'h',{up:12,kb:15})],sw:'swH'},
 ad:{name:'鉄こぶし落とし',gl:1,air:1,dv:34,dt:8,dx:5,ls:15,p:[[0,'21'],[8,'64']],h:[HB(8,60,-60,240,-80,340,64,'h',{up:12,dn:1,gbn:1,kb:5})],fx(f,o,t){if(t==8)sfx('swH',1,.8)},ld(f){slam(f.x+f.face*60,.55,PAL.glove)}},
 jg:{name:'打ち上げ計算',gl:1,p:[[0,'20'],[4,'42'],[11,'72'],[15,'22']],T:36,yo:[[0,0],[11,40],[19,160],[27,0]],h:[HB(4,8,-80,300,140,950,24,'m',{...SOFT,up:13}),HB(16,21,-90,320,150,1000,48,'h',{up:19,kb:8})],fx(f,o,t){if(at(t,4,15))sfx('swH',.8,1.1);if(t==17&&f.touch)clink(o.x,GY-o.y-280,.9)}},
 wl:{name:'壁ぎわ解体',gl:1,p:[[0,'11'],[4,'10'],[11,'41'],[16,'12'],[24,'73'],[30,'52']],T:48,v:[[1,6],[4,0]],h:[HB(5,8,0,330,180,560,20,'m',{hs:32,kb:0}),HB(17,20,0,340,180,560,24,'m',{hs:36,kb:0}),HB(31,36,0,370,160,600,56,'h',{up:18,kb:8})],fx(f,o,t){if(at(t,4,16,30))sfx('swH',.9,1.3-t*.015);if(at(t,17,31)&&f.touch)clink(o.x-f.face*46,GY-410,t==31?1.3:.8)}},
 x:{name:'検算',gl:1,sp:1,p:[[0,'61'],[8,'10'],[14,'73'],[23,'52']],T:44,iv:[1,8],h:[HB(9,12,-100,420,0,900,22,'m',{hs:36,kb:0}),HB(24,30,-100,460,0,900,60,'h',{up:18,kb:24})],nw:1,fx(f,o,t){if(t<8||t>13&&t<22)rushTo(f,o,235,.3);if(at(t,9,24))clink(o.x-f.face*40,GY-o.y-370,t==24?1.4:.8)}}});
 // ==== たなしゅん: every fourth blow in a row is a chord
 MV.V=mvs(1,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'41'],[6,'12']]},a3:{p:[[0,'71'],[9,'72']],h:[HB(9,14,0,330,180,560,68,'h',{hs:26,bs:17,kb:17,up:13})]},fk:{p:[[0,'42'],[8,'13']]},up:{p:[[0,'20'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{p:[[0,'21'],[4,'64']]},hv:{p:[[0,'71'],[5,'72']]},ch:{p:[[0,'71']]}});
 const tone=[1,1.122,1.26,1.335,1.498,1.682,1.888,2],ton=(i,v=.7,x=0)=>sfx('just',v,.62*tone[i%8]*(i>7?1.5:1),x);
 S('V',{
 s1:{name:'音符',sp:1,p:[[0,'41'],[10,'30'],[27,'00']],T:41,fx(f,o,t,X,Y,F){if(t==12){for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'note',{x:X+F*(200-i*40),y:410+i*70,vx:F*(22-i*3),n:f.mvId+i,life:95});ton(f.mvId%8,.9,X);sfx('swL',.7,1.4,X)}}},
 s2:{name:'音の波',sp:1,p:[[0,'71'],[11,'72'],[30,'46']],T:48,h:[HB(12,16,0,310,140,560,34,'m',{hs:30,kb:6})],fx(f,o,t,X,Y,F){if(t==9){f.vx=F*16;ton(2,.6,X)}if(t==13){shoot(f,'onpa',{x:X+F*210,y:350,vx:F*24,s:F,life:24,hits:2});ton(0,1,X);ton(4,.8,X);sfx('swH',.8,1.2,X);shake(8)}}},
 s3:{name:'フォルテ',sp:1,p:[[0,'20'],[6,'22'],[30,'00']],T:47,nw:1,h:[HB(7,11,-120,280,100,860,34,'m',{up:22,kb:3,nj:1}),HB(15,20,-130,290,160,960,46,'h',{up:23,kb:5})],fx(f,o,t,X,Y,F){if(t==6){ton(0,.9,X);ton(7,.7,X);sfx('swH',.8,1.2);hum(X+F*80,560);const x=X+F*105;fxl(28,(e,u)=>{const g=e.t<7?.4+.68*Math.sin(e.t/7*1.57):1.08-.08*cl((e.t-7)/5),h=620*g;fxp('vgc',x,GY+20-h/2-e.t*4,h*.556,h,.05*Math.sin(e.t*.5),.85*cl((1-u)*3))},{back:true})}if(t==14)ton(9,.8,X)}},
 s5:{name:'スピンターン',sp:1,p:[[0,'20'],[5,'63'],[31,'00']],T:46,tw:[[4,0],[29,2]],nw:1,h:[HB(7,10,-260,280,80,560,24,'m',{hs:30,kb:0}),HB(15,18,-260,280,80,560,24,'m',{hs:30,kb:0}),HB(24,29,-270,300,60,600,42,'h',{up:16,kb:14})],fx(f,o,t,X,Y,F){if(t==5){f.inv=Math.max(f.inv,9);sfx('swH',.9,1.3)}if(at(t,6,14,23)){ton([0,2,4][(t-6)/8|0],.8,X);f.vx=F*12;pop4('vst',X,GY-300,470,15,{f:t==14?-1:1,r:t==14?.18:-.12,s0:.6,back:1})}}},
 s4:{name:'急降下トリル',sp:1,p:[[0,'71'],[8,'64'],[28,'24']],T:99,fx(f,o,t,X,Y,F){if(t<24){f.vx*=.85;f.vy=Math.max(f.vy,1.6)}if(at(t,9,14,19)){const i=(t-9)/5;shoot(f,'note',{x:X+F*130,y:f.y+270,vx:F*(13+i*6),vy:-19,st:1,d:30,n:i,life:60});ton(4+i,.9,X)}if(f.gr&&t>10)land(f,10)}},
 bk:{name:'おじぎステップ',p:[[0,'62'],[9,'41'],[14,'12']],T:37,iv:[1,8],v:[[1,-20],[8,0],[12,16],[18,1]],h:[HB(14,19,0,320,200,560,58,'h',{up:12,kb:17})],sw:'swH',fx(f,o,t,X){if(t==1)puff(X,3);if(t==14)ton(4,.6,X)}},
 da:{name:'スライドグリッサンド',p:[[0,'61'],[5,'56'],[24,'46']],T:33,v:[[1,28],[16,8],[21,0]],run:1,h:[HB(6,16,-20,320,-10,260,60,'h',{up:15,kb:9})],sw:'swH',fx(f,o,t,X){if(t>4&&t<18){if(t%3==0)puff(X,1,.9);if(t%2)sfx('just',.25,.7+t*.05,X)}}},
 ef:{name:'三連符',p:[[0,'11'],[5,'10'],[12,'41'],[17,'12'],[23,'71'],[28,'72']],T:43,v:[[3,11],[8,2],[14,11],[18,1],[25,12],[30,1]],h:[HB(6,9,0,320,220,540,20,'m',{hs:32,kb:0}),HB(17,20,0,320,200,540,22,'m',{hs:34,kb:0}),HB(29,34,0,330,160,560,52,'h',{up:14,kb:20})],fx(f,o,t,X){if(at(t,5,16,28)){sfx('swL',.9,1.2);ton([0,2,4][t==5?0:t==16?1:2],.6,X)}}},
 af:{name:'空中ターン',air:1,p:[[0,'21'],[3,'63'],[22,'24']],T:33,tw:[[2,0],[21,2]],nw:1,h:[HB(4,7,-210,250,-20,500,22,'m',{...SOFT,up:9,hs:26}),HB(11,14,-210,250,-20,500,22,'m',{...SOFT,up:9,hs:26}),HB(18,23,-190,270,-20,500,36,'h',{up:13,kb:13})],fx(f,o,t){if(t<21)f.vy=Math.max(f.vy,-2);if(at(t,3,10,17))sfx('swL',.9,1.3)}},
 ad:{name:'ダン!と一音',air:1,dv:33,dt:8,dx:5,ls:13,p:[[0,'71'],[8,'64']],h:[HB(8,60,-80,240,-80,320,60,'h',{up:12,dn:1,gbn:1,kb:5})],ld(f){puff(f.x,5);hum(f.x+f.face*30,620);ton(0,1,f.x);shake(9)}},
 jg:{name:'クレッシェンド',p:[[0,'20'],[4,'42'],[12,'22']],T:35,h:[HB(4,8,-80,300,140,950,24,'m',{...SOFT,up:13}),HB(13,19,-90,320,150,1000,46,'h',{up:19,kb:8})],fx(f,o,t,X,Y,F){if(at(t,4,12)){sfx('swL',.9,1.2);ton(t==4?2:7,.7,X)}if(t==14)pop4('vn2',o.x,GY-o.y-260,190,15,{r:-.2*F})}},
 wl:{name:'壁打ちの練習曲',p:[[0,'41'],[4,'12'],[10,'11'],[14,'10'],[20,'71'],[27,'72']],T:45,v:[[1,6],[4,0]],h:[HB(5,8,0,330,180,560,20,'m',{hs:32,kb:0}),HB(14,17,0,330,180,560,20,'m',{hs:36,kb:0}),HB(28,33,0,340,160,600,54,'h',{up:18,kb:8})],fx(f,o,t,X){if(at(t,4,13,27)){sfx('swL',.9,1.2);ton([0,3,7][t==4?0:t==13?1:2],.8,X)}}},
 x:{name:'もう一曲',sp:1,p:[[0,'61'],[8,'12'],[14,'71'],[23,'72']],T:44,iv:[1,8],h:[HB(9,12,-100,420,0,900,22,'m',{hs:36,kb:0}),HB(24,30,-100,440,0,900,58,'h',{up:20,kb:20})],nw:1,fx(f,o,t,X){if(t<8||t>13&&t<22)rushTo(f,o,215,.3);if(at(t,9,24)){ton(t==9?4:0,1,X);if(t==24)hum(o.x,900)}}}});
 // ==== the big machines. every piece is stiff: it slides, turns and clicks into place, nothing bends
 // now = the moment between two steps, stands still while the blow is held
 const now=f=>G.stop>0?f.t:f.t-1+AL,on=(f,k)=>f.st=='atk'&&f.m&&f.m[k],eo=u=>1-(1-cl(u))**3,ei=u=>cl(u)**3,
 // a picture hung on one of its own points (ax, ay: 0..1 from its top left) and turned around it. F mirrors it
 hang=(n,x,y,ax,ay,w,r,F,al=1)=>{const[W,H]=FXD[n],h=w*H/W,c=Math.cos(r),s=Math.sin(r),u=(.5-ax)*w*F,v=(.5-ay)*h;fxp(n,x+u*c-v*s,y+u*s+v*c,w*F,h,r,al)},
 // a picture coming out of the floor: only what is above the floor is painted
 rise=(n,x,w,up,F=1,al=1,dy=0)=>{if(!SHT[n]||up<=.01)return;const[W,H]=FXD[n],h=w*H/W,g=Math.min(1,up);cellQ(GLOW,x,GY+6,w*1.1,w*.14,0,0,0,0,.6*g*al,0);quad(SHT[n].t,x,GY+8-h*up+h*g/2-dy,w*F,h*g,0,0,0,1,g,1,1,1,al,0)},
 LOCK=(x,y,z=1)=>{sfx('guard',.9*z,.8,x);sfx('hitH',.7*z,1.3,x);flashAt(x,y,120*z,PAL.glove,8);sparks(x,y,0,26*z,.9,PAL.glove);shake(9*z)};
 // ==== りょうすけ: base, arm, hand. it puts itself together behind him, reaches out, takes them and beats the floor with them
 const armAt=(f,t)=>{const F=f.face,bx=f.x-F*70,by=GY-285,tx=f.hzx??f.x+F*600,hold=[bx+F*270,by-90],far=[tx-F*250,GY-340],up=[bx+F*420,by-340],dn=[bx+F*760,GY-215],m=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];let P=hold,r=null;
  if(t<44)P=hold;else if(t<54)P=m(hold,[bx+F*170,by-120],ss(44,54,t));else if(t<62)P=m([bx+F*170,by-120],far,eo((t-54)/8));
  else if(!f.gt)P=m(far,hold,ss(72,96,t));
  else if(t<84)P=far;else if(t<98)P=m(far,up,ss(84,98,t));else if(t<104)P=m(up,dn,ei((t-98)/6));else if(t<108)P=dn;else if(t<121)P=m(dn,up,ss(108,121,t));else if(t<127)P=m(up,dn,ei((t-121)/6));else P=m(dn,hold,ss(134,150,t));
  const a=Math.atan2(P[1]-by,(P[0]-bx)*F);return{F,bx,by,x:P[0],y:P[1],r:a*F,a}},
 armDraw=(f,part)=>{if(!on(f,'arm3'))return;const t=now(f),p=armAt(f,t),F=p.F,out=ss(146,164,t),gone=out>0?1-out:1;
  if(!part){const g=ss(3,14,t)*gone;
   if(t>=20&&out<=0){const c=cl((t-20)/9),D=Math.hypot(p.x-p.bx,p.y-p.by),L=600,n=Math.max(1,Math.ceil((D-60)/(L*.78))),dx=(p.x-p.bx)/D,dy=(p.y-p.by)/D;
    // the arm drops in from above; when it reaches far it runs out piece by piece, like a ladder
    for(let i=n-1;i>=0;i--){const q=(D/n)*i;hang('lar',p.x-dx*(q-14),p.y-dy*(q-14)-(1-c*c)*900,.985,.5,L*(1-.05*i),p.r,F)}}
   rise('lba',p.bx,620,g,1)}
  else if(t>=32&&out<=0){const c=eo((t-32)/11),k=t>=63&&f.gt&&t<128,x=p.x+F*(1-c)*1100,y=p.y-(1-c)*260,sh=k&&(t<84)?Math.sin(t*2.6)*3:0;hang(k?'lhg':'lho',x+sh,y,.02,k?.585:.6,k?560:596,p.r+(1-c)*F*2.2,F);if(t<56)cellQ(GLOW,x+F*250,y,210,210,0,...PAL.glove[1],.35*ss(44,54,t),1)}};
 S('L',{su:{sp:1,T:168,arm3:1,p:[[0,'71'],[18,'73'],[53,'52'],[84,'72'],[98,'52'],[108,'72'],[121,'52'],[140,'71']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;f.inv=Math.max(f.inv,t<66||f.gt&&t<130?3:0);
   if(t==1){f.gt=0;f.hzx=null;sfx('grav',.9,1.1);fxl(168,()=>armDraw(f,0),{back:true,kp:1});fxl(168,()=>armDraw(f,1),{kp:1})}if(t<130)G.dark=Math.max(G.dark,.45);const p=armAt(f,t);
   if(t<14&&t%4==1){sfx('quake',.3,1.4,p.bx);puff(p.bx+rnd(-260,260),3,1.1);shake(6)}if(t==14)LOCK(p.bx,GY-60,1.2);if(t==29)LOCK(p.bx+F*40,p.by);if(t==43){LOCK(p.x,p.y,1.4);UI.say('巨大アーム起動!','just',50,f.side)}if(t==46)sfx('grav',.8,1.7);
   if(t>=44&&t<=57)f.hzx=X+F*cl((o.x+o.vx*4-X)*F,240,1500);
   if(t==54){sfx('swH',1,.6);sfx('explode',.8,1.2);shake(18);f.gt=0}
   if(t==62){const g=s2gd(o),nr=Math.abs(o.x-f.hzx)<250&&o.y<640&&o.y>-300&&s2ok(o);clink(p.x+F*260,p.y,1.4);shake(20);if(nr&&g){f.touch=1;hurt(f,o,{d:Math.round(84*MK.L),k:'h',hs:26,bs:30,kb:26},o.x,GY-330,{sp:1,px:X,stop:10})}else if(nr){f.touch=2;f.gt=1;s2take(f,o);UI.say('つかんだ!','ctr',40,f.side)}else puff(p.x+F*200,6,1.3)}
   if(!f.gt||!f.cg)return;f.cg=1;o.held=2;o.vx=o.vy=0;
   // they hang where the palm is, whatever the arm does
   const h=[p.x+F*Math.cos(p.a)*330,p.y+Math.sin(p.a)*330];o.x=cl(h[0],-STG-40,STG+40);o.y=Math.max(0,GY-h[1]-300);o.face=-F;o.rot=(p.a+.0)*F*.55;
   if(at(t,67,73,79)){s2nib(f,o,18);sfx('hitH',.7,1.4,o.x)}if(at(t,86,110))sfx('grav',.6,1.3,o.x);if(at(t,98,121))sfx('swH',1,.6,o.x);
   if(t==104||t==127){const x=o.x;o.y=0;slam(x,t==104?1.1:1.8,PAL.glove);impact(x,GY-140,6,q[0],.18);if(t==104)s2nib(f,o,48,1);else{rgbF(q[0],.45);o.rot=0;s2end(f,o,{d:Math.round(165*MK.L),kb:22,up:24});f.cg=0}}}}});
 // four small machines around them. each one says its line, then all of them at once
 const DRO=[[-1,450,690],[1,500,480],[-1,560,250],[1,610,735]],drAt=(f,i,t)=>{const c=f.hzx??f.x,[s,dx,dy]=DRO[i],u=eo((t-6-i*4)/20),b=ss(116,134,t),k=u*(1-b),hx=f.x-f.face*(30+i*20),hy=GY-430-i*30,bob=Math.sin(t*.11+i*1.7)*13;
   const fr=[50,60,70,80][i],kick=t>=fr&&t<fr+8?1-(t-fr)/8:t>=100&&t<110?1-(t-100)/10:0;return{x:mix(hx,c+s*dx+s*kick*34,k),y:mix(hy,GY-dy+bob,k)-Math.sin(Math.PI*k)*60,s:-s,k,w:mix(70,185,k),fr}},
 // from the lens through the middle of them
 drRay=(p,f)=>{const x=f.hzx,y=GY-300,a=Math.atan2(y-p.y,(x-p.x)*p.s);return a},
 beam=(x,y,a,s,L,w,al)=>{const mx=x+Math.cos(a)*s*L/2,my=y+Math.sin(a)*L/2,r=a*s;cellQ(GLOW,mx,my,L*1.08,w*3.4,r,...PAL.glove[1],.55*al,1);cellQ(WHITE,mx,my,L,w,r,...PAL.glove[1],.60*al,0);cellQ(WHITE,mx,my,L,w*.45,r,1,1,1,.92*al,0);cellQ(GLOW,x,y,w*4.2,w*4.2,0,...PAL.glove[0],.8*al,1)},
 drDraw=(f,front)=>{if(!on(f,'dro'))return;const t=now(f);for(let i=0;i<4;i++){if(t<6+i*4||t>136)continue;const p=drAt(f,i,t),a=p.k>.9?drRay(p,f):0,r=a*p.s,lx=p.x+(Math.cos(a)*.37-Math.sin(a)*.06)*p.w*p.s,ly=p.y+(Math.sin(a)*.37+Math.cos(a)*.06)*p.w;
   if(front){const L=1500,one=t-p.fr,all=t-100;if(one>-12&&one<0)cellQ(GLOW,lx,ly,130*(1+one/12)+20,130*(1+one/12)+20,0,...PAL.glove[0],.9,1);if(one>=0&&one<9)beam(lx,ly,a,p.s,L,44*Math.sin(Math.PI*cl((one+1.5)/10)),.85);if(all>-14&&all<0){cellQ(GLOW,lx,ly,200*(1+all/14),200*(1+all/14),0,...PAL.glove[0],.9,1);ray(lx,ly,f.hzx,GY-300,3,PAL.glove[1],.5)}if(all>=0&&all<15)beam(lx,ly,a,p.s,L,84*Math.sin(Math.PI*cl((all+2)/17)),.9)}
   else hang('ldr',p.x,p.y,.52,.52,p.w,r,p.s)}};
 S2T('L',{T:146,dro:1,p:[[0,'71'],[6,'22'],[24,'71'],[98,'52'],[118,'71']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=58;f.hzx=X;f.gt=0;sfx('grav',.8,1.7);fxl(146,()=>drDraw(f,0),{kp:1});fxl(146,()=>drDraw(f,1),{kp:1})}if(t<118)G.dark=Math.max(G.dark,.5);
   if(at(t,6,10,14,18))sfx('dash',.7,1.5+t*.02);if(t<44)f.hzx=mix(f.hzx,cl(o.x,-STG,STG),t<8?0:.24);else if(t<100)f.hzx=mix(f.hzx,cl(o.x,-STG,STG),f.gt?.3:.06);if(t==40){sfx('just',1,1.3);UI.say('全方位、固定','just',50,f.side)}
   const near=s2ok(o)&&Math.abs(o.x-f.hzx)<210&&o.y<760;
   if(at(t,50,60,70,80)){const i=(t-50)/10;sfx('cut',.8,1.5+i*.08,f.hzx);sfx('explode',.45,1.9,f.hzx);shake(9);flashAt(f.hzx,GY-300,130,PAL.glove,8);if(near){const g=s2gd(o);if(hurt(f,o,{d:Math.round((g?11:25)*MK.L),k:'m',hs:36,bs:22,kb:0,up:o.gr?0:7,nj:1},o.x,GY-o.y-300,{sp:1,px:X,stop:5})){f.touch=g?1:2;f.gt=g?0:1}}}
   if(t>50&&t<100&&f.gt&&s2ok(o)&&(o.st=='hurt'||o.st=='launch')){o.vx=0;if(o.st=='launch'){o.y=Math.max(o.y,60);o.vy=Math.max(o.vy,1)}else o.stun=Math.max(o.stun,4)}
   if(t==88)sfx('grav',1,1.9,f.hzx);if(t==100){const x=f.hzx;sfx('explode',1,1.1,x);sfx('quake',.8,1.3,x);sfx('cut',1,1,x);rgbF(q[0],.45);shake(38);impact(x,GY-300,7,q[0],.18);scorch(x,240,PAL.glove,140);shards(x,GY-10,14,[.42,.40,.42],1);puff(x,12,1.6);if(near){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?66:150)*MK.L),k:'h',hs:30,bs:30,kb:16,up:26},o.x,GY-o.y-300,{sp:1,px:X,stop:18})}}}});
 // ==== たなしゅん: the grand piano comes up through the floor, the keys run out of it as a wave, and the last chord comes from under them
 const pdDraw=f=>{if(!on(f,'pno'))return;const t=now(f),F=f.face,X=f.x,end=ss(122,138,t),g=eo((t-6)/16)*(1-end);
   {rise('vgp',X+F*385,560,g*(1+.018*Math.sin(t*1.1)*cl((t-24)/6)),F);
    for(let w=0;w<3;w++){const s=t-(34+w*20);if(s<0)continue;for(let i=0;i<5;i++){const u=(s-i*5)/24;if(u<=0||u>=1)continue;rise('vkw',X+F*(860+i*250),400,.96*Math.sin(Math.PI*u)**.7,F)}}
   if(t>=98&&t<126&&f.hzx!=null&&SHT.vkw){const u=t<104?eo((t-97)/7):1-ss(114,126,t),k=u,r=-.72,W=900,H=W*410/734;if(k<=.01)return;
    // it stands on end: cut across at the floor, and the hole is full of dust anyway
    const c=Math.cos(r),s=Math.sin(r),L=W*k,x0=f.hzx-F*200,q=(a,b)=>[x0+(a*c-b*s)*F,GY+30+(a*s+b*c)],h=H/2;cellQ(GLOW,f.hzx,GY+6,760*k,120*k,0,0,0,0,.6,0);
    quad4(SHT.vkw.t,[q(0,-h),q(L,-h),q(0,h),q(L,h)],[1-k,0,1,1],1,1,1,1,0)}}};
 S('V',{su:{sp:1,T:142,pno:1,p:[[0,'73'],[20,'52'],[92,'71'],[98,'72']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=58;f.hzx=null;sfx('grav',.8,1.5);fxl(142,()=>pdDraw(f),{back:true,kp:1})}if(t>6&&t<116)G.dark=Math.max(G.dark,.5);
   if(t>5&&t<20&&t%4==0){puff(X+F*(385+rnd(-230,230)),3,1.2);sfx('quake',.35,1.4,X);shake(7)}if(t==22){sfx('land',1,.7,X);shake(14);ton(0,1,X)}
   if(t>=26&&t<92&&t%3==0){const i=(t-26)/3|0;sfx('just',.5,.62*tone[(i*3)%8]*(i%5>2?2:1),X)}
   for(let w=0;w<3;w++){const s=t-(34+w*20);if(s>=0&&s<28){const x=X+F*(700+s*46);if(s%5==0&&Math.abs(x)<STG+120){puff(x,3,1.2);shake(6);sfx('land',.6,1.1+w*.1,x)}
     // the wave starts under the piano itself, so standing close is no way out
     const d=(o.x-X)*F,fr=s<1?0:700+(s-1)*46,to=700+s*46;if(d>=(s<1?-40:fr)&&d<to+(s==27?200:0)&&d>-40&&o.y<430&&o.y>-300&&s2ok(o)){const g=s2gd(o);if(hurt(f,o,{d:Math.round((g?12:26)*MK.V),k:'m',hs:46,bs:26,kb:0,up:o.gr?0:9,nj:1},o.x,GY-Math.max(230,o.y+200),{sp:1,px:X,stop:5}))f.touch=2}}}
   if(t<94)f.hzx=cl(o.x+o.vx*3,-STG,STG);if(t>92&&t<98){puff(f.hzx+rnd(-140,140),3,1.3);shake(10)}
   if(t==98){const x=f.hzx;for(const i of[0,2,4,7])ton(i,1,x);sfx('just',1,.38,x);sfx('explode',1,.8,x);slam(x,1.4,PAL.note);puff(x,14,2);rgbF(q[0],.45);impact(x,GY-320,6,q[0],.16);hum(x,1500,32,1);if(s2ok(o)&&Math.abs(o.x-x)<300&&o.y<820&&o.y>-300){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?58:122)*MK.V),k:'h',hs:32,bs:30,kb:8,up:30},o.x,GY-o.y-280,{sp:1,px:X,stop:18})}}}}});
 // three short ones and a long one. everybody knows it: a horn, a fiddle, the drum, and then the whole house
 const ORC=[['vtp',-60,760,430,12],['vvl',-330,560,300,15],['vtm',300,0,330,18]],orDraw=(f)=>{if(!on(f,'orc'))return;const t=now(f),F=f.face,X=f.x,end=ss(112,128,t),hitT=[19,30,41];rise('vog',X-F*70,680,eo((t-2)/15)*(1-end),1,1);
   ORC.forEach(([n,dx,y,w,t0],i)=>{const u=eo((t-t0+6)/9)*(1-end);if(u<=0)return;let b=0;for(const h of[hitT[i],75])if(t>=h&&t<h+9)b=Math.max(b,1-(t-h)/9);const[W,H]=FXD[n],h=w*H/W;if(n=='vtm')return rise(n,X+F*dx,w*(1+.05*b),u,F);const bob=Math.sin(t*.1+i*2)*8;fxp(n,X+F*(dx-b*26),GY-y-(1-u)*420+bob,w*F*(1+.05*b),h*(1+.05*b),F*(n=='vtp'?-.10-.12*b:.12+.22*b),1)})},
  // a push of sound from the instrument to them. half transparent, gone at once
  blow=(x0,y0,x1,y1,w=250)=>fxl(13,(e,u)=>{const k=cl(e.t/7),s=x1<x0?-1:1;for(const d of[0,.22]){const v=k-d;if(v<=0)continue;fxp('vsw',mix(x0,x1,v),mix(y0,y1,v),w*(.5+.6*v)*s,w*.97*(.5+.6*v),0,.62*cl((1-u)*2.5)*(1-d*2))}});
 S2T('V',{T:130,orc:1,p:[[0,'71'],[17,'72'],[23,'71'],[28,'72'],[34,'71'],[39,'72'],[46,'73'],[58,'71'],[74,'72']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=48;sfx('grav',.7,1.7);fxl(130,()=>orDraw(f),{back:true,kp:1})}if(t<76)G.dark=Math.max(G.dark,.6);if(t<15&&t%4==0){puff(X-F*(70+rnd(-300,300)),3,1.2);shake(5)}
   if(at(t,14,25,36)){f.hzx=cl(o.x+o.vx*3,-STG,STG);const c=ORC[(t-14)/11],y0=c[0]=='vtm'?GY-330:GY-c[2];blow(X+F*(c[1]+(c[0]=='vtp'?200:40)),y0,f.hzx,GY-330)}
   if(at(t,19,30,41)){const x=f.hzx,i=(t-19)/11;ton(4,1,x);sfx('just',.9,.46,x);sfx('quake',.6,1.3+.1*i,x);shake(16);puff(x,5,1.2);hum(x,640);if(s2ok(o)&&Math.abs(o.x-x)<235&&o.y<420&&o.y>-300){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?18:38)*MK.V),k:'m',hs:46,bs:26,kb:1,up:o.gr?0:9,nj:1},o.x,GY-o.y-330,{sp:1,px:X,stop:7})}}
   if(t==62){f.hzx=cl(o.x+o.vx*4,-STG,STG);const x=f.hzx;fxl(54,(e,u)=>{const k=cl(e.t/13),y=GY-410-(1-k*k)*1300,b=e.t>13?1-.05*Math.exp(-(e.t-13)/3):1;cellQ(GLOW,x,GY+4,700*k,115*k,0,0,0,0,.6*cl((1-u)*3),0);fxp('vgc',x,y,480,864*b,0,cl((1-u)*4))},{kp:1})}if(t==69)for(const c of ORC)blow(X+F*c[1],c[0]=='vtm'?GY-330:GY-c[2],f.hzx,GY-330,300);
   if(t==75){const x=f.hzx;for(const i of[2,4,7])ton(i,1,x);sfx('just',1,.38,x);sfx('explode',1,.7,x);slam(x,1.4,PAL.note);rgbF(q[0],.45);impact(x,GY-160,6,q[0],.16);hum(x,1700,34,1);for(const d of[-230,-80,80,230])smoke(X-F*70+d,GY-830,2,90,[.92,.90,.84],.4,4);if(s2ok(o)&&Math.abs(o.x-x)<370&&o.y<620&&o.y>-300){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?75:165)*MK.V),k:'h',hs:30,bs:30,kb:18,up:25},o.x,GY-o.y-280,{sp:1,px:X,stop:18})}}}});
 // ==== あきまさ: everything he draws is a figure, and every figure is a trap
 MV.X=mvs(1,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'41'],[6,'12']]},a3:{p:[[0,'71'],[9,'52']],h:[HB(9,14,0,390,220,560,66,'h',{hs:26,bs:17,kb:17,up:12})]},fk:{p:[[0,'20'],[8,'56']],h:[HB(9,14,0,360,-10,240,58,'h',{hs:26,bs:16,kb:9,up:13})]},up:{p:[[0,'20'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{p:[[0,'21'],[4,'64']]},hv:{p:[[0,'71'],[5,'52']]},ch:{p:[[0,'71']]}});
 const pin=(x,y,z=1)=>{sfx('cut',.6*z,1.3,x);flashAt(x,y,80*z,PAL.calc,8);sparks(x,y,0,16*z,.8,PAL.calc)},rul=(f,o)=>shoot(f,'rul',{x:f.x+f.face*190,y:f.y+430,vx:f.face*25,s:f.face,hits:1,life:100,...o});
 S('X',{
 s1:{name:'サインカーブ',sp:1,p:[[0,'41'],[10,'30'],[27,'00']],T:41,fx(f,o,t,X,Y,F){if(t==12){for(let i=0;i<=AB.has(f,'multi');i++)shoot(f,'grf',{x:X+F*250,x0:X+F*250,y:420,vx:F*(25-i*3),s:F,sg:i%2?-1:1,life:85});sfx('swH',.8,1.5,X);pin(X+F*320,GY-430,.7)}}},
 s2:{name:'コンパス突き',sp:1,p:[[0,'71'],[11,'52'],[19,'30'],[25,'52'],[33,'46']],T:50,h:[HB(12,16,40,440,220,540,32,'m',{hs:32,kb:2}),HB(25,30,40,460,220,540,50,'h',{up:12,kb:22})],fx(f,o,t,X,Y,F){if(t==10)sfx('dash',.9,1.2);if(t>9&&t<18)f.vx=F*(f.touch?6:27);if(t==24){f.vx=F*18;sfx('swH',.9,1.4)}if(t==12||t==25)pin(X+F*380,GY-450,t==25?1:.6)}},
 s3:{name:'かち上げ三角',sp:1,p:[[0,'20'],[6,'22'],[30,'00']],T:46,h:[HB(7,16,-100,290,140,900,76,'h',{up:27,kb:4})],yo:[[0,0],[6,0],[13,120],[22,100],[31,0]],fx(f,o,t,X,Y,F){if(t==5){f.vx=F*9;sfx('swH',1,1.1);puff(X,4)}if(t==8)pin(X+F*170,GY-600,1)}},
 s5:{name:'円の内がわ',sp:1,p:[[0,'71'],[8,'72'],[32,'46']],T:46,fx(f,o,t,X,Y,F){if(t==1)f.hzx=wrapS(X+F*250);const x=f.hzx;if(t==9){pin(x,GY-20,1);sfx('guard',.5,1.7,x)}if(t>9&&t<22&&t%3==0)sfx('move',.4,1.2+t*.03,x);if(t==24){sfx('explode',.6,1.4,x);shake(12);shards(x,GY-10,8,[.9,.78,.3],.9);blast(f,x,120,265,62,'h',{up:22,kb:4});fxl(16,(e,u)=>{for(let i=0;i<7;i++){const q=(i-3)/3.2,X_=x+q*250,h=(300+130*Math.cos(q*1.4))*(1-(1-u)**3);ray(X_,GY,X_,GY-h,7*(1-u)+2,PAL.calc[0],.8*(1-u))}})}},
  dr(f,o,t){if(t>8&&t<42)floorRing(f.hzx,260,cl((t-8)/14),cl((42-t)/12))}},
 s4:{name:'急所刺し',sp:1,p:[[0,'71'],[8,'64']],T:99,h:[HB(9,60,-40,260,-90,330,70,'h',{up:12,kb:11})],fx(f,o,t,X){if(t<8){f.vx*=.8;f.vy=2.4}else{f.vx=f.face*15;f.vy=-31}if(t==8)sfx('swH',1,1.2);if(t>8&&f.gr)land(f,20,()=>{const x=X+f.face*150;pin(x,GY-30,1.2);sfx('quake',.4,1.4,x);puff(x,5);shards(x,GY-10,8,[.42,.40,.42],.9);shake(10)})}},
 su:{sp:1,T:140,p:[[0,'71'],[16,'72'],[44,'63'],[104,'71'],[112,'52']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=56;sfx('grav',.8,1.5);f.hzx=X}if(t==16){pin(X+F*200,GY-20,1.4);sfx('guard',.8,1.4);shake(12)}if(t>10&&t<116)G.dark=Math.max(G.dark,.45);if(t>16&&t<44&&t%4==0)sfx('move',.6,1+t*.02);if(t==44){sfx('just',1,1.2);UI.say('この中、全部','just',50,f.side)}
   const dx=Math.abs(o.x-X);if(t>=48&&t<104&&(t-48)%7==0){const i=(t-48)/7,a=i*2.4;sfx('cut',.7,1.1+i*.05);if(dx<680&&o.y<760&&o.y>-300&&s2ok(o)){const g=s2gd(o);if(hurt(f,o,{d:Math.round((g?12:23)*MK.X),k:'m',hs:32,bs:20,kb:1,up:o.gr?0:9,nj:1},o.x,GY-o.y-280,{sp:1,px:X,stop:3}))f.touch=2}for(const q_ of[0,2.1]){const A=a+q_,x0=X+Math.cos(A)*640,y0=GY-330+Math.sin(A)*230,x1=X-Math.cos(A+.5)*640,y1=GY-330-Math.sin(A+.5)*230;fxl(13,(e,u)=>ray(x0,y0,mix(x0,x1,cl(e.t/4)),mix(y0,y1,cl(e.t/4)),9*(1-u)+1,PAL.calc[0],.85*(1-u)))}}
   if(t==104)f.faceOp();if(t==113){sfx('explode',1,.9);sfx('cut',1,.8);rgbF(q[0],.4);shake(38);puff(X,12,1.6);if(dx<700&&o.y<760&&o.y>-300&&s2ok(o)){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?60:135)*MK.X),k:'h',hs:30,bs:28,kb:30,up:20},o.x,GY-o.y-300,{sp:1,px:X,stop:18})}}},
   dr(f,o,t,X){if(t<16)return;const a=cl((130-t)/14);floorRing(X,650,cl((t-16)/28),a,PAL.calc,10);if(t>44)floorRing(X,430,cl((t-44)/16),a*.7,PAL.calc,6);if(t>16&&t<46){const p=cl((t-16)/28)*TAU-Math.PI/2,x=X+Math.cos(p)*650,y=GY+4+Math.sin(p)*110;cellQ(GLOW,x,y,150,90,0,...PAL.calc[1],.8,1);fxp('xcp',x,y-105,128,221,.12*Math.cos(p),1)}}},
 bk:{name:'三角定規投げ',p:[[0,'62'],[9,'75']],T:33,iv:[1,8],v:[[1,-20],[8,0]],fx(f,o,t,X,Y,F){if(t==1)puff(X,3);if(t==10){rul(f,{d:34});sfx('swL',1,1.4,X)}}},
 da:{name:'低い線',p:[[0,'61'],[5,'56'],[24,'46']],T:33,v:[[1,27],[16,8],[21,0]],run:1,h:[HB(6,16,-20,360,-10,230,60,'h',{up:15,kb:9})],sw:'swH',fx(f,o,t,X){if(t>4&&t<18&&t%3==0)puff(X,1,.9)}},
 ef:{name:'点、点、線',p:[[0,'11'],[5,'10'],[11,'41'],[16,'12'],[23,'71'],[28,'52']],T:43,v:[[3,11],[8,2],[14,11],[18,1],[25,13],[30,1]],h:[HB(6,9,0,350,220,560,20,'m',{hs:32,kb:0}),HB(16,19,0,360,220,560,22,'m',{hs:34,kb:0}),HB(29,34,0,420,200,560,52,'h',{up:14,kb:21})],fx(f,o,t,X,Y,F){if(at(t,5,15,28))sfx('swL',.9,1.4);if(t==29)pin(X+F*370,GY-450)}},
 af:{name:'空中両断',air:1,p:[[0,'21'],[4,'23']],T:32,h:[HB(5,16,-30,340,-20,420,54,'h',{up:12,kb:15})],sw:'swH'},
 ad:{name:'垂線',air:1,dv:35,dt:8,dx:5,ls:13,p:[[0,'71'],[8,'64']],h:[HB(8,60,-50,240,-100,320,62,'h',{up:12,dn:1,gbn:1,kb:5})],ld(f){puff(f.x,5);pin(f.x+f.face*140,GY-24);shake(8)}},
 jg:{name:'上向きの矢印',p:[[0,'20'],[4,'42'],[12,'22']],T:35,h:[HB(4,8,-80,300,140,950,24,'m',{...SOFT,up:13}),HB(13,19,-90,330,150,1000,46,'h',{up:19,kb:8})],fx(f,o,t,X,Y,F){if(at(t,4,12))sfx('swL',1,1.3);if(t==14)pin(o.x,GY-o.y-260)}},
 wl:{name:'かどの二等分',p:[[0,'11'],[4,'10'],[11,'41'],[16,'12'],[23,'71'],[29,'52']],T:46,v:[[1,6],[4,0]],h:[HB(5,8,0,360,180,560,20,'m',{hs:32,kb:0}),HB(16,19,0,360,180,560,22,'m',{hs:36,kb:0}),HB(30,35,0,410,160,600,54,'h',{up:18,kb:8})],fx(f,o,t){if(at(t,5,16,30)){sfx('swL',.9,1.3);if(f.touch)pin(o.x,GY-430,t==30?1.2:.6)}}},
 x:{name:'別解',sp:1,p:[[0,'61'],[8,'30'],[14,'20'],[21,'22']],T:44,iv:[1,8],h:[HB(9,12,-100,440,0,900,22,'m',{hs:36,kb:0}),HB(22,28,-120,360,0,960,58,'h',{up:23,kb:8})],nw:1,fx(f,o,t){if(t<8||t>13&&t<20)rushTo(f,o,t<8?300:200,.3);if(at(t,9,22)){sfx('swH',.9,1.3);pin(o.x,GY-o.y-330)}}}});
 // the set square as a solid thing: a thick frame with a front, a back and six walls, turned in space and seen in perspective
 const rc=(L,r)=>L.flatMap((c,i)=>{const n=v=>{const l=Math.hypot(v[0]-c[0],v[1]-c[1]);return[c[0]+(v[0]-c[0])*r/l,c[1]+(v[1]-c[1])*r/l]},a=n(L[(i+2)%3]),b=n(L[(i+1)%3]);return[a,[(a[0]+b[0]+c[0]*.9)/2.9,(a[1]+b[1]+c[1]*.9)/2.9],b]}),SQO=rc([[189,-5],[301,282],[-5,282]],27),SQI=rc([[176,103],[224,228],[94,228]],12),
 // p: x,y on the screen, z = how far away (minus = towards us), w = width, th = thickness, sp = spin, pi = how flat it lies, ro = bank
 sq3=(p,al=1,flat)=>{if(al<.02||!SHT.xtr)return;const k=p.w/300,D=1150,cs=Math.cos(p.sp),sn=Math.sin(p.sp),cp=Math.cos(p.pi),sp=Math.sin(p.pi),cr=Math.cos(p.ro),sr=Math.sin(p.ro),h=(p.th||p.w*.075)/2,
  T=(u,v,n)=>{const x0=(u-162)*k,y0=(v-185)*k,x1=x0*cs-y0*sn,y1=x0*sn+y0*cs,y2=y1*cp-n*sp,z2=y1*sp+n*cp,s=D/(D+Math.max(-700,p.z+z2));return[p.x+(x1*cr-y2*sr)*s,p.y+(x1*sr+y2*cr)*s]},
  ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),near=ar(T(0,0,-h),T(300,0,-h),T(0,282,-h))>0?-h:h,
  ny=near<0?sp:-sp,nz=near<0?-cp:cp,lit=.72+.34*cl(ny*.9+.55)+.12*Math.abs(nz),C=[T(0,0,near),T(300,0,near),T(0,282,near),T(300,282,near)];
  if(!flat){const W=[13/16+.0,0],wall=(L,out)=>{for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],A=T(...a,-h),B=T(...b,-h),a_=T(...a,h),b_=T(...b,h),q=ar(A,B,a_);if(out?q<0:q>0)continue;const ex=(b[0]-a[0]),ey=(b[1]-a[1]),l=Math.hypot(ex,ey),nx=ey/l*(out?1:-1),nyy=-ex/l*(out?1:-1),wy=(nx*sn+nyy*cs)*cp*cr+(nx*cs-nyy*sn)*sr,g=.40+.42*cl(.5-wy*.6);quad4(FXT,[A,B,a_,b_],[3/4+.1,3/8+.05,3/4+.15,3/8+.07],1*g,.66*g,.05*g,al,0)}};wall(SQI,0);wall(SQO,1)}
  quad4(SHT.xtr.t,C,[0,0,1,1],lit,lit,lit*.96,al,0);const gl_=Math.max(0,Math.cos(p.sp*1+p.pi*2.2))**10*cl(1.2-Math.abs(nz));if(!flat&&gl_>.03)quad4(SHT.xtr.t,C,[0,0,1,1],1,.95,.7,gl_*.55*al,1)},
 // where it is at time t: out past him, three times round him (behind, in front, behind...), straight back through him, into the hand
 sqAt=(f,t)=>{const F=f.face,c=f.hzx??f.x+F*500,hx=f.x+F*301,hy=GY-f.y-430,R=370;let x,z,y,w=430,ro=0,pi=1.05;
  if(t<34){const u=cl((t-18)/16),e=u*(2-u)*.35+u*.65;x=mix(hx,c+F*R,e);z=-330*Math.sin(u*Math.PI)**1.2;y=mix(hy,GY-365,u)-70*Math.sin(u*Math.PI);w=mix(190,430,ss(0,.6,u));pi=mix(.25,1.05,ss(0,.7,u));ro=-F*.25*Math.sin(u*Math.PI)}
  else if(t<94){const q=(t-34)/10*Math.PI;x=c+F*R*Math.cos(q);z=360*Math.sin(q);y=GY-365-85*Math.sin(q/3)-Math.max(0,z)*.40-Math.min(0,z)*.12;pi=1.05+.22*Math.sin(q*.5);ro=F*(.30*Math.sin(q*.5)+.12*Math.cos(q))}
  else{const u=cl((t-94)/22),e=u*u*(1.6-.6*u);x=mix(c+F*R,hx,e);z=-430*Math.sin(u*Math.PI)**1.3;y=mix(GY-365,hy,u)-60*Math.sin(u*Math.PI);w=mix(430,190,ss(.6,1,u));pi=mix(1.05,.2,ss(.65,1,u));ro=F*.3*Math.sin(u*Math.PI)}
  return{x,y,z,w,sp:F*t*.47,pi,ro}},
 sqNow=f=>G.stop>0?f.t:f.t-1+AL,sqOn=f=>f.st=='atk'&&f.m&&f.m.sqb&&f.t>18&&f.t<116,
 sqDraw=(f,back)=>{if(!sqOn(f))return;const t=sqNow(f),p=sqAt(f,t),sc=1150/(1150+p.z);if(back)cellQ(GLOW,p.x,GY+4-p.z*.05,p.w*1.15*sc,p.w*.2*sc,0,0,0,0,.62,0);if(p.z>0!=!!back)return;for(const k of[3,2,1])if(t-k*.8>18)sq3(sqAt(f,t-k*.8),[0,.24,.15,.08][k],1);sq3(p)};
 SQ3.d=sq3;
 // ==== あきまさ: the rest of the pencil case flies along behind the set square. any flat picture as a solid thing: a few copies along its thickness
 const PCS=[['xsq',330,5],['xpr',360,10],['xco',205,15]],slab=(n,p,w,al)=>{const[W,H]=FXD[n],h=w*H/W,D=1150,cs=Math.cos(p.sp),sn=Math.sin(p.sp),cp=Math.cos(p.pi),sp=Math.sin(p.pi),cr=Math.cos(p.ro),sr=Math.sin(p.ro),T=(x0,y0,n)=>{const x1=x0*cs-y0*sn,y1=x0*sn+y0*cs,y2=y1*cp-n*sp,z2=y1*sp+n*cp,s=D/(D+Math.max(-700,p.z+z2));return[p.x+(x1*cr-y2*sr)*s,p.y+(x1*sr+y2*cr)*s]},e=cp>0?1:-1,th=w*.07;
   for(let i=4;i>=0;i--){const d=(i/4-.5)*th*e,g=i?.46+.04*(4-i):.92+.1*Math.abs(cp);quad4(SHT[n].t,[T(-w/2,-h/2,d),T(w/2,-h/2,d),T(-w/2,h/2,d),T(w/2,h/2,d)],[0,0,1,1],g,g,g,al,0)}},
 pcDraw=(f,back)=>{if(!sqOn(f))return;const t=sqNow(f);for(const[n,w,d]of PCS){const q=t-d;if(q<22||t>106||!SHT[n])continue;const p=sqAt(f,Math.min(q,93.9)),out=ss(96,106,t);if(p.z>0!=!!back)continue;p.sp*=.8;p.x+=f.face*out*500;p.y-=out*260;slab(n,p,w*ss(22,30,q),1-out)}};
 SQ3.pc=pcDraw;
 // thrown like a boomerang: it goes round him near and far, and comes back to the hand
 S2T('X',{sqb:1,T:142,p:[[0,'71'],[18,'83'],[34,'82'],[107,'83'],[116,'74'],[130,'00']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=62;f.hzx=null;sfx('grav',.8,1.6)}if(t<112)G.dark=Math.max(G.dark,.42);
   if(t==18){f.hzx=cl(o.x,-STG,STG);f.tri=0;sfx('swH',1,1.1);sfx('dash',.7,1.3);puff(X,6);fxl(100,()=>{pcDraw(f,1);sqDraw(f,1)},{back:true,kp:1});fxl(100,()=>pcDraw(f,0),{kp:1})}
   if(t>18&&t<94)f.hzx=mix(f.hzx,cl(o.x,-STG,STG),f.tri?.3:.07);if(t>18&&t<112&&t%5==0){const z=sqAt(f,t).z;sfx('swL',cl(.45-z/900,.15,.8),1.25-z/1500,sqAt(f,t).x)}
   const on=s2ok(o)&&Math.abs(o.x-f.hzx)<300&&o.y<680,n=t==28?0:t>38&&t<94&&(t-39)%10==0?(t-29)/10:-1;
   if(n>=0&&on){const g=s2gd(o),d=n?14:34;if(hurt(f,o,{d:Math.round((g?d*.46:d)*MK.X),k:'m',hs:34,bs:20,kb:0,up:o.gr?0:7,nj:1},o.x,GY-o.y-300,{sp:1,px:X,stop:n?3:7})){f.touch=g?1:2;f.tri=g?0:1}sfx('cut',.8,1+n*.07,o.x);shake(n?9:18)}
   if(t>28&&t<102&&f.tri&&(o.st=='hurt'||o.st=='launch')&&s2ok(o)){o.vx=0;if(o.st=='launch'){o.y=Math.max(o.y,60);o.vy=Math.max(o.vy,1)}else o.stun=Math.max(o.stun,4)}
   if(t==102){const x=f.hzx;sfx('swH',1,.8);if(on){const g=s2gd(o);sfx('explode',.9,1,x);sfx('cut',1,.8,x);rgbF(q[0],.4);shake(38);impact(x,GY-o.y-340,6,q[0],.16);f.touch=2;hurt(f,o,{d:Math.round((g?70:142)*MK.X),k:'h',hs:30,bs:30,kb:26,up:19},o.x,GY-o.y-320,{sp:1,px:X,stop:16})}}
   if(t==116){sfx('guard',.9,1.5);f.vx=-F*7;puff(X,4);flashAt(X+F*301,GY-430,110,PAL.calc,9)}if(t==118)UI.say('証明終了','just',60,f.side)},
   dr(f){sqDraw(f,0)}});
 // ==== たかし: he goes fishing in the middle of a fight, and hits people with whatever bites
 MV.W=mvs(1.05,{a1:{p:[[0,'11'],[3,'10']]},a2:{p:[[0,'41'],[6,'12']]},a3:{p:[[0,'72'],[9,'73']],h:[HB(9,14,0,320,200,560,66,'h',{hs:26,bs:17,kb:17,up:13})]},fk:{p:[[0,'20'],[8,'13']]},up:{p:[[0,'20'],[5,'22']]},aj:{p:[[0,'21'],[4,'23']]},aj2:{p:[[0,'21'],[4,'64']]},hv:{p:[[0,'72'],[5,'73']]},ch:{p:[[0,'72']]}});
 // every fish swings alike. only the weight of the blow is its own
 FSH.forEach((q,i)=>{const D=v=>Math.round(v*q[3]*MK.W),k=q[3]>1.6?'h':'m',b=i==5?{kb:32,up:17}:i==4?{kb:22,up:14}:{},o=(kb,up)=>({hs:27,bs:i==5?26:16,kb,...(up?{up}:{}),...b,fw:1}),M=(k,m)=>MV.W[k+i]={nu:1,fw:1,sw:'swH',...m};
  M('w1',{T:27,go:20,p:[[0,'72'],[7,'73']],h:[HB(9,13,0,430,180,560,D(38),k,o(9))]});M('w2',{T:28,go:20,p:[[0,'56'],[7,'22']],h:[HB(9,13,0,430,140,680,D(38),k,o(9))]});M('w3',{T:36,rh:9,p:[[0,'72'],[7,'56']],h:[HB(9,13,0,430,0,560,D(44),'h',o(17,13))]});
  M('wu',{T:36,p:[[0,'56'],[7,'22']],h:[HB(9,15,-60,360,160,900,D(42),'h',{...o(5,24),up:24})]});M('wj',{T:40,air:1,p:[[0,'64'],[7,'73']],h:[HB(9,16,-20,410,-60,520,D(40),k,o(10,10))]})});
 const splash=(x,n=10,z=1)=>{sfx('land',.8*z,1.6,x);sfx('poof',.5*z,1.5,x);for(let i=0;i<n;i++)P({x:x+rnd(-50,50)*z,y:GY-8,vx:rnd(-7,7)*z,vy:-rnd(8,20)*z,g:.9,l:26,s0:rnd(12,24)*z,s1:5,k:GLOW,pal:PAL.sea,a:.8})},
 // the pond: a dark ring in the floor with ripples
 pond=(x,w,a,t)=>{cellQ(GLOW,x,GY+6,w*1.35,w*.26,0,.02,.12,.16,.85*a,0);for(let i=0;i<2;i++){const u=(t*.03+i*.5)%1;cellQ(RING,x,GY+6,w*(.35+.8*u),w*(.35+.8*u)*.18,0,.80,.97,1,.65*a*(1-u),0)}},
 rodTip=f=>f.pose=='W30'?onPic(f,'W30',.01,.01):f.pose=='W34'?onPic(f,'W34',.995,.305):f.pose=='W35'?onPic(f,'W35',.99,.01):f.pose=='W52'?onPic(f,'W52',.98,.02):null,
 line=(f,x,y,a=1)=>{const p=rodTip(f);if(!p)return;const n=8,sg=30;let q=p;for(let i=1;i<=n;i++){const u=i/n,r=[mix(p[0],x,u),mix(p[1],y,u)+sg*4*u*(1-u)];ray(...q,...r,3,[.92,.97,1],.85*a);q=r}};
 S('W',{
 s1:{name:'釣り',sp:1,p:[[0,'30'],[10,'34'],[26,'35'],[40,'52'],[57,'71']],T:66,fx(f,o,t,X,Y,F){if(t==1){f.hzx=null;f.fnx=null}if(t==9)sfx('swH',.9,1.3);if(t==11)f.hzx=cl(X+F*560,-STG-60,STG+60);if(t==19)splash(f.hzx,8,.7);if(t==33)sfx('move',1,1.6);
   if(t==40){f.fnx=fshPick();const q=FSH[f.fnx];splash(f.hzx,14,f.fnx>3?1.5:1);sfx('swH',.8,1.1);if(f.fnx==5){sfx('quake',1,.9);sfx('explode',.7,.6);shake(34);rgbF([.7,.95,1],.35)}if(f.fnx==4)shake(12);UI.say(q[0]+(f.fnx==5?'!!!':f.fnx?'!':'…'),f.fnx>3?'ctr':'just',f.fnx==5?80:50,f.side)}
   if(t==57){f.fish={i:f.fnx,n:3+AB.has(f,'W1')};f.fnx=null;f.fa=2.6;sfx('throw',.8,1)}},
  dr(f,o,t,X,y,F){const x=f.hzx;if(x==null)return;if(t>18&&t<56)pond(x,250*cl((t-18)/6)*cl((56-t)/9),1,t);if(t>10&&t<41){const u=cl((t-10)/9),p=rodTip(f);if(p)line(f,mix(p[0],x,u),mix(p[1],GY,u)-170*4*u*(1-u)*.6)}
   if(t>=40&&t<57&&f.fnx!=null){const u=(t-40+AL)/17,q=FSH[f.fnx],[W,H]=FXD[q[1]],hx=X+F*10,hy=y-440,ex=mix(x,hx,u),ey=mix(GY,hy,u)-520*4*u*(1-u)*.62,z=q[2]*(.7+.3*u);line(f,ex,ey,1-u);fxp(q[1],ex,ey,-F*z,z*H/W,F*(1.3-2.6*u),1)}}},
 s2:{name:'竿しばき',sp:1,p:[[0,'30'],[11,'34'],[30,'35']],T:47,h:[HB(12,17,60,560,130,470,66,'h',{up:11,kb:20})],nw:1,fx(f,o,t,X,Y,F){if(t==10){f.vx=F*15;sfx('swH',1,1.5)}if(t==12&&!f.touch)G.later.push({t:1,f:()=>f.touch&&sfx('cut',.6,1.5)})}},
 s3:{name:'大あたり竿あげ',sp:1,p:[[0,'34'],[6,'52'],[30,'71']],T:47,h:[HB(7,16,-60,300,120,960,76,'h',{up:28,kb:3})],nw:1,fx(f,o,t,X,Y,F){if(t==5){f.vx=F*9;sfx('swH',1,1.1);puff(X,4);splash(X+F*150,10)}}},
 s5:{name:'前まわり',sp:1,p:[[0,'20'],[4,'63'],[22,'20'],[26,'13']],r:[[4,0],[21,1],[22,0]],T:44,nw:1,h:[HB(27,32,0,320,140,480,56,'h',{up:13,kb:18})],fx(f,o,t,X,Y,F){if(t==3){f.zx=F;f.inv=Math.max(f.inv,17);sfx('dash',.8,.9)}if(t>3&&t<22){f.thru=4;f.vx=f.zx*27;if(t%4==0)puff(X,1,.9)}if(t==22){f.vx=0;f.faceOp()}if(t==26)sfx('swH',.9,1)}},
 s4:{name:'飛びこみキック',sp:1,p:[[0,'64'],[9,'23']],T:99,h:[HB(10,60,-20,260,-70,330,70,'h',{up:12,kb:13})],fx(f,o,t,X){if(t<9){f.vx*=.8;f.vy=2.4}else{f.vx=f.face*19;f.vy=-28}if(t==9)sfx('swH',1,.9);if(t>9&&f.gr)land(f,20,()=>{puff(X,7,1.2);shake(12);sfx('quake',.4,1.3)})}},
 su:{sp:1,T:128,p:[[0,'30'],[14,'34'],[34,'35'],[58,'52'],[104,'31']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=62;f.hzx=null;sfx('grav',.8,1.2)}if(t<60)G.dark=Math.max(G.dark,.45);if(t==13)sfx('swH',1,1);if(t==16)f.hzx=o.x;if(t>16&&t<46)f.hzx=mix(f.hzx,cl(o.x,-STG,STG),.3);if(t==22)splash(f.hzx,8,.8);if(t>30&&t<58&&t%6==0){shake(5+t*.12);sfx('quake',.35,1.2+t*.004,f.hzx);puff(f.hzx,3,1);splash(f.hzx,4,.8)}
   if(t==59){const x=f.hzx;fxl(46,(e,u)=>{const v=e.t;whaleD(x,v<11?1.06*Math.sin(cl((v+1)/11)*1.57):v<27?1.06-.03*Math.sin((v-11)*.2):1.06*(1-cl((v-27)/17)**2),F)},{back:true});sfx('explode',1,.6,x);sfx('quake',1,.8,x);shake(50);rgbF(q[0],.4);splash(x,26,2.2);puff(x,16,2);G.crack={x,t:0};impact(x,GY-300,6,q[0],.16);if(s2ok(o)&&Math.abs(o.x-x)<270&&o.y<800&&o.y>-300){const g=s2gd(o);f.touch=2;hurt(f,o,{d:Math.round((g?95:255)*MK.W),k:'h',hs:32,bs:32,kb:5,up:31},o.x,GY-o.y-280,{sp:1,px:X,stop:18})}}if(t==101)splash(f.hzx,16,1.6)},
   dr(f,o,t,X,y,F){const x=f.hzx;if(x==null)return;if(t<59&&t>20)pond(x,mix(240,620,ss(24,56,t)),1,t);if(t<59){const u=cl((t-16)/7),p=rodTip(f);if(p)line(f,mix(p[0],x,u),mix(p[1],GY,u));return}if(t>108)return;pond(x,620*cl((108-t)/8),1,t)}},
 bk:{name:'逃げ足キック',p:[[0,'62'],[8,'20'],[13,'13']],T:37,iv:[1,8],v:[[1,-20],[8,0],[11,16],[17,1]],h:[HB(13,18,0,320,180,520,58,'h',{up:12,kb:17})],sw:'swH',fx(f,o,t,X){if(t==1)puff(X,3)}},
 da:{name:'長靴タックル',p:[[0,'61'],[6,'23'],[22,'25']],T:33,v:[[1,28],[15,9],[20,0]],run:1,h:[HB(6,15,0,320,80,460,60,'h',{up:14,kb:18})],sw:'swH',fx(f,o,t,X){if(t<15&&t%3==0)puff(X,1,.9)}},
 ef:{name:'港のけんか',p:[[0,'11'],[5,'10'],[11,'41'],[16,'12'],[23,'72'],[28,'56']],T:43,v:[[3,11],[8,2],[14,11],[18,1],[25,12],[30,1]],h:[HB(6,9,0,320,220,540,20,'m',{hs:32,kb:0}),HB(16,19,0,320,200,540,22,'m',{hs:34,kb:0}),HB(29,34,0,330,80,560,52,'h',{up:14,kb:20})],fx(f,o,t){if(at(t,5,15,28))sfx('swL',.9,1.1)}},
 af:{name:'空中長靴',air:1,p:[[0,'21'],[4,'23']],T:32,h:[HB(5,16,-20,300,-20,400,54,'h',{up:12,kb:15})],sw:'swH'},
 ad:{name:'両手うち',air:1,dv:33,dt:8,dx:5,ls:13,p:[[0,'21'],[8,'64']],h:[HB(8,60,-90,230,-80,340,62,'h',{up:12,dn:1,gbn:1,kb:5})],ld(f){puff(f.x,6);shake(8)}},
 jg:{name:'ひっかけ上げ',p:[[0,'20'],[4,'22'],[12,'52']],T:36,h:[HB(4,8,-80,300,140,950,24,'m',{...SOFT,up:13}),HB(13,19,-90,330,150,1000,46,'h',{up:19,kb:7})],fx(f,o,t,X,Y,F){if(at(t,4,12))sfx('swL',1,1.2);if(t==13)splash(X+F*160,8)}},
 wl:{name:'船べり三発',p:[[0,'11'],[4,'10'],[11,'41'],[16,'12'],[23,'72'],[29,'73']],T:46,v:[[1,6],[4,0]],h:[HB(5,8,0,330,180,560,20,'m',{hs:32,kb:0}),HB(16,19,0,330,180,560,22,'m',{hs:36,kb:0}),HB(30,35,0,340,160,600,54,'h',{up:18,kb:8})],fx(f,o,t){if(at(t,4,15,29))sfx('swH',.8,1.1)}},
 x:{name:'おかわり',sp:1,p:[[0,'61'],[8,'12'],[14,'56'],[22,'22']],T:44,iv:[1,8],h:[HB(9,12,-100,420,0,900,22,'m',{hs:36,kb:0}),HB(23,29,-110,380,0,960,58,'h',{up:23,kb:8})],nw:1,fx(f,o,t){if(t<8||t>13&&t<21)rushTo(f,o,205,.3);if(at(t,9,22))sfx('swH',.9,1.1)}}});
 // the whole catch of the day comes down at once. he keeps the best one
 S2T('W',{T:136,p:[[0,'30'],[16,'52'],[112,'31']],nw:1,fx(f,o,t,X,Y,F,q){f.vx=0;if(t==1){f.inv=52;sfx('grav',.7,1.4)}if(t==16){sfx('swH',1,.8);splash(X+F*260,24,2);shake(16);UI.say('大漁や!','just',60,f.side)}if(t>16&&t<112)G.dark=Math.max(G.dark,.35);
   if(t>=30&&t<92&&(t-30)%7==0){const i=(t-30)/7;shoot(f,'fsr',{x:cl(o.x+o.vx*8+[0,-150,120,-60,190,-190,70,0,-110][i],-STG,STG),y:1350,vy:-33,n:[1,2,1,3,2,1,3,2,4][i],life:60})}
   if(t==92)shoot(f,'fsr',{x:cl(o.x+o.vx*6,-STG,STG),y:1500,vy:-34,n:5,big:1,life:70});if(t==126&&f.ch=='W'){f.fish={i:4,n:3+AB.has(f,'W1')};f.fa=2;sfx('throw',.8,1)}}});


}
for(const c of'LVXW')MV[c].su2=S2[c];
for(const c of'LVXW')LNP[c]={24:'23',25:'20',34:'11',35:'31',41:'11',52:'12',71:'31',72:'20',73:'31',74:'10',75:'12',82:'00',83:'10'};
Object.assign(CPY,{lsh:{y:430,vx:27,life:62},note:{y:410,vx:22,life:95},grf:{y:420,vx:25,life:85},rul:{y:430,vx:25,life:80}});Object.assign(CPN,{lsh:'空気砲',note:'音符',grf:'サインカーブ',rul:'三角定規'});for(const k of['lsh','note','grf','rul'])SHOT.add(k),RFL.add(k);
// ---- what flies
hPj=(old=>(p,a,d,pal,Y)=>{const k=MK[a.ch]||1,H=(d_,kd,o)=>({d:Math.round(d_*k),k:kd,hs:26,bs:15,kb:11,...o});switch(p.kind){
 case'lsh':return{r:70,h:H(p.d||42,'m',{kb:14})};
 case'note':if(!p.st)p.y=p.y+7.2*Math.cos(p.t*.21);if(p.st&&p.y<40){p.dead=1;dust(p.x,3,.8);fxl(16,(e,u)=>{const w=300*(.4+.6*u);fxp('vrg',p.x,GY+4,w,w*.24,0,.8*(1-u))},{back:true});return null}return{r:62,h:H(p.d||50,'m')};
 case'onpa':return{r:125,ev:9,h:H(27,'m',{hs:30,kb:9})};
 case'grf':{p.x0??=p.x;p.sg??=1;const D=Math.abs(p.x-p.x0);p.y=420+130*Math.sin(D/118)*p.sg;return{r:58,h:H(50,'m')}}
 case'rul':return{r:66,h:H(p.d||44,'m',{kb:12})};
 case'fsr':p.vy-=.5;if(p.y<70){p.dead=1;sfx(p.big?'quake':'land',p.big?1:.8,p.big?.9:1.3,p.x);dust(p.x,p.big?14:4,p.big?1.8:1);if(p.big){shake(36);G.crack={x:p.x,t:0}}const n=p.n,x=p.x,f=p.big?1:p.t%2?1:-1;fxl(p.big?34:20,(e,u)=>{const q=FSH[n],[W,H_]=FXD[q[1]],w=q[2]*(p.big?1.5:1);fxp(q[1],x+f*e.t*5,GY-80-(p.big?150:110)*4*u*(1-u),w*f,w*H_/W,f*(1.4-u*2.2),cl((1-u)*3))})}{const g=s2gd(d);return p.big?{r:200,ev:9,h:H(g?60:120,'h',{hs:30,bs:28,kb:20,up:22})}:{r:88,h:H(g?10:21,'m',{hs:34,bs:20,kb:2,up:d.gr?0:8,nj:1})}}}
 return old(p,a,d,pal,Y)})(hPj);
hHitPj=(old=>(p,a,d)=>{old(p,a,d);if(p.kind=='lsh')puffRing(p.x,GY-p.y,sgn(p.vx),210);if(p.kind=='note'){sfx('just',.7,.7+(p.n%5)*.12,p.x);hum(p.x,360,18,.7)}if(p.kind=='rul'||p.kind=='grf'){sfx('cut',.5,1.4,p.x);flashAt(p.x,GY-p.y,70,PAL.calc,8)}})(hHitPj);
hDraw=(old=>p=>{const y=GY-p.y,s=sgn(p.vx)||1,u=p.t+AL,g=cl(u/5),sh=(w,a=.45)=>cellQ(GLOW,p.x,GY+4,w,w*.17,0,0,0,0,a*cl(1-p.y/1100,.2,1),0);switch(p.kind){
 case'lsh':{sh(170);for(let i=0;i<3;i++){const z=(150-i*30)*g*(1+.06*Math.sin(u*.9+i)),x=p.x-s*i*46;cellQ(RING,x,y,z*.44,z,0,...PAL.glove[1],.5-.12*i,1);cellQ(RING,x,y,z*.38,z*.92,0,1,1,1,.85-.24*i,0)}return cellQ(GLOW,p.x,y,120*g,120*g,0,...PAL.glove[0],.5,1)}
 case'note':{const b=(p.n||0)%2,w=(b?128:104)*g;sh(150);return fxp(b?'vn2':'vn1',p.x,y,w,w*(b?.921:1.18),.2*Math.sin(u*.22)+(p.st?.35*s:0),1)}
 case'onpa':{const z=(250+u*7)*g;sh(300);return fxp('vsw',p.x-s*30,y,z*s,z*.97,0,.72*cl((p.life-p.t)/8))}
 case'grf':{const x0=p.x0??p.x,D=Math.abs(p.x-x0),f=v=>GY-420-130*Math.sin(v/118)*(p.sg||1);sh(150);let q=null;for(let v=Math.max(0,D-430);v<=D+.1;v+=Math.max(6,Math.min(430,D)/16)){const r=[x0+s*v,f(v)];if(q){const a=cl((v-D+430)/430);ray(...q,...r,16*a+2,PAL.calc[2],.5*a);ray(...q,...r,8*a+1,PAL.calc[0],.95*a)}q=r}const r=Math.atan2(-Math.cos(D/118)*(p.sg||1)*1.1,1);cellQ(GLOW,p.x,y,150,150,0,...PAL.calc[1],.6,1);for(const k of[2.5,-2.5])ray(p.x+s*26*Math.cos(r),y+26*Math.sin(r),p.x+s*(26*Math.cos(r)+58*Math.cos(r+k)),y+26*Math.sin(r)+58*Math.sin(r+k),11,PAL.calc[0],1);return}
 case'rul':sh(170);return SQ3.d({x:p.x,y,z:-60*Math.sin(u*.12),w:185*g,sp:s*u*.40,pi:.75+.3*Math.sin(u*.16),ro:-s*.22});
 case'fsr':{const q=FSH[p.n],[W,H]=FXD[q[1]],w=q[2]*(p.big?1.7:1);cellQ(GLOW,p.x,GY+4,w*.9,w*.15,0,0,0,0,.6*cl(1-p.y/1700,.15,1),0);return fxp(q[1],p.x,y,w,w*H/W,1.45+.12*Math.sin(u*.6),1)}}
 old(p)})(hDraw);
// ---- the fish in his hands. with a fish he stands, walks, guards and jumps in pictures of their own: both fists around the tail.
// for each picture: how far up the fish points (deg), where the fists are, 1 = the fish lies in front of the body and the fingers go over it
const FHD={71:[128,-46,477,1],72:[122,-103,507,1],73:[5,141,384,1],22:[64,111,462,1],56:[-28,140,249,1],64:[118,17,495,1],20:[152,65,122,1],44:[140,58,291,1],32:[204,-3,214,1],65:[150,-79,327,1],63:[172,56,57,1],10:[142,-20,345,1],13:[142,-68,408,1],11:[142,34,420],12:[20,246,405],21:[150,-146,298],23:[152,-198,254],24:[140,-185,475],25:[160,-140,216],31:[62,187,495],61:[166,-112,335],62:[118,-77,430],45:[172,-72,294],'00':[142,34,420],'03':[140,67,451]},
 FSW={a1:'w1',a2:'w2',a3:'w3',fk:'w3',up:'wu',aj:'wj',aj2:'wj',hv:'w3'},FCP={'00':'71','03':'22',11:'61',21:'64',31:'71'},
 // how far from the middle each one is held (part of its length), and how far off its middle line the tail sits
 FGR=[[.40,-.03],[.285,.013],[.25,.005],[.312,.013],[.316,.01],[.33,.065]],
 fshOut=f=>f.fish&&!f.gone&&!['down','fin'].includes(f.st)&&!/^su/.test(f.mv||'')&&!(f.mv=='s1'&&f.t<57)&&f.mv!='s2'&&f.mv!='s3'&&f.mv!='jg',
 // the upper half rides on the legs, between two ticks as well
 ride=f=>{const a=f.wo??f.wp,v=f.wp-a,p=((a+(v-Math.round(v))*AL)%1+1)%1*40,i=Math.floor(p),g=n=>META['WA'+String(n%40).padStart(2,'0')],A=g(i),B=g(i+1);return[mix(A.ox,B.ox,p-i),mix(A.up,B.up,p-i)]},
 fshAt=f=>{const w=/^WA/.test(f.pose),h=FHD[w?71:f.pose.slice(1)]||FHD['00'],m=w?ride(f):[0,0];return[h[0],h[1]+m[0],h[2]+m[1],h[3]]},
 fshHand=f=>{const h=fshAt(f),s=f.sc||1;return[f.x+f.face*h[1]*s,GY-f.y-h[2]*s,h[0]]},
 // laid on with the very numbers the body was laid on with, so the two can never drift apart
 fshOn=(f,k,d)=>{const h=fshAt(f),q=FSH[f.fish.i],[W,H]=FXD[q[1]],L=q[2],g=FGR[f.fish.i],A=spAt(META[k],{...d,ox:0,oy:0}),wag=0,
   put=(a,al)=>{const c=Math.cos(a),s=Math.sin(a),B=(u,v)=>A(h[1]+(c*u-s*v)*L,h[2]+(s*u+c*v)*L),p=B(g[0],g[1]),t=B(g[0]+.1,g[1]),dx=(t[0]-p[0])*10,dy=(t[1]-p[1])*10,l=Math.hypot(dx,dy);fxp(q[1],p[0],p[1],l*d.face,l*H/W,d.face>0?Math.atan2(dy,dx):Math.atan2(-dy,-dx),al*(d.alpha??1))},v=(f.fa-f.fb),a=mix(f.fb,f.fa,AL)+wag;
  if(f.st=='atk'&&Math.abs(v)>.12)for(const n of[2,1])put(a-v*n*.75,n==1?.34:.17);put(a,1)};
poseOf=(old=>f=>{old(f);if(f.ch!='W')return;f.wo=f.wn;f.wn=f.wp;if(!fshOut(f)||f.pose=='W30')return;const p=f.pose.slice(1);f.pose=p[0]=='w'?'WA'+p.slice(1):f.st=='atk'?f.pose:'W'+(FCP[p]||p)})(poseOf);
F.prototype.start=(old=>function(m,x){old.call(this,m,x);if(this.ch=='W'&&this.fish&&FSW[m]){this.m=MV.W[FSW[m]+this.fish.i];this.wt0=0;this.fsh_=0}})(F.prototype.start);
F.prototype.reset=(old=>function(){old.call(this);Object.assign(this,{fish:null,fa:1.9,fb:1.9,fnx:null,hzx:null,cal:0,nt:0,ntT:0,tri:0,fsh_:0})})(F.prototype.reset);
// knocked off his feet = the fish is gone too: it tumbles away, bounces once and lies there for a moment. he has to fish again
const fshLose=f=>{const h=fshAt(f),q=FSH[f.fish.i],[W,H]=FXD[q[1]],F_=f.face,[x0,y0]=fshHand(f),a0=f.fa,L=q[2],rest=GY-L*H/W*.36,big=f.fish.i>3;f.fish=null;
 let x=x0+Math.cos(a0)*L*.3*F_,y=Math.min(rest-1,y0-Math.sin(a0)*L*.3),vx=-F_*(big?13:15),vy=big?-11:-15,r=a0,vr=big?.10:.17,n=0,t0=-1;sfx('swH',.6,1.2,x);
 fxl(96,(e,u)=>{const k=Math.floor(e.t)-Math.floor(t0);for(let i=0;i<k;i++){if(n<2){vy+=.85;x+=vx;y+=vy;r+=vr;if(y>=rest&&vy>0){y=rest;n++;vy*=-.34;vx*=.45;if(n==1){sfx('land',big?.9:.5,big?.8:1.5,x);dust(x,big?6:3)}}}else{r=mix(r,Math.PI*Math.round(r/Math.PI),.25);x+=vx;vx*=.8}}t0=e.t;
  const c=Math.cos(r)*F_,s=-Math.sin(r);cellQ(GLOW,x,GY+4,L*.9,L*.13,0,0,0,0,.6*cl((1-u)*4),0);fxp(q[1],x,y,L*F_,L*H/W,Math.atan2(s*F_,Math.cos(r)),cl((1-u)*4))},{back:true})};
hStep=(old=>f=>{old(f);if(f.nt&&--f.ntT<=0)f.nt=0;const w=f.fish;if(!w||f.ch!='W')return;if(f.st=='launch'||f.st=='thrown'||f.st=='down')return fshLose(f);const g=fshHand(f)[2]*Math.PI/180;f.fb=f.fa;f.fa=mix(f.fa,g,f.st=='atk'?.5:.24);
 if(f.st=='atk'&&f.m&&f.m.fw&&f.touch&&!f.fsh_){f.fsh_=1;w.n--;if(w.i==5&&f.touch){sfx('cut',1,.55);sfx('ko',.6,.8);shake(26)}else if(!w.i)sfx('guard',.5,.6)}
 if(w.n<=0&&!(f.st=='atk'&&f.m&&f.m.fw)){f.fish=null;const[x,y]=fshHand(f),q=FSH[w.i],[W,H]=FXD[q[1]],F_=f.face;sfx('poof',.6,1.3);fxl(28,(e,u)=>fxp(q[1],x-F_*e.t*9,y-e.t*15+e.t*e.t*.95,q[2]*F_,q[2]*H/W,-F_*e.t*.2,cl((1-u)*3)))}})(hStep);
// ---- what each is good at: a blow worked out beforehand, and every fourth note a chord
hMulJ=(old=>(a,d)=>{let m=old(a,d);if(a.ch=='L'&&a.m&&a.m.gl&&a.cal)m*=1+(.18+.08*AB.has(a,'L1'))*a.cal;if(a.ch=='V'&&a.nt==3)m*=1.45+.25*AB.has(a,'V1');if(a.ch=='X'&&AB.has(a,'X1')&&Math.abs(a.x-d.x)>330)m*=1+.25*AB.has(a,'X1');return m})(hMulJ);
hAfter=(old=>(a,d,h,o)=>{old(a,d,h,o);
 if(a.ch=='L'&&!a.cg){if(a.m&&a.m.gl){if(a.cal){puffRing(d.x-a.face*30,GY-d.y-380,a.face,160+110*a.cal,18);if(a.cal==3)UI.say('計算どおり!','ctr',40,a.side)}a.cal=0}else if((a.cal||0)<3){a.cal=(a.cal||0)+1;if(a.cal==3)sfx('just',.5,1.5)}}
 if(a.ch=='V'&&!a.cg&&!/^su/.test(a.mv||'')&&G.tick-(a.ntk??-99)>5){a.ntk=G.tick;a.nt=(a.nt||0)+1;a.ntT=110;sfx('just',.5,.62*[1,1.26,1.498,2][(a.nt-1)%4],d.x);if(a.nt>=4){a.nt=0;for(const i of[1,1.26,1.498])sfx('just',.6,.62*i,d.x);hum(d.x,760,26,1);shake(12);UI.say('和音!','ctr',36,a.side)}}})(hAfter);
// あきまさ measures: a plain blow or a move that lands at just the right distance counts for more. two thin marks on the floor show where that is
const RUL=[300,400],rulOn=(a,d)=>{const x=Math.abs(a.x-d.x);return x>=RUL[0]&&x<=RUL[1]};
hMulJ=(old=>(a,d)=>old(a,d)*(a.ch=='X'&&!a.cg&&!/^su/.test(a.mv||'')&&rulOn(a,d)?1.28:1))(hMulJ);
hAfter=(old=>(a,d,h,o)=>{old(a,d,h,o);if(a.ch=='X'&&!a.cg&&!/^su/.test(a.mv||'')&&h.d>12&&rulOn(a,d)){sfx('just',.45,1.6,d.x);if(G.tick-(a.rlT??-99)>50)UI.say('ぴったり!','just',40,a.side);a.rlT=G.tick}})(hAfter);
hOver=(old=>f=>{old(f);const d=f.op;if(f.ch!='X'||G.phase!='fight'||G.fin||!f.gr||f.st=='down'||inSu(f)||!d)return;const x=Math.abs(f.x-d.x),al=cl((x-150)/90)*cl((640-x)/90),F=d.x<f.x?-1:1,on=rulOn(f,d);if(al<=0)return;const c=PAL.calc[on?0:1],y=GY+10,q=(on?.95:.5)*al;
 ray(f.x+F*RUL[0],y,f.x+F*RUL[1],y,on?6:4,c,q);for(let i=0;i<=5;i++){const e=i%5?0:1,X=f.x+F*(RUL[0]+20*i);ray(X,y-(e?15:8),X,y+(e?15:8),e?5:3,c,q)}})(hOver);
// ---- the last blow of the match
hFin=(old=>(t,a,d,pal)=>{const F=G.fin,c=a.ch,s=a.face,mid=(a.x+d.x)/2;if(!'LVXW'.includes(c))return old(t,a,d,pal);F.cam=t<14?[mid,GY-300,1.35]:F.cam;
 const say=()=>{F.cam=[a.x,GY-400,1.2];a.fp='31';UI.talk(a,CH[c].line)},fall=(g=1.2)=>{d.vy-=g;d.y=Math.max(0,d.y+d.vy);if(d.y<=0){d.rot=0;d.st='down';sfx('land',1);dust(d.x,9);shake(10);return 1}},big=(x,y,n)=>{sfx('ko',1);sfx('hitH',1);sfx('explode',.9,1);impact(x,y,n,pal[0],.2);rgbF(pal[0],.6);shake(50)};
 if(t==1){d.st='hurt';d.y=0;d.rot=0;a.fp='00';F.dn=0}if(!d.gone)d.pose=d.ch+(F.dn?'33':F.up?flyK(d):'32');if(t>14&&t<150)G.dark=mix(G.dark,.45,.07);if(t>150)G.dark=mix(G.dark,.2,.07);
 const blown=(v,w)=>{d.x+=F.vx;d.rot+=s*.3;F.cam=[mix(a.x,d.x,.5),GY-380,.95];if(Math.abs(d.x)>STG-50&&F.vx*d.x>0){F.vx*=-.12;sfx('quake',1);shake(34);dust(d.x,12,1.6);shards(d.x,GY-d.y-100,18,[.42,.40,.42],1.4)}if(fall())F.dn=1};
 if(c=='L'){if(t==14){UI.name('答え合わせ',a);a.fp='71';F.cam=[a.x+s*60,GY-440,1.5]}if(at3(t,22,32,42)){sfx('just',.7,.8+t*.012);flashAt(a.x+s*70,GY-545,60,PAL.glove,10)}
  if(t==56){a.fp='73';sfx('grav',1,1.2);F.cam=[mid,GY-320,1.15]}if(t>56&&t<100){if(t%2){const q=rnd(TAU),r=rnd(140,330);P({x:a.x+s*60+Math.cos(q)*r,y:GY-280+Math.sin(q)*r,vx:-Math.cos(q)*r*.08,vy:-Math.sin(q)*r*.08,l:12,s0:26,s1:4,k:GLOW,pal:PAL.glove,a:.8})}if(t%12==0)shake(6+(t-56)*.3)}
  if(t==100){a.fp='61';sfx('dash',1,.8)}if(t>=100&&t<108)a.x=mix(a.x,d.x-s*330,.4);if(t==108){a.fp='52';big(d.x,GY-400,9);puffRing(d.x-s*40,GY-420,s,760,28);F.up=1;d.st='launch';d.y=140;d.vy=11;F.vx=s*46}if(t>108&&F.up&&!F.dn)blown();if(t==205)say()}
 if(c=='V'){if(t==14){UI.name('最後の一音',a);a.fp='52';F.cam=[mid,GY-320,1.1]}if(t>=22&&t<96){if((t-22)%6==0){const i=(t-22)/6|0;sfx('just',.8,.62*[1,1.122,1.26,1.335,1.498,1.682,1.888,2][i%8]*(i>7?2:1));shoot0(a,d,s,i)}if((t-34)%12==0&&t>30){sfx('hitM',.8,1.1,d.x);d.rot=(t%24==10?.10:-.10)*s;hum(d.x,340,16,.7)}}
  if(t==98){d.rot=0;a.fp='71';F.cam=[mid,GY-400,1]}if(t==112){const x=d.x;fxl(66,(e,u)=>{const k=cl(e.t/10),y=GY-430-(1-k*k)*1400;fxp('vgc',x,y,540,971,0,cl((1-u)*5))});a.fp='72'}
  if(t==122){for(const i of[.31,.62,.78,.93,1.24])sfx('just',.9,i);big(d.x,GY-200,9);hum(d.x,2400,40,1);G.crack={x:d.x,t:0};dust(d.x,22,2);d.gone=1}if(t==178){d.gone=0;F.dn=1;d.st='down';d.rot=0}if(t==205)say()}
 if(c=='X'){if(t==14){UI.name('かこって、終わり',a);a.fp='72';sfx('guard',.9,1.4);F.cam=[mid,GY-280,1.05];const x=d.x;fxl(150,(e,u)=>{const g=cl(e.t/40),al=cl((1-u)*6);floorRing(x,330,g,al,PAL.calc,11);if(e.t<42){const p=g*TAU-Math.PI/2;fxp('xcp',x+Math.cos(p)*330,GY-100+Math.sin(p)*56,130,225,.12*Math.cos(p),1)}if(e.t>44)floorRing(x,215,cl((e.t-44)/16),al*.8,PAL.calc,7)})}if(t>14&&t<54&&t%5==0)sfx('move',.7,1+t*.015);
  if(t==60){a.fp='71';sfx('grav',.9,1.4)}if(t>=72&&t<102&&(t-72)%6==0){const i=(t-72)/6,A=i*1.26,x=d.x;sfx('cut',.8,1.1+i*.06);d.rot=(i%2?.09:-.09);shake(9);const x0=x+Math.cos(A)*330,y0=GY-330+Math.sin(A)*300,x1=x-Math.cos(A)*330,y1=GY-330-Math.sin(A)*300;fxl(46-i*6,(e,u)=>ray(x0,y0,mix(x0,x1,cl(e.t/4)),mix(y0,y1,cl(e.t/4)),8,PAL.calc[0],cl((1-u)*3)))}
  if(t==112){a.fp='52';d.rot=0;big(d.x,GY-380,9);sfx('cut',1,.7);shards(d.x,GY-300,30,[.98,.78,.12],1.5);F.up=1;d.st='launch';d.y=100;d.vy=22;F.vx=s*9}if(t>112&&F.up&&!F.dn)blown();if(t==205)say()}
 if(c=='W'){if(t==14){UI.name('今日いちばんの大物',a);a.fp='30';F.cam=[mid,GY-320,1.05]}if(t==26){a.fp='34';sfx('swH',1,1);F.x=d.x;const x=d.x;fxl(66,(e,u)=>{const w=300+360*cl(e.t/60);cellQ(GLOW,x,GY+6,w*1.3,w*.25,0,.02,.12,.16,.85*cl(e.t/10),0);for(let i=0;i<2;i++){const q=(e.t*.03+i*.5)%1;cellQ(RING,x,GY+6,w*(.35+.8*q),w*(.35+.8*q)*.18,0,.8,.97,1,.6*(1-q),0)}},{back:true})}
  if(t==46){a.fp='35';sfx('move',1,1.6)}if(t>46&&t<90&&t%7==0){shake(5+(t-46)*.35);sfx('quake',.4,1.3);dust(d.x,4,1.2);d.rot=(t%2?.05:-.05)}
  if(t==92){a.fp='52';d.rot=0;big(d.x,GY-300,9);G.crack={x:d.x,t:0};dust(d.x,20,2);F.up=1;d.st='launch';d.y=300;d.vy=39;for(let i=0;i<34;i++)P({x:d.x+rnd(-150,150),y:GY-10,vx:rnd(-14,14),vy:-rnd(14,38),g:.95,l:44,s0:rnd(18,40),s1:6,k:GLOW,pal:PAL.sea,a:.8});const x=d.x;fxl(56,(e,u)=>{const v=e.t<13?1.08*Math.sin(cl((e.t+1)/13)*1.57):e.t<34?1.08:1.08*(1-cl((e.t-34)/20)**2);whaleD(x,v,s)},{back:true})}
  if(t>92&&F.up&&!F.dn){d.rot+=.13;d.x=mix(d.x,cl(F.x+s*170,-STG,STG),.03);F.cam=[mix(a.x,F.x,.6),GY-Math.max(360,Math.min(760,d.y*.55)),.82];if(fall(1.15))F.dn=1}if(t==205)say()}
 if(t==330)finishGame()})(hFin);
const at3=(t,...l)=>l.includes(t),whaleD=(x,g,F)=>{const S=SHT.wwh;if(!S||g<=.02)return;const q=Math.min(1,g);quad(S.t,x,GY+10-900*q/2-(g>1?(g-1)*900:0),388*F,900*q,0,0,0,1,q,1,1,1,1,0)},
 shoot0=(a,d,s,i)=>{const x0=a.x+s*220,x1=d.x-s*30;fxl(20,(e,u)=>{const x=mix(x0,x1,u),b=i%3==1;fxp(b?'vn2':'vn1',x,GY-400-90*Math.sin(u*3.1+i),b?130:106,b?120:125,.2*Math.sin(e.t*.3),cl(u*6)*cl((1-u)*5))})};
