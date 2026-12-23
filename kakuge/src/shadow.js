// ---------- shadow enemies: living silhouettes drawn from a moving skeleton (distance field), never from pictures
// two steps: the distance field goes once into a small texture that hugs the body, then the screen only reads it
const NC=24,FW=MB?208:272,pF0=prog(QV,HP+`varying vec2 v;uniform vec4 box;uniform vec4 s[${NC}];uniform vec2 r[${NC}];void main(){vec2 V=mix(box.xy,box.zw,v);float d=9.;vec2 N=vec2(0.);for(int i=0;i<${NC};i++){vec2 p=V-s[i].xy,b=s[i].zw-s[i].xy;float h=clamp(dot(p,b)/(dot(b,b)+1e-5),0.,1.),q=length(p-b*h)-mix(r[i].x,r[i].y,h);float w=clamp(.5+.5*(d-q)/.024,0.,1.);d=mix(d,q,w)-.024*w*(1.-w);N=mix(N,(p-b*h)/max(length(p-b*h),1e-4),w);}gl_FragColor=vec4(d/.14+.5,(d+.2)/.8,N*.5+.5);}`),
pD=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform sampler2D fd;uniform vec4 box;uniform vec4 e1,e2;uniform vec3 rim,ec;uniform vec4 flash;uniform float tm,diss,alpha,slant;
float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float eye(vec4 e,float sl){vec2 q=v-e.xy;q.y-=q.x*sl;return length(q/e.zw);}
void main(){vec4 F=texture2D(fd,(v-box.xy)/(box.zw-box.xy));float d=mix((F.x-.5)*.14,F.y*.8-.2,step(.49,abs(F.x-.5)));vec2 N=F.zw*2.-1.;
 float n=ns(v*7.+vec2(tm*.4,-tm*1.6)),n2=ns(v*17.+vec2(-tm*.7,-tm*2.6));float dd=d+(n-.5)*.022+(n2-.5)*.010;float a=dn(.005,-.005,dd);
 float up=smoothstep(-.1,1.,v.y);vec3 c=vec3(.012,.006,.02)+rim*.06*n*smoothstep(-.12,0.,d);float li=smoothstep(-.15,.95,dot(N,vec2(-.42,.9)));c+=rim*exp(-sq((dd+.004)*95.))*(.10+1.05*li)*(.55+.6*n2);c+=rim*.16*li*smoothstep(-.05,-.004,dd);
 float sm=exp(-max(dd,0.)*15.)*smoothstep(.34,.85,n*.7+n2*.45)*.85*(1.-a);
 float E1=eye(e1,slant),E2=eye(e2,-slant),E=min(E1,E2);c=mix(c,ec,dn(1.1,.8,E)*a);c=mix(c,vec3(1.,.95,.9),dn(.55,.2,E)*a);vec3 g=ec*exp(-E*.55)*.75;
 float keep=diss>0.?smoothstep(diss*1.25-.12,diss*1.25,n*.6+n2*.4+(1.-v.y)*.12):1.;c+=rim*2.*(diss>0.?(1.-smoothstep(0.,.10,abs(n*.6+n2*.4+(1.-v.y)*.12-diss*1.25))):0.);
 c+=flash.rgb*flash.a*(1.9*exp(-sq((dd+.012)*34.))+.10);float A=(a+sm)*keep;gl_FragColor=vec4(c*a*keep+g*keep*(.5+a),A)*alpha*k.a;}`);
// hip, chest, head, handFront, handBack, footFront, footBack  (body height = 1, facing right, y up)
const PO={'00':[0,.47,.04,.72,.09,.89,.25,.62,.13,.55,.16,0,-.15,0],'03':[-.03,.45,0,.70,.03,.86,.18,.84,.15,.73,.17,0,-.17,0],'20':[0,.28,.08,.50,.14,.66,.25,.40,.05,.35,.17,0,-.16,0],'21':[0,.5,.05,.74,.1,.9,.22,.88,-.16,.76,.15,.24,-.08,.16],'32':[0,.46,-.1,.68,-.2,.82,.13,.80,-.22,.5,.2,.02,-.09,0],'33':[0,.075,-.24,.075,-.4,.08,-.1,.03,-.52,.03,.42,.03,.36,.06],'31':[0,.48,-.02,.75,0,.93,.32,1.02,-.32,1.0,.16,0,-.16,0],
wP:[-.04,.44,-.07,.68,0,.85,-.25,.66,.2,.72,.18,0,-.2,0],xP:[.08,.44,.2,.68,.27,.84,.63,.72,-.02,.56,.3,0,-.24,0],xQ:[.10,.44,.2,.69,.27,.85,.02,.6,.64,.70,.3,0,-.24,0],wK:[-.02,.40,.02,.64,.08,.8,.18,.66,-.1,.56,.1,.1,-.12,0],xK:[.04,.5,-.06,.72,-.08,.88,.1,.72,-.2,.6,.62,.6,-.02,0],wO:[-.03,.46,-.07,.74,0,.9,.02,1.16,-.1,1.12,.17,0,-.2,0],xO:[.1,.36,.28,.52,.37,.64,.52,.10,.45,.13,.28,0,-.2,0],
bl:[-.05,.2,.05,.28,.1,.26,.12,.14,0,.36,.1,.12,-.1,.12],ru:[.05,.42,.28,.58,.41,.65,.32,.42,.02,.5,.22,0,-.22,.1],wW:[-.03,.45,-.09,.7,-.02,.87,-.5,.86,.2,.68,.18,0,-.2,0],xW:[.06,.45,.17,.68,.24,.83,1.02,.46,-.04,.55,.26,0,-.22,0],wL:[-.02,.3,.02,.52,.08,.68,-.42,.2,.1,.42,.18,0,-.18,0],xL:[.05,.28,.18,.46,.24,.62,.96,.06,-.02,.42,.26,0,-.2,0],xS:[.08,.44,.18,.68,.24,.85,.42,.62,.75,.60,.3,0,-.24,0],wS:[-.05,.44,-.03,.7,.03,.87,.2,.66,-.32,.66,.18,0,-.2,0],
ho:[.0,.45,.0,.7,.06,.87,.02,.62,-.06,.48,.17,0,-.18,0],hw:[-.05,.44,-.1,.7,-.02,.87,-.2,1.02,-.3,.9,.2,0,-.2,0],hx:[.1,.4,.24,.62,.32,.77,.56,.34,.4,.42,.3,0,-.24,0],hu:[.06,.46,.12,.74,.14,.92,.36,1.12,.22,1.0,.24,0,-.2,0]};
// t torso radii, h head radius, a arm lengths, l leg lengths, q arm/hand radii, g leg/foot radii
const SH=(o)=>Object.assign({t:[.098,.125],hr:.078,al:[.2,.2],ll:[.25,.25],q:[.036,.03,.05],g:[.056,.036,.045],st:420,rim:[.95,.12,.28],ec:[1,.12,.2],ey:.018},o);
const LINES='shad';Object.assign(CH,{
z:{name:'ザコ影',hp:300,walk:4.6,back:3.4,jump:25,dash:20,w:62,h:480,mv:[['e1',0,300,5],['e2',230,560,2],['e3',0,290,2]],pref:240,rest:[34,80],gd:.12,sh:SH({H:500,x:'z'})},
d:{name:'デカ影',hp:620,walk:3,back:2,jump:20,dash:14,w:120,h:640,arm:1,heavy:1,mv:[['d1',0,430,5],['d2',260,900,3],['d3',0,1200,2]],pref:290,rest:[50,95],gd:0,sh:SH({H:650,t:[.17,.19],hr:.066,al:[.23,.2],ll:[.2,.2],q:[.07,.06,.10],g:[.09,.065,.07],x:'d',ey:.015,rim:[.95,.35,.1]})},
t:{name:'トゲ影',hp:400,walk:5,back:4,jump:24,dash:20,w:74,h:420,thorn:1,mv:[['t1',300,1500,5],['t2',0,280,4],['e1',0,280,2]],pref:420,rest:[40,80],gd:.5,sh:SH({H:460,t:[.12,.13],x:'t',rim:[.75,.2,.95]})},
s:{name:'盾影',hp:430,walk:3.8,back:3,jump:22,dash:16,w:76,h:520,shield:1,mv:[['s1',0,300,4],['s2',150,430,4],['s3',330,1000,2]],pref:330,rest:[46,90],gd:0,sh:SH({H:540,x:'s',rim:[.2,.45,1]})},
l:{name:'ノッポ影',hp:430,walk:4,back:4.6,jump:24,dash:20,w:56,h:740,mv:[['l1',150,700,4],['l2',120,640,4],['l3',0,480,2]],pref:560,rest:[40,80],gd:.1,sh:SH({H:720,t:[.052,.06],hr:.05,al:[.3,.32],ll:[.27,.27],q:[.022,.02,.034],g:[.032,.022,.03],x:'l',ey:.012,rim:[.03,.42,.24]})},
w:{name:'双子影',hp:480,walk:5.6,back:4.4,jump:27,dash:24,w:58,h:470,twin:1,mv:[['e1',0,300,4],['e2',220,560,3],['w1',200,900,2]],pref:260,rest:[36,74],gd:.25,sh:SH({H:490,x:'w',rim:[.95,.2,.7]})},
h:{name:'角の影武者',boss:'中ボス',line:'…通さぬ',hp:950,walk:5,back:3.6,jump:27,dash:24,w:92,h:620,heavy:1,mv:[['h1',0,310,5],['h2',300,1300,4],['h4',200,900,3],['h3',0,420,2]],pref:290,rest:[28,58],gd:.3,sh:SH({H:640,t:[.12,.15],hr:.08,q:[.05,.042,.066],g:[.07,.05,.055],x:'h',rim:[1,.25,.1]})},
q:{name:'四本腕の影',boss:'中ボス',line:'手は、足りておる',hp:1050,walk:5.4,back:4.4,jump:27,dash:24,w:80,h:600,mv:[['q1',0,330,5],['q2',0,240,2],['q3',320,1500,4],['q4',260,1500,3]],pref:320,rest:[24,54],gd:.35,sh:SH({H:620,t:[.09,.13],x:'q',rim:[.3,.4,1],ec:[.4,.8,1]})},
f:{name:'麦わらの影',boss:'ラスボス',line:'……ええ土や',hp:1500,walk:5.6,back:4.4,jump:27,dash:24,w:84,h:680,last:1,mv:[['f1',0,430,5],['f2',0,400,3],['f3',250,1600,3],['f4',350,1600,3],['f5',420,1600,2]],pref:340,rest:[20,46],gd:.4,sup:'収穫',sh:SH({H:690,t:[.10,.12],x:'f',rim:[1,.62,.15],ec:[1,.75,.2],idle:'ho'})}});
const pk=(...a)=>a.filter((v,i)=>i%2==0).map((v,i)=>[v,a[i*2+1]]);const hb=(a,b,x0,x1,y0,y1,d,k,o)=>({a,b,x:[x0,x1],y:[y0,y1],d,k,hs:k=='h'?28:23,bs:k=='h'?17:14,kb:k=='h'?18:10,...o});
const E1={p:pk(0,'wP',17,'xP'),T:42,h:[hb(17,21,0,300,250,500,42,'m')],go:10,sw:'swL'},E2={p:pk(0,'wK',14,'21',22,'xK'),T:99,h:[hb(20,46,-20,270,-20,280,46,'m')],sw:'swL'},E3={p:pk(0,'wP',13,'xP',24,'xQ',38,'wP',44,'xP'),T:66,h:[hb(13,16,0,290,250,500,20,'l'),hb(24,27,0,290,250,500,20,'l'),hb(44,48,0,320,250,500,40,'h',{up:12})],go:10,sw:'swL'};
Object.assign(MV,{z:{e1:E1,e2:E2,e3:E3},
d:{d1:{p:pk(0,'wO',36,'xO'),T:84,arm:1,h:[hb(36,40,-30,430,0,620,104,'h',{gb:1,up:12})],sw:'swH'},d2:{p:pk(0,'wS',26,'ru'),T:82,arm:1,h:[hb(27,52,0,220,0,520,72,'h',{kb:28,up:10})]},d3:{p:pk(0,'31',30,'20'),T:78,arm:1}},
t:{t1:{p:pk(0,'20',22,'bl',78,'32'),T:122,h:[hb(24,74,-120,140,0,280,62,'h',{up:13})]},t2:{p:pk(0,'20',20,'bl'),T:62,h:[hb(20,27,-290,290,0,470,58,'h',{up:13})]},e1:E1},
s:{s1:{p:pk(0,'wP',18,'xP'),T:50,h:[hb(18,23,0,300,150,520,54,'h',{kb:26,up:9})],go:16,sw:'swH'},s2:{p:pk(0,'wS',24,'xS'),T:58,h:[hb(24,28,60,470,220,440,60,'m')],sw:'swH'},s3:{p:pk(0,'03',26,'ru'),T:84,h:[hb(27,58,0,230,0,520,64,'h',{kb:24,up:12})]}},
l:{l1:{p:pk(0,'wW',24,'xW'),T:62,h:[hb(24,29,40,790,335,560,52,'m',{kb:14})],sw:'swH'},l2:{p:pk(0,'wL',26,'xL'),T:62,h:[hb(26,31,20,730,0,120,48,'h',{up:14,kb:6})],sw:'swH'},l3:{p:pk(0,'wO',32,'xO'),T:78,h:[hb(32,36,0,520,0,600,88,'h',{up:12})],sw:'swH'}},
w:{e1:E1,e2:E2,w1:{p:pk(0,'20',20,'ru'),T:66,h:[hb(21,40,-20,200,0,460,52,'h',{up:12})]}},
h:{h1:{p:pk(0,'wP',15,'xP',27,'xQ',42,'wO',54,'xO'),T:88,h:[hb(15,19,0,320,250,560,36,'m'),hb(28,32,0,320,250,560,36,'m'),hb(54,58,0,390,0,600,78,'h',{up:16})],go:13,sw:'swH'},h2:{p:pk(0,'20',28,'ru'),T:92,arm:1,h:[hb(29,62,0,240,0,520,86,'h',{kb:30,up:14,gb:1})]},h3:{p:pk(0,'20',24,'31'),T:66,arm:1,h:[hb(24,30,-420,420,0,640,58,'h',{kb:26,up:12})]},h4:{p:pk(0,'20',20,'21',46,'xO'),T:130,h:[hb(46,90,-160,220,-60,300,74,'h',{up:14})]}},
q:{q1:{p:pk(0,'wP',16,'xP',22,'xQ',28,'xP',34,'xQ',40,'wP',50,'xP'),T:82,h:[16,22,28,34].map(a=>hb(a,a+3,0,320,230,540,17,'l')).concat([hb(50,55,0,350,230,540,62,'h',{up:15,kb:22})]),go:14,sw:'swL'},q2:{p:pk(0,'31',22,'xP'),T:58,thr:[22,28,280],sw:'swH'},q3:{p:pk(0,'31',26,'xP'),T:72},q4:{p:pk(0,'20',20,'wO',36,'xO'),T:76,h:[hb(36,40,-20,370,0,600,74,'h',{up:14})],sw:'swH'}},
f:{f1:{p:pk(0,'hw',19,'hx',34,'hu'),T:66,h:[hb(19,24,-20,470,60,520,58,'m',{kb:12}),hb(34,40,-20,430,150,760,62,'h',{up:22,kb:7})],go:14,sw:'swH'},f2:{p:pk(0,'hw',30,'xO'),T:78,arm:1,h:[hb(30,35,-20,450,0,650,96,'h',{gb:1,up:14})],sw:'swH'},f3:{p:pk(0,'31',18,'hx'),T:60},f4:{p:pk(0,'hw',20,'hu'),T:78},f5:{p:pk(0,'hw',46,'hx'),T:112,arm:1,name:'収穫'}}});
// what each enemy move does over time
const warn=(f,c=PAL.shad)=>{sfx('move',.8,.6,f.x);const e=eyeAt(f);flashAt(e[0],e[1],44,c,14)};
const eyeAt=f=>{const k=f.sk,H=f.c.sh.H*(f.sc||1);return k?[f.x+f.face*k[4]*H,GY-f.y-k[5]*H]:[f.x,GY-f.c.h*.88]};
function slam(f,x,R=1){sfx('quake',.7);shake(24);dust(x,14,1.7);shards(x,GY-10,16,[.3,.22,.3],1);ring(x,GY-20,420*R,PAL.shad,20,1.3);G.crack={x,t:0};scorch(x,200,PAL.shad,160)}
function wave(f,x,both=1,sp=13,life=52){for(const s of both?[-1,1]:[f.face])shoot(f,'wave',{x:x+s*120,y:30,vx:s*sp,life})}
function eAtk(f,o){const t=f.t,m=f.mv,F_=f.face,toO=sgn(o.x-f.x);if(t==2)warn(f,f.m.arm||m=='q2'?PAL.gold:PAL.shad);
 switch(m){
 case'e2':if(t==14){f.vy=19;f.y=2;f.vx=F_*cl(Math.abs(o.x-f.x)/26,7,16);sfx('jump',.6)}if(t>20&&f.gr){f.set('land');f.stun=16;f.mv=f.m=null}break;
 case'd1':if(t==36){slam(f,f.x+F_*300);wave(f,f.x+F_*300)}break;
 case'd2':if(t>=26&&t<54){f.vx=F_*19;if(t%3==0)dust(f.x-F_*80,1,1)}break;
 case'd3':if(t==20){f.vy=15;f.y=2}if(t>30&&f.gr&&!f.stp){f.stp=1;slam(f,f.x,1.4);wave(f,f.x,1,16,75)}if(t<20)f.stp=0;break;
 case't1':if(t==22){sfx('dash',1,.8);f.dr=F_}if(t>=22&&t<78){f.vx=f.dr*24;f.rot+=f.dr*.42;if(t%2)flames(f.x,GY-70,2,70,PAL.shad,2,2,16);if(Math.abs(f.x)>=STG-4&&!f.bk){f.bk=1;f.dr*=-1;f.face*=-1;shake(12);sfx('land',1)}}if(t<22)f.bk=0;if(t==78){f.rot=0;UI.say('ふらふら','just',60,f.side)}break;
 case't2':if(t==20){sfx('swH',1);ring(f.x,GY-180,440,PAL.shad,16,1);for(let i=0;i<14;i++){const a=i/14*TAU;P({x:f.x,y:GY-180,vx:Math.cos(a)*30,vy:Math.sin(a)*30,l:12,s0:26,s1:4,k:STREAK,st:1,pal:PAL.shad,dr:.05})}}break;
 case's3':if(t>=26&&t<60)f.vx=F_*17;break;
 case'l3':if(t==32)slam(f,f.x+F_*330,.9);break;
 case'w1':if(t>=20&&t<40){f.vx=F_*30;if(t%2)flames(f.x,GY-240,2,90,PAL.shad,3,2,18)}break;
 case'h1':if(t==27||t==52)f.vx=F_*17;if(t==54)slam(f,f.x+F_*250,.8);break;
 case'h2':if(t<28&&t%3==0)dust(f.x-F_*60,1,.8);if(t>=28&&t<62){f.vx=F_*27;flames(f.x+F_*110,GY-360,2,90,PAL.shad,3,2,16);if(Math.abs(f.x)>=STG-4&&t<61){f.t=62;shake(20);sfx('quake',.5);f.set('hurt');f.stun=54;f.mv=f.m=null;UI.say('ふらふら','just',60,f.side)}}break;
 case'h3':if(t==24){sfx('ko',.35,.8);impact(f.x,GY-380,3,PAL.shad[0],.1);ring(f.x,GY-320,800,PAL.shad,24,2);shake(26)}break;
 case'h4':if(t==20){f.vy=32;f.y=2;f.vx=(o.x-f.x)/42;sfx('jump',1,.7)}if(t>46)f.vy-=1.1;if(t>30&&f.gr){slam(f,f.x+F_*60,1.2);wave(f,f.x);f.set('land');f.stun=34;f.mv=f.m=null}break;
 case'q3':if(t<26&&t%2)flames(f.x+rnd(-200,200),GY-rnd(380,640),1,54,PAL.blue,2,0,14);if(t==26){sfx('grav',.8,1.4);for(let i=0;i<4;i++)shoot(f,'orb',{x:f.x+F_*120,y:200+i*130,vx:F_*(13+i*1.4),vy:(1.5-i)*1.6,life:120,d:34})}break;
 case'q4':if(t==4){sfx('dash',1,.6);flames(f.x,GY-300,18,130,PAL.shad,5,2,20)}if(t>=4&&t<18){f.alpha=.02;f.inv=2}if(t==18){f.x=cl(o.x-o.face*190,-STG,STG);f.faceOp();f.alpha=1;flames(f.x,GY-300,16,130,PAL.shad,5,2,18);warn(f)}break;
 case'f2':if(t==30){slam(f,f.x+F_*330,1.1);wave(f,f.x+F_*300,0,17,70);if(f.ph2)wave(f,f.x+F_*300,1,11,90)}break;
 case'f3':if(t==18){sfx('throw',.8);const n=f.ph2?5:3;for(let i=0;i<n;i++){const x=cl(o.x+(i-(n-1)/2)*200,-STG,STG);shoot(f,'sprout',{x,y:0,dl:30+i*7,life:120});P({x:f.x+F_*100,y:GY-420,vx:(x-f.x)/24,vy:-9,g:.95,l:24,s0:26,s1:22,k:GLOW,pal:PAL.gold})}}break;
 case'f4':if(t>=22&&t<62&&t%(f.ph2?5:8)==0){if(t%2==0)sfx('fire',.3,1.6);shoot(f,'orb',{x:f.x+F_*150,y:520,vx:F_*rnd(9,19),vy:rnd(6,15),ay:.55,life:110,d:26,r:50})}break;
 case'f5':if(t<46){if(t%2)flames(f.x+rnd(-140,140),GY-rnd(600),2,70,PAL.gold,2,5,22);if(t==6)sfx('don',1,.8);G.dark=mix(G.dark,.7,.1);}if(t==46){const x0=f.x;f.x=cl(f.x+F_*1500,-STG,STG);sfx('swH',1,.7);sfx('explode',.8);rgbF([1,.85,.5],.6);impact(o.x,GY-230,6,PAL.gold[0],.14);POST.rings.push({x:(x0+f.x)/2,y:GY-200,r:700,d:22,t:0,k:1});G.cutl={x0,x1:f.x,t:0};if(Math.abs(o.x-(x0+f.x)/2)<Math.abs(f.x-x0)/2+80&&o.y<230)hurt(f,o,{d:150,k:'h',hs:30,bs:26,kb:14,up:20},o.x,GY-230,{sp:1,px:x0})}break}}
// shadows think: keep a distance, pick a move that reaches, rest, repeat
function aiE(f,o){const A=f.ai||(f.ai={cd:50,g:0,last:0,wm:0}),I=blank(),c=f.c,R=Math.random,L=G.opt.en;f.inp=I;if(G.phase!='fight')return;
 if(c.last&&!f.ph2&&f.hp<f.max*.5&&free(f)){f.ph2=1;f.inv=70;f.set('land');f.stun=70;sfx('gold',.6,.8);ring(f.x,GY-330,800,PAL.gold,34,2.4);impact(f.x,GY-400,5,PAL.gold[0],.14);shake(30);flames(f.x,GY-300,30,170,PAL.gold,20,8,40);UI.talk(f,'……本気、出すで');return}

 // held in a long combo: it bursts out
 if(f.st=='hurt'||f.st=='launch'){A.cd=Math.min(A.cd,8);if(o.combo>=(L.br||99)&&!(A.bt>G.tick)&&f.st=='hurt'&&!f.ice&&!f.bnd&&o.st!='rush'){A.bt=G.tick+420;f.set('idle');f.inv=26;A.cd=4;sfx('ko',.4,1.3);ring(f.x,GY-300,560,PAL.shad,22,1.6);boom(f.x,GY-300,330,PAL.shad,26);o.mv=o.m=null;o.set('gstun');o.stun=16;o.vx=sgn(o.x-f.x||1)*26;UI.say('ふりほどいた','ctr',50,f.side)}return}
 if(f.st=='atk'&&f.touch==2)A.cd=Math.min(A.cd,10/L.ag);
 if(c.twin&&!G.tw&&f.hp>0)G.tw={x:-f.x*.6,y:0,face:1,t:0,st:'idle',cd:150,c,sc:1,mv:null,m:null,sk:null,vx:0,wp:0,al:0,ch:f.ch,pose:'w00',tk:0};
 if(!free(f))return;const dx=o.x-f.x,d=Math.abs(dx),fw=dx>0?'r':'l',bw=dx>0?'l':'r';
 if(o.st=='atk'&&o.t<3&&d<430&&A.sn!=o.mvId){A.sn=o.mvId;if(R()<(c.gd+.10)*(L.sm||1))A.g=24}
 {const p=G.pj.find(p=>p.own!=f.side&&p.kind!='trap'&&p.kind!='wall'&&!p.seen&&Math.abs(p.x-f.x)<470);if(p){p.seen=1;if(R()<.34*(L.sm||1)){if(c.heavy||c.shield||R()<.4)A.g=26;else{I.u=1;I[fw]=1;return}}}}
 // a missed swing is an invitation
 if(o.st=='atk'&&!o.touch&&o.m&&o.m.h&&o.t>o.m.h[0].b&&d<620&&A.wp!=o.mvId){A.wp=o.mvId;if(R()<.4*(L.sm||1))A.cd=0}
 if(A.g>0&&!c.shield){A.g--;I.g=1;return}
 const go=()=>{if(A.wm){if(d<c.pref+(A.wm>0?0:120)&&A.wm>0||d>c.pref-20&&A.wm<0)A.wm=0;else I[A.wm>0?fw:bw]=1}else if(d>c.pref+70)A.wm=1;else if(d<c.pref-140&&d<420)A.wm=-1};
 if(A.cd>0){A.cd-=L.ag;go();return}
 if(o.st=='down'||o.st=='getup'||o.st=='thrown'){A.cd=10;go();return}
 let mv=c.mv.filter(m=>d>=m[1]-20&&d<=m[2]);if(mv.length>1)mv=mv.filter(m=>m[0]!=A.last||R()<.35);
 if(!mv.length){A.cd=3;go();return}let s=mv.reduce((q,m)=>q+m[3],0)*R();const m=mv.find(m=>(s-=m[3])<=0)||mv[0];A.last=m[0];f.faceOp();f.start(m[0]);A.wm=0;A.cd=rnd(...c.rest)*(f.ph2?.6:1)}
// the twin: a partner that circles behind the player and strikes in turn
function stepTwin(){const w=G.tw;if(!w)return;const f=G.f[1],o=G.f[0];w.t++;w.al=mix(w.al,f.dead?0:1,.06);if(f.dead||G.phase!='fight'){w.pose='w00';if(w.al<.03)G.tw=null;if(w)skel(w);return}
 const side=f.x<o.x?1:-1,tx=cl(o.x+side*390,-STG,STG);if(w.st=='idle'){const dx=tx-w.x;const go=Math.abs(dx)>50;w.vx=mix(w.vx,go?sgn(dx)*6.2:0,.2);w.x+=w.vx;w.face=sgn(o.x-w.x);w.wp=(w.wp+Math.abs(w.vx)/420)%1;w.pose=Math.abs(w.vx)>1?'ww00':'w00';if(--w.cd<=0&&Math.abs(o.x-w.x)<480&&f.st!='atk'){w.st='atk';w.t=0;warn(w)}}
 else{w.pose=w.t<26?'wwP':'wxP';if(w.t==24)sfx('swL',.7);if(w.t>=20&&w.t<30)w.x+=w.face*9;if(w.t==28){const b=[w.x-120,w.x+120].map(v=>v+w.face*130);if(over([...b,250,500],hurtbox(o)))hurt(f,o,{d:34,k:'m',hs:23,bs:13,kb:9},o.x,GY-400,{sp:1,px:w.x})}if(w.t>56){w.st='idle';w.cd=rnd(130,220)}}w.x=cl(w.x,-STG,STG);skel(w)}
// ---- skeleton: ease toward the pose of the moment
function skel(f){const c=f.c.sh,q=f.pose.slice(1),wk=/^w\d/.test(q);let T=(PO[wk||q=='00'?c.idle||'00':q]||PO['00']).slice();const tk=G.tick;
 if(wk){const n=RIG.walk.length,p=((f.wp||0)%1+1)%1*n,i=p|0,A=RIG.walk[i%n],B=RIG.walk[(i+1)%n],W=A.map((v,z)=>mix(v,B[z],p-i)),sx=c.st/(RIG.step*c.H),g=c.idle?.9:.55;for(let z=0;z<14;z++){const y=z&1;W[z]*=y?z>9?.9:.86:z>9?sx:1}W[2]+=.05;W[4]+=.09;for(let z=6;z<10;z++)W[z]=mix(W[z],T[z]+(z&1?0:(W[z]-.02)*.35),g);T=W}
 else if(q=='ru'){const a=(f.wp||0)*TAU+(q=='ru'?tk*.42:0),A=q=='ru'?.26:.17;T[10]=Math.cos(a)*A+.02;T[11]=Math.max(0,-Math.sin(a))*.11;T[12]=-Math.cos(a)*A;T[13]=Math.max(0,Math.sin(a))*.11;const bob=Math.abs(Math.sin(a))*.016;T[1]+=bob;T[3]+=bob;T[5]+=bob;if(!c.idle&&wk){T[6]-=Math.cos(a)*.07;T[8]+=Math.cos(a)*.07}}
 else if(q=='00'){const s=Math.sin(tk*.07+(f.side||0));T[3]+=.008*s;T[5]+=.012*s;T[7]+=.016*s;T[9]+=.013*s}
 if(q=='31'||q[0]=='w'&&!wk){const s=Math.sin(tk*1.4)*.006;T[6]+=s;T[8]-=s}
 if(!f.sk)f.sk=T.slice();const fast=q[0]=='x'||q=='hx'||q=='hu',r=fast?.62:wk?.5:f.st=='hurt'||f.st=='launch'?.4:.2;for(let i=0;i<14;i++)f.sk[i]+=(T[i]-f.sk[i])*r;{const w=f.wh||0;if(Math.abs(w)>.004&&!f.whk){f.sk[4]-=w*.26;f.sk[5]-=Math.abs(w)*.05;f.sk[2]-=w*.12;f.sk[6]+=w*.12;f.sk[8]+=w*.10}}f.s1=mix(f.s1||0,cl(-(f.vx||0)*.012,-.2,.2),.12);f.s2=mix(f.s2||0,f.s1*1.5,.1)}
const JS=new Float32Array(NC*4),JR=new Float32Array(NC*2);let jn=0;const cap=(x0,y0,x1,y1,a,b)=>{if(jn<NC){JS.set([x0,y0,x1,y1],jn*4);JR.set([a,b],jn*2);jn++}};
function ik(ax,ay,bx,by,l1,l2,s){const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1e-4;if(d>=l1+l2)return[ax+dx*l1/(l1+l2),ay+dy*l1/(l1+l2)];const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a))*s;return[ax+dx*a/d-dy*h/d,ay+dy*a/d+dx*h/d]}
const dGeo=gl.createBuffer(),dV=new Float32Array(32);
const FLD=[];
function geom(f){if(!f.sk)skel(f);const c=f.c.sh,k=f.sk,t=G.tick,q=f.pose.slice(1);jn=0;const[hx,hy,cx,cy,ex,ey,fx,fy,bx,by,px,py,rx,ry]=k,ball=q=='bl',[t0,t1]=c.t;
 cap(hx,hy,cx,cy,t0,t1);cap(cx,cy,ex,ey,c.hr*.55,c.hr*.6);cap(ex,ey,ex+.012,ey-.012,c.hr,c.hr*.92);
 const arm=(X,Y,s,o=0)=>{const S=[cx+o,cy+t1*.35-Math.abs(o)],m=ik(S[0],S[1],X,Y,...c.al,s);cap(S[0],S[1],m[0],m[1],c.q[0]*1.75,c.q[0]*1.12);cap(m[0],m[1],X,Y,c.q[0]*1.42,c.q[1]);cap(X,Y,X+.012,Y,c.q[2],c.q[2]*.92)};arm(fx,fy,1);arm(bx,by,1);
 const leg=(X,Y,o)=>{const m=ik(hx+o,hy-.01,X,Y+.045,...c.ll,1);cap(hx+o,hy-.01,m[0],m[1],c.g[0]*1.45,c.g[0]*.95);cap(m[0],m[1],X,Y+.045,c.g[0]*1.12,c.g[1]);cap(X-.02,Y+.03,X+.085,Y+.024,c.g[2]*.85,c.g[2]*.5)};leg(px,py,.03);leg(rx,ry,-.03);
 const sw=(f.s1||0)*0-Math.abs(f.vx||0)*.006,wv=i=>.02*Math.sin(t*.13+i);
 switch(c.x){
 case'z':cap(ex-.03,ey+.05,ex-.13,ey+.12,.028,.004);cap(ex+.02,ey+.06,ex+.0,ey+.15,.026,.004);cap(cx-.03,cy+.11,cx-.22+sw,cy+.10+wv(0),.032,.02);cap(cx-.22+sw,cy+.10+wv(0),cx-.4+sw*2,cy+.03+wv(2),.02,.004);break;
 case'd':cap(hx+.06,hy+.05,cx+.05,cy-.12,.17,.15);cap(ex-.05,ey+.03,ex-.08,ey+.10,.03,.006);cap(ex+.05,ey+.03,ex+.08,ey+.10,.03,.006);break;
 case't':{const n=9,R=ball?.36+(q=='bl'&&f.mv=='t2'?.22*ss(20,23,f.t)*(1-ss(34,50,f.t)):0):0;for(let i=0;i<n;i++){if(ball){const a=i/n*TAU;cap((hx+cx)/2+Math.cos(a)*.1,(hy+cy)/2+Math.sin(a)*.1,(hx+cx)/2+Math.cos(a)*R,(hy+cy)/2+Math.sin(a)*R,.05,.002)}else{const u=i/(n-1),X=mix(hx,ex,u),Y=mix(hy-.05,ey+.03,u),a=mix(3.5,1.45,u),L=.2+(f.st=='guard'?.09:0)+.01*Math.sin(t*.2+i);cap(X+Math.cos(a)*.07,Y+Math.sin(a)*.07,X+Math.cos(a)*L,Y+Math.sin(a)*L,.042,.002)}}break}
 case's':{const X=fx+.06,Y=fy-.10,tl=f.st=='gstun'?-.08:0;cap(X+.02+tl,Y+.23,X+.03,Y-.23,.085,.07);cap(bx-.28,by+.02,bx+.5,by+.03,.012,.012);cap(bx+.5,by+.03,bx+.66,by+.03,.034,.002);cap(ex-.05,ey+.07,ex+.07,ey+.05,.04,.03);cap(ex,ey+.09,ex-.1,ey+.17,.024,.004);break}
 case'l':cap(ex-.05,ey+.045,ex+.06,ey+.045,.011,.011);cap(ex,ey+.055,ex+.005,ey+.13,.036,.032);for(let i=0;i<3;i++)cap(fx,fy,fx+.05,fy-.02+i*.022,.012,.002);break;
 case'w':for(const s of[-1,1]){const X=ex-.06+s*.03;cap(X,ey+.05,X-.15+sw,ey+.02+wv(s),.03,.026);cap(X-.15+sw,ey+.02+wv(s),X-.24+sw*2,ey-.18+wv(s+2),.026,.004)}break;
 case'h':cap(ex-.03,ey+.05,ex-.15,ey+.12,.034,.026);cap(ex-.15,ey+.12,ex-.10,ey+.25,.026,.003);cap(ex+.05,ey+.05,ex+.16,ey+.10,.034,.026);cap(ex+.16,ey+.10,ex+.15,ey+.24,.026,.003);cap(cx-.12,cy+.1,cx+.1,cy+.1,.085,.075);cap(cx-.08,cy+.05,hx-.24+sw,hy-.12+wv(0),.07,.03);cap(hx-.24+sw,hy-.12,hx-.36+sw*2,hy-.32+wv(2),.05,.005);break;
 case'q':{const a=Math.sin(t*.11)*.03;arm(q=='xP'?fx-.06:q=='xQ'?bx-.08:fx*.7-.05,q=='xP'||q=='xQ'?.5:fy+.26+a,-1,.02);arm(q=='xQ'?bx-.1:bx-.22,q=='xQ'?.86:by+.24-a,-1,-.03);cap(ex-.04,ey+.06,ex-.1,ey+.12,.03,.03);cap(ex-.1,ey+.12,ex-.26+sw*2,ey-.02+wv(1),.03,.004);break}
 case'f':cap(ex-.19,ey+.028,ex+.21,ey+.05,.013,.013);cap(ex-.04,ey+.06,ex+.05,ey+.07,.062,.056);cap(cx-.05,cy+.12,cx-.2+sw,cy+.02+wv(1),.035,.006);{const a=Math.atan2(fy-by,fx-bx),C=Math.cos(a),S=Math.sin(a),X=fx+C*.36,Y=fy+S*.36;cap(bx-C*.24,by-S*.24,X,Y,.012,.013);cap(X,Y,X+S*.17+C*.02,Y-C*.17+S*.02,.03,.022)}}
 while(jn<NC)cap(0,-9,0,-9,.001,.001);
 return[ex,ey]}
function field(f,n){const[ex,ey]=geom(f),t=G.tick;let x0=9,y0=9,x1=-9,y1=-9;for(let i=0;i<NC;i++){const r=Math.max(JR[i*2],JR[i*2+1]);if(JS[i*4+1]<-8)continue;for(const e of[0,2]){const X=JS[i*4+e],Y=JS[i*4+e+1];x0=Math.min(x0,X-r);x1=Math.max(x1,X+r);y0=Math.min(y0,Y-r);y1=Math.max(y1,Y+r)}}
 const g=.17,F=FLD[n]||(FLD[n]=target(FW,FW));f.fb=[x0-g,Math.max(-.16,y0-g),x1+g,y1+g];f.fe=[ex,ey];f.ft=F.t;f.fk=t;flush();gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,F.f);gl.viewport(0,0,FW,FW);gl.useProgram(pF0.p);gl.uniform4fv(pF0.U.box,f.fb);gl.uniform4fv(pF0.U.s,JS);gl.uniform2fv(pF0.U.r,JR);full();gl.enable(gl.BLEND)}
let fields=()=>{G.f.forEach((f,i)=>{if(f.c.sh&&!f.gone)field(f,i)});if(G.tw)field(G.tw,2)};
function body(f,d){flush();const c=f.c.sh,t=G.tick,ball=f.pose.slice(1)=='bl',[ex,ey]=f.fe,[X0,Y0,X1,Y1]=f.fb;const Hh=c.H*(d.sc||1),cr=Math.cos(d.rot||0),sr=Math.sin(d.rot||0),cyy=(ball?.25:.45)*Hh;let o=0;for(const[u,v]of[[X0,Y1],[X1,Y1],[X0,Y0],[X1,Y0]]){let X=u*Hh*d.face*(d.sx??1),Y=v*Hh*(d.sy??1)-cyy;const x2=X*cr+Y*sr,y2=-X*sr+Y*cr;dV.set([d.x+x2,GY-d.y-(y2+cyy),u,v,1,1,1,1],o);o+=8}
 gl.useProgram(pD.p);const U=pD.U,ph=f.ph2?1:0;gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,f.ft);gl.uniform1i(U.fd,0);gl.uniform4fv(U.box,f.fb);const es=c.ey,wn=f.st=='atk'&&f.m&&f.m.h&&f.t<f.m.h[0].a?1.5:1,cl0=f.st=='hurt'||f.st=='launch'||f.st=='down'?.35:1;gl.uniform4f(U.e1,ex+c.hr*.12,ey+.004,es*1.5*wn,es*.8*wn*cl0);gl.uniform4f(U.e2,ex+c.hr*.72,ey+.004,es*1.3*wn,es*.8*wn*cl0);gl.uniform1f(U.slant,-.45);
 gl.uniform3fv(U.rim,ph?[1,.8,.25]:c.rim);gl.uniform3fv(U.ec,wn>1&&(f.m.arm||f.mv=='q2')?[1,.8,.15]:c.ec);gl.uniform4fv(U.flash,d.flash||[0,0,0,0]);gl.uniform1f(U.tm,t/60%600);gl.uniform1f(U.diss,f.diss||0);gl.uniform1f(U.alpha,d.alpha??1);
 gl.bindBuffer(gl.ARRAY_BUFFER,dGeo);gl.bufferData(gl.ARRAY_BUFFER,dV,gl.DYNAMIC_DRAW);for(const i of[0,1,2])gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
const drawTwin=()=>{const w=G.tw;cellQ(GLOW,w.x,GY+4,330,60,0,0,0,0,.8*w.al,0);body(w,{x:w.x,y:0,face:w.face,alpha:w.al*.92})};
