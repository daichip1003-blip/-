// ---------- little things between people: a word thrown across to the friend, a friend's record passed in the middle of a fight, faces that feel the blows
// words are chosen, never typed: quick, and nobody has to read anything nasty from a stranger
const STAMP={W:['よろしく!','はよ!','ナイス!','くやしい!','もう1回!','www'],set:{sel:[0,1,5],res:[2,3,4,5]},n:0,t:0,in:null,
 on(){return NET.on&&!NET.wp&&NET.op&&this.set[scr]},
 // the button is there whenever two people look at the same screen and nobody is fighting
 tick(){const s=this.on()?scr:'';let e=$('#stp');if(!e){e=document.createElement('div');e.id='stp';$('#ui').append(e)}if(e._s!==s){e._s=s;e.className=s;e.innerHTML=s?this.set[s].map(i=>`<button data-i="${i}">${this.W[i]}</button>`).join(''):'';e.querySelectorAll('button').forEach(b=>b.onclick=()=>this.put(+b.dataset.i))}if(!NET.on)this.in=null;
  const r=NET.on&&NET.raw&&NET.raw.em;if(Array.isArray(r)&&Number.isInteger(r[0])&&Number.isInteger(r[1])&&this.W[r[1]]){if(this.in===null)this.in=0;if(r[0]!==this.in){this.in=r[0];if(this.set[scr])this.show(r[1],0)}}},
 put(i){const n=performance.now();if(n-this.t<650)return;this.t=n;this.n=this.n%9999+1;NET.send({em:[this.n,i]});this.show(i,1)},
 show(i,me){const e=document.createElement('div');e.className='stb '+(me?'me':'yo');e.innerHTML=`<small>${me?'':NET.onm||'相手'}</small><b>${this.W[i]}</b>`;$('#ui').querySelectorAll('.stb.'+(me?'me':'yo')).forEach(q=>q.remove());$('#ui').append(e);SND.play(me?'move':'just',me?.7:.6,me?1.2:1.35);if(!me)buzz(25);setTimeout(()=>e.remove(),2100)}};
setInterval(()=>{if(scr!='load')STAMP.tick()},120);
// ---- somebody's best is behind you now
const PASS={l:null,t:-1e4,start(){const s=RUN.s,B=(DAY.on?DAY:RANK).board().filter(r=>!r.me).map(r=>[r.p,r.n]).sort((a,b)=>a[0]-b[0]);this.l=B.filter(r=>r[0]>s.pt);this.s=s;this.t=-1e4;this.w=null},
 see(){const s=RUN.s;if(!s)return;if(this.s!==s)return this.start();const n=performance.now();let k=0,w;while(this.l.length&&s.pt>this.l[0][0]){w=this.l.shift();k++}if(k)this.w=[w[1],(this.w?this.w[2]:0)+k,(this.w?this.w[2]:0)+k];if(this.w&&n-this.t>6000){this.t=n;const[q,c]=this.w;this.w=null;const u=this.l[0];toast(`<b>${q}</b>${c>1?` たち${c}人`:''}をぬいた!${u?`　次は <b>${u[1]}</b> まで ${(u[0]-s.pt).toLocaleString()}点`:'　トップに立った!'}`,!u);SND.play('gold',.35,1.7)}}};
RUN.score=(old=>function(v){old.call(this,v);PASS.see()})(RUN.score);
// ---- the small picture beside the bar takes the blow as well
const FACE={h:[0,0],see(){if(!G||G.mode=='sim')return;for(const f of G.f){const s=f.side,d=this.h[s]-f.hp;this.h[s]=f.hp;if(d>1&&d<f.max*.9&&G.phase!='intro'){const e=E(s,'.face'),p=Math.min(1,d/110),k=6+12*p;e&&kick(e,[{translate:`${-k}px ${k*.4}px`,filter:'brightness(1.9) saturate(.4)'},{translate:`${k*.8}px ${-k*.3}px`,filter:'brightness(1.1)',offset:.35},{translate:`${-k*.35}px 0`,offset:.65},{translate:'0 0',filter:'none'}],200+160*p)}}once('fko',G.f.map(f=>f.hp<=0?1:0).join(''),v=>{for(let s=0;s<2;s++)E(s,'.face').classList.toggle('out',v[s]=='1')})}};
UI.tick=(old=>function(){old.call(this);FACE.see()})(UI.tick);
