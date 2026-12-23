// ---------- phone edition only (MB): whole-screen view, a stick that comes to the thumb, movable buttons, the secret code
const PD={sz:1,op:.86,vb:1,pos:{}};let PE=false;
const pcfg=()=>store.d.pad3||(store.d.pad3={...PD,pos:{}}),toRoot=e=>rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
const PB={};let PR=0,HOME=[0,0],ST0=[0,0];
function placePad(){const W=rot?innerHeight:innerWidth,H=rot?innerWidth:innerHeight,c=pcfg();
 // four wide-spaced buttons under the thumb, the big one where it rests. [from the right, from the bottom, radius] in screen heights
 const D={a:[.24,.235,.142],k:[.265,.565,.118],g:[.60,.185,.122],q:[.575,.485,.108],s:[.50,.775,.098],o:[.215,.835,.092],t:[2,2,.01]};
 for(const k in D){const e=document.querySelector(`.tb[data-k=${k}]`),[dx,dy,z]=D[k],o=c.pos[k]||[0,0],r=H*z*c.sz,x=cl(W-dx*H+o[0]*H,r,W-r),y=cl(H-dy*H+o[1]*H,r,H-r);PB[k]=k=='t'?[-999,-999,1]:[x,y,r];const v=r*.78;Object.assign(e.style,{left:x-v+'px',top:y-v+'px',width:2*v+'px',height:2*v+'px',fontSize:v*(e.textContent.length>3?.40:.48)+'px',opacity:c.op})}
 PR=H*.165*c.sz;const o=c.pos.stk||[0,0];HOME=[cl(H*.40+o[0]*H,PR,W-PR),cl(H*.69+o[1]*H,PR,H-PR)];stickAt(HOME);$('#stk').style.opacity=c.op;
 const z=$('#pz').style;Object.assign(z,{left:W/2-H*.09+'px',top:H*.915+'px',width:H*.18+'px',height:H*.072+'px',fontSize:H*.036+'px'})}
function stickAt(p){ST0=p;Object.assign($('#stk').style,{left:p[0]-PR+'px',top:p[1]-PR+'px',width:2*PR+'px',height:2*PR+'px'})}
function wirePad(){const p=$('#pad'),st=$('#stk'),kn=st.firstChild,own={};let sid=null;p.style.pointerEvents='auto';p.style.touchAction='none';p.querySelectorAll('.tb,#stk').forEach(e=>{e.style.pointerEvents='none';e.style.background=''});const under=e=>{p.style.display='none';const t=document.elementFromPoint(e.clientX,e.clientY);p.style.display='';t&&t.closest('button')&&t.closest('button').click()};
 const KS={t:['g','a'],o:['g','s']},el=k=>document.querySelector(`.tb[data-k=${k}]`);
 const dn=k=>{const ks=KS[k]||[k];for(const q of ks){tap[0][q]=1;if(ks.length<2)TP[q]=1}skipIntro(k);const b=el(k),f=G&&G.f[NET.on?NET.me:0],no=k=='s'&&f&&f.gauge<100;b.classList.add('hit');kick(b,no?[{transform:'translateX(-9%)'},{transform:'translateX(9%)'},{transform:'none'}]:[{transform:'scale(.8)'},{transform:'scale(1.06)',offset:.6},{transform:'none'}],no?180:150)},up=k=>{if(!k)return;TP[k]=0;el(k).classList.remove('hit')};
 const at=(x,y,m)=>{let b=null,d=1e9;for(const k in PB){if(k=='o'&&el('o').style.display!='flex'&&!PE)continue;const[a,c,r]=PB[k],q=Math.hypot(x-a,y-c)/r;if(q<m&&q<d){d=q;b=k}}return b};
 const mv=(x,y)=>{let dx=x-ST0[0],dy=y-ST0[1],l=Math.hypot(dx,dy);const R=PR*.72;if(l>R*1.5){const k=(l-R*1.5)/l;stickAt([ST0[0]+dx*k,ST0[1]+dy*k]);dx=x-ST0[0];dy=y-ST0[1];l=Math.hypot(dx,dy)}const q=l>R?R/l:1;kn.style.transform=`translate(${dx*q/PR*227/2}%,${dy*q/PR*227/2}%)`;const a=dx/R,b=dy/R,u=TP.u;TP.l=a<-.3;TP.r=a>.3;TP.u=b<-.55;TP.d=b>.45;if(TP.u&&!u)tap[0].u=1};
 let dg=null;p.onclick=e=>{if(!PE||e.target.id=='pz')return;if(p.mvd){p.mvd=0;return}under(e)};
 p.onpointerdown=e=>{if(e.target.id=='pz')return;p.mvd=0;e.preventDefault();const[x,y]=toRoot(e),W=rot?innerHeight:innerWidth;try{p.setPointerCapture(e.pointerId)}catch(z){}
  if(PE){const k=Math.hypot(x-HOME[0],y-HOME[1])<PR?'stk':at(x,y,1.1);if(k){const o=pcfg().pos[k]||[0,0];dg={id:e.pointerId,k,x,y,o}}return}
  const k=at(x,y,1.22);if(k){own[e.pointerId]=k;dn(k)}else if(x<W*.5&&sid===null){sid=e.pointerId;stickAt([Math.max(x,PR*.6),y]);mv(x,y)}else own[e.pointerId]=null};
 p.onpointermove=e=>{const[x,y]=toRoot(e);if(PE){if(dg&&dg.id==e.pointerId){const H=rot?innerWidth:innerHeight;pcfg().pos[dg.k]=[dg.o[0]+(x-dg.x)/H,dg.o[1]+(y-dg.y)/H];placePad()}return}
  if(e.pointerId===sid)return mv(x,y);if(e.pointerId in own){const k=at(x,y,.95),w=own[e.pointerId];if(k&&k!=w){if(w=='g'&&k=='a'){tap[0].g=1;TP.g=1;setTimeout(()=>{if(!Object.values(own).includes('g'))TP.g=0},90)}up(w);own[e.pointerId]=k;dn(k);if(w=='g'&&k=='a')TP.g=1}}};
 const end=e=>{if(dg&&dg.id==e.pointerId){const[x,y]=toRoot(e),t=Math.hypot(x-dg.x,y-dg.y)<5;dg=null;store.save();if(!t)p.mvd=1}if(e.pointerId===sid){sid=null;TP.l=TP.r=TP.u=TP.d=0;kn.style.transform='';stickAt(HOME)}else if(e.pointerId in own){up(own[e.pointerId]);delete own[e.pointerId]}};p.onpointerup=p.onpointercancel=end;
 p.reset=()=>{sid=null;for(const k in own){up(own[k]);delete own[k]}TP.l=TP.r=TP.u=TP.d=0;kn.style.transform=''}}
// drag the buttons where the thumbs want them
function padEdit(from){PE=true;show('mnu');document.body.classList.add('ped');$('#pad').classList.add('on');document.querySelector('.tb[data-k=o]').style.display='flex';HD('#mnu','指でうごかす','LAYOUT');const c=pcfg(),out=()=>{PE=false;document.body.classList.remove('ped');document.querySelector('.tb[data-k=o]').style.display='none';store.save();placePad();from()},cyc=(k,l)=>d=>{const i=l.indexOf(c[k]);c[k]=l[(i+(d<0?l.length-1:1))%l.length];store.save();placePad();SND.play('move',.8)};
 menu('#mnu',[{t:'大きさ',s:()=>Math.round(c.sz*100)+'%',adj:1,f:cyc('sz',[1,1.12,1.25,.8,.9])},{t:'濃さ',s:()=>Math.round(c.op*100)+'%',adj:1,f:cyc('op',[.86,1,.4,.6])},{t:'もとにもどす',f:()=>{Object.assign(c,{...PD,vb:c.vb,pos:{}});store.save();placePad();paint()}},{t:'これでOK',f:out}],{back:out})}
// the secret code
function secret(){show('cod');document.querySelector('#cod').classList.remove('num','wt');SKIN.el('p');HD('#cod','秘密のコード','SECRET');let v='';const o=document.querySelector('#cod .out'),n=document.querySelector('#cod .msg'),e=document.querySelector('#cod .keys');M=null;const dr=()=>o.textContent=v||'　';n.textContent='';
 const go=()=>{if(!v)return;if(v=='NASU'){if(unlocked){n.textContent='……もう、目を覚ましている。';SND.play('grav',.6);return}twoP=false;select('cpu');SL.cmd=3;cmdKey('KeyU');return}SND.play('back',.9);n.textContent='……何も起きない。';o.classList.remove('no');void o.offsetWidth;o.classList.add('no');v='';setTimeout(dr,350)};
 e.innerHTML='';for(const c of[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','けす','決定']){const b=document.createElement('button');b.textContent=c;if(c.length>1)b.className=c=='決定'?'ok':'del';b.onclick=()=>{if(c=='決定')return go();if(c=='けす')v=v.slice(0,-1);else if(v.length<8)v+=c;n.textContent='';SND.play('move',.8);dr()};e.append(b)}
 document.querySelector('#cod .foot').onclick=()=>{SND.play('back',.7);title()};dr()}
let bzT=0;const buzz=n=>{const t=performance.now();if(t-bzT<(n<30?160:0))return;bzT=t;if(MB&&pcfg().vb&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}};let bz=[0,0];
function feel(){if(!MB||!G)return;const m=NET.on?NET.me:0,a=G.f[m],b=G.f[1-m];if(bz[0]>a.hp+5)buzz(28);else if(bz[1]>b.hp+18)buzz(b.hp<=0?70:12);bz=[a.hp,b.hp]}
if(MB){document.body.classList.add('sp');for(const t of['contextmenu','gesturestart','dblclick','selectstart'])addEventListener(t,e=>e.preventDefault(),{passive:false});
 // Android: whole screen and sideways on the first tap; iPhone simply ignores it
 let fs=0;addEventListener('click',()=>{if(fs||document.fullscreenElement)return;fs=1;const r=document.documentElement;try{r.requestFullscreen&&r.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}});
 let wl;const wake=()=>{try{navigator.wakeLock&&!document.hidden&&navigator.wakeLock.request('screen').then(w=>wl=w).catch(()=>{})}catch(e){}};addEventListener('click',wake,{once:true});document.addEventListener('visibilitychange',()=>wl&&wake())}
