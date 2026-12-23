// ---------- fighting rules. y = height above the ground, 60 steps per second
const CH={k:{name:'こうせい',hp:1000,walk:10.8,back:8.2,jump:28,dash:38,w:74,h:530,pal:'fire',line:'まだまだ燃えるぞ!',sup:'紅蓮大竜巻',sup2:'爆炎百裂拳'},n:{name:'なすびボーイ',hp:2000,walk:11.4,back:9,jump:29,dash:44,w:88,h:590,pal:'purp',line:'なす。',sup:'終焉の大なすび'}};
const STG=1180,GR=1.42;
// p: pose timeline, T: length, h: hits {a..b active, x,y box, d damage, k kind l/m/h, hs hitstun, bs blockstun, kb push, up launch}
const MV={k:{
 a1:{p:[[0,'11'],[3,'10']],T:19,h:[{a:4,b:7,x:[10,285],y:[330,520],d:30,k:'l',hs:19,bs:12,kb:7}],nx:'a2',go:4,sw:'swL'},
 a2:{p:[[0,'11'],[6,'12']],T:26,h:[{a:7,b:10,x:[0,265],y:[300,500],d:44,k:'m',hs:24,bs:14,kb:9}],nx:'a3',go:10,sw:'swL'},
 a3:{p:[[0,'00'],[8,'13']],T:39,h:[{a:9,b:13,x:[10,330],y:[260,500],d:66,k:'h',hs:26,bs:17,kb:15,up:13}],go:11,sw:'swH'},
 fk:{p:[[0,'11'],[8,'13']],T:35,h:[{a:9,b:13,x:[10,330],y:[260,500],d:60,k:'h',hs:26,bs:17,kb:15,up:12}],go:17,sw:'swH'},
 up:{p:[[0,'20'],[5,'22']],T:37,h:[{a:5,b:14,x:[-70,180],y:[260,730],d:62,k:'h',hs:26,bs:16,kb:4,up:25}],go:4,sw:'swH'},
 aj:{p:[[0,'21'],[4,'23']],T:32,h:[{a:5,b:18,x:[-20,250],y:[-20,260],d:48,k:'m',hs:23,bs:15,kb:9}],sw:'swL'},
 s1:{p:[[0,'11'],[11,'30']],T:43,sp:1,name:'火炎弾'},s2:{p:[[0,'11'],[8,'10'],[17,'12'],[26,'10'],[36,'13']],T:62,sp:1,h:[{a:9,b:12,x:[0,270],y:[260,520],d:24,k:'m',hs:22,bs:13,kb:12},{a:18,b:21,x:[0,270],y:[260,520],d:24,k:'m',hs:22,bs:13,kb:12},{a:27,b:30,x:[0,270],y:[260,520],d:24,k:'m',hs:24,bs:13,kb:12},{a:37,b:41,x:[0,330],y:[240,520],d:50,k:'h',hs:26,bs:18,kb:19,up:15}],name:'爆炎ラッシュ'},
 s3:{p:[[0,'20'],[4,'22']],T:99,sp:1,h:[{a:4,b:8,x:[-70,190],y:[150,700],d:52,k:'h',hs:26,bs:17,kb:4,up:27},{a:10,b:22,x:[-70,190],y:[100,740],d:42,k:'h',hs:26,bs:15,kb:5,up:22}],name:'昇炎拳'},
 s4:{p:[[0,'21'],[9,'23']],T:99,sp:1,h:[{a:10,b:60,x:[-40,250],y:[-40,240],d:44,k:'m',hs:26,bs:16,kb:8}],name:'隕石蹴り'},
 aj2:{p:[[0,'21'],[4,'13']],T:34,h:[{a:5,b:16,x:[-20,300],y:[-40,420],d:62,k:'h',hs:24,bs:16,kb:9,up:12,dn:1}],sw:'swH'},
 ch:{p:[[0,'11']],T:999,arm:1},hv:{p:[[0,'11'],[5,'12']],T:42,arm:1,h:[{a:6,b:11,x:[0,340],y:[250,540],d:86,k:'h',hs:28,bs:20,kb:27,up:14,gb:1}],go:19,sw:'swH'},
 s5:{p:[[0,'03']],T:46,sp:1,name:'陽炎返し'},s5b:{p:[[0,'20'],[4,'22']],T:46,sp:1,h:[{a:5,b:13,x:[-260,330],y:[0,760],d:96,k:'h',hs:28,bs:16,kb:12,up:25}]},
 su:{p:[[0,'30']],T:74,sp:1},su2:{p:[[0,'11'],[6,'10']],T:58,sp:1,h:[{a:6,b:24,x:[-40,300],y:[0,560],d:30,k:'m',hs:26,bs:20,kb:4}]},th:{p:[[0,'11'],[5,'30']],T:34,thr:[5,9,185],sw:'swL'}},
n:{
 s1:{p:[[0,'31'],[16,'30']],T:36,sp:1,name:'重力弾'},s2:{p:[[0,'00'],[14,'11'],[18,'12']],T:42,sp:1,h:[{a:19,b:23,x:[-20,340],y:[240,580],d:185,k:'h',hs:26,bs:18,kb:26,up:13}],weak:18,name:'瞬間なす拳'},
 s3:{p:[[0,'22'],[16,'20']],T:42,sp:1,h:[{a:17,b:20,x:[-240,270],y:[-10,280],d:140,k:'h',hs:26,bs:18,kb:10,up:20}],arm:1,weak:18,name:'大地割り'},
 s4:{p:[[0,'21'],[10,'20']],T:99,sp:1,h:[{a:11,b:60,x:[-160,170],y:[-60,240],d:120,k:'h',hs:26,bs:17,kb:8,up:9}],weak:18,name:'なす落とし'},
 ch:{p:[[0,'14']],T:999,arm:1},hv:{p:[[0,'14'],[4,'12']],T:38,arm:1,h:[{a:5,b:11,x:[0,390],y:[200,600],d:215,k:'h',hs:28,bs:20,kb:32,up:15,gb:1}],go:24,sw:'swH'},
 s5:{p:[[0,'24'],[12,'22']],T:30,sp:1,name:'なすび畑'},
 su:{p:[[0,'31']],T:96,sp:1,weak:40},su2:{p:[[0,'31']],T:98,sp:1,weak:40},th:{p:[[0,'11'],[6,'30']],T:36,thr:[6,10,200],sw:'swL'}}};
// nothing is ever played faster than 1/60 s a step. A long wind-up is shortened by beginning a little way into it: this many steps are left out
const CUT={a:{s1:5,s2:5,s3:2,s4:3},e:{s2:7,s3:1},y:{s2:4,s3:3},p:{s3:7},n:{s1:4,s2:7,s3:6}};
// start-up and what is left after a block, in 1/60 s: [first active step, advantage on block]. light 4-5 / +1..-2, medium 7-10 / -2..-5, heavy 11-15 / -6..-10
const FRM={a1:[5,0],a2:[10,-3],a3:[14,-8],fk:[14,-7],up:[10,-10],hv:[15,-10],aj:[6],aj2:[8]},FRD={a:{a1:[5,-1],a2:[10,-4],a3:[15,-9],fk:[15,-9]},o:{a1:[5,-2],a2:[10,-4],a3:[15,-9]},p:{a1:[4,1],a2:[9,-2],a3:[13,-8]},m:{a1:[4,1],a2:[9,-2],a3:[13,-8]},n:{a2:[9,-3],a3:[9,-4],a4:[10,-4],a5:[11,-5],a6:[14,-10]}};
// people play against people: a special that came out quicker than the eye can follow waits these steps first
const SLW={m:{s1:3,s2:4},i:{s2:3},p:{s1:2,s2:5},r:{s2:4},k:{s2:1},o:{s2:1}};
// moves whose show is tied to the clock keep it: they only wait a little before they start (w0), and rest longer after a block
const FRW={bk:1,ef:1,da:1};
function quick(ch){const S=MV[ch];if(SLW[ch])for(const k in SLW[ch])if(S[k])S[k].w0=SLW[ch][k];if(ch=='a'&&!S.s2.dm1){S.s2.dm1=1;for(const h of S.s2.h)h.d=Math.round(h.d*1.35)}for(const k in{...FRM,a4:1,a5:1,a6:1,...FRW,s3:1}){const m=S[k];if(!m||(ch=='n'?m.qn:m.qk)||!m.h||!m.h[0])continue;m.qk=m.qn=1;const a=m.h[0].a,L=m.h[m.h.length-1],end=v=>{const n=L.a+L.bs-v-1;if(n>L.b)m.T=n};
 if(k=='s3'){if(m.T<90&&L.bs-(m.T-L.a)>-26)end(-27);if(ch=='a')for(const h of m.h)h.d=Math.round(h.d*1.3);const u=a-((CUT[ch]||{})[k]||0);m.w0=Math.max(0,5-u);m.iv0=u+m.w0+2;continue}
 if(FRW[k]){const h=L.k=='h',want=k=='da'?7:m.h[0].k=='h'?11:7;if(a<want)m.w0=want-a;const v=L.bs-(m.T-L.a);if(v>(h?-6:-2))end(h?-6:-2);else if(v<(h?-10:-5)&&!m.iv)end(h?-10:-5);continue}
 const q=FRD[ch]&&FRD[ch][k]||FRM[k];if(!q)continue;if(/^(a\d|fk)$/.test(k))m.h=m.h.map(h=>({...h,hs:h.hs+3,bs:h.bs+3}));if(ch=='n'){m.w0=Math.max(0,q[0]-a);if(q[1]!=null)end(q[1]);continue}const d=q[0]-a,mv=t=>t<=a?Math.round(t*q[0]/a):t+d;for(const x of['p','r','yo','tw'])if(m[x])m[x]=m[x].map(([t,...z])=>[mv(t),...z]);m.h=m.h.map(h=>({...h,a:h.a+d,b:h.b+d}));m.T+=d;if(k=='a3'||k=='fk')m.rh=9;if(k!='hv')for(const h of m.h){h.d=Math.round(h.d*({a:1.55,m:1.3,y:1,o:1,e:1,i:1.1,r:1.1,p:1.1}[ch]||1.2));if(k=='a1'||k=='a2')h.kb*=.55}if(k=='a2'||k=='a3')m.go=Math.max(m.go||0,20);if(q[1]!=null){const e=m.h[m.h.length-1];m.T=Math.max(e.b+1,e.a+e.bs-q[1]-1)}}}
let G=null;
const blank=()=>({l:0,r:0,u:0,d:0,a:0,k:0,g:0,s:0,q:0});
class F{constructor(ch,side,alt,ctl){Object.assign(this,{ch,side,alt,ctl,c:CH[ch],inp:blank(),old:blank(),buf:{},wins:0,gauge:0,goldUsed:false,st_:{combo:0,guard:0,just:0,thrown:0,hitAtk:0,hitOpen:0,hitJump:0,proj:0,dealt:0,max:0}});this.reset()}
 reset(){const s=this.side;Object.assign(this,{im:null,hx_:null,ga:0,wl:null,wm:-1,slp:0,wr:0,lp:0,fv:0,kd:MO.kbN,gd:100,brk:0,ab:this.ab||null,sk:null,diss:0,sc:this.c.sh?this.c.sh.sc||1:1,wt:9,pf:null,x:s?345:-345,y:0,vx:0,vy:0,face:s?-1:1,st:'intro',t:0,mv:null,stun:0,inv:0,combo:0,comboT:0,heat:0,heatT:0,jug:0,gold:0,wth:0,weak:0,gT:0,lean:0,lv:0,sq:0,sv:0,c1:0,c2:0,v1:0,v2:0,hitIx:-1,touch:0,wp:0,rot:0,fl:0,flc:[1,1,1],pose:this.ch+'00',gp:0,dim:1,alpha:1,air:0,ads:0,trail:[],ice:0,bnd:0,frz:0,frt:0,frc:0,pul:0,hld:0,hst:0,ste:0,cg:0,sty:0,sth:0,ki:0,fs:240,vol:0,cln:0,tst:0,rwc:0,clk:0,thru:0,hsy:null,shd_:null,his:[],sid:-1,blk:0,sinceHit:999,gone:0,mvId:0,br:1,rp:0,lm:null,hlk:0,gbu:0,xg:0,tied:0,gbn:0});const o=G&&G.opt.eq;this.max=this.c.sh?G.opt.en.hp:this.ch=='n'?o?1000:this.nhp:this.c.hp;this.hp=this.lag=this.max;if(this.ch=='n')this.goldUsed=this.goldUsed&&G.round>1}
 get nhp(){return G&&G.hpN||2200} get gr(){return this.y<=0} get op(){return G.f[1-this.side]}
 set(s){const w=this.st;this.st=s;this.t=0;moOn(this,s,w)}
 // rp: the same move again and again. it is read (ai) and it hits softer (hMul2)
 start(m,extra){this.rp=this.lm==m&&!/^a\d$/.test(m)?Math.min(8,this.rp+1):0;this.lm=m;this.mv=m;this.m=MV[this.ch][m];if(this.alpha<1&&!this.c.sh)this.alpha=1;this.set('atk');this.hitIx=-1;this.touch=0;this.mvId++;this.buf={};this.wt0=this.m&&this.m.w0||0;if(this.m&&this.m.iv0)this.inv=Math.max(this.inv,this.m.iv0);this.sup=0;if(this.gr)this.vx=0;if(this.gr||!this.c.sh)this.faceOp();Object.assign(this,extra||{});if(this.m.name&&G.mode!='sim')UI.move(this,this.m.name)}
 faceOp(){const d=this.op.x-this.x;if(Math.abs(d)>30)this.face=sgn(d)}
 pr(k){if(this.buf[k]>0){this.buf[k]=0;return true}return false}
}
const free=f=>f.st=='idle'||f.st=='walk'||f.st=='crouch'||f.st=='guard';
function sfx(n,v=1,p=1,x=0){if(G&&G.mode=='sim')return;SND.play(n,v,p,cl(x/1100,-1,1)*.6)}
const shake=(p)=>{G.shk=Math.max(G.shk,p)};
function newGame(o){VF=[];G={opt:o,f:[],pj:[],round:1,time:60*60,phase:'intro',t:0,stop:0,shk:0,slow:0,cine:null,fin:null,mode:o.mode,hpN:o.hpN||2200,tick:0,acc:0,dark:0,field:0,fz:0,over:false,later:[],slowE:0};G.f=[new F(o.p[0],0,o.alt||0,o.ctl[0]),new F(o.p[1],1,o.p[0]==o.p[1]?(o.alt==1?2:1):0,o.ctl[1])];G.f.forEach(f=>f.reset());PA=[];POST.rings=[]}
// ---- hits
// nobody is held helpless for longer than this: the blow after it throws them clear
const LOCK=200;
function clash(){const[a,b]=G.f;if(G.phase!='fight'||G.t<(G.cl||0))return;const h=f=>f.st=='atk'&&!f.touch&&f.gr&&f.m.h&&!f.m.sp&&f.mv!='a1'&&f.m.h[0];const p=h(a),q=h(b);if(!p||!q||a.t<p.a-2||a.t>p.b-1||b.t<q.a-2||b.t>q.b-1||Math.abs(a.x-b.x)>470)return;G.cl=G.t+420;const x=(a.x+b.x)/2,y=GY-420;G.stop=20;shake(26);sfx('guard',1,.7);sfx('hitH',1,1.3);sfx('just',.7);impact(x,y,4,[1,.95,.8],.14);sparks(x,y,0,150,1.5,PAL.hit);flashAt(x,y,170,PAL.gold,14);ring(x,y,520,PAL.hit,22,1.8);for(let i=0;i<5;i++)bolt(x,y,x+rnd(-420,420),y+rnd(-320,320),PAL.grd,.9);for(const f of[a,b]){f.mv=f.m=null;f.set('land');f.stun=11;f.vx=-f.face*21;gain(f,6)}UI.clash()}
function hitbox(f,h){const a=f.x+f.face*h.x[0],b=f.x+f.face*h.x[1];return[Math.min(a,b),Math.max(a,b),f.y+h.y[0],f.y+h.y[1]]}
function hurtbox(f){const w=f.c.w,lo=f.st=='crouch'||(f.st=='atk'&&lowNow(f));return[f.x-w,f.x+w,f.y,f.y+(lo?f.c.h*.62:f.gr?f.c.h:f.c.h*.85)]}
const EXT=(f,h)=>f.sc>1&&!f.c.sh?{...h,x:h.x.map(v=>v*f.sc),y:[h.y[0],h.y[1]*f.sc]}:h;
const over=(a,b)=>a[0]<b[1]&&a[1]>b[0]&&a[2]<b[3]&&a[3]>b[2];
function gain(f,v){v*=AB.gain(f)*(1+.05*STY.rk(f));const w=f.gauge;f.gauge=cl(f.gauge+v,0,100);if(w<100&&f.gauge>=100&&G.mode!='sim')sfx('just',.5,1.2)}
function hurt(a,d,h,hx,hy,o={}){ // returns 'hit','guard',false
 if(d.inv>0)AB.dodge(d);if(d.inv>0||d.hp<=0&&!G.fin||d.st=='down'||d.st=='getup'||d.st=='thrown')return false;if(foresee(a,d,h,o))return false;const dir=o.dir||sgn(d.x-(o.px??a.x))||a.face,pal=pal0(a),norm=!a.m||!a.m.sp&&!o.sp;
 if(d.st=='atk'&&d.mv=='s5'&&(d.ch=='k'||d.ch=='o')&&d.t>2&&d.t<30&&h.d<200){d.faceOp();d.start('s5b');d.inv=24;G.stop=18;sfx('just',1,.8);sfx('fire',1);impact(hx,hy,4,pal0(d)[0],.12);ring(d.x,GY-280,460,pal0(d),20,1.2);UI.say(d.ch=='o'?'見切った!':'返した!','just',50,d.side);d.st_.just++;if(!o.px&&a.st=='atk')a.T0=Math.max(a.m.T,a.t+30);return'guard'}
 const facing=sgn((o.px??a.x)-d.x)==d.face||Math.abs((o.px??a.x)-d.x)<40;
 if((d.st=='guard'||d.st=='gstun')&&d.gr&&facing||d.c.shield&&d.gr&&facing&&['idle','walk'].includes(d.st)){const just=d.st=='guard'&&d.gT<=7;d.blk++;d.st_.guard++;
  if(h.gb&&!just){d.set('hurt');d.stun=50;d.vx=dir*9;d.hp=Math.max(1,d.hp-Math.round(h.d*.4));G.stop=16;shake(24);sfx('ko',.35,1.6);sfx('hitH');impact(hx,hy,3,PAL.grd[0],.1);ring(hx,hy,360,PAL.grd,20,1.4);shards(hx,hy,26,[.6,.8,1],1);UI.say('ガード崩し!','ctr',55,a.side);return'hit'}
  if(just){for(let i=0;i<4;i++)bolt(hx,hy,hx+rnd(-330,330),hy+rnd(-300,220),PAL.grd,.7);G.slow=16;POST.ln=.6;POST.lc=PAL.grd[1];d.st_.just++;gain(d,9);G.stop=10;sfx('just',1,1,d.x);flashAt(hx,hy,90,PAL.grd,12);ring(hx,hy,170,PAL.grd,16,.5);if(!o.px)a.vx=-a.face*13;d.gT=0;UI.say('ジャスト!','just',40,d.side);d.just=14;if(!o.px&&a.st=='atk')a.T0=Math.max(a.m.T,a.t+20);return'guard'}
  if(!just){d.gd-=h.d*(o.px?.16:.46)*(a.c.sh?.8:1);d.brk=40;if(d.c.thorn&&!o.px){a.hp=Math.max(1,a.hp-32);a.fl=4;a.flc=[1,.2,.3];a.vx=-a.face*16;UI.say('トゲ!','ctr',40,a.side);sparks(hx,hy,-dir,20,.8,PAL.shad)}
   if(d.gd<=0){d.gd=100;d.brN=(d.brN||0)+1;d.set('hurt');d.stun=74;d.vx=dir*7;G.stop=18;shake(26);sfx('ko',.4,1.5);impact(hx,hy,4,PAL.grd[0],.12);ring(d.x,GY-330,460,PAL.grd,22,1.4);shards(d.x,GY-330,34,[.6,.8,1],1.2);UI.say('ガードが割れた!','ctr',70,a.side);return'hit'}}else{d.gd=Math.min(100,d.gd+30);AB.just(d,a)}
  const chip=norm?0:Math.max(1,Math.round(h.d*.12));d.hp=Math.max(1,d.hp-chip);d.set('gstun');d.stun=h.bs;d.vx=dir*(h.kb*.75+3);G.stop=Math.max(G.stop,6);gain(a,h.d*.035);gain(d,h.d*.04);sfx('guard',.9,rnd(.92,1.08),d.x);sparks(hx,hy,-dir,16,.6,PAL.grd);flashAt(hx,hy,46,PAL.grd,7);d.sv+=.02;
  if(d.ch=='n'&&!G.opt.eq&&!d.weak&&d.blk>=3&&!o.px){d.blk=0;G.stop=12;ring(d.x,GY-300,420,PAL.purp,22,1.4);shake(16);sfx('grav',1);flames(d.x,GY-300,24,120,PAL.purp,16,2);hurt(d,a,{d:44,k:'h',hs:26,bs:12,kb:24,up:12},(a.x+d.x)/2,GY-300,{sp:1});UI.say('自動反撃','just',50,d.side)}return'guard'}
 // damage
 d.hb_=GY-hy-d.y<d.c.h*.7?1:0;const open=d.st=='hurt'||d.st=='launch';a.combo=open&&a.comboT>0?a.combo+1:1;if(a.combo==1)a.cd=0;a.comboT=90;let v=h.d*Math.max(.35,.93**(a.combo-1));if(a.ch=='k'){v*=1+.07*a.heat;if(a.heat==4){UI.say('火力MAX!','ctr',60,a.side);ring(a.x,GY-300,420,pal,22,1);flames(a.x,GY-250,9,110,pal,12,9,34);sfx('launch',.6,1.3)}a.heat=Math.min(5,a.heat+1);a.heatT=170}
 const ctr=d.st=='atk'&&d.t<(d.m.h?d.m.h[0].b:20)+2&&!open;if(ctr){v*=1.2;UI.say('カウンター','ctr',45,a.side);sfx('cut',.55,1.5,d.x)}if(a.gold>0)v*=1.35;if(d.weak>0&&d.ch=='n'){v*=1.5}if(d.wth>0)v*=1.6;if(a.dm)v*=a.dm;v=Math.round(v*AB.mul(a,d,h,o)*hMul(a,d));a.cd+=v;
 d.st_[o.px!=null?'proj':d.st=='atk'?'hitAtk':!d.gr?'hitJump':'hitOpen']++;a.st_.dealt+=v;a.st_.max=Math.max(a.st_.max,a.combo);d.hp-=v;d.sinceHit=0;gain(a,h.d*.075);gain(d,h.d*.06);UI.combo(a);
 AB.hit(a,d,v,hx,hy,h,o);AB.take(a,d,v);const big=h.k=='h',arm=d.c.arm&&!big&&!open&&a.combo<4||d.ste>0&&!h.gb||AB.has(d,'x_def')&&!big||d.ch=='a'&&!big&&!open&&a.combo<2||d.gold>0||d.m&&d.st=='atk'&&d.m.arm&&!big||d.ch=='n'&&!G.opt.eq&&!d.weak&&!d.wth&&!open&&(h.k=='l'||h.k=='m'&&a.combo<2&&!o.sp&&!(a.m&&a.m.sp));
 G.stop=Math.max(G.stop,Math.max(o.stop??(big?13:h.k=='m'?8:6),ctr?20:0,big&&a.st=='atk'&&/^su/.test(a.mv||'')&&G.tick-(a.sst??-99)>45?(a.sst=G.tick,18):0));hitFx(hx,hy,dir,h.k,a.gold>0?PAL.gold:pal,a.ch=='n');if(big&&(ctr||h.gb||a.mv=='s5b'||v>120))impact(hx,hy,3,pal[0],.10);if(big&&d.y<60)scorch(d.x,150,pal,150);if(!a.gr&&!a.m?.sp)a.vy=Math.max(a.vy,7);shake(big?20:h.k=='m'?9:5);
 sfx(big?'hitH':h.k=='m'?'hitM':'hitL',1,rnd(.93,1.08),d.x);if(a.ch=='k'&&(big||a.heat>2))sfx('fire',.35,1.2,d.x);
 const pw=big?1.25:h.k=='m'?.85:.6;sparks(hx,hy,dir,big?46:h.k=='m'?24:15,pw,a.gold>0?PAL.gold:norm&&!a.c.sh?PAL.hit:pal);flashAt(hx,hy,big?120:h.k=='m'?78:54,a.gold>0?PAL.gold:norm&&!a.c.sh?PAL.hit:pal);if(big){ring(hx,hy,240,norm&&!a.c.sh?PAL.hit:pal,15,1);smoke(hx,hy,7,70)}if(a.ch=='k'&&a.heat>1||!norm)flames(hx,hy,big?14:6,big?90:50,pal);d.fl=big?4:3;d.flc=[1,.95,.85];moHit(a,d,h);
 if(d.hp<=0&&!AB.revive(d)){d.hp=0;G.stop=26;ko(a,d,dir);return'hit'}
 if(arm&&d.gr){hAfter(a,d,h,o);d.fl=2;d.flc=d.gold>0?[1,.8,.3]:[.75,.5,1];return'hit'}
 d.mv=null;d.m=null;d.face=-dir;d.sup=0;if(h.up||!d.gr){d.jug=(d.jug||0)+(open&&!h.nj?1:0);d.vy=(h.up||12)*(d.c.heavy?.68:1)*Math.max(.55,1-.09*d.jug);if(!h.up)d.vy=Math.max(d.vy,11);d.vx=dir*h.kb*(d.gr?.8:.62);d.y=Math.max(d.y,2);d.set('launch');d.bounce=big&&h.kb>14;if(h.dn&&d.y>40){d.vy=-30;d.vx=dir*7;d.spk=1}if(big&&h.kb>=16)d.hlk+=45;if((d.jug>6||d.hlk>LOCK)&&!(d.tst>0)){d.inv=60;if(d.hlk>LOCK){d.vy=17;d.vx=dir*21;d.spk=0;d.bounce=0}}}
 else{d.set('hurt');d.stun=Math.round(h.hs*Math.max(.55,1-.05*(a.combo-1)));d.kd=big?MO.kbH:MO.kbN;d.vx=dir*(h.kb+2)*(big?MO.kbB:1);d.lv+=dir*d.face*-.03;if(d.hlk>LOCK&&!(d.tst>0)&&!d.ice){d.vy=15;d.vx=dir*22;d.y=2;d.inv=60;d.set('launch')}}
 d.whv=(d.whv||0)+dir*-d.face*(big?.15:h.k=='m'?.10:.065);poseOf(d);if(d.c.sh){d.whk=1;for(let i=0;i<5;i++)skel(d);d.whk=0}hAfter(a,d,h,o);return'hit'}
function ko(a,d,dir){const last=a.wins+1>=G.opt.need;a.wins++;d.set('launch');d.vy=16;d.vx=dir*13;d.y=2;d.face=-dir;d.dead=1;d.gold=0;d.bounce=1;G.phase='ko';G.t=0;G.kow=a.side;G.last=last;G.slow=50;rgbF([1,1,1],.75);shake(34);sfx('ko',1);ring(d.x,GY-330,620,PAL.hit,30,2);sparks(d.x,GY-330,dir,160,1.6);impact(d.x,GY-330,7,[1,1,1],.2);SND.music(null,.4);UI.big('K.O.','ko',100);UI.hud()}
// ---- projectiles
function shoot(f,kind,o){G.pj.push(Object.assign({own:f.side,kind,t:0,hits:1,last:-99,vx:0,vy:0,y:300,dead:0},o))}
const spk=(x,pal)=>{sparks(x,GY-300,0,70,1.4,pal);shake(34);impact(x,GY-300,4,pal[0],.12);sfx('explode',.9,.9,x);rgbF(pal[1],.35);dust(x,14,1.8)};
const SHOT=new Set(['fire','grav','ice','blade','moon','needle','ball']);function stepPj(){for(const p of G.pj){const a=G.f[p.own],d=a.op,pal=pal0(a);if(a.tst>0)continue;p.t++;p.x+=p.vx;p.y+=p.vy;const Y=GY-p.y;let hit=null;
 if(p.kind=='fire'){if(G.tick%3==0)flames(p.x-p.vx*3,Y,1,60,pal,3,2,20);if(G.tick%3==0)sparks(p.x,Y,-sgn(p.vx),2,.4,pal);hit={r:62,h:{d:52,k:'m',hs:24,bs:15,kb:12}}}
 if(p.kind=='grav'){p.vx*=.992;if(G.tick%2==0)flames(p.x+rnd(-70,70),Y+rnd(-70,70),1,46,PAL.purp,2,0,20);const dx=p.x-d.x;if(Math.abs(dx)<560&&d.inv<=0&&G.phase=='fight'&&d.st!='guard')d.x+=sgn(dx)*Math.min(3.1,Math.abs(dx));hit={r:92,ev:16,h:{d:55,k:'m',hs:22,bs:12,kb:2}}}
 if(p.kind=='wave'){if(G.tick%2==0){flames(p.x,GY-50,2,70,pal,3,9,16);shards(p.x,GY-8,1,[.3,.24,.34],.6)}hit={r:70,low:1,h:{d:52,k:'h',hs:24,bs:16,kb:7,up:19}}}
 if(p.kind=='orb'){if(p.ay)p.vy-=p.ay;if(G.tick%3==0)flames(p.x,Y,1,56,pal,2,1,18);hit={r:p.r||58,h:{d:p.d||38,k:'m',hs:23,bs:13,kb:10}};if(p.y<30)p.dead=1}
 if(p.kind=='sprout'){const u=p.t-p.dl;if(u<0){if(G.tick%3==0)flames(p.x+rnd(-50,50),GY-4,1,50,pal,1,5,16)}if(u==0){sfx('poof',.8,.8,p.x);sfx('quake',.3,1.6);dust(p.x,4,1.1,[.5,.36,.28]);shards(p.x,GY-10,7,[.4,.26,.2],.8);ring(p.x,GY-20,210,pal,14,.5);shake(8)}if(u>=0&&u<9)hit={r:88,tall:1,H:430,h:{d:a.ch=='n'?82:44,k:'h',hs:24,bs:15,kb:3,up:19}};if(u>38)p.dead=1}
 if(p.kind=='rain'){p.vy-=1.1;if(G.tick%2==0)flames(p.x,Y-60,1,60,pal,2,0,14);hit={r:78,h:{d:(p.big?70:27)*(a.ch=='n'&&p.life==120&&a.sup?1.7:1),k:p.big?'h':'m',hs:26,bs:9,kb:p.big?16:1,up:p.big?20:8}};if(p.y<=60){p.dead=1;sfx('explode',p.big?.9:.3,p.big?1:1.6,p.x);flames(p.x,GY-40,p.big?20:6,p.big?120:80,pal,9,6,22);ring(p.x,GY-20,p.big?420:170,pal,16,p.big?1.2:.3);dust(p.x,2,.9);shake(p.big?26:9);scorch(p.x,p.big?210:90,pal,130)}}
 if(p.kind=='nova'){if(p.t<8)hit={r:p.r,h:p.h}}
 if(p.kind=='tornado'){p.vx*=.99;if(G.tick%2==0){const u=Math.random(),q=rnd(TAU);P({x:p.x+Math.cos(q)*(80+u*260),y:GY-u*900,vx:-Math.sin(q)*26+p.vx,vy:-rnd(5,15),l:rnd(18,34),s0:rnd(10,24),s1:3,k:GLOW,pal,back:Math.sin(q)>0?1:0})}if(p.t%18==8)vfx('dust',p.x,GY-90,760,260,34,PAL.iron);if(G.tick%5==0)shards(p.x+rnd(-90,90),GY-rnd(40,700),1,[.4,.36,.34],1.1);if(p.hits<=1&&!p.bm){p.bm=p.t;if(a.ch=='k')vfx('blast',p.x,GY,1,1,40,pal,{brk:1});boom(p.x,GY-330,a.ch=='k'?300:620,pal,a.ch=='k'?26:44,{back:a.ch=='k'});spk(p.x,pal)}if(G.tick%4==0){sparks(p.x,GY-rnd(500),0,5,.8,pal);dust(p.x,1,1)}shake(7);light(p.x,pal[1],.5);
  hit={r:180,ev:p.gb?10:9,tall:1,h:{d:29,k:p.hits==1?'h':'m',hs:26,bs:12,kb:p.hits==1?20:2,up:p.hits==1?22:9}};if(d.st=='launch'&&Math.abs(d.x-p.x)<260&&p.hits>1){d.vx=(p.x-d.x)*.12+p.vx;d.y=mix(d.y,230+90*Math.sin(p.t*.2),.12);d.vy=2;d.rot+=.28;d.jug=0}}
 if(p.kind=='nasu'){p.vy-=.55*p.sc;if(p.y<=p.sc*150&&!p.boom){p.boom=1;p.y=p.sc*150;p.vy=0;p.land=p.t;const R=330*p.sc;G.stop=14;shake(46);rgbF(p.gold?[1,.85,.4]:[.8,.6,1],.5);impact(p.x,GY-150,6,p.gold?[1,.86,.4]:[.86,.66,1],.18);for(let i=0;i<7;i++)bolt(p.x+rnd(-700,700),GY-1100,p.x+rnd(-420,420),GY,p.gold?PAL.gold:PAL.purp,1.5,20);scorch(p.x,420,p.gold?PAL.gold:PAL.purp,260);sfx('quake',1);sfx('explode',1);ring(p.x,GY-60,900,p.gold?PAL.gold:PAL.purp,30,2.4);dust(p.x,26,2.2);shards(p.x,GY-20,34,[.32,.27,.36],1.4);{const q=p.gold?PAL.gold:PAL.purp;vfx('swirl',p.x,GY-640,900*p.sc,1360,70,q);if(p.gold)spikes('rock',p.x,5,430*p.sc,q,90,{sp:520});boom(p.x,GY-160,760,q,56)}flames(p.x,GY-120,34,170,p.gold?PAL.gold:PAL.purp,20,8,36);G.crack={x:p.x,t:0};if(Math.abs(d.x-p.x)<R&&d.y<420){d.inv=0;hurt(a,d,{d:p.d||(p.gold?760:560),k:'h',hs:30,bs:26,kb:20,up:24},d.x,GY-260,{sp:1,px:p.x-(d.x>p.x?1:-1)*50,stop:18})}}if(p.boom&&p.t>p.land+34)p.dead=1;if(p.boom&&p.t>p.land+14)p.fade=1-(p.t-p.land-14)/20}
 {const z=hPj(p,a,d,pal,Y);if(z)hit=z}
 if(hit&&p.hits>0&&p.t-p.last>=(hit.ev||1)&&G.phase=='fight'){const b=hurtbox(d),bx=[p.x-hit.r,p.x+hit.r,hit.low?0:hit.tall?0:p.y-hit.r,hit.low?110:hit.H||(hit.tall?800:p.y+hit.r)];if(over(bx,b)){const r=hurt(a,d,hit.h,hit.tall||p.kind=='nova'?d.x:mix(p.x,d.x,.4),hit.low?GY-60:GY-cl(p.y,d.y+80,d.y+480),{sp:1,px:p.kind=='nova'||p.kind=='tornado'?p.x-(d.x-p.x)*.01-sgn(d.x-a.x)*2:a.x,stop:hit.ev?3:8});if(r){p.last=p.t;p.hits--;a.touch=1;hHitPj(p,a,d);if(p.kind=='ice')shards(p.x,Y,10,[.7,.92,1],.9);if(p.hits<=0&&!['nova','wave','pillar','rock','strike','spine'].includes(p.kind)){p.dead=1;if(p.kind=='fire'){sfx('explode',.45,1.4,p.x);flames(p.x,Y,14,90,pal,9,3);ring(p.x,Y,190,pal,14,.6)}}}}}
 if(p.t>(p.life||90)||Math.abs(p.x)>STG+400)p.dead=1}
 for(const p of G.pj)for(const q of G.pj)if(p.own<q.own&&!p.dead&&!q.dead&&SHOT.has(p.kind)&&SHOT.has(q.kind)&&Math.abs(p.x-q.x)<130&&Math.abs(p.y-q.y)<150){for(const z of[p,q]){z.hits--;z.last=z.t;if(z.kind=='fire'||z.hits<=0)z.dead=1}sfx('explode',.5,1.3);flashAt((p.x+q.x)/2,GY-p.y,130);ring((p.x+q.x)/2,GY-p.y,260);sparks((p.x+q.x)/2,GY-p.y,0,60,1.2)}
 G.pj=G.pj.filter(p=>!p.dead)}
function multi(f,k){for(let i=1;i<=AB.has(f,'multi');i++)G.later.push({t:i*6,f:()=>shoot(f,k,k=='fire'?{x:f.x+f.face*190,y:400+(i%2?1:-1)*(60+i*22),vx:f.face*(27+i),vy:(i%2?.8:-.8)}:{x:f.x+f.face*230,y:340+i*110,vx:f.face*(9+i*2),hits:2,life:110})})}
// ---- fighter step
const refund=f=>{const n=AB.has(f,'refu');if(n)f.gauge=35*n};
function trySuper(f){if(f.gauge<100||G.phase!='fight'||!f.gr)return false;if(f.ch=='n'&&f.inp.g&&!f.goldUsed&&!f.gold){f.gauge=0;f.goldUsed=true;f.mv=f.m=null;f.set('goldc');G.cine={type:'gold',own:f.side,t:0,d:150};f.inv=200;sfx('gold',1);SND.music('gold',1.9);UI.golden();return true}
 f.gauge=0;const s2=f.face>0?f.inp.r:f.inp.l;f.sn=s2?1:0;f.start(s2?'su2':'su');refund(f);f.inv=30;f.sup=1;G.cine={type:'cut',own:f.side,t:0,d:56};sfx('cut',1);UI.cut(f);return true}
const PALT=['fire','blue','dark','green','white'],pal0=f=>PAL[f.gold>0?'gold':f.c.sh?'shad':f.c.hero?f.c.pal:f.ch=='n'?'purp':PALT[+f.alt||0]];
function special(f,I){AB.skill(f);const d=I.d,fw=f.face>0?I.r:I.l,bw=f.face>0?I.l:I.r;if(!f.gr){if(f.ads>1)return false;f.ads=2;f.start('s4');return true}f.start(d?'s3':fw?'s2':bw?'s5':'s1');return true}
function atkFn(f,o){const t=f.t,m=f.mv,pl=pal0(f);if(f.m.nu)return mvStep(f,o,t,pl);
 if(m=='ch'){f.vx*=.8;if(t%3==0)P({x:f.x+rnd(-240,240),y:GY-rnd(60,640),l:14,s0:rnd(20,50),s1:8,k:STAR,pal:pl});const hx=f.x-f.face*120,hy=GY-380;if(t%2)flames(hx,hy,2,40+t*1.2,pl,3,2,16);if(t%8==0)ring(hx,hy,240-t*2,pl,12,0);if(t==30){sfx('just',.6,1.5);flashAt(hx,hy,90,pl)}if(!f.inp.a||t>=44||t>=(AB.has(f,'chg')?16:99)){f.start('hv');f.chg=Math.min(1,t/30);sfx('fire',.8,.8);return}}
 if(m=='hv'){if(t==5){f.vx=f.face*20;jet(f.x+f.face*230,GY-400,f.face,760,330,pl,16,{back:f.ch=='n'});if(f.ch=='k')fireWave(f,f.x+f.face*330,480,24)}if(t>3&&t<13)flames(f.x+f.face*190,GY-420,3,90,pl,5,2,18)}
 pal=pal0(f);
 if(f.ch=='k'){const hx=f.x+f.face*190,hy=GY-f.y-430;
  if(m=='s1'){if(t>3&&t<13)flames(f.x-f.face*110,GY-330,2,44,pal,3,2,16);if(t==13){shoot(f,'fire',{x:f.x+f.face*210,y:400,vx:f.face*27});boom(f.x+f.face*230,GY-400,150,pal,18);AB.has(f,'multi')&&multi(f,'fire');sfx('fire',1,1,f.x);flashAt(hx,hy,80,pal);f.vx=-f.face*6}}
  if(m=='s2'){if(t==5)sfx('dash',.8);if(t>6&&t<42){f.vx=f.face*(Math.abs(o.x-f.x)>170?19:6);if(t%2)flames(f.x-f.face*40,GY-rnd(80,420),2,78,pal,3,2,20)}if([9,18,27,37].includes(t)){f.hitIx=-1;sfx('swH',.7,1.1);sfx('fire',.35,1.3)}}
  if(m=='s3'){if(t==1)f.inv=10;if(t==4){f.vy=27;f.y=3;f.vx=f.face*6;sfx('fire',1,.9);sfx('swH')}if(t>3&&t<26)flames(f.x+f.face*-40,GY-f.y-rnd(300,680),3,86,pal,3,1,22);if(t>8&&f.gr){f.set('land');f.stun=20;f.mv=f.m=null}}
  if(m=='s4'){if(t<9){f.vx*=.8;f.vy=2.4}if(t==9){sfx('fire',1,.85);f.vx=f.face*19;f.vy=-22}if(t>=9){f.vx=f.face*19;f.vy=-22;flames(f.x,GY-f.y-160,3,100,pal,2,2,20)}if(t>9&&f.gr){shoot(f,'nova',{x:f.x+f.face*70,y:90,r:210,life:10,h:{d:46,k:'h',hs:24,bs:16,kb:9,up:18}});sfx('explode',.8,1.1,f.x);flames(f.x+f.face*70,GY-60,24,130,pal,14,9,30);ring(f.x+f.face*70,GY-40,380,pal,20,1);dust(f.x,9,1.3);shake(16);f.vx=0;f.set('land');f.stun=20;f.mv=f.m=null}}
  if(m=='s5'){if(t>2&&t<30&&t%2)flames(f.x+rnd(-110,110),GY-rnd(40,520),1,64,pal,2,4,20);if(t==2)sfx('fire',.6,1.4)}
  if(m=='s5b'){if(t==5){sfx('explode',.9,1.2);shake(24);ring(f.x,GY-200,620,pal,24,1.6);fireWave(f,f.x+f.face*190,620);flames(f.x,GY-160,18,170,pal,18,10,34);scorch(f.x,260,pal)}if(t>4&&t<20)for(let i=0;i<4;i++)flames(f.x+(i-1.5)*110,GY-rnd(500),1,120,pal,2,9,24)}
  if(m=='su2'){if(t==1)sfx('dash',1,.8);if(t>4&&t<24&&!f.touch){f.vx=f.face*36;if(t%5==0)jet(f.x+f.face*120,GY-300,f.face,900,560,pal,16)}if(f.touch==2&&o.hp>0&&(o.st=='hurt'||o.st=='launch')){f.set('rush');f.mv=f.m=null;o.mv=o.m=null;o.set('thrown');o.held=1;o.y=0;o.vx=o.vy=0;o.rot=0;return}}
  if(m=='su'){if(t==4){shoot(f,'tornado',{x:f.x+f.face*230,y:200,vx:f.face*11,hits:9,life:130});dust(f.x+f.face*230,10,1.5);flames(f.x+f.face*230,GY-50,4,64,pal,12,5,20);sfx('tornado',1);rgbF(pal[1],.5);shake(24)}}
 }else if(f.c.sh)eAtk(f,o);else if(f.c.hero)hAtk(f,o);else{
  if(m=='s1'){if(t<16)flames(f.x+rnd(-160,160),GY-rnd(300,700),2,50,PAL.purp,2,0,14);if(t==17){shoot(f,'grav',{x:f.x+f.face*230,y:340,vx:f.face*9,hits:4,life:150});AB.has(f,'multi')&&multi(f,'grav');sfx('grav',1,1,f.x)}}
  if(m=='s2'){if(t==6){flames(f.x,GY-300,9,95,pal,5,2,16);sfx('dash',1,.7);f.inv=12}if(t>=6&&t<13)f.alpha=cl(1-(t-5)/4);if(t==13){f.x=cl(o.x-f.face*-1*0+(-f.face)*190,-STG,STG);f.faceOp();f.alpha=1;flames(f.x,GY-300,7,90,pal,6,2,14);ring(f.x,GY-300,240,pal,14,.6)}if(t==17){f.vx=f.face*17;sfx('swH')}}
  if(m=='s3'){if(t==16){sfx('quake',.9);shake(26);dust(f.x,16,1.8);shards(f.x,GY-10,22,[.32,.27,.36],1);G.crack={x:f.x,t:0};ring(f.x,GY-20,460,pal,20,1.4);for(const s of[-1,1])shoot(f,'wave',{x:f.x+s*150,y:30,vx:s*17,life:46})}}
  if(m=='s4'){if(t<10){f.vx*=.7;f.vy=3}if(t==10)sfx('grav',1,1.5);if(t>=10){f.vy=-36;f.vx=f.face*4;flames(f.x,GY-f.y-460,2,90,pal,2,2,14)}if(t>10&&f.gr){shoot(f,'nova',{x:f.x,y:80,r:300,life:10,h:{d:95,k:'h',hs:24,bs:16,kb:10,up:17}});sfx('quake',1);shake(32);dust(f.x,18,2);shards(f.x,GY-10,26,[.32,.27,.36],1.1);G.crack={x:f.x,t:0};ring(f.x,GY-20,520,pal,22,1.6);f.set('land');f.stun=14;f.weak=G.opt.eq?0:14;f.mv=f.m=null}}
  if(m=='s5'){if(t==13){sfx('grav',.5,1.6);const x=o.x;for(const[i,d]of[[0,20],[-1,29],[1,29]])shoot(f,'sprout',{x:cl(x+i*185,-STG,STG),y:0,dl:d,life:90});dust(f.x+f.face*80,3,.8)}}
  if(m=='su2'){const n=(t-8)/5;if(t==8)sfx('drop',.8,1.3);if(n>=0&&n<=14&&Number.isInteger(n)){const L=n==14;shoot(f,'rain',{x:cl(o.x+(L?0:grnd(-210,210)*(n%3?1:.15)),-STG,STG),y:1350,vy:-10,big:L,life:120,rt:rnd(TAU),gold:f.gold>0})}}
  if(m=='su'&&t<8+0&&t==1){const q=f.gold>0?PAL.gold:NBP;vfx('hole',o.x,GY-1010,1250,640,96,q,{back:true});lift(o.x,18,f.gold>0?[1,.85,.5]:[.85,.75,1]);sfx('grav',.9,.6)}if(m=='su'){if(t==8){const g=f.gold>0;sfx('drop',1,g?.7:1);shoot(f,'nasu',{x:cl(o.x+o.vx*8,-STG,STG),y:1500,vy:-6,sc:g?1.75:1,gold:g,life:160})}}}
 if(f.m&&f.m.weak&&f.gr&&t==({s2:27,s3:24,su:56,su2:90})[m]&&!G.opt.eq)f.weak=Math.max(f.weak,f.m.weak)}
function step(f){const o=f.op,I=f.inp,c=f.c;f.t++;if(f.wt0>0&&f.st=='atk'){f.wt0--;f.t=0}for(const k of['a','k','g','s','q','u']){if(I[k]&&!f.old[k])f.buf[k]=k=='u'?4:6;else if(f.buf[k]>0)f.buf[k]--}Object.assign(f.old,I);
 f.ha=I.a?(f.ha||0)+1:0;if(f.brk>0)f.brk--;else if(f.st!='gstun')f.gd=f.st=='guard'?Math.max(12,f.gd-.16):Math.min(100,f.gd+.5);f.gh=(f.gh||0)*.995+(f.st=='guard'||f.st=='gstun'?.005:0);if(f.inv>0)f.inv--;if(f.fl>0)f.fl--;if(f.weak>0)f.weak--;if(f.just>0)f.just--;if(f.comboT>0&&!--f.comboT){const c=f.combo;if(c>=5)UI.say(c>=16?'神コンボ!!':c>=12?'エグい!!':c>=8?'ヤバい!':'ええやん!','just',50,f.side);f.combo=0;UI.combo(f)}if(o.st!='hurt'&&o.st!='launch'&&f.comboT>24&&f.combo>0&&!f.op.dead)f.comboT=24;if(f.heatT>0&&!--f.heatT)f.heat=0;f.sinceHit++;
 if(f.ch=='n'&&!G.opt.eq&&f.sinceHit>150&&f.hp>0&&f.hp<f.max&&G.phase=='fight')f.hp=Math.min(f.max,f.hp+.22);
 if(f.gold>0&&G.phase=='fight'){f.gold--;if(G.tick%3==0)flames(f.x+rnd(-90,90),GY-f.y-rnd(40,520),1,70,PAL.gold,2,5,30);if(G.tick%7==0)P({x:f.x+rnd(-160,160),y:GY-f.y-rnd(500),vy:-rnd(1,4),l:40,s0:rnd(30,70),s1:4,k:STAR,pal:PAL.gold});if(!f.gold){f.wth=180;f.gp=0;sfx('wither',1);SND.music('battle',.3);UI.say('しなしな…','ctr',90,f.side);smoke(f.x,GY-300,14,90,[.5,.5,.35])}}
 if(f.wth>0)f.wth--;
 if(f.gr&&(free(f)||f.st=='idle')){f.jug=0;f.ads=0}
 const slowK=f.wth>0?.5:1;AB.step(f);hStep(f);if(G.bonus&&f.side==0&&free(f)&&I.l!=I.r)f.face=I.l?-1:1;
 const act=G.phase=='fight';
 if(!c.sh&&act&&f.st=='atk'&&f.mv=='a1'&&f.t<=3&&f.gr&&I.g&&!f.touch){f.start('th')}
 if(!c.sh&&act&&(f.st=='hurt'||f.st=='launch')&&f.buf.q>0&&f.t>2&&o.combo>=2&&f.gauge>=50&&!f.ice&&!f.bnd&&!f.held&&f.hp>0){f.buf={};f.gauge-=50;f.rot=0;f.y>4?f.set('air'):(f.y=0,f.set('idle'));f.vx=0;f.vy=f.y>4?6:0;f.inv=26;f.jug=0;o.combo=0;if(!['down','getup','thrown'].includes(o.st)&&Math.abs(o.x-f.x)<620){o.mv=o.m=null;if(o.y>4){o.set('launch');o.vy=9}else{o.set('gstun');o.stun=20}o.vx=(sgn(o.x-f.x)||1)*(o.c.heavy?15:24)}G.stop=8;shake(16);sfx('ko',.45,1.4,f.x);sfx('just',.7,.9,f.x);ring(f.x,GY-f.y-290,520,PAL.grd,20,1.2);flashAt(f.x,GY-f.y-290,150,PAL.grd,12);UI.say('はねのけ!','just',45,f.side)}
 switch(f.st){
 case'idle':case'walk':case'crouch':case'guard':{f.vx*=G.mod=='ice'?.965:f.slp>0?(f.slp--,MO.dashSlip):f.st=='idle'?MO.slip:.72;f.faceOp();if(!act){f.st=f.st=='idle'?f.st:'idle';break}
  if(f.st!='guard')f.gT=99;const fw=f.face>0?I.r:I.l,bw=f.face>0?I.l:I.r;
  if(f.pr('s')&&trySuper(f))break;
  if(I.g){if(f.st!='guard'){f.set('guard');f.gT=0}else f.gT++;if(f.pr('a')){f.start('th');break}if(f.buf.q>0){f.buf.q=0;f.st='idle';f.set('dash');f.dd=bw?-1:1;f.inv=bw?9:0;break}break}
  if(f.pr('q')){f.set('dash');f.dd=bw?-1:1;if(f.dd<0)f.inv=9;sfx('dash',.7,1,f.x);dust(f.x,3,.6);if(f.gold>0){flames(f.x,GY-300,14,120,PAL.gold,6,3,18);const X=cl(f.x+f.face*f.dd*420,-STG,STG);f.x=f.dd>0&&Math.abs(o.x-f.x)<620?o.x-f.face*170:X;f.x=cl(f.x,-STG,STG);flames(f.x,GY-300,14,120,PAL.gold,6,3,18);f.set('idle')}break}
  if(f.pr('a')){f.start(I.d?'up':fw?'fk':bw?mvIf(f,'bk','a1'):mvNow(f,'a1'));break}if(f.pr('k')){special(f,I);break}
  if(f.buf.u>0){f.buf.u=0;f.set('js');break}
  if(I.d){f.st='crouch';break}
  if(fw||bw){f.st='walk';f.vx=mix(f.vx,f.face*(fw?c.walk:-c.back)*slowK*AB.spd(f)*eqN(f),G.mod=='ice'?.06:.45);const s=META._.stride[f.ch]||f.c.sh.st;const w=f.wp;f.wp=((f.wp+f.vx*f.face/s)%1+1)%1;if((w<.5)!=(f.wp<.5))sfx('step',.35,f.ch=='n'?.7:1,f.x);f.wr++}else{if(f.st=='walk'&&f.wr>16)brake(f,.55);f.wr=0;f.st='idle'}break}
 case'js':if(f.t>=4){const fw=I.r-I.l;f.vy=c.jump;f.vx=fw*9;f.y=1;f.set('air');sfx('jump',.6);dust(f.x,3,.5)}break;
 case'air':if(!c.sh)f.faceOp();if(act){if(f.buf.a>0){f.buf.a=0;f.start(mvAir(f,I,'aj'));break}if(f.pr('k')){special(f,I);break}if(f.buf.u>0&&AB.jump(f)){f.buf.u=0;f.vy=c.jump*.92;if(f.ch=='m'){f.ads=0;f.vx=f.vx*.6+(I.r-I.l)*6}sfx('jump',.7,1.2);ring(f.x,GY-f.y,170,pal0(f),14,0)}if(f.pr('q')&&!f.ads){f.ads=1;const d=(I.r-I.l)||f.face;f.vx=d*21;f.vy=5;sfx('dash',.7);ring(f.x,GY-f.y-250,120,PAL.grd,12,0)}f.vx+=(I.r-I.l)*.35;f.vx=cl(f.vx,-21,21)}if(f.gr&&f.t>1){f.set('land');f.stun=3;sfx('land',.5)}break;
 case'land':f.vx*=.7;if(!c.sh)f.faceOp();if(f.t>=f.stun)f.set('idle');break;
 case'dash':f.vx=eqN(f)*AB.spd(f)*f.face*f.dd*(c.sh?(f.dd>0?c.dash:c.dash*.92)*(1-(f.t/17)**2):f.dd>0?c.dash*.9*(1-(f.t/24)**2):c.dash*.62*(1-(f.t/18)**2))*slowK;if(f.dd>0&&act&&f.t>4){if(f.pr('a')){f.start(I.g?'th':I.d?'up':mvIf(f,'da','fk'));break}if(f.pr('k')){special(f,I);break}if(f.pr('s')&&trySuper(f))break}if(f.t>=(f.dd<0?17:c.sh?15:21))f.set('idle');break;
 case'atk':{const m=f.m;if(!m){f.set('idle');break}
  // slipped behind while the blow is still being loaded? turn with them. a shadow does not, so getting behind one still pays
  if(!c.sh&&!f.touch&&f.t<(m.h?m.h[0].a:m.thr?m.thr[0]:8)&&(o.x-f.x)*f.face<-60){f.face*=-1;f.vx*=-1}
  const id=f.mvId,cu=!f.c.sh&&f.t==1&&CUT[f.ch]&&CUT[f.ch][f.mv]||0;if(cu){while(f.t<=cu&&f.st=='atk'&&f.mvId==id){atkFn(f,o);f.t++}if(f.st!='atk'||f.mvId!=id)break}if(f.gr&&!['s2','s3','s4'].includes(f.mv)){f.vx*=.82;if(m.go&&f.t==(m.h?Math.max(1,m.h[0].a-3):4)){const gap=Math.abs(o.x-f.x)-150;f.vx=f.face*Math.min(m.go,Math.max(2,gap*.3))}}
  if(m.sw&&f.t==(m.h?Math.max(1,m.h[0].a-2):3))sfx(m.sw,.7,rnd(.92,1.1)*(f.ch=='n'?.85:1),f.x);
  atkFn(f,o);if(f.st!='atk'||f.mvId!=id)break;
  if(m.thr&&f.t>=m.thr[0]&&f.t<=m.thr[1]&&!f.touch&&o.gr&&Math.abs(o.x-f.x)<m.thr[2]+76+Math.max(0,o.c.w-70)&&sgn(o.x-f.x)==f.face&&o.inv<=0&&['idle','walk','crouch','guard','gstun','atk','dash','land'].includes(o.st)&&!(o.st=='gstun'&&o.t<3)){f.touch=1;f.set('throw');o.mv=o.m=null;o.set('thrown');o.st_.thrown++;sfx('throw');break}
  // a standing jab picks nobody out of the air twice: long juggles need the real tools
  if(m.h&&G.phase=='fight'&&!(o.st=='launch'&&(o.jug||0)>1&&f.gr&&!c.sh&&/^a[1-6]$/.test(f.mv)))m.h.forEach((h,i)=>{if(f.t>=h.a&&f.t<=h.b&&f.hitIx<i){const b=hitbox(f,EXT(f,h)),u=hurtbox(o);let ok=over(b,u),q=null;if(h.x[0]>-100&&(ok||Math.abs(o.x-f.x)<760)){q=meet(f,o,f.y+h.y[0]-50,f.y+h.y[1]+70);if(q){const g=16-q.o;if(g>0){if(g<(f.c.sh?26:96)&&o.inv<=0){f.x+=f.face*Math.min(g,46);q=meet(f,o,f.y+h.y[0]-50,f.y+h.y[1]+70)}ok=q&&q.o>=14}else ok=true}}if(ok){const far=m.nu&&(o.y>40||f.y>40||h.x[0]<-100),hx=far?mix(f.x,o.x,.8):q?q.x:cl(f.x+f.face*h.x[1]*.86,o.x-o.c.w*.6,o.x+o.c.w*.6),hy=GY-(far?cl(o.y+o.c.h*(.5+.12*(i%3-1)),o.y+90,Math.max(o.y+120,b[3])):q?m.nu?Math.max(q.y,o.y+210):q.y:cl((b[2]+b[3])/2,u[2]+60,u[3]-50));const r=hurt(f,o,h,hx,hy);if(r){if(f.rs)f.rs.t=99;if(q)f.aln=[h.y[0]-50,h.y[1]+70,0];f.hitIx=i;f.touch=r=='hit'?2:1}}}});
  if(f.st!='atk')break;
  // chains and cancels
  const nrm=!m.sp&&!m.thr,after=m.h&&f.t>m.h[0].b;if(nrm&&f.gr&&act){if(after&&f.touch){if(f.pr('s')&&trySuper(f))break;if(f.buf.k>0){f.buf.k=0;special(f,I);break}}if(after&&(f.touch?f.t>m.h[0].b+2:f.t>=m.T-4)&&f.buf.a>0&&(m.nx?f.touch||m.nx=='a2':f.touch==2)){const n=mvNext(f,I);if(n){f.buf.a=0;f.start(n);break}}}
  if(f.mv=='up'&&f.touch==2&&(f.buf.u>0||I.u)&&act){f.buf.u=0;f.mv=f.m=null;f.set('air');f.vy=c.jump*1.02;f.vx=f.face*cl(Math.abs(o.x-f.x)*.05,3,11);f.y=2;f.ads=0;sfx('jump',.8);ring(f.x,GY-30,200,pal0(f),14,.3);dust(f.x,4,.8);break}
  if(!f.gr&&f.touch&&f.buf.a>0&&!m.sp){const n=mvAir(f,I,f.mv);if(n){f.buf.a=0;f.start(n);mvChase(f,o);break}}
  if(m.sp&&f.touch&&f.t>8&&act&&f.buf.k>0&&mvMore(f,o,I)){f.buf.k=0;f.start('x');break}
  if(m.sp&&f.touch&&f.t>8&&!f.mv.startsWith('su')&&f.mv!='s5b'&&act&&f.buf.k>0&&f.gauge>=AB.cost(f)){const dn=I.d,w=f.face>0?I.r:I.l,b=f.face>0?I.l:I.r,n=f.gr?dn?'s3':w?'s2':b?'s5':'s1':'s4';if(n!=f.mv){f.buf.k=0;f.gauge-=AB.cost(f);f.ads=0;flashAt(f.x,GY-f.y-320,120,PAL.grd,10);ring(f.x,GY-f.y-320,300,PAL.grd,16,.7);f.trail.push({x:f.x,y:f.y,k:f.pose,f:f.face,a:.7});sfx('just',.5,1.4);UI.say('技つなぎ','just',40,f.side);f.start(n);G.stop=6;break}}
  if(m.sp&&f.touch==2&&!f.mv.startsWith('su')&&f.gr&&act&&f.buf.s>0&&trySuper(f))break;
  if(!f.gr&&nrm&&f.touch&&f.buf.k>0){f.buf.k=0;special(f,I);break}
  if((f.mv=='aj'||f.mv=='aj2'||m.air)&&f.gr&&f.t>2){const l=m.ls||5;if(m.ld)m.ld(f,o,pal0(f));f.set('land');f.stun=l;f.mv=f.m=null;sfx('land',.5);break}
  if(f.mv=='a1'&&f.t>=m.T&&f.ha>=14&&f.gr&&act){f.start('ch');break}
  // the tail of a move can be walked, guarded or dashed out of, so the fighter answers the hand
  if(nrm&&f.gr&&act&&after&&!f.c.sh&&f.t>=m.h[m.h.length-1].b+(f.touch?3:8)&&!(f.T0>f.t)&&(I.g||I.l||I.r||I.u||f.buf.q>0)&&!(f.buf.a>0)){f.mv=f.m=null;f.set('idle');break}
  if(f.t>=Math.max(m.T+(f.touch==2&&m.rh||0),f.T0||0)){f.T0=0;f.mv=f.m=null;f.alpha=1;f.set(f.gr?'idle':'air')}break}
 case'throw':if(f.t<16){o.x=mix(o.x,f.x+f.face*120,.4);o.y=mix(o.y,130,.18);o.face=-f.face}if(f.t==16){const v=Math.round((f.ch=='n'?210:f.c.sh?120:95)*(f.ch=='n'&&G.opt.eq?NEQ:1)*(f.dm||1)*AB.thr(f));o.hp-=v;f.st_.dealt+=v;gain(f,9);gain(o,7);G.stop=12;shake(20);sfx('hitH',1);sfx('swH');const q=pal0(f);flashAt(o.x,GY-300,120,q);sparks(o.x,GY-300,f.face,70,1.1,q);if(o.gold>0)o.gold=o.gold;if(o.hp<=0&&!AB.revive(o)){o.hp=0;ko(f,o,f.face)}else{o.set('launch');o.vy=15;o.vx=f.face*19;o.jug=4;o.bounce=1;o.face=-f.face}}if(f.t>=36)f.set('idle');break;
 case'rush':{const t=f.t,q=pal0(f);f.vx=f.face*2.2;o.x=mix(o.x,cl(f.x+f.face*165,-STG,STG),.5);o.y=mix(o.y,t>60?90:20,.2);o.face=-f.face;o.rot=.09*Math.sin(t*2.1);POST.ln=Math.max(POST.ln,.5);POST.lc=q[1];if(t%4==0&&t<78){const v=Math.round(15*(f.dm||1)*(o.gold>0?.5:1));o.hp=Math.max(1,o.hp-v);f.st_.dealt+=v;f.cd=(f.cd||0)+v;f.combo++;f.comboT=90;o.sinceHit=0;f.st_.max=Math.max(f.st_.max,f.combo);UI.combo(f);const hx=o.x-f.face*30+rnd(-50,50),hy=GY-o.y-rnd(230,500);sfx(t%8?'hitL':'hitM',.7,rnd(.95,1.25),o.x);f.sty=Math.min(100,(f.sty||0)+.8);cellBurst(hx,hy,f.face,.7,q);sparks(hx,hy,f.face,16,.7,q);flashAt(hx,hy,56,q,6);flames(hx,hy,3,80,q,6,3,18);o.fl=2;o.flc=[1,.9,.7];shake(7)}if(t%4==0&&t<78){const y=GY-rnd(200,520);t%8?vfx('slash',o.x-f.face*90,y,f.face*rnd(420,640),rnd(300,520),11,q,{rot:rnd(-.7,.7)}):boom(o.x+rnd(-60,60),y,rnd(130,190),q,16)}if(t==70)vfx('storm',CAM.x,CAM.y,2300,1400,20,q,{back:true,a:.7});
  if(t==86)vfx('swirl',o.x,GY-620,900,1300,56,q,{dl:8});if(t==82){sfx('launch',1);impact(o.x,GY-300,6,q[0],.18)}if(t==86){o.held=0;o.st='hurt';o.rot=0;o.inv=0;o.jug=0;f.m={h:[],sp:1};hurt(f,o,{d:120,k:'h',hs:30,bs:20,kb:20,up:27},o.x,GY-330,{sp:1,stop:20});f.m=null;sfx('explode',1);shake(40);flames(o.x,GY-250,26,190,q,24,10,36);ring(o.x,GY-250,820,q,28,2);scorch(o.x,300,q)}if(t>=118)f.set('idle');break}
 case'thrown':f.vx=0;f.vy=0;if(!f.held&&o.st=='throw'&&o.t<13&&f.buf.a==6&&act){f.buf.a=0;f.y=0;f.rot=0;f.set('gstun');f.stun=10;f.vx=-f.face*13;f.inv=12;o.set('gstun');o.stun=14;o.vx=-o.face*13;const X=(f.x+o.x)/2;G.stop=9;sfx('guard',1,1.35,X);sfx('just',.6,1.5,X);flashAt(X,GY-360,90,PAL.grd,12);ring(X,GY-360,260,PAL.grd,14,.6);UI.say('投げ抜け!','just',45,f.side);break}if(f.t>30&&(!f.held||f.t>130))f.set('launch');break;
 case'gstun':f.vx*=.84;if(f.t>=f.stun){f.gT=99;f.set(I.g?'guard':'idle');f.gT=99}break;
 case'hurt':f.vx*=f.kd;if(f.t>=f.stun)f.set('idle');break;
 case'launch':{f.rot=mix(f.rot,cl(f.vx*.018+f.vy*.012,-.9,.9)*(f.c.sh?1:.3),.15);if(f.bounce&&Math.abs(f.x)>=STG-2){f.bounce=0;f.vx*=-.45;f.vy=Math.max(f.vy,13);G.stop=Math.max(G.stop,6);shake(18);sfx('land',1);sfx('hitM',.6,.7);ring(f.x,GY-f.y-250,240,PAL.hit,14,.7);dust(f.x,5)}
  if(f.gr&&f.spk){f.spk=0;G.crack={x:f.x,t:0};shake(24);sfx('quake',.6,1.3);ring(f.x,GY-20,420,PAL.hit,18,1.2);dust(f.x,12,1.6);shards(f.x,GY-10,16,[.34,.29,.38],1);G.stop=8;if(f.gbn&&!f.gbu&&f.hp>0){f.gbn=0;f.gbu=1;f.vy=19;f.vx*=.6;f.y=2;break}}
  if(f.gr&&f.t>2){f.rot=0;f.set('down');f.vx*=.5;sfx('land',1);dust(f.x,8);shake(9)}break}
 case'down':f.vx*=.86;f.inv=2;if(!f.dead&&f.t>26)f.set('getup');break;
 case'getup':f.vx*=.7;f.inv=14;if(f.t>14){f.jug=0;f.set('idle')}break;
 case'goldc':f.vx=0;break;
 case'intro':case'win':case'fin':f.vx*=.8;break}
 // physics
 if(f.st!='thrown'){f.x+=f.vx;if(f.y>0||f.vy>0){f.y+=f.vy;f.vy-=GR*(G.mod=='low'?.52:1)*(f.st=='launch'?.92:f.st=='air'||f.mv=='aj'||f.mv=='aj2'||f.m&&f.m.air?Math.abs(f.vy)<MO.hang?MO.hangG:f.vy<0?MO.fallG:1:1);if(f.y<=0){f.fv=-f.vy;f.y=0;f.vy=0}}}
 f.x=cl(f.x,-STG,STG);if(f.hp<(f.lh??f.hp))f.lt=52;f.lh=f.hp;if(f.lt>0)f.lt--;f.lag=f.lag>f.hp&&!f.lt?Math.max(f.hp,f.lag-f.max*.018):Math.max(f.lag,f.hp);
 poseOf(f);
 // cloth and body springs
 const tv=cl(-f.vx*5.5-(f.st=='walk'?f.face*8:0),-150,150);f.v1+=(tv-f.c1)*.045-f.v1*.16;f.c1+=f.v1;f.v2+=(f.c1*1.15-f.c2)*.035-f.v2*.10;f.c2+=f.v2;f.c2=cl(f.c2,-190,190);const h0=f.st=='atk'&&f.m&&f.m.h&&f.m.h[0];const tl=f.st=='dash'?.13*f.dd:h0&&f.gr?f.t<h0.a-1?-.07:f.t<h0.b+5?.10:0:f.st=='walk'?0:f.st=='hurt'?-.13:f.st=='gstun'?-.08:0;f.lv+=(tl-f.lean)*.12-f.lv*.3;f.lean+=f.lv;const ts=f.st=='js'?.09:0;f.sv+=(ts-f.sq)*.25-f.sv*.35;f.sq+=f.sv;
 f.trail.forEach(q=>q.a-=.035);f.trail=f.trail.filter(q=>q.a>0)}
// one look for one meaning, for friends and shadows alike: white = does not flinch, pale blue = cannot be hit, red = no guard helps
const NOG=[1,1,1,0];const ivOn=f=>f.inv>0&&!G.fin&&!G.cine&&G.phase=='fight'&&!!(f.st=='atk'&&f.m||f.st=='dash'||f.st=='idle'),gbOn=f=>f.st=='atk'&&f.m&&f.m.h&&f.t>1&&f.m.h.some(h=>h.gb&&f.t<=h.b)&&!G.fin&&!G.cine&&G.phase=='fight';function stGlow(f){if(G.fin||G.cine||G.phase!='fight')return NOG;const m=f.st=='atk'&&f.m,w=.5+.5*Math.sin(G.tick*.45);if(m&&m.h&&m.h.some(h=>h.gb&&f.t<=h.b&&f.t>1))return[1,.10,.06,.13+.11*w];if(ivOn(f))return[.55,.85,1,.16+.08*w];if(m&&m.arm&&(!m.h||f.t<=m.h[m.h.length-1].b))return[1,1,1,.12+.09*w];return NOG}
function poseOf(f){const c=f.ch,op=f.pose;let p='00';if(f.st=='walk')f.wt=0;else f.wt++;f.br=1;switch(f.st){case'walk':p=wk(f);f.br=0;break;case'crouch':case'js':case'land':p='20';break;case'getup':p='20';break;case'air':p='21';break;case'dash':p=f.dd>0?'11':'21';break;case'guard':case'gstun':p='03';break;case'atk':{for(const[t,q]of f.m.p)if(f.t>=t)p=q;f.br=.3;break}case'throw':p=f.t<16?'30':'12';break;case'rush':p=f.t>=80?'22':['10','12','10','13'][(f.t>>2)%4];break;case'hurt':case'thrown':case'launch':p='32';break;case'down':p='33';break;case'win':p=c=='n'?'00':'31';break;case'intro':p=f.ip||'00';break;case'fin':p=f.fp||'00'}
 p=stPose(f,p);
 if(f.st=='idle'&&f.wt<5&&!f.c.sh)p=wk(f);
 // golden: the big gestures have pictures cast in gold
 if(c=='n'&&f.gold>0)p=f.st=='win'?'41':f.st=='atk'&&f.m&&f.m.sp?{31:'40',30:'43',75:'40',55:'40',72:'43',52:'43'}[p]||p:p;f.pose=c+p;if(f.c.sh)skel(f)}
const wk=f=>{const n=META._.WN;return'w'+String(Math.floor(f.wp*n)%n).padStart(2,'0')};
// ---- rounds
// what drifts through the air of this place
function amb(){const m=ART.at.amb,X=CAM.x+rnd(-1100,1100);if(m=='snow'){for(let i=0;i<5;i++)P({x:X+rnd(-900,900),y:GY-rnd(500,1250),vx:rnd(-1.6,.2),vy:rnd(2.4,5),l:rnd(150,230),s0:rnd(7,20),s1:rnd(7,16),k:GLOW,add:0,a:.8,pal:[[.9,.94,1],[.9,.94,1],[.9,.94,1]],back:Math.random()<.7?1:0})}
 else if(m=='mote')P({x:X,y:GY-rnd(80,900),vx:rnd(-.5,.5),vy:rnd(-.4,.3),l:rnd(140,240),s0:rnd(5,10),s1:3,pal:PAL.gold,a:.35,back:1});
 else if(m=='fly')P({x:X,y:GY-rnd(120,620),vx:rnd(-1,1),vy:rnd(-.6,.6),l:rnd(90,150),s0:rnd(10,16),s1:3,pal:PAL.green,a:.7,back:1});
 else P({x:X,y:GY-rnd(50,900),vx:rnd(-.8,.8),vy:-rnd(.3,1.4),l:rnd(90,170),s0:rnd(5,13),s1:3,pal:pal0(G.f[0]),a:.5,back:1})}
// a hit freezes the picture for a blink. too long reads as lag, so every freeze runs at this speed
const HSTOP=1;
function stepGame(){G.tick++;for(const f of G.f){if(f.nx){const q=Math.abs(f.nx)<3?f.nx:f.nx*.55;f.x=cl(f.x+q,-STG,STG);f.nx-=q}}for(const f of G.f)f.fl0=f.fl;
 if(G.shk>0)G.shk*=.88;if(G.crack&&++G.crack.t>150)G.crack=null;
 if(G.cine){const c=G.cine,f=G.f[c.own];c.t++;stepFx(c.type=='gold'?1:.25);if(c.type=='gold')goldStep(c,f);if(c.t>=c.d){G.cine=null;if(c.type=='gold'){f.gold=900+(f.goldX?300:0);f.gp=2;f.dim=1;f.set('idle');f.inv=20;const o=f.op;if(Math.abs(o.x-f.x)<620&&o.st!='down'){o.mv=o.m=null;o.set('launch');o.vy=15;o.vx=sgn(o.x-f.x)*17;o.y=2;o.bounce=0}}}return}
 {const su=G.f.some(f=>f.st=='rush'||f.st=='atk'&&f.mv&&f.mv.startsWith('su'))||G.pj.some(p=>['tornado','nasu','rain'].includes(p.kind));if(!G.fin)G.dark=mix(G.dark,Math.max(su?.62:0,G.phase=='intro'?G.nd||0:0),.12)}nbAura();
 if(Q.parts>.5&&G.tick%9==0&&!G.field)amb();
 for(const f of G.f)if(f.aln){if(!G.stop||f.st!='atk'){f.aln=null;continue}const o=f.op,z=meet(f,o,f.y+f.aln[0],f.y+f.aln[1]);if(!z||Math.abs(f.aln[2])>190)continue;const v=cl((z.o-14)*.5,-34,44);f.aln[2]+=v;const w=v<0?v*.4:v,X=cl(o.x+f.face*w,-STG,STG),m=X-o.x;o.x=X;f.x=cl(f.x+(v<0?-f.face*v*.6:m-f.face*w),-STG,STG)}
 if(G.stop>0){G.stop=Math.max(0,G.stop-HSTOP);stepV(.8);for(const f of G.f){if(f.fl>0)f.fl--;if(f.c.sh&&!f.gone)skel(f)}stepFx(.3);return}
 if(G.slow>0){G.slow--;if(G.tick%3){stepFx(.34);return}}
 G.t++;for(const q of G.later)q.t--;for(const q of G.later.filter(q=>q.t<=0))q.f();if(!G)return;G.later=G.later.filter(q=>q.t>0);const[a,b]=G.f;
 if(G.fin){finStep();stepFx(1);return}
 if(G.phase=='intro'){if(G.t==1){for(const f of G.f)f.set('intro');G.io=nbIntro()?100:0}if(G.io){const n=nbIntro();if(n)nbIn(n,G.t-(n.side?55:0));if(G.t==268)G.nd=0}const fast=G.round>1||G.opt.quick;if(G.run?G.t==1+G.io*1.6&&!fast:G.t==(fast?20:110+G.io)){UI.big(G.round>2||G.round==G.opt.need*2-1?'FINAL ROUND':'ROUND '+G.round,'rd',62);sfx('round')}if(G.t==(fast?G.run?80:88:178+G.io)){UI.big('FIGHT!','ft',46);sfx('fight');G.phase='fight';G.t=0;for(const f of G.f)f.set('idle');SND.music('battle',.05)}}
 else if(G.phase=='fight'){if(G.slowE>0)G.slowE--;if(G.opt.run)RUN.tick();else if(G.tw)stepTwin();if(!G.opt.free&&!G.opt.run&&G.time>0&&!--G.time)timeup();if(G.opt.free){const d=G.f[1];if(d.sinceHit>50){d.hp=Math.min(d.max,d.hp+30)}a.hp=Math.max(a.hp,a.max*.3);a.gauge=100;if(a.ch=='n'&&!a.gold&&!a.wth)a.goldUsed=false;if(d.hp<d.max*.15)d.hp=d.max*.15}}
 else if(G.phase=='ko'){{const d=G.f[1-G.kow];if(d.c.sh&&(G.opt.nofin||!G.last)&&G.t>36){d.diss=Math.min(1,d.diss+.018);if(G.t%2)flames(d.x+rnd(-90,90),GY-d.y-rnd(20,300),2,70,PAL.shad,2,5,34)}}if(G.last&&!G.opt.nofin&&G.t==40){startFin();return}if(!G.last&&G.t==60){G.f[G.kow].set('win')}const tk=G.last&&G.opt.nofin&&G.opt.run&&G.mode!='sim'&&G.kow==0;if(tk&&G.t==66){G.f[0].set('win');UI.taunt(G.f[0])}if(G.t==(tk?168:G.last?120:150))nextRound()}
 clash();
 for(const f of G.f){if(f.tst>0){f.ts0=Math.max(f.ts0||0,f.tst);if(--f.tst<=0){f.ts0=0;sfx('just',.7,.7);flashAt(f.x,GY-f.y-300,120,PAL.time)}f.lag=Math.max(f.lag,f.hp);continue}if(G.slowE>0&&f.side==1&&G.t%3){f.t0=1;continue}if(f.ctl=='cpu')f.c.sh?aiE(f,f.op):aiS(f,f.op,G.opt.lv||AI[1]);else if(f.ctl=='dummy')f.inp=blank();else readInp(f);step(f)}
 // body push
 // a jump really goes over the other one now: above knee height they no longer shove each other
 if(!G.bonus&&Math.abs(a.y-b.y)<(a.gr&&b.gr?380:150)&&!['thrown','throw','down','launch'].includes(a.st)&&!['thrown','throw','down','launch'].includes(b.st)&&a.alpha>.9&&b.alpha>.9&&!(a.thru>0||b.thru>0)){const d=b.x-a.x,m=a.c.w+b.c.w+72;if(Math.abs(d)<m){const s=d==0?1:sgn(d),q=(m-Math.abs(d))/2*.6;a.x-=s*q*1.4;b.x+=s*q*1.4;if(Math.abs(a.x)>STG){b.x+=s*q;a.x=cl(a.x,-STG,STG)}if(Math.abs(b.x)>STG){a.x-=s*q;b.x=cl(b.x,-STG,STG)}}}
 const lim=1560;if(!G.bonus){const d=b.x-a.x;if(Math.abs(d)>lim){const q=(Math.abs(d)-lim)/2*sgn(d);a.x+=q;b.x-=q}}
 stepPj();stepFx(1);if(G.run)RUN.orbs()}
function timeup(){const[a,b]=G.f,ra=a.hp/a.max,rb=b.hp/b.max;G.phase='ko';G.t=0;const w=ra>=rb?0:1;G.kow=w;G.f[w].wins++;G.last=G.f[w].wins>=G.opt.need;G.opt.nofin=G.last;sfx('round');UI.big('TIME UP','rd',90);G.f[w].set('win');UI.hud();SND.music(null,.4)}
function nextRound(){if(G.last)return finishGame();G.round++;G.phase='intro';G.t=0;G.time=3600;G.pj=[];G.f.forEach(f=>{f.dead=0;f.reset()});UI.hud()}
function finishGame(){if(G.over)return;G.over=true;G.opt.run&&G.mode!='sim'?RUN.won(G.kow==0):UI.result()}
function goldStep(c,f){const t=c.t;G.dark=t<104?cl(t/18):0;f.set('goldc');f.pose=t<112?'n00':'n40';f.t=t;f.gp=t<34?0:t<96?-.02+1.14*(1-(1-(t-34)/62)**1.5):2;f.dim=t<104?.12:1;f.c1+=(10*Math.sin(t*.12)-f.c1)*.2;f.c2+=(22*Math.sin(t*.12-.8)-f.c2)*.2;f.lean*=.8;f.sq*=.8;const top=GY-620;
 if(t>30&&t<112&&t%3==0)lift(f.x,2,[1,.86,.5]);if(t>14&&t<44&&t%2)P({x:f.x-f.face*14,y:top,l:8,s0:120+t*5,s1:60,k:STAR,pal:PAL.gold});if(t>34&&t<96){const y=GY-625*(1-f.gp);for(let i=0;i<3;i++)P({x:f.x+rnd(-130,130),y:Math.min(GY,y),vy:-rnd(2,8),l:rnd(16,34),s0:rnd(10,26),s1:2,pal:PAL.gold})}
 if(t==98){flashAt(f.x-f.face*10,GY-530,60,PAL.gold,16)}
 if(t==112){rgbF([1,.93,.7],.95);shake(42);ring(f.x,GY-320,1000,PAL.gold,36,2.6);ring(f.x,GY-320,560,PAL.gold,24,1);sparks(f.x,GY-320,0,200,1.7,PAL.gold);boom(f.x,GY-260,700,PAL.gold,58,{back:true});for(let i=0;i<6;i++)bolt(f.x+rnd(-700,700),GY-1200,f.x+rnd(-260,260),GY,PAL.gold,1.5,20);spikes('rock',f.x,7,300,PAL.gold,80,{back:true});lift(f.x,26,[1,.85,.5]);dust(f.x,20,2,[.8,.68,.4]);shards(f.x,GY-10,20,[.4,.32,.2],1.2);G.crack={x:f.x,t:0,g:1};UI.goldName()}}
// ---- finishers
function startFin(){const a=G.f[G.kow],d=a.op;G.fin={t:0,own:a.side};a.mv=a.m=null;a.set('fin');a.vx=0;a.alpha=1;d.dead=1;G.pj=[];a.x=cl(a.x,-STG+350,STG-350);if(Math.abs(d.x)>STG-320)d.x=sgn(d.x)*(STG-320);if(Math.abs(d.x-a.x)<330)d.x=a.x+sgn(d.x-a.x)*330;a.faceOp();UI.finish(true)}
function finStep(){const t=++G.fin.t,a=G.f[G.fin.own],d=a.op,pal=pal0(a),own=a.ch;for(const f of G.f){f.t++;f.c1*=.94;f.c2=mix(f.c2,18*Math.sin(t*.06),.05);f.lean*=.9;f.sq*=.9;if(f.fl>0)f.fl--;if(!f.gone&&(f.st!='atk'||f.m))poseOf(f)}
 if(a.c.hero)hFin(t,a,d,pal);else if(own=='k'){
  if(t==1){d.st='down';d.y=0;d.rot=0;a.fp='00'}if(t==14){a.fp='20';UI.name(a.alt?'蒼炎・打ち上げ花火':'火柱・打ち上げ花火',a);sfx('cut',.8)}
  if(t>14&&t<62){G.dark=mix(G.dark,.75,.08);flames(d.x+rnd(-90,90),GY-6,3,70,pal,3,4,20);shake(4);light(d.x,pal[1],.4)}
  if(t==62){a.fp='22';sfx('explode',1);sfx('launch',1);shake(40);rgbF(pal[1],.6);ring(d.x,GY-40,700,pal,26,2);d.st='launch';d.vy=0}
  if(t>=62&&t<104){for(let i=0;i<7;i++){const y=GY-rnd(0,Math.min(1900,(t-62)*90));P({x:d.x+rnd(-70,70),y,vy:-rnd(14,32),vx:rnd(-4,4),l:rnd(12,26),s0:rnd(130,230),s1:50,rot:rnd(TAU),vr:.1,k:FLAME+(Math.random()*4|0),pal,a:.85})}d.vy+=1.5;d.y+=d.vy;d.rot+=.33;shake(14);light(d.x,pal[1],.8)}
  if(t>=104&&t<134){d.y+=48;d.rot+=.4;d.sc=Math.max(.05,1-(t-104)/26);if(t%2)P({x:d.x,y:GY-d.y,l:22,s0:60,s1:6,k:STAR,pal:PAL.gold})}
  if(t==134){d.gone=1}if(t==150){boomSky(d.x,-560,1.6,pal);vfx('hana',d.x,-520,1500,1098,95,pal,{img:'hana',pop:1});sfx('hanabi',1);shake(30);rgbF([1,.95,.8],.65);a.fp='31'}
  for(const[q,x,y,z,p]of[[176,-520,-380,1,PAL.gold],[192,480,-440,1.1,PAL.purp],[210,-160,-700,1.2,PAL.blue],[226,620,-650,.9,PAL.fire],[244,-600,-690,1,PAL.grd]])if(t==q){boomSky(d.x+x,y,z,p);sfx('hanabi',.6,rnd(.9,1.2))}
  if(t>150)G.dark=mix(G.dark,.45,.05);if(t==340)finishGame()}
 else{
  if(t==1){d.st='launch';d.y=20;d.rot=0;a.fp='00'}if(t==14){a.fp='31';UI.name('なすび畑の刑',a);sfx('grav',1,.7);sfx('cut',.8)}
  if(t>14&&t<92){G.dark=mix(G.dark,.8,.08);d.y=mix(d.y,240,.05);d.rot+=.02+t*.0022;const an=rnd(TAU),r=rnd(260,420);P({x:d.x+Math.cos(an)*r,y:GY-d.y-260+Math.sin(an)*r,vx:-Math.cos(an)*r*.05,vy:-Math.sin(an)*r*.05,l:18,s0:rnd(60,110),s1:20,k:FLAME+(Math.random()*4|0),pal:PAL.purp});if(t%3==0)P({x:d.x,y:GY-d.y-260,l:12,s0:420,s1:260,k:GLOW,pal:PAL.purp,a:.45,back:1});shake(5)}
  if(t==92){d.gone=1;G.fin.veg={x:d.x,y:GY-d.y-260,vy:-9,r:0,s:.62};sfx('poof',1);rgbF([.9,.75,1],.95);for(let i=0;i<26;i++)smoke(d.x,GY-d.y-260,1,130,[.85,.8,.95],.6,16);shake(20)}
  const v=G.fin.veg;if(v&&t>104){if(v.y<GY-128){v.vy+=.9;v.y+=v.vy;v.r+=.05}else if(!v.l){v.l=t;v.y=GY-128;v.r=0;sfx('land',1);sfx('move',1,.6);dust(v.x,9,1,[.55,.38,.28]);shake(9)}}
  if(t>150){G.field=cl((t-150)/40);G.dark=mix(G.dark,0,.08);a.fp='00'}if(t==215)UI.talk(a,'なす。');if(t==340)finishGame()}}
function boomSky(x,y,z,pal){flashAt(x,y,260*z,pal,18);ring(x,y,520*z,pal,28,1.4);for(let r=0;r<3;r++){const n=Math.round((60-r*12)*Math.max(.5,Q.parts)),s=(28-r*8)*z;for(let i=0;i<n;i++){const a=i/n*TAU+r*.1,q=s*rnd(.92,1.06);P({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,g:.16,dr:.045,l:rnd(55,95),s0:rnd(9,14),s1:3,k:STREAK,st:1,pal:r==1?PAL.gold:pal})}}light(x,pal[1],1)}
// ---- CPU: plays through the same buttons as a person
const AI=[{n:'よわい',re:26,gd:.16,ag:.35,cb:.25,ap:.2,sp:.25,su:.3,th:.12,hp:1300,dm:.6},{n:'ふつう',re:17,gd:.45,ag:.62,cb:.65,ap:.5,sp:.5,su:.7,th:.3,hp:1600,dm:.8},{n:'つよい',re:11,gd:.74,ag:.86,cb:.95,ap:.8,sp:.75,su:1,th:.5,hp:2000,dm:1}];
function ai(f,o,L){const A=f.ai||(f.ai={cd:30,q:[],mv:0,gid:-1,g:0,w:0}),I=blank();f.inp=I;if(G.phase!='fight')return;const dx=o.x-f.x,d=Math.abs(dx),fw=dx>0?'r':'l',bw=dx>0?'l':'r';
 // guard on reaction
 const th=o.st=='atk'&&o.t>=Math.min(L.re,(o.m&&o.m.h?o.m.h[0].a+3:20))&&d<430,pj=G.pj.find(p=>p.own!=f.side&&Math.abs(p.x-f.x)<330+Math.abs(p.vx)*8&&p.t>L.re*.7),key=th?'m'+o.mvId:pj?'p'+(pj.id||(pj.id=Math.random())):0;
 if(key&&A.gid!=key){A.gid=key;A.g=Math.random()<L.gd+(L.gd>.2?.13*(o.rp||0):0)?22:0;if(pj&&pj.kind!='tornado'&&pj.kind!='nasu'&&Math.random()<.35*L.ag&&f.gr)A.q.push(['u'+fw,3])}
 if(pj&&pj.kind=='nasu'&&Math.random()<L.gd*.08)A.g=30;
 if(A.g>0){A.g--;I.g=1;if(f.st=='gstun'||o.st=='atk')return;if(A.g>6)A.g=6;return}
 // queued inputs
 if(A.q.length){const q=A.q[0];for(const c of q[0])I[c]=1;if(--q[1]<=0)A.q.shift();return}
 if(f.st=='atk'&&f.mv=='ch'){I.a=f.t<34||d>330?1:0;return}if(f.st=='atk'&&f.mv=='up'&&f.touch==2){if(Math.random()<L.cb*.3)I.u=1;return}if(f.st=='atk'&&(f.mv=='aj'||f.mv=='af'||f.mv=='aj2')&&f.touch&&!f.gr){if(Math.random()<L.cb*.3){I.a=1;if(Math.random()<.35)I.d=1}return}if(f.st=='atk'&&f.m.sp&&f.touch&&f.t>8&&DIRS[f.mv]!=null&&HELD.has(o.st)&&!(o.xg&1)&&Math.random()<L.cb*.12){I.k=1;const z=DIRS[f.mv];if(z)I[z=='fw'?fw:z=='bw'?bw:z]=1;return}if(f.st=='atk'&&f.m.sp&&f.touch==2&&f.gauge>=25&&f.gauge<85&&f.t>14&&Math.random()<L.cb*.07){I.k=1;I[Math.random()<.5?'d':fw]=1;return}
 if(f.st=='atk'&&f.touch==2&&f.t>(f.m.h?f.m.h[0].b:99)&&!f.m.sp){if(f.gauge>=100&&Math.random()<L.su*.25){I.s=1;if(Math.random()<.6)I[fw]=1;return}if(Math.random()<L.cb*.4){const r=Math.random();if((f.m.nx||f.m.nu||f.mv=='fk'||f.mv=='up')&&r<.75){I.a=1;const z=Math.random();if(z<.3)I[fw]=1;else if(z<.42)I[bw]=1}else{I.k=1;if(r>.9)I.d=1;else I[fw]=1}}return}
 if(f.st=='atk'&&f.m&&f.m.nx&&f.touch&&Math.random()<L.cb*.2){I.a=1;return}
 if(!free(f)&&f.st!='air')return;
 if(f.st=='air'){if(d<280&&(f.vy<4||o.st=='launch')&&Math.random()<(o.st=='launch'?.35:.2)){I.a=1;const z=Math.random();if(z<.3)I[fw]=1;else if(z<.55&&f.y>o.y+60)I.d=1}else if(d<520&&d>200&&f.vy<0&&Math.random()<.03*L.sp)I.k=1;return}
 // punish a broken guard, and never let someone hide behind one
 if(o.st=='hurt'&&o.stun>24&&!f.c.sh&&A.bk!=o.brN&&Math.random()<.2+L.cb*.3){A.q=d>250?[[fw,4],['q'+fw,2],['',5]]:(A.bk=o.brN,[['a',2],['',7],['a',2],['',9],['a',2],['',12],[f.gauge>=100?'s':fw+'k',2]]);A.cd=4;return}
 if((o.gh||0)>.3&&(o.st=='guard'||o.st=='gstun')&&Math.random()<L.ag*.22){const z=Math.random();A.q=d>240?(z<.6?[['q'+fw,2],['',9]]:[[fw,12]]):z<.35+L.th*.6?[['g',2],['ga',2]]:z<.9?[['a',2],['',7],['a',2],['',9],['a',2]]:[['a',62]];A.cd=5+Math.random()*30*(1.1-L.ag);return}
 if(A.cd>0){A.cd--;if(A.mv>0){if(d>250)I[fw]=1}else if(A.mv<0)I[bw]=1;return}
 const R=Math.random;A.mv=0;
 if(f.gauge>=100&&R()<L.su*.35){if(f.ch=='n'&&!f.goldUsed&&f.hp<f.max*.6){A.q=[['g',2],['gs',3]];return}if(d<560&&(['atk','hurt','land'].includes(o.st)||R()<.25)){A.q=[[R()<.5?'s'+fw:'s',2]];A.cd=20;return}}
 if(o.y>90&&d<300&&R()<L.ap){A.q=[['d',1],['da',2]];if(R()<.4*L.sp)A.q=[['d',1],['dk',2]];A.cd=14;return}
 if(o.st=='down'||o.st=='getup'){A.mv=d>420?1:d<200?-1:0;A.cd=14;return}
 if(R()>L.ag){A.cd=10+R()*22;A.mv=R()<.55?1:R()<.5?-1:0;return}
 const r=R();
 if(d<235){if((o.st=='guard'||o.gh>.35)&&R()<L.th*1.1+(o.gh||0)*.75)A.q=[['g',2],['ga',2]];else if(o.st=='guard'&&R()<L.sp*.4)A.q=[['a',62]];else if(f.ch=='k'&&o.st=='atk'&&R()<L.sp*.3)A.q=[['k'+bw,2]];else if(o.st=='guard'&&R()<L.th*1.6||r<L.th*.35)A.q=[['g',2],['ga',2]];else if(r<.66)A.q=R()<L.cb?[['a',2],['',7],['a',2],['',9],['a',2]]:[['a',2]];else if(r<.78)A.q=[['q'+bw,2]];else if(r<.85)A.q=[[fw+'a',2]];else if(r<.93)A.q=[[bw+'a',2]];else A.q=[[fw+'k',2]];A.cd=8+R()*16*(1.5-L.ag)}
 else if(d<520){if(r<.34){A.mv=1;A.cd=12}else if(r<.52)A.q=[['q'+fw,2],['',8],['a',2]];else if(r<.52+.2*L.sp){A.q=[[fw+'k',2]];A.cd=20}else if(r<.8)A.q=[['u'+fw,4]];else if(r<.86)A.q=[[fw+'a',2]];else if(r<.93)A.q=[[bw+'a',2]];else{A.mv=-1;A.cd=16}}
 else{if(r<.35*L.sp+.12){A.q=[[f.ch=='n'&&R()<.5?'k'+bw:'k',2]];A.cd=26+R()*20}else if(r<.6){A.mv=1;A.cd=20+R()*14}else if(r<.82)A.q=[['q'+fw,2]];else A.q=[['u'+fw,4]]}}
// ---- draw
function aiS(f,o,L){ai(f,o,L);const A=f.ai,I=f.inp,any=I.a||I.k||I.g||I.s||I.q||I.u||I.d;if(I.l||I.r){const d=I.l?'l':'r';if(A.hd&&A.hd!=d&&A.hold>0&&!any){I.l=I.r=0;I[A.hd]=1;A.hold--}else{A.hd=d;A.hold=9}}else if(!any&&A.hold-->0)I[A.hd]=1}
// one fixed step, remembering where everything was so drawing can glide between steps
let CP=null;function tick(){for(const f of G.f){f.ox=f.x;f.oy=f.y}for(const p of G.pj){p.ox=p.x;p.oy=p.y}CP=[CAM.x,CAM.y,CAM.z];stepGame();if(G){if(G.phase=='fight')for(const f of G.f)f.x=cl(f.x,-STG,STG);for(const f of G.f){rigStep(f);moStep(f)}camera()}}
function render(al){if(!CP)return drawGame(0);const S=[],sw=(o,k,ok)=>{const v=o[k],w=o[ok];S.push([o,k,v]);if(w!==undefined&&Math.abs(v-w)<130)o[k]=w+(v-w)*al};for(const f of G.f){sw(f,'x','ox');sw(f,'y','oy')}for(const p of G.pj){sw(p,'x','ox');sw(p,'y','oy')}const c=[CAM.x,CAM.y,CAM.z];if(Math.abs(c[0]-CP[0])<200&&Math.abs(c[1]-CP[1])<200){CAM.x=mix(CP[0],c[0],al);CAM.y=mix(CP[1],c[1],al);CAM.z=mix(CP[2],c[2],al)}drawGame(al);for(const[o,k,v]of S)o[k]=v;[CAM.x,CAM.y,CAM.z]=c}
function camera(){const[a,b]=G.f;let x=(a.x+b.x)/2,d=Math.abs(a.x-b.x),z=cl(VW/(d+860+(VW-1920)*.5),VW/2838,1.1),y=GY+116-540/z-Math.max(0,Math.max(a.y,b.y)-190)*.45,k=.13;const c=G.cine;
 if(G.phase=='intro'&&G.round==1&&!G.opt.quick){const N=G.io||0,A=a.ch=='n'?55+N:55,f=G.t<A?a:b;if(G.t<105+N){x=f.x;z=1.7;y=GY-330;k=G.t<3||G.t==A?1:.1;if(f.ch=='n'){const u=G.t-(f.side?55:0);z=u<51?1.02:u<96?1.2+.012*(u-51):1.28;y=u<51?GY-470:GY-(u<96?250:360);k=u<3?1:u<52?.1:.14}}}
 if(c){const f=G.f[c.own];if(c.type=='gold'){const t=c.t;x=f.x;z=t<34?1.9:t<92?1.45:t<112?3.1:1.25;y=t<34?GY-470:t<92?GY-330:t<112?GY-520:GY-350;k=t==92||t==112?1:.14}else{x=f.x+f.face*120;z=1.5;y=GY-330;k=.2}}
 else if(G.phase=='ko'&&!G.fin&&G.t<40){const f=G.f[1-G.kow];x=mix(f.x,x,.3);z=1.45;y=GY-300-f.y*.5}
 if(G.bonus){x=a.x;z=1;y=GY-424}
 if(G.fin&&G.fin.cam){[x,y,z]=G.fin.cam;k=.12}else if(G.fin){const t=G.fin.t,w=G.f[G.fin.own],l=w.op;if(w.ch=='k'){if(t<62){x=(w.x+l.x)/2;z=1.35;y=GY-290}else if(t<250){x=l.x;z=1;y=t<104?Math.min(GY-l.y,GY-420):t<150?-250:-420;k=.12}else{x=mix(w.x,l.x,.25);z=1.02;y=t<290?-420:GY-424}}
  else if(t<150){x=mix(w.x,l.x,.62);z=1.3;y=GY-370}else{x=(w.x+l.x)/2;z=1.15;y=GY-354}}
 const lx=1420-VW/2/z;CAM.x=mix(CAM.x,G.field>.5?x:cl(x,-lx,lx),k);CAM.y=mix(CAM.y,y,k);CAM.z=mix(CAM.z,z,k);const s=G.shk;CAM.sx=rnd(-s,s)/CAM.z*.6;CAM.sy=rnd(-s,s)/CAM.z*.6}
const BGL=MB?.80:1,BGW=2900,BGH=BGW*9/16;
function drawGame(al=0){const dk=1-G.dark*.93,slow=G.cine&&G.cine.type=='cut'?.32:1,b=dk*slow;fields();begin();
 quad(ART.stage,0,GY-.885*BGH+BGH/2,BGW,BGH,0,0,0,1,1,b*BGL*ART.at.br,b*BGL*ART.at.br,b*BGL*ART.at.br,1,0);gl.disable(gl.BLEND);flush();gl.enable(gl.BLEND);{const T=GY-.885*BGH;if(CAM.y-540/CAM.z<T+676)quad(ART.sky||SKY,ART.sky?0:CAM.x*.6,T-304,BGW,1960,0,0,0,1,1,b*(ART.sky?BGL*ART.at.br:1),b*(ART.sky?BGL*ART.at.br:1),b*(ART.sky?BGL*ART.at.br:1),1,0)}if(G.field>0){const z=1;quad(FIELD,CAM.x,CAM.y+20,(VW+140)/CAM.z,1160/CAM.z,0,0,0,1,1,1,1,1,G.field,0)}
 // golden backdrop
 const gf=G.f.find(f=>f.ch=='n'&&(f.gold>0||G.cine&&G.cine.type=='gold'&&G.cine.own==f.side&&G.cine.t>=112));if(gf&&!G.fin){const X=gf.x,Y=GY-330;cellQ(GLOW,X,Y,1900,1500,0,.75,.42,.08,.42,1);for(let i=0;i<14;i++){const an=i/14*TAU+G.tick*.002*(i%2?1:-.7);cellQ(RAY,X+Math.cos(an)*640,Y+Math.sin(an)*640,1280,220+90*Math.sin(i*3+G.tick*.02),an,1,.7,.25,.10,1)}}
 if(G.crack){const c=G.crack,a=cl((150-c.t)/40);let s=c.x*7.13;const R=()=>{s=Math.sin(s*91.7+3.1)*4375.5;return s-Math.floor(s)};for(let i=0;i<13;i++){let an=i/13*TAU+R()*.4,x=c.x,y=GY+6,L=5;while(L--){const l=34+R()*46;an+=(R()-.5)*.8;const nx=x+Math.cos(an)*l*1.3,ny=y+Math.sin(an)*l*.26;const w=2+L*1.3,q=Math.atan2(ny-y,nx-x),D=Math.hypot(nx-x,ny-y)+3;cellQ(WHITE,(x+nx)/2,(y+ny)/2,D,w,q,.02,.01,.03,a*.85,0);if(c.t<70)cellQ(WHITE,(x+nx)/2,(y+ny)/2,D,w*.5,q,c.g?1:.7,c.g?.7:.3,c.g?.2:1,(1-c.t/70)*.8,1);x=nx;y=ny}}}
 drawDec();drawHole();
 for(const f of G.f)if(!f.gone){const s=cl(1-f.y/620,.25,1),w=(f.st=='down'?520:360)*(1+.18*f.lp);cellQ(GLOW,f.x,GY+4,w*s,w*.2*s,0,0,0,0,(.85+.15*f.lp)*s**1.4,0);cellQ(GLOW,f.x,GY+4,w*.7*s,w*.13*s,0,0,0,0,(.6+.3*f.lp)*s**1.4,0)}
 const ord=G.fin?[1-G.fin.own,G.fin.own]:G.f[0].st=='atk'||G.f[0].st=='throw'?[1,0]:[0,1];const D=(f,refl)=>{const L=LIT.a,fi=G.field,wk=f.weak>0||false,lit=[LIT.c[0],LIT.c[1],LIT.c[2],L*.34*cl(1.3-Math.abs(LIT.x-f.x)/900)];const T=(G.cine||G.fin)&&b<1&&!(G.cine&&G.cine.own==f.side)?Math.max(.06,b):1,m2=f.alt&&f.c.hero?[.72,.82,1.2]:[1,1,1];const heat=f.heat>2?(f.heat-2)*.045:0;if(heat&&!lit[3]){const c=pal0(f)[1];lit[0]=c[0];lit[1]=c[1];lit[2]=c[2];lit[3]=heat*(1+.4*Math.sin(G.tick*.3))}
  const mp=mvPose(f,al);return{f,x:f.x,y:f.y+mp[1],face:f.face,lean:f.lean,sx:moScale(f,al)[0]*mp[2],sy:moScale(f,al)[1],c1:f.c1*f.face,c2:f.c2*f.face,br:f.br,rot:(f.rot||0)*(f.st=='launch'||f.held==2||G.fin?1:0)+mp[0],t:(G.tick+al)/60+(f.side*1.7),tint:[T*(1+fi*.08)*m2[0],T*(1-fi*.03)*m2[1],T*(1-fi*.12)*m2[2],1],flash:f.fl>0?[...f.flc,.26]:stGlow(f),lit,alt:f.ch=='k'?f.alt:0,gp:f.gp,wth:cl(f.wth/20),alpha:f.alpha,dim:f.dim,sc:(f.sc||1)*(f.wth>0?.96:1),refl}};
 for(const i of ord){const f=G.f[i];if(!f.gone&&!G.field&&!f.c.sh){const df=f.dfm=deform(f);if(ART.at.rf>0)sprite(f.pose,{...D(f,1),df});if(f.st!='down')sprite(f.pose,{...D(f,0),df,shd:1,alpha:(f.alpha??1)*cl(1-f.y/700,.3,1),tint:[0,0,0,1],flash:0,lit:0,gp:0})}}
 if(gf||G.f.some(f=>f.heat>=4)){for(const f of G.f){if(f.gone)continue;const c=f.gold>0?PAL.gold:f.heat>=4?pal0(f):0;if(c&&!G.fin&&G.tick%2==0&&f.heat>=4&&!G.stop)P({x:f.x-f.face*30+rnd(-110,110),y:GY-f.y-rnd(170,520),vx:rnd(-1,1),vy:-rnd(4,8),l:22,s0:rnd(60,95),s1:12,rot:rnd(TAU),vr:rnd(-.05,.05),k:FLAME+(Math.random()*4|0),pal:c,a:.6,back:1})}}
 for(const p of G.pj)if(p.kind=='grav'){const y=GY-p.y;cellQ(GLOW,p.x,y,420,420,0,.45,.12,.9,.8,1)}
 const twist=bk=>{for(const p of G.pj)if(p.kind=='tornado'){const a=G.f[p.own],pal=pal0(a),g=cl(p.t/12)*cl(((p.life||140)-p.t)/16);if(bk){if(!cold(pal))cellQ(GLOW,p.x,GY-330,760,1250,0,...pal[1],.25*g,1);cellQ(GLOW,p.x,GY+4,1100,190,0,...pal[1],(cold(pal)?.15:.7)*g,1)}if(!bk){if(a.ch=='k')twister(p.x,p.t+AL,Math.min((p.life||140)-p.t,p.bm?6-(p.t+AL-p.bm):99),pal);else drawV(VM.swirl,p.x,GY-570*g,1120,1230*g+4,0,0,pal,g,p.own*.3)}}};twist(true);
 nbDraw();drawFx(true);
 for(const i of ord){const f=G.f[i];if(f.gone)continue;if(gbOn(f)){const w=.5+.5*Math.sin(G.tick*.45),H=(f.c.H||560)*(f.sc||1);cellQ(GLOW,f.x,GY-f.y-H*.5,H*1.25,H*1.7,0,1,.06,.03,.5+.12*w,1)}ghosts(f,D,al);for(const q of f.trail)if(q.ec)sprite(q.k,{...D(f,0),x:q.x,y:q.y,face:q.f,alpha:q.a*.6,flash:[...pal0(f)[1],.7]});if(f.c.sh)body(f,D(f,0));else sprite(f.pose,{...D(f,0),df:deform(f)});hOver(f);if(f.st=='atk'&&f.m&&f.m.h&&!f.m.nw&&!['su2','s4'].includes(f.mv)){const h=f.m.h[Math.max(0,f.hitIx)]||f.m.h[0];const H=f.m.h.find(z=>f.t>=z.a-2&&f.t<=z.b+6);if(H){if(H.k!='h'){const u=cl((f.t-H.a+2)/(H.b-H.a+8)),q=f.pose.slice(1),pl=f.gold>0||f.c.sh||f.c.hero||f.ch=='n'||f.heat>1||f.m.sp||f.mv=='hv'?pal0(f):PAL.hit;arc(q=='22'?'u':q=='13'||q=='23'?'k':q=='20'?'k':'j',f.x,GY-f.y-(q=='23'?190:q=='20'?120:q=='22'?400:420),f.face,u,pl,f.mv=='hv'?1.35:f.ch=='n'?1.08:1)}}}if(!(f.st=='atk'&&f.m&&f.m.nw))wind(f,f.gold>0||f.c.sh||f.c.hero||f.ch=='n'?pal0(f):PAL.hit);if(f.ch=='n'&&f.weak>0&&f.st!='down'){const hy=GY-f.y-(META[f.pose].h-30),a=.6+.4*Math.sin(G.tick*.5);cellQ(GLOW,f.x+f.face*30,hy,230,230,0,.4,1,.25,a,1);cellQ(STAR,f.x+f.face*30,hy,260,260,G.tick*.05,.7,1,.5,a*.9,1)}}
 for(const p of G.pj){const y=GY-p.y,a=G.f[p.own],pal=pal0(a);hDraw(p);
  if(p.kind=='fire'){const s=sgn(p.vx);cellQ(GLOW,p.x,GY+4,460,70,0,...pal[1],.4,1);if(G.f[p.own].ch=='k')fireball(p.x,y,s,pal,p.t+AL,Math.atan2(-p.vy,Math.abs(p.vx))*s);else drawV(VM.comet,p.x-s*70,y,s*520,300,Math.atan2(-p.vy,Math.abs(p.vx))*s,0,pal,1,p.own*.4+.1)}
  if(p.kind=='grav'){cellQ(GLOW,p.x,GY+4,520,80,0,...pal[1],.5,1);const s=cl(p.t/8)*(1+.04*Math.sin(p.t*.4));drawV(VM.hole,p.x,y,470*s,470*s,.25,0,pal,1,.2)}
  if(p.kind=='sprout'){const u=p.t-p.dl;if(u<0)cellQ(GLOW,p.x,GY+4,260,60,0,...pal[1],.5+.5*Math.sin(p.t*.9),1);else{const k=u<5?ss(0,5,u)*1.12:u<26?1:1-ss(26,38,u);{const c=a.c.sh?.25:1.1;quad(a.gold>0?NASUG:NASU,p.x,GY+30-210*k,215,390*k+4,.05*Math.sin(u*.8),0,0,1,.12+.88*k,c*(a.c.sh?2:1),c,c*1.1,1,0)}}}
  if(p.kind=='rain'){const s=p.big?1.9:1;cellQ(GLOW,p.x,GY+4,200*s,36*s,0,0,0,0,cl(1-p.y/1500)*.8,0);cellQ(STREAK,p.x,y-190*s,460*s,120*s,Math.PI/2,...pal[1],.7,1);quad(p.gold?NASUG:NASU,p.x,y,150*s,225*s,Math.sin(p.rt+p.t*.2)*.3,0,0,1,1,...(a.c.sh?[.5,.2,.3]:[1.15,1.1,1.15]),1,0)}
  if(p.kind=='orb'){const s=sgn(p.vx)||1;drawV(VM.comet,p.x-s*40,y,s*340,210,Math.atan2(-p.vy,Math.abs(p.vx))*s,0,pal,1,.6);if(cold(pal))cellQ(GLOW,p.x,y,170,170,0,...pal[1],.8,1)}
  if(p.kind=='nasu'){const s=p.sc*1.02,sq=p.boom?.88:1.06,h=768*s*.46*sq,w=512*s*.46/sq*1.05;if(!p.boom)cellQ(GLOW,p.x,GY+4,700*p.sc,110*p.sc,0,0,0,0,cl(1-p.y/1700)*.9,0);const g=p.gold;if(p.boom&&!g){const H=720*p.sc;still('slam',p.x,GY+44,H*.935,H*(1-.10*Math.exp(-(p.t-p.land)*.35)*Math.cos((p.t-p.land)*.9)),0,1,p.fade??1)}else{if(!p.boom)drawV(VM.jet,p.x,y-h*.75,h*2.3,w*1.9,Math.PI/2,0,g?PAL.gold:PAL.purp,1,.3);else cellQ(GLOW,p.x,y,w*2.2,h*1.8,0,...(g?[1,.7,.2]:[.5,.2,1]),.4*(p.fade??1),1);quad(g?NASUG:NASU,p.x,y-h*.05,w*1.4,h*1.4,0,0,0,1,1,1,1,1,p.fade??1,0)}}}
 const v=G.fin&&G.fin.veg;if(v){if(v.l)cellQ(GLOW,v.x,GY+2,280,50,0,0,0,0,.9,0);const wob=v.l?Math.sin((G.fin.t-v.l)*.5)*.16*Math.exp(-(G.fin.t-v.l)*.06):0;quad(NASU,v.x,v.y,220*(1+wob),330*(1-wob),v.r,0,0,1,1,1.12,1.05,1.1,1,0);const e=v.y+18;if(!v.r||v.l)for(const s of[-1,1]){cellQ(GLOW,v.x+s*30,e,46,54,0,1,1,1,1,0);cellQ(GLOW,v.x+s*30,e,40,48,0,1,1,1,1,0);cellQ(GLOW,v.x+s*30+(v.x>G.f[G.fin.own].x?-4:4),e+4,24,28,0,0,0,0,1,0);cellQ(GLOW,v.x+s*30+(v.x>G.f[G.fin.own].x?-4:4),e+4,20,24,0,0,0,0,1,0)}}
 hFinDraw();if(G.tw)drawTwin();RUN.draw();twist(false);drawFx(false);drawBolt();drawLines();POST.sat=mix(POST.sat,G.phase=='ko'&&G.slow>0?.55:1,.2);end()}
