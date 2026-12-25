// ---------- the painted pieces of the brawl: the thing each strength is made of, my own arrow, the frame of whoever is out of the picture,
// the step that brings one back, the words. only what the four on the stage need is on the graphics card. all of it is looks: the fight never asks it anything
const BX={T:{},L:[],I:{},OWN:{k:'hno',m:'kaz',a:'iwa',i:'kor',e:'ito',o:'mik',r:'tok',y:'kag',p:'den',B:'wan',U:'kuk',D:'sen',J:'mto',Q:'asi',L:'syo',V:'onp',X:'zin',W:'hok',Z:'dsh',F:'tor'},
 ALL:['fan','orb','kat','arw','rng','hik','brk','plt','mdl','mrk'],
 async load(l){const w=[...new Set([...this.ALL,...l.map(c=>this.OWN[c]).filter(Boolean)])];for(const n in this.T)if(!w.includes(n)){gl.deleteTexture(this.T[n].t);delete this.T[n]}
  const m=w.filter(n=>!this.T[n]);if(m.length||!this.I.ipp){await pack('g_bx');for(const n of m){const i=await pict(DATA.im['bx_'+n]);if(!this.T[n])this.T[n]={t:n=='fan'||n=='orb'?LUMT(i):tex(i,{mip:1}),r:i.width/i.height};shut(i)}
   if(!this.I.ipp){this.I.ipp=DATA.im.bx_ipp;document.documentElement.style.setProperty('--ipp',`url(${this.I.ipp})`)}if(MB)toss('g_bx',n=>n.startsWith('bx_')&&n!='bx_res')}
  await Promise.all([...new Set(l)].filter(c=>HERO.includes(c)).map(c=>faces(c).catch(()=>{})));for(const f of l)await this.face(f)},
 // a round head for the frame at the edge
 F:{},async face(c){if(this.F[c]||!MTH[c])return;try{const i=new Image();i.src=pic('A_'+c,0);await i.decode();const N=96,e=document.createElement('canvas');e.width=e.height=N;const x=e.getContext('2d'),[a,b]=MTH[c],H=N*(c=='J'?1.9:c=='Q'?4.2:3.6),W=H*i.width/i.height;x.beginPath();x.arc(N/2,N/2,N/2-1,0,7);x.clip();x.fillStyle='#1b1c24';x.fillRect(0,0,N,N);x.drawImage(i,N/2-a*W,N*.5-(b-.035)*H,W,H);this.F[c]=tex(e,{mip:1})}catch(e){}},
 free(){for(const n in this.T)gl.deleteTexture(this.T[n].t);for(const n in this.F)gl.deleteTexture(this.F[n]);this.T={};this.F={};this.L=[]},
 // h = height on the stage, fl = mirrored, v = how much of it has come out of the ground
 q(n,x,y,h,a=1,rot=0,fl=0,c,v=1,sq=0){const p=this.T[n];if(!p||a<.02)return;quad(p.t,x,y+(v<1?h*(1-v)/2:0),sq||h*p.r,h*v,rot,fl?1:0,0,fl?0:1,v,c?c[0]:1,c?c[1]:1,c?c[2]:1,a,0)},
 // something that lives for l ticks: fn(u 0..1, t)
 put(l,fn,b=0){if(!G||!G.br||typeof WT=='object'&&WT.sk)return;if(this.L.length>16)this.L.shift();this.L.push({s:G.tick,l,fn,b})},
 run(b){for(const e of this.L){if(e.b!=b)continue;const t=G.tick-e.s+BR.al_;if(t>=0&&t<e.l)e.fn(t/e.l,t)}if(!b)this.L=this.L.filter(e=>G.tick>=e.s&&G.tick-e.s<e.l)},
 io:(u,i=.12,o=.3)=>cl(u/i)*cl((1-u)/o),
 X:f=>mix(f.ox??f.x,f.x,BR.al_),Y:f=>GY-mix(f.oy??f.y,f.y,BR.al_),
 // from one body to another
 fly(n,x0,y0,o,h,l,a=.9){this.put(l,u=>{const w=1-(1-u)**2,x1=this.X(o),y1=this.Y(o)-300,x=mix(x0,x1,w),y=mix(y0,y1,w)-90*Math.sin(u*Math.PI);this.q(n,x,y,h,a*this.io(u,.08,.2),Math.atan2(y1-y0,Math.abs(x1-x0)||1)*.5*(x1>x0?1:-1),x1>x0)})},
 pop(n,o,dy,h,l,a=.92,k={}){this.put(l,u=>{const g=k.g?mix(k.g[0],k.g[1],1-(1-u)**3):.7+.3*Math.min(1,u*6)+(u<.3?.14*Math.sin(u/.3*Math.PI):0);this.q(n,(k.x??this.X(o))+(k.dx||0),(k.y??this.Y(o))-dy,h*g,a*this.io(u,.1,.4),(k.r||0)*u,k.fl)},k.b||0)},
 // what belongs behind the bodies
 back(){for(const f of G.f){if(f.gone||f.out||f.dead&&f.kw!='b')continue;const x=this.X(f),y=this.Y(f),v=Math.hypot(f.vx,f.vy);
   if((f.st=='launch'||f.dead)&&v>30&&!f.bal){const c=KX.rgb(BR.COL[f.side]).map(q=>.72+.28*q);this.q('hik',x-f.vx*3,y-290+f.vy*3,300,.62*cl((v-30)/16),Math.atan2(-f.vy,f.vx),0,c)}
   if(f.dead)continue;if(f.lmk>0)this.q('syo',x,y-300,600+16*Math.sin(G.tick*.2),.8*Math.min(1,f.lmk/30),G.tick*.02);if(f.bal)this.q('kuk',x-f.vx*1.2,y-190,520,.6,Math.atan2(-f.vy,Math.abs(f.vx)||1)*(f.vx<0?-1:1),f.vx<0);
   if(f.ch=='J'&&f.st=='atk'&&f.mv=='s4'&&f.vy<-8)this.q('mto',x,y-330,980,.85*cl((-f.vy-8)/12));
   if(f.ch=='V'&&f.cwd_>1){this.q('onp',x,y-300,700,.6,G.tick*.012)}
   if(f.zo&&f.zo.t>0){const z=f.zo,p=BR.P.find((p,i)=>i&&Math.abs(p[2]-z.y)<30&&z.x>p[0]&&z.x<p[1]),w=p?Math.min(1120,p[1]-p[0]):1120;this.q('zin',z.x,GY-z.y-8,w*.17,.86*Math.min(1,z.t/40)*cl((480-z.t)/10+.2),0,0,0,1,w)}}
  this.run(1)},
 front(){const me=G.f[BR.me];for(const f of G.f){if(f.gone||f.out||f.dead)continue;const x=this.X(f),y=this.Y(f),H=(f.c.H||560)*(f.sc||1);
   if(f.slw>0)this.q('tok',x,y-H-60-62/CAM.z,130,.92*Math.min(1,f.slw/30),.10*Math.sin(G.tick*.05));
  }
  if(me&&!me.out&&me.ktk!=null&&!me.kdn&&G.phase=='fight'){const o=G.f[me.ktk];if(o&&BR.al(o)&&!o.out){const s=86/CAM.z;this.q('mrk',this.X(o),this.Y(o)-(o.c.H||560)*(o.sc||1)-92/CAM.z,s,.95)}}
  this.run(0)},
 knot(x,y,a){this.q('ito',x,y,120,a)}};
BR.load=(old=>async function(i,p){/* one after the other: a new place clears the shelf of the last one first */await old.call(this,i);if(p)await BX.load(p)})(BR.load);
BR.free=(old=>function(){old.call(this);BX.free()})(BR.free);
BR.start=(old=>async function(o){const r=await old.call(this,o);pack('g_bxr').catch(()=>{});return r})(BR.start);
newGame=(old=>o=>{BX.L=[];old(o);G.kl=[]})(newGame);
BR.bg=(old=>function(b){old.call(this,b);BX.back()})(BR.bg);
// jumping on the wind
AB.jump=(old=>f=>{const r=old(f);if(r&&G&&G.br&&f.ch=='m'){const x=f.x,y=f.y;BX.put(20,u=>BX.q('kaz',x,GY-y+20*u,130,.6*BX.io(u,.1,.5),0,0,0,1,130*BX.T.kaz?.r*(.7+.5*u)),1)}return r})(AB.jump);
RL.hit=(old=>function(a,d,h,v,ice,o){const c=a.rlc,g=a.gauge,sw=a.ti&&a.ti.t,X=d.x,Y=d.y;old.call(this,a,d,h,v,ice,o);switch(a.ch){
 case'k':if(a.rlc==26&&c!=26)for(const q of RL.near(a,X,Y,640,d))BX.fly('hno',X,GY-Y-300,q,230,16);break;
 case'i':if(ice)BX.pop('kor',d,300,640,26,.8,{b:1,x:X,y:GY-Y,g:[.35,1]});break;
 case'y':if(a.gauge-g>2&&!(a.kg_>G.tick-40&&a.kg_<=G.tick)){a.kg_=G.tick;const f=X<a.x;BX.put(20,u=>{const w=u<.35?0:((u-.35)/.65)**2;BX.q('kag',mix(X,BX.X(a),w)-(f?-90:90)*(1-w),mix(GY-Y,BX.Y(a),w)-320,190*(1-.35*w),.9*BX.io(u,.15,.25),0,f)})}break;
 case'W':if(!d.gr)BX.pop('hok',d,250,330,26,.85,{x:X,y:GY-Y});break;
 case'Z':if(v*.12>8&&!(a.ds_>G.tick-45&&a.ds_<=G.tick)){a.ds_=G.tick;BX.pop('dsh',a,(a.c.H||560)*(a.sc||1)-60,150,40,.95,{dx:-a.face*210})}break}})(RL.hit);
hurt=(old=>(a,d,h,hx,hy,o={})=>{if(!G.br||RL.no)return old(a,d,h,hx,hy,o);const b=d.btr>0,s=d.face==sgn(d.x-a.x)&&Math.abs(d.x-a.x)>20,r=old(a,d,h,hx,hy,o);if(r!='hit')return r;
 if(a.ch=='B'&&b)BX.pop('wan',d,110,230,24,.95);
 if(a.ch=='Q'&&s&&a.st=='atk'){const x=a.x,y=GY-a.y,f=a.face>0;BX.put(26,u=>BX.q('asi',x-(f?1:-1)*150,y-40,190,.7*BX.io(u,.1,.5),0,!f),1)}
 if(a.ch=='o'&&a.st=='atk'&&a.rs_&&a.rm_==a.mvId&&Object.keys(a.rs_).length>1&&a.mk_!==a.mvId){a.mk_=a.mvId;BX.pop('mik',d,300,450,18,.65,{fl:a.face<0,g:[.75,1.1]})}return r})(hurt);
RL.tick=(old=>function(){const P=G.f.map(f=>f.ch=='p'&&f.pd_?Object.keys(f.pd_).length:0),R=G.f.map(f=>f.rat);old.call(this);G.f.forEach((f,i)=>{if(f.out||f.dead)return;
 if(f.ch=='V'&&G.tick%6==0)f.cwd_=RL.crowd(f);
 if(f.ch=='p'&&f.pd_&&Object.keys(f.pd_).length>P[i]){const o=G.f[+Object.keys(f.pd_).pop()];BX.pop('den',o,300,560,20,.8,{b:1,r:.5})}
 if(f.rat!==R[i]&&f.rat==f.mvId){if(f.ch=='a'){const x=f.x,y=f.y;for(const s of[-1,1])for(let k=0;k<2;k++)BX.put(46,(u,t)=>{const g=1-(1-cl((t-k*6)/9))**3;if(g>.02)BX.q('iwa',x+s*(420+k*430),GY-y-(k?85:110)+14,k?170:220,cl((1-u)*4),0,s<0,0,g)})}
  if(f.ch=='D')BX.pop('sen',f,360,860,24,.5,{b:1,g:[.3,1]})}})})(RL.tick);
RL.swap=(old=>function(d,a,h){const o=old.call(this,d,a,h);if(o)for(const f of[d,o])BX.pop('tor',f,300,480,26,.92,{r:f==d?1.2:-1.2,b:1});return o})(RL.swap);
// beaten the one who beat me: the word, and the medal that is one more life
BR.say=(old=>function(d,a,w){old.call(this,d,a,w);if(w&&a!==d){BX.put(78,(u,t)=>{const z=1/CAM.z,s=Math.min(z,1.8),k=1+.5*(1-cl(t/6))**2,h=150*s*k,w=h*(BX.T.kat?.r||3),al=cl(t/4)*cl((1-u)*5),r=Math.max(0,VW/2*z-w/2-110*s),x=cl(BX.X(a),CAM.x-r,CAM.x+r),y=BX.Y(a)-(a.c.H||560)*(a.sc||1)-165*s;BX.q('kat',x,y,h,al);BX.q('mdl',x+w/2+50*s,y,130*s*k,al)})}})(BR.say);
BR.ko=(old=>function(a,d,dir){old.call(this,a,d,dir);const x=d.x,y=GY-d.y-300;if(d.y>-900)BX.put(30,u=>BX.q('brk',x,y,mix(260,820,1-(1-u)**3),.8*cl((1-u)*2.2),.25*u),1)})(BR.ko);
RL.over=(old=>()=>{const r=old();if(r&&BX.I.ipp){const s=$('#big').firstChild;s.textContent='';s.className='ipp'}return r})(RL.over);
// ---- the end: everybody on the step they have earned
BR.podium=function(L,win){$('#rec')?.remove();const R=$('#res');let e=$('#pod');if(!e){e=document.createElement('div');e.id='pod';R.prepend(e)}const T=RL.title(L),X=[18.6,42.35,64.65,85.3],Y=[44.1,57.6,65.1,72.7];R.classList.add('pod');
 e.innerHTML='<div class="in"><img class="bg" alt="">'+L.slice(0,4).map((f,i)=>{const K=!(f.ch=='k'&&f.alt)&&WP[f.ch]||{},k=!i&&K[f.ch+'66']?f.ch+'66':K[f.ch+'00']?f.ch+'00':'',m=META[k],s=m?Math.min(.8,440/m.h):0,src=k?K[k]:pic('A_'+f.ch,f.alt),h=m?m.h*s:420;
  return`<div class="ps s${i}${f.side==BR.me?' me':''}" style="--pc:${BR.COL[f.side]};left:${X[i]}%;top:${Y[i]}%"><img class="fg${i&&X[i]>50?' l':''}" alt="" src="${src}" style="height:${h}px;${m?`margin-left:${-(X[i]>50&&i?m.w-m.ax:m.ax)*s}px`:'translate:-50% 0'}"><p><b class="r">${i+1}</b><i>${BR.nam(f)}</i>${BN.tw(f)}<br><small>${T[f.side]}　<u>${f.kos||0}</u> KO</small>${BR.beat(f)}</p></div>`}).join('')+'</div>';
 pack('g_bxr').then(()=>{const b=e.querySelector('.bg');if(b)b.src=DATA.im.bx_res}).catch(()=>{});
 // where the winner's mouth is, for what they say
 const g=e.querySelector('.s0 .fg'),o=$('#ui').getBoundingClientRect(),z=o.height/1080||1,w=L[0],K=RIG.j[w.ch+'66'],m=META[w.ch+'66'],q=g.parentNode.getBoundingClientRect(),s=m?Math.min(.8,440/m.h):0;return m&&K?[(q.left-o.left)/z+K[0]*s+40,(q.top-o.top)/z-K[1]*s]:[(q.left-o.left)/z+90,(q.top-o.top)/z-380]};
// who beat whom. kept in order as it happens; on the steps as small faces, and as a list behind a button
BR.nam=f=>{const n=f.nm||f.side==BR.me?BR.nm(f):f.ctl=='cpu'?CH[f.ch].name:BR.nm(f);return String(n=='CPU'?CH[f.ch].name:n).replace(/[&<>"]/g,'')};
BR.chip=(f,w,h)=>`<span class="fc" style="--pc:${BR.COL[f.side]};width:${w}px;height:${h}px">${faceImg(f.ch,f.alt,w,h,w/78*1.05)}</span>`;
BR.beat=f=>{const l=(G.kl||[]).filter(e=>e.a==f.side&&e.d!=f.side);return l.length?`<br><span class="bt">${l.slice(0,6).map(e=>BR.chip(G.f[e.d],58,52)).join('')}<em>をたおした</em></span>`:''};
BR.log=function(){SAY.off();let e=$('#rec');if(e){e.remove();return}e=document.createElement('div');e.id='rec';const l=G.kl||[];
 e.innerHTML=`<h3>たおした記録</h3><div class="${l.length>6?'two':''}">${l.map(k=>{const a=G.f[k.a],d=G.f[k.d];return`<p><time>${k.s?'延長':k.t}</time>${a==d?`<span class="slf">自分で落下</span>`:`${BR.chip(a,92,80)}<b>${BR.nam(a)}</b>`}<s></s>${BR.chip(d,92,80)}<b>${BR.nam(d)}</b><em>${k.w?'かたき討ち':k.o?'脱落':''}</em></p>`}).join('')||'<p>だれも たおれてへん</p>'}</div><small>タップでもどる</small>`;
 e.onclick=()=>e.remove();$('#res').append(e)};
BR.ko=(old=>function(a,d,dir){const n=Math.max(0,BR.TM-G.time)/60|0,e={a:a.side,d:d.side,t:(n/60|0)+':'+String(n%60).padStart(2,'0'),s:G.sdn?1:0};BR.lw=0;old.call(this,a,d,dir);e.w=BR.lw;e.o=d.lives<1;(G.kl=G.kl||[]).push(e)})(BR.ko);
BR.say=(old=>function(d,a,w){if(w)BR.lw=1;return old.call(this,d,a,w)})(BR.say);
BR.leave=(old=>function(){const e=$('#pod');if(e)e.innerHTML='';$('#rec')?.remove();$('#res').classList.remove('pod');return old.call(this)})(BR.leave);
// a number that has gone wrong must never leave the screen black for good: put it right and go on
{const ok=o=>{for(const k in o)if(typeof o[k]=='number'&&o[k]!==o[k])o[k]=0};
tick=(old=>()=>{old();if(G)for(const f of G.f)if(f.x+f.vx+f.y+f.vy!==f.x+f.vx+f.y+f.vy){const x=f.ox;ok(f);if(x===x)f.x=x}const c=CAM.x+CAM.y+CAM.z+(CAM.sx||0)+(CAM.sy||0);if(c!==c){ok(CAM);CAM.z=CAM.z||(G&&G.br?.5:1);ok(BR)}})(tick)}
