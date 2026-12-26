// ---------- inside Claude two devices have no direct line, only the page's own rooms. this speaks through them exactly like the line outside,
// so everything built on it (both press one button, a number, the brawl) is the same everywhere. what is said goes out again until the other side has heard it
const CRM={m:new Map(),
 get(n){let e=this.m.get(n);if(!e){e={n:0,cur:null,x:0};this.m.set(n,e);const gone=()=>{e.x=1;if(this.m.get(n)===e)this.m.delete(n)};e.p=(async()=>{const ns=await NET.warm();if(ns)for(let i=0;i<3;i++)try{const r=await ns.join(n);r.onPeers(()=>{},gone);return r}catch(c){if(c&&['not_permitted','not_granted','revoked','capability_disabled','capability_removed'].includes(c.code))break;await wait(700)}gone();return null})()}e.n++;clearTimeout(e.t);return e},
 drop(n,e){if(--e.n<=0)e.t=setTimeout(()=>{if(this.m.get(n)===e)this.m.delete(n);e.p.then(r=>r&&r.leave()).catch(()=>{})},500)}};
const rsay=(r,p)=>{try{Promise.resolve(r.presence(p)).catch(()=>{})}catch(e){}},rid=()=>'c'+Array.from({length:9},()=>B32[Math.random()*32|0]).join('');
class REmit{constructor(){this.h={}}on(e,f){(this.h[e]=this.h[e]||[]).push(f);return this}em(e,v){for(const f of this.h[e]||[])f(v)}}
class RConn extends REmit{
 // last: only the newest word counts
 constructor(last){super();this.open=false;this.dead=0;this.last=last;this.q=[];this.sq=0;this.la=0;this.dy=1;this.n=0;this.ln=0;this.rt=performance.now();this.at=performance.now()}
 send(o){if(!this.open||this.dead)return;if(this.last)this.q=[];this.q.push([++this.sq,o,SIG.te.encode(JSON.stringify(o)).length+1]);this.dy=1}
 pack(max){const m=[];let n=0;for(const[,o,z]of this.q){if(m.length&&n+z>max)break;m.push(o);n+=z}this.rt=performance.now();return{s:m.length?this.q[0][0]:0,m,a:this.la,n:this.n}}
 // something said has not been answered for a while: it may have got lost, say it once more (n tells it is a repeat, so the answer comes again too)
 old(){if(!this.dead&&(this.q.length||!this.open)&&performance.now()-this.rt>350){this.n++;this.dy=1}}
 hear(d){this.at=performance.now();if(!d||typeof d!='object')return;if(Number.isInteger(d.n)&&d.n!==this.ln){this.ln=d.n;this.dy=1}if(Number.isInteger(d.a)&&this.q.length&&this.q[0][0]<=d.a){this.q=this.q.filter(q=>q[0]>d.a);this.dy=1}
  if(Array.isArray(d.m)&&Number.isInteger(d.s))for(let i=0;i<d.m.length&&!this.dead;i++){const s=d.s+i;if(s>this.la&&(this.last||s==this.la+1)){this.la=s;this.dy=1;this.em('data',d.m[i])}}}
 up(){if(this.open||this.dead)return;this.open=true;this.em('open')}
 end(){if(this.dead)return;this.dead=1;this.open=false;this.bye&&this.bye();setTimeout(()=>this.em('close'),0)}
 close(){this.end()}}
class RPeer extends REmit{
 constructor(id){super();this.id=id;this.open=this.destroyed=this.disconnected=false;this.C=new Map();this.O=new Set();this.go().catch(()=>this.em('error',{type:'network'}))}
 async go(){const e=this.e=CRM.get(this.id),r=await e.p;if(this.destroyed)return;if(!r)return this.em('error',{type:'network'});const i=this.i=rid();rsay(r,{h:1,u:0,i,g:{}});
  // a number of one's own choosing may be taken: whoever is already up keeps it, of two at once the smaller name does
  if(!/-q\w+$/.test(this.id)){const o=()=>r.peers().filter(p=>!p.sameTab&&p.presence.h).map(p=>p.presence),t0=performance.now();let no=0,b=0;while(performance.now()-t0<1600&&!no){await wait(50);if(++b%6==0)rsay(r,{b});if(this.destroyed)return;no=o().some(p=>p.u)}if(no||o().some(p=>p.i<i)){rsay(r,{h:null,u:null,i:null,g:null});return this.em('error',{type:'unavailable-id'})}}
  this.r=r;rsay(r,{u:1});this.open=true;this.tm=setInterval(()=>this.tick(),40);this.em('open')}
 tick(){const r=this.r,n=performance.now();if(this.e.x)return this.lost();
  // two who both believe the number is theirs (a word got lost): the one with the smaller name keeps it
  if(![...this.C.values()].some(c=>!c.dead)&&r.peers().some(p=>!p.sameTab&&p.presence.h===1&&p.presence.u===1&&p.presence.i<this.i))return this.lost();const S=new Set();
  for(const p of r.peers()){const d=p.presence;if(p.sameTab||typeof d.c!='string'||!/^c[0-9a-v]{9}$/.test(d.c))continue;S.add(d.c);let c=this.C.get(d.c);if(!c){if(this.C.size>7)continue;c=new RConn(d.r===1);this.C.set(d.c,c);c.at=n;this.em('connection',c);c.up()}if(!c.dead)c.hear(d)}
  let dy=this.dy||n-(this.sa||0)>1500;this.dy=0;for(const[k,c]of this.C){if(!S.has(k)){if(c.dead){this.C.delete(k);dy=1;continue}if(n-c.at>4000)c.end()}c.old();if(c.dy)dy=1;c.dy=0}
  if(dy){const g={},m=3300/Math.max(1,[...this.C.values()].filter(c=>!c.dead).length);for(const[k,c]of this.C)g[k]=c.dead?{x:1}:c.pack(m);this.sa=n;rsay(r,{g,u:1,b:this.b=(this.b||0)+1&1023})}}
 lost(){this.open=false;this.destroy()}
 reconnect(){}
 connect(to,o){const c=new RConn(!(o&&o.reliable)),e=CRM.get(to),k=rid();this.O.add(c);let r=null,iv=0;c.bye=()=>{clearInterval(iv);this.O.delete(c);if(r&&e.cur===c)rsay(r,{c:null,r:null,s:null,m:null,a:null,n:null});CRM.drop(to,e)};
  (async()=>{r=await e.p;if(c.dead)return;const no=()=>{c.end();this.em('error',{type:'peer-unavailable'})};if(!r)return no();const host=()=>r.peers().find(p=>!p.sameTab&&p.presence.h===1&&p.presence.u===1),t0=performance.now();let h;while(!(h=host())){if(performance.now()-t0>2500)return no();await wait(50);if(c.dead)return}
   e.cur=c;const id=h.peer;let sn=performance.now();rsay(r,{c:k,r:c.last?1:0,...c.pack(3300)});
   iv=setInterval(()=>{const n=performance.now(),p=r.peers().find(p=>p.peer==id),d=p&&p.presence.g&&p.presence.g[k];if(p&&p.presence.h)sn=n;if(e.x||n-sn>4000||d&&d.x)return c.end();if(d){c.up();c.hear(d)}c.old();if(c.dy&&!c.dead){c.dy=0;rsay(r,{c:k,r:c.last?1:0,...c.pack(3300)})}},40)})();return c}
 destroy(){if(this.destroyed)return;this.destroyed=true;this.open=false;clearInterval(this.tm);for(const c of[...this.C.values(),...this.O])c.end();if(this.r)rsay(this.r,{h:null,u:null,i:null,g:null});if(this.e)CRM.drop(this.id,this.e)}}
