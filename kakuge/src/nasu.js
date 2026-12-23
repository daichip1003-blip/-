// ---------- なすびボーイ: he does not walk in, the sky lets go of him
const NBP=PAL.purp,lift=(x,n,c=[1,1,1])=>{for(let i=0;i<n;i++)P({x:x+rnd(-420,420),y:GY-rnd(4,30),vx:rnd(-.4,.4),vy:-rnd(.8,3.4),g:-.02,dr:.012,l:rnd(50,95),s0:rnd(16,52),s1:rnd(12,40),rot:rnd(TAU),vr:rnd(-.05,.05),k:24+(Math.random()*8|0),add:0,a:1,pal:[c]})},
wisp=(x,y,n,pal=NBP)=>{for(let i=0;i<n;i++)P({x:x+rnd(-110,110),y:y+rnd(-30,30),vx:rnd(-.6,.6),vy:-rnd(1.6,4.2),dr:.012,l:rnd(34,60),s0:rnd(60,120),s1:rnd(150,240),rot:rnd(TAU),vr:rnd(-.03,.03),k:FLAME+(Math.random()*4|0),a:.34,pal,back:1})};
const nbIntro=()=>G.phase=='intro'&&G.round==1&&!G.opt.quick&&G.f.find(f=>f.ch=='n');
function nbIn(f,t){if(G.t>=208){f.ip='00';G.nd=0;return}const X=f.x;G.nd=t<150?.80:0;f.lean=0;
 if(t==1){vfx('hole',X,GY-880,1000,620,92,NBP,{back:true});sfx('grav',1,.6)}
 if(t<46){f.y=1500;f.alpha=0;f.ip='21';if(t>8&&t%7==0){const x=X+rnd(-620,620);bolt(x,GY-1100,x+rnd(-90,90),GY,NBP,1.3,13);light(x,NBP[1],.9);sfx('move',.5,.5,x);dust(x,3,.8,[.42,.3,.55])}if(t%3==0)lift(X,2,[.8,.7,.95]);shake(t*.22)}
 else if(t<51){f.alpha=1;f.y=1150*(1-(t-45)/6);jet(X,GY-f.y-500,1,10,300,NBP,6)}
 else if(t==51){f.y=0;f.ip='20';G.stop=9;shake(54);rgbF([.8,.6,1],.6);sfx('quake',1);sfx('explode',.9,.8);G.crack={x:X,t:0};spikes('rock',X,7,330,NBP,96,{back:true});boom(X,GY-150,620,NBP,54,{back:true});vfx('dust',X,GY-140,1500,520,64,PAL.iron);shards(X,GY-20,30,[.32,.27,.36],1.5);for(let i=0;i<5;i++)bolt(X+rnd(-300,300),GY-1100,X+rnd(-90,90),GY,NBP,1.5,18);scorch(X,360,NBP,220);f.c2=150;f.v2=10}
 else{f.y=0;if(t<120&&t%4==0)lift(X,2,[.85,.75,1]);if(t%5==0)wisp(X,GY-60,2)}
 if(t==82){const m=META[f.pose];sfx('just',1,.6);light(X,NBP[1],1)}
 if(t>=82&&t<96){const k=Math.sin((t-82)/14*Math.PI),y=GY-(f.ip=='20'?385:510);G.nbe={x:X+f.face*44,y,k}}else G.nbe=null;
 if(t==96){f.ip='31';f.c2=-190*f.face;f.v2=-22*f.face;f.whv=.08;sfx('don',1,.6);sfx('grav',.9,.8);shake(30);rgbF([.75,.55,1],.45);for(const s of[-1,-.6,.6,1])bolt(X+s*520,GY-1150,X+s*420,GY,NBP,1.6,20);vfx('storm',X,GY-420,2100,1300,40,NBP,{back:true,a:.8});flames(X,GY-60,8,120,NBP,16,8,34);UI.nbName()}
 if(t==136)f.ip='00'}
// what always hangs around him
function nbAura(){if(!G||G.fin||Q.parts<.35)return;for(const f of G.f){if(f.ch!='n'||f.gone||f.wth>0||G.phase=='intro'||f.st=='down')continue;const g=f.gold>0,p=g?PAL.gold:NBP;if(G.tick%8==0)wisp(f.x,GY-f.y-rnd(40,200),1,p);if(G.tick%46==0){const y=GY-f.y-rnd(150,430),s=rnd()<.5?-1:1;bolt(f.x+s*60,y,f.x+s*rnd(150,230),y+rnd(-130,90),p,.38,9)}f.stl=f.st=='idle'?(f.stl||0)+1:0;if(f.stl>70&&G.tick%16==0)lift(f.x,1,g?[1,.85,.5]:[.8,.72,.95])}}
function nbDraw(){const e=G.nbe;if(e){cellQ(GLOW,e.x,e.y,900*e.k,60,0,.75,.4,1,e.k,1);cellQ(GLOW,e.x,e.y,300*e.k,150*e.k,0,.9,.75,1,e.k,1)}const c=G.cine;if(c&&c.type=='gold'&&c.t>=106){const f=G.f[c.own],a=cl((c.t-106)/5)*cl((152-c.t)/26);cellQ(GLOW,f.x,GY-700,620*a+60,3200,0,1,.62,.16,a*.8,1);cellQ(GLOW,f.x,GY-700,220*a+20,3400,0,1,.93,.7,a*.9,1)}}
