// ---------- phone edition only (MB): whole-screen view, a stick that comes to the thumb, movable buttons, the secret code
const PD={sz:1,op:.78,vb:1,pos:{}};let PE=false;
const pcfg=()=>store.d.pad2||(store.d.pad2={...PD,pos:{}}),toRoot=e=>rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
const PB={};let PR=0,HOME=[0,0],ST0=[0,0];
function placePad(){const W=rot?innerHeight:innerWidth,H=rot?innerWidth:innerHeight,c=pcfg(),b=H*.215*c.sz,X=W-H*.045,Y=H-H*.045;
 // centres measured from the bottom right corner, in button widths; attack sits under the thumb
 const D={a:[1.62,1.22,1.12],k:[.56,1.72,1],g:[2.62,.62,1],q:[.62,.56,.98],s:[1.42,2.44,1],t:[2.72,1.66,.78],o:[.46,2.92,.86]};
 for(const k in D){const e=document.querySelector(`.tb[data-k=${k}]`),[dx,dy,z]=D[k],o=c.pos[k]||[0,0],r=b*z/2,x=cl(X-dx*b+o[0]*H,r,W-r),y=cl(Y-dy*b+o[1]*H,r,H-r);PB[k]=[x,y,r];Object.assign(e.style,{left:x-r+'px',top:y-r+'px',width:2*r+'px',height:2*r+'px',fontSize:r*.43+'px',opacity:c.op})}
 PR=H*.21*c.sz;const o=c.pos.stk||[0,0];HOME=[cl(H*.36+o[0]*H,PR,W-PR),cl(H*.70+o[1]*H,PR,H-PR)];stickAt(HOME);$('#stk').style.opacity=c.op;
 const z=$('#pz').style;Object.assign(z,{left:W/2-H*.09+'px',top:H*.915+'px',width:H*.18+'px',height:H*.072+'px',fontSize:H*.036+'px'})}
function stickAt(p){ST0=p;Object.assign($('#stk').style,{left:p[0]-PR+'px',top:p[1]-PR+'px',width:2*PR+'px',height:2*PR+'px'})}
function wirePad(){const p=$('#pad'),st=$('#stk'),kn=st.firstChild,own={};let sid=null;p.style.pointerEvents='auto';p.style.touchAction='none';p.querySelectorAll('.tb,#stk').forEach(e=>e.style.pointerEvents='none');
 const KS={t:['g','a'],o:['g','s']},el=k=>document.querySelector(`.tb[data-k=${k}]`);
 const dn=k=>{const ks=KS[k]||[k];for(const q of ks){tap[0][q]=1;if(ks.length<2)TP[q]=1}skipIntro(k);el(k).classList.add('hit')},up=k=>{if(!k)return;TP[k]=0;el(k).classList.remove('hit')};
 const at=(x,y,m)=>{let b=null,d=1e9;for(const k in PB){if(k=='o'&&el('o').style.display!='flex'&&!PE)continue;const[a,c,r]=PB[k],q=Math.hypot(x-a,y-c)/r;if(q<m&&q<d){d=q;b=k}}return b};
 const mv=(x,y)=>{let dx=x-ST0[0],dy=y-ST0[1],l=Math.hypot(dx,dy);const R=PR*.72;if(l>R*1.5){const k=(l-R*1.5)/l;stickAt([ST0[0]+dx*k,ST0[1]+dy*k]);dx=x-ST0[0];dy=y-ST0[1];l=Math.hypot(dx,dy)}const q=l>R?R/l:1;kn.style.transform=`translate(${dx*q/PR*227/2}%,${dy*q/PR*227/2}%)`;const a=dx/R,b=dy/R,u=TP.u;TP.l=a<-.3;TP.r=a>.3;TP.u=b<-.55;TP.d=b>.45;if(TP.u&&!u)tap[0].u=1};
 let dg=null;
 p.onpointerdown=e=>{if(e.target.id=='pz')return;e.preventDefault();const[x,y]=toRoot(e),W=rot?innerHeight:innerWidth;try{p.setPointerCapture(e.pointerId)}catch(z){}
  if(PE){const k=Math.hypot(x-HOME[0],y-HOME[1])<PR?'stk':at(x,y,1.1);if(k){const o=pcfg().pos[k]||[0,0];dg={id:e.pointerId,k,x,y,o}}else{p.style.display='none';const t=document.elementFromPoint(e.clientX,e.clientY);p.style.display='';t&&t.closest('button')&&t.closest('button').click()}return}
  const k=at(x,y,1.22);if(k){own[e.pointerId]=k;dn(k)}else if(x<W*.5&&sid===null){sid=e.pointerId;stickAt([Math.max(x,PR*.6),y]);mv(x,y)}else own[e.pointerId]=null};
 p.onpointermove=e=>{const[x,y]=toRoot(e);if(PE){if(dg&&dg.id==e.pointerId){const H=rot?innerWidth:innerHeight;pcfg().pos[dg.k]=[dg.o[0]+(x-dg.x)/H,dg.o[1]+(y-dg.y)/H];placePad()}return}
  if(e.pointerId===sid)return mv(x,y);if(e.pointerId in own){const k=at(x,y,.95),w=own[e.pointerId];if(k&&k!=w){up(w);own[e.pointerId]=k;dn(k)}}};
 const end=e=>{if(dg&&dg.id==e.pointerId){dg=null;store.save()}if(e.pointerId===sid){sid=null;TP.l=TP.r=TP.u=TP.d=0;kn.style.transform='';stickAt(HOME)}else if(e.pointerId in own){up(own[e.pointerId]);delete own[e.pointerId]}};p.onpointerup=p.onpointercancel=end;
 p.reset=()=>{sid=null;for(const k in own){up(own[k]);delete own[k]}TP.l=TP.r=TP.u=TP.d=0;kn.style.transform=''}}
// drag the buttons where the thumbs want them
function padEdit(from){PE=true;show('mnu');document.body.classList.add('ped');$('#pad').classList.add('on');document.querySelector('.tb[data-k=o]').style.display='flex';document.querySelector('#mnu .hd').textContent='指でうごかす';const c=pcfg(),out=()=>{PE=false;document.body.classList.remove('ped');document.querySelector('.tb[data-k=o]').style.display='none';store.save();placePad();from()},cyc=(k,l)=>d=>{const i=l.indexOf(c[k]);c[k]=l[(i+(d<0?l.length-1:1))%l.length];store.save();placePad();SND.play('move',.8)};
 menu('#mnu',[{t:'大きさ',s:()=>Math.round(c.sz*100)+'%',adj:1,f:cyc('sz',[1,1.12,1.25,.8,.9])},{t:'濃さ',s:()=>Math.round(c.op*100)+'%',adj:1,f:cyc('op',[.78,1,.35,.55])},{t:'もとにもどす',f:()=>{store.d.pad2={...PD,vb:c.vb,pos:{}};Object.assign(c,store.d.pad2);store.d.pad2=c;store.save();placePad();paint()}},{t:'これでOK',f:out}],{back:out})}
// the secret code
function secret(){show('cod');let v='';const o=document.querySelector('#cod .out'),n=document.querySelector('#cod .msg'),e=document.querySelector('#cod .keys');M=null;const dr=()=>o.textContent=v||'　';n.textContent='';
 const go=()=>{if(!v)return;if(v=='NASU'){if(unlocked){n.textContent='……もう、目を覚ましている。';SND.play('grav',.6);return}twoP=false;select('cpu');SL.cmd=3;store.d.nk=1;cmdKey('KeyU');return}SND.play('back',.9);n.textContent='……何も起きない。';o.classList.remove('no');void o.offsetWidth;o.classList.add('no');v='';setTimeout(dr,350)};
 e.innerHTML='';for(const c of[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','けす','決定']){const b=document.createElement('button');b.textContent=c;if(c.length>1)b.className=c=='決定'?'ok':'del';b.onclick=()=>{if(c=='決定')return go();if(c=='けす')v=v.slice(0,-1);else if(v.length<8)v+=c;n.textContent='';SND.play('move',.8);dr()};e.append(b)}
 document.querySelector('#cod .foot').onclick=()=>{SND.play('back',.7);title()};dr()}
const buzz=n=>{if(MB&&pcfg().vb&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}};let bz=[0,0];
function feel(){if(!MB||!G)return;const[a,b]=G.f;if(bz[0]>a.hp+5)buzz(28);else if(bz[1]>b.hp+18)buzz(b.hp<=0?70:12);bz=[a.hp,b.hp]}
if(MB){document.body.classList.add('sp');for(const t of['contextmenu','gesturestart','dblclick','selectstart'])addEventListener(t,e=>e.preventDefault(),{passive:false});
 // Android: whole screen and sideways on the first tap; iPhone simply ignores it
 let fs=0;addEventListener('click',()=>{if(fs||document.fullscreenElement)return;fs=1;const r=document.documentElement;try{r.requestFullscreen&&r.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}});
 let wl;const wake=()=>{try{navigator.wakeLock&&!document.hidden&&navigator.wakeLock.request('screen').then(w=>wl=w).catch(()=>{})}catch(e){}};addEventListener('click',wake,{once:true});document.addEventListener('visibilitychange',()=>wl&&wake())}
