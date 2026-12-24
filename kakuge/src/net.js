// ---------- two people, two devices. both machines run the very same fight; only button presses travel.
// every press is stamped with a frame a little ahead (D), and a frame is played only when both sides' presses for it are here
let GSEED=0;const grnd=(a,b)=>{if(!GSEED)return rnd(a,b);GSEED=GSEED+0x6D2B79F5|0;let t=Math.imul(GSEED^GSEED>>>15,1|GSEED);t=t+Math.imul(t^t>>>7,61|t)^t;return a+(b-a)*((t^t>>>14)>>>0)/4294967296};
const NB9='lrudakgsq',B32='0123456789abcdefghijklmnopqrstuv',NWIN=52,NVER=10;
const enc9=I=>{let v=0;for(let i=0;i<9;i++)if(I[NB9[i]])v|=1<<i;return v};
// this edition's rooms, plus the rooms of the other edition's link (VIA) through a tiny copy of that page
const VIA='';
const DOOR={el:null,h:null,port:null,st:'',name:null,l:[],fn:null,want:null,d:null,q:0,
 call(){return{server:'Artifacts',tool:'render_artifact',input:{slug:VIA+'#relay',input:{kk:'in',relay:1,name:this.want,d:this.d,n:++this.q}}}},
 async open(){if(!VIA||this.el||!window.claude||!claude.use)return;const e=this.el=document.createElement('div');e.id='door';e.setAttribute('aria-hidden','true');document.body.prepend(e);
  addEventListener('message',m=>{if(this.port||!m.data||m.data.kk!='hello'||!m.source||m.source===window)return;const c=new MessageChannel();this.port=c.port1;c.port1.onmessage=q=>this.hear(q.data);m.source.postMessage({kk:'port'},'*',[c.port2]);this.say()});
  try{const E=await claude.use('embed');if(!E||!E.render)return void(this.st='no');this.h=await E.render(e,this.call());this.h.onMessage&&this.h.onMessage(m=>this.hear(m&&m.kk?m:m&&m.data));this.h.onStatus&&this.h.onStatus(s=>{if(s&&(s.status=='blocked'||s.status=='fallback'))this.st='no'})}catch(x){this.st='no'}},
 hear(m){if(!m||m.kk!='up'||!Array.isArray(m.l))return;this.st=m.st=='no'?'no':m.st=='up'?'up':this.st;this.name=m.name;this.l=m.l.filter(p=>p&&typeof p=='object').slice(0,8);this.fn&&this.fn()},
 say(){const m={kk:'in',name:this.want,d:this.d};if(this.port)this.port.postMessage(m);else if(this.h)try{Promise.resolve(this.h.update(this.call())).catch(()=>{})}catch(e){}},
 async join(name){if(!VIA)return null;this.open();this.want=name;this.d=null;this.l=[];const t=performance.now();while(performance.now()-t<14000&&this.want==name){if(this.st=='no')return null;if(this.name==name)return{peers:()=>this.l,presence:p=>{this.d=p;this.say()},onPeers:f=>{this.fn=f;return()=>this.fn=null},leave:()=>{if(this.want==name){this.want=null;this.d=null;this.l=[];this.say()}}};this.say();await wait(250)}return null}};
// outside Claude (the plain web page): the two devices talk straight to each other. PeerJS only introduces them by number
const OUT=parent===window&&!(window.claude&&claude.use),WPRE='orekaku-';
const WEB={lib:0,load(){return this.lib||(this.lib=pack('peer').catch(e=>{this.lib=0;throw e}))},
 // host: takes the number. guest: calls it. resolves to a room, 'busy', 'none' or null
 async join(code,guest){try{await this.load()}catch(e){return null}if(!window.Peer||!window.RTCPeerConnection)return null;return new Promise(res=>{let end=0,fn=null;const C=new Map(),P=guest?new Peer(this.opt):new Peer(WPRE+code,this.opt),done=v=>{if(end)return;end=1;clearTimeout(tm);if(typeof v=='string'||!v)try{P.destroy()}catch(e){}res(v)},tm=setTimeout(()=>done(guest&&P.open?'none':null),14000);
  const room={list:()=>[...C.values()].filter(Boolean),presence:p=>{for(const c of C.keys())if(c.open&&(!c.dataChannel||c.dataChannel.bufferedAmount<20000))try{c.send(p)}catch(e){}},onPeers:f=>{fn=f;return()=>fn=null},leave:()=>{fn=null;document.removeEventListener('visibilitychange',back);setTimeout(()=>{try{P.destroy()}catch(e){}},300)}},
  back=()=>{if(!document.hidden&&P.disconnected&&!P.destroyed)try{P.reconnect()}catch(e){}},
  take=c=>{C.set(c,null);c.on('data',d=>{if(!d||typeof d!='object'||Array.isArray(d))return;const o=C.get(c);if(o&&!(d.p>o.p))return;C.set(c,d);fn&&fn()});c.on('close',()=>{C.delete(c);fn&&fn()});c.on('error',()=>{})};
  document.addEventListener('visibilitychange',back);P.on('disconnected',()=>setTimeout(back,1500));
  P.on('open',()=>{if(!guest)return done(room);if(C.size)return;const c=P.connect(WPRE+code,{reliable:false,serialization:'json'});take(c);c.on('open',()=>done(room))});
  P.on('connection',c=>{if(!guest&&C.size<6)take(c);else c.close()});
  P.on('error',e=>done(e.type=='unavailable-id'?'busy':e.type=='peer-unavailable'?'none':null))})}};
// several doors into one room. whoever is seen through two of them counts once, with the newest news
const mixRooms=L=>{const best=()=>{const o={};L.forEach(r=>{for(const s of r.list())if(s&&typeof s.id=='string'&&/^[a-z0-9]{12}$/.test(s.id)&&(!o[s.id]||s.p>o[s.id].p))o[s.id]=s});return Object.keys(o).map(k=>({peer:k,presence:o[k]}))};return{peers:best,n:L.length,presence:p=>Promise.all(L.map(r=>r.presence(p))),onPeers:(f,er)=>{const u=L.map(r=>r.onPeers(f,er));return()=>u.forEach(q=>q())},leave:()=>Promise.all(L.map(r=>r.leave()))}};
const NET={on:0,play:0,me:0,room:null,ns:undefined,F:0,key:null,
 int:(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,
 // ---- getting connected
 warm(){if(OUT)return Promise.resolve(null);if(this.ns===undefined&&window.claude&&claude.use){this.ns=null;this.p=Promise.resolve(claude.use('room')).then(r=>this.ns=r||null,()=>null)}return this.p||Promise.resolve(null)},
 note(t){const e=$('#nw');if(e._t!==t){e._t=t;e.textContent=t;e.classList.toggle('on',!!t)}},
 menu(){twoP=false;show('mnu');SKIN.el('p');this.warm();OUT?WEB.load().catch(()=>{}):DOOR.open();HD('#mnu','友達と対戦','ONLINE');menu('#mnu',[{t:'へやを作る',s:'コードが出る',f:()=>store.d.nick?this.host():RANK.ask(()=>this.host(),()=>this.menu())},{t:'コードを入れる',s:'友達のへやに入る',f:()=>store.d.nick?this.enter():RANK.ask(()=>this.enter(),()=>this.menu())},{t:'もどる',f:title}],{back:title});
  $('#side').innerHTML=ONR.html(3)+`<div class="sec">あそびかた<em>HOW TO</em></div><ul class="stp"><li><b>1</b>ふたりとも、このゲームを開く</li><li><b>2</b>ひとりが「へやを作る」。4けたのコードが出る</li><li><b>3</b>もうひとりが「コードを入れる」で打つ</li></ul><div class="sec">ルール<em>RULE</em></div><ul class="stp"><li>2本先取。能力なし、キャラの強さは対等</li><li>スマホ版とPC版でも対戦できる</li></ul>`;bk(title)},
 screen(h,e,keys){show('cod');M=null;SKIN.el('p');HD('#cod',h,e);document.querySelector('#cod').classList.toggle('num',!!keys);document.querySelector('#cod').classList.toggle('wt',!keys);const o=document.querySelector('#cod .out'),n=document.querySelector('#cod .msg'),k=document.querySelector('#cod .keys');o.classList.remove('no');k.innerHTML='';n.textContent='';document.querySelector('#cod .foot').onclick=()=>{SND.play('back',.7);this.quit();this.menu()};this.key=c=>{if(c=='Escape'){document.querySelector('#cod .foot').onclick();return}keys&&keys(c)};return{o,n,k}},
 // a room by its number. resolves to null when this page cannot connect at all
 async join(code,tok,guest){if(OUT){const r=await WEB.join(code,guest);if(this.tok!=tok){r&&r.leave&&r.leave();return 0}return r&&r.leave?mixRooms([r]):r}const v=DOOR.join('kakuge-'+code),a=await this.join1(code,tok);if(a===0)return 0;const b=await v;if(this.tok!=tok){a&&a.leave();b&&b.leave();return 0}this.half=!!VIA&&!b;const L=[];if(a)L.push({list:()=>a.peers().filter(p=>!p.sameTab).map(p=>p.presence),presence:p=>a.presence(p),onPeers:(f,e)=>a.onPeers(f,b?()=>{}:e),leave:()=>a.leave()});if(b)L.push({list:b.peers,...b});return L.length?mixRooms(L):null},
 async join1(code,tok){const ns=await Promise.race([this.warm(),wait(20000).then(()=>null)]);if(this.tok!=tok)return 0;if(!ns)return null;for(let i=0;i<3;i++)try{const r=await ns.join('kakuge-'+code);if(this.tok!=tok){r.leave();return 0}return r}catch(e){if(e&&['not_permitted','not_granted','revoked','capability_disabled','capability_removed'].includes(e.code))return null;await wait(700)}return null},
 cant:OUT?'つなげなかった。電波を見て、もう1回。学校などのWi-Fiで止められてる時は、スマホの電波で':'ここからはオンラインにつなげなかった。Claudeにログインして、共有リンクから開いてるか見て',
 async host(){const u=this.screen('へやを作る','HOST'),tok=this.tok={};u.o.textContent='・・・・';u.n.textContent='つないでる…';
  for(let n=0;n<8;n++){const code=String(1000+Math.random()*9000|0),r=await this.join(code,tok);if(r===0)return;if(r=='busy')continue;if(!r){u.n.textContent=this.cant;return}
   // someone may already be using this number
   this.open(r,0);if(!OUT)await wait(1300);if(this.tok!=tok)return;const mine=this.mine();if(r.peers().some(p=>p.peer!=mine&&p.presence.k=='h'&&(p.peer<mine||p.presence.w))){this.close();continue}
   u.o.textContent=code;u.n.textContent='このコードを友達に送って。入ってきたら、すぐ始まる'+(this.half?'（今は、同じリンクの友達だけ入れる）':'');SND.play('ok',.9);this.wt=1;this.read();if(OUT)this.invite(u,code);return}u.n.textContent='へやを作れなかった。もう1回ためして'},
 // a link that opens the game and walks straight into this room
 invite(u,code){const l=location.href.split('#')[0]+'#'+code,b=document.createElement('button');b.className='ok inv';b.textContent='友達にリンクを送る';b.onclick=async()=>{try{if(navigator.share&&touch){await navigator.share({title:'俺格',text:'対戦しよ。コード '+code,url:l});return}}catch(e){if(e&&e.name=='AbortError')return}try{await navigator.clipboard.writeText(l);b.textContent='リンクをコピーした!'}catch(e){u.n.textContent=l}};u.k.append(b)},
 enter(pre){let v='',busy=0;const go=async()=>{if(busy||v.length<4)return;busy=1;const tok=this.tok={};u.n.textContent='さがしてる…';const r=await this.join(v,tok,1);if(r===0)return;if(r=='none'){busy=0;SND.play('back',.9);u.n.textContent='へやが見つからない。コードと、友達がゲームを開いたままかをたしかめて';u.o.classList.remove('no');void u.o.offsetWidth;u.o.classList.add('no');v='';setTimeout(dr,350);return}if(!r){busy=0;u.n.textContent=this.cant;return}this.open(r,1);const t0=performance.now();let why='';while(performance.now()-t0<9000){await wait(150);if(this.tok!=tok||this.op)return;const h=r.peers().find(p=>p.peer!=this.mine()&&p.presence.k=='h');if(h&&h.presence.v!==NVER){why='ゲームの版がちがう。ふたりとも開き直して';break}if(h&&h.presence.w&&h.presence.w!=this.mine()){why='そのへやは、もう満員';break}}
   if(this.tok!=tok||this.op)return;this.close();busy=0;SND.play('back',.9);u.n.textContent=why||'へやが見つからない。'+(this.half?'コードか、友達と同じリンクかをたしかめて':'コードをたしかめて');u.o.classList.remove('no');void u.o.offsetWidth;u.o.classList.add('no');v='';setTimeout(dr,350)},
  put=c=>{if(busy)return;if(c=='決定')return go();if(c=='けす')v=v.slice(0,-1);else if(v.length<4)v+=c;u.n.textContent='';SND.play('move',.8);dr();if(v.length==4&&c!='けす')go()},dr=()=>u.o.textContent=v.padEnd(4,'・'),
  u=this.screen('コードを入れる','JOIN',c=>{const d=/^(?:Digit|Numpad)(\d)$/.exec(c);if(d)put(d[1]);else if(c=='Backspace')put('けす');else if(c=='Enter'||c=='NumpadEnter')put('決定')});
  for(const c of['1','2','3','4','5','6','7','8','9','けす','0','決定']){const b=document.createElement('button');b.textContent=c;if(c.length>1)b.className=c=='決定'?'ok':'del';b.onclick=()=>put(c);u.k.append(b)}dr();if(pre)for(const c of pre)put(c)},
 mine(){return this.st&&this.st.id},
 open(r,me){Object.assign(this,{room:r,me,on:1,op:null,pr:null,rt:[],pk:null,opk:null,cur:null,ag:0,play:0,bad:0,wt:0,sl:0,lastP:0,ghost:0,D:6});this.st={v:NVER,id:Array.from({length:12},()=>B32[Math.random()*32|0]).join(''),k:me?'g':'h',w:null,pk:null,s:null,n:0,f:0,i:'',c:null,ag:0,sl:0,g:9,by:0,nm:store.d.nick||'',wl:ONR.wl()};this.onm='';this.owl=null;this.un=r.onPeers(()=>this.read(),()=>this.lost('つながりが切れた'));this.tm=setInterval(()=>this.beat(),50);this.send()},
 send(x){if(!this.room)return;Object.assign(this.st,x||{});const n=performance.now();this.st.p=Math.round(n);this.st.e=this.pr?[this.pr.p,Math.round(n-this.prT)]:null;this.lastP=n;Promise.resolve(this.room.presence({...this.st})).catch(()=>{})},
 beat(){if(!this.on)return;this.read();const n=performance.now();if(n-this.lastP>(this.play?70:110))this.send();if(this.op&&!this.play&&n-this.prT>(document.hidden?6e4:12e3))this.lost('相手とのつながりが切れた')},
 // ---- hearing the other side. everything in here was written by another machine: check it before use
 read(){if(!this.on||!this.room)return;const P=this.room.peers(),me=this.mine();if(!this.op){const c=this.me?P.find(p=>p.peer!=me&&p.presence.k=='h'&&p.presence.v===NVER&&me&&p.presence.w===me):this.wt&&P.find(p=>p.peer!=me&&p.presence.k=='g'&&p.presence.v===NVER);if(!c)return;this.op=c.peer;this.prT=performance.now();if(!this.me)this.send({w:c.peer});this.met()}
  const q=P.find(p=>p.peer===this.op);if(!q){if(!this.goneT)this.goneT=performance.now();else if(performance.now()-this.goneT>6000)this.lost('相手がいなくなった');return}this.goneT=0;const s=q.presence;if(s===this.raw)return;this.raw=s;const n=performance.now(),I=this.int;
  if(I(s.p,0,1e13)){if(Array.isArray(s.e)&&I(s.e[0],0,1e13)&&I(s.e[1],0,1e7)){const r=n-s.e[0]-s.e[1];if(r>=0&&r<4000){this.rt.push(r);if(this.rt.length>40)this.rt.shift()}}this.pr={p:s.p};this.prT=n}
  if(!this.onm&&typeof s.nm=='string'&&s.nm.length<9)this.onm=nickOk(s.nm);if(Array.isArray(s.wl)&&I(s.wl[0],0,999999)&&I(s.wl[1],0,999999))this.owl=[s.wl[0],s.wl[1]];if(s.by){this.lost('相手がぬけた');return}
  const pk=(!this.cur||s.sl===this.cur.i)&&typeof s.pk=='string'&&s.pk.length==1&&(HERO.includes(s.pk)||s.pk=='n')?s.pk:null;if((!this.cur||scr=='sel')&&pk!=this.opk){this.opk=pk;if(pk&&this.pk==pk&&pk=='n'&&this.me)this.unpick('なすびボーイは、この世にひとりだけ。');this.say();if(pk&&scr=='sel')SND.play('ok',.6)}
  if(this.me){const m=s.s;if(m&&typeof m=='object'&&I(m.i,1,1e6)&&(!this.cur||m.i>this.cur.i)&&[m.a,m.b].every(c=>typeof c=='string'&&c.length==1&&(HERO.includes(c)||c=='n'))&&I(m.g,0,PLACES.length-1)&&I(m.d,1,2147483647)&&I(m.r,1,3)&&[m.w,m.u].every(a=>Array.isArray(a)&&a.length==2&&a.every(v=>I(v,0,100)))&&m.w.every(v=>v<2))this.begin({i:m.i,a:m.a,b:m.b,g:m.g,d:m.d,r:m.r,w:m.w,u:m.u,q:m.q?1:0})}
  else if(this.pk&&this.opk&&scr=='sel'&&!this.sl)this.start(0);
  const c=this.cur;if(c&&s.n===c.i){if(I(s.f,0,1e7)&&typeof s.i=='string'&&s.i.length<=NWIN*2&&/^[0-9a-v]*$/.test(s.i)&&s.i.length%2==0){const k=s.i.length/2;for(let j=0;j<k;j++){const f=s.f-k+1+j;if(f>=this.F&&f<this.F+200&&this.R[f]===undefined)this.R[f]=B32.indexOf(s.i[j*2])*32+B32.indexOf(s.i[j*2+1])}if(s.f>this.rl)this.rl=Math.min(s.f,this.F+200);while(this.rl>=this.F&&this.R[this.rl]===undefined)this.rl--}
   if(I(s.o,0,1e7)){this.of=s.o;this.ofT=n}
   if(Array.isArray(s.c)&&I(s.c[0],0,1e7)){const h=this.H[s.c[0]];if(h!==undefined&&!this.me){delete this.H[s.c[0]];if(h!==s.c[1])this.resync()}}
   if(I(s.g,-99,99)&&n-this.gT>1600){this.gT=n;if(s.g<1&&this.D<18)this.D++;else if(s.g>4&&this.D>3)this.D=Math.max(3,this.D-(s.g>8?3:1))}
   if(scr=='res'){if(s.ag===c.i&&this.ag===c.i&&!this.me)this.start(1);this.say()}
   if(s.sl===c.i&&this.sl!==c.i&&this.end){toast('相手がキャラ選択にもどった');this.resel()}}},
 // ---- choosing
 met(){this.wt=0;SND.play('just',.9);toast('相手が入ってきた!',1);this.pick()},
 pick(){this.pk=this.opk=null;this.raw=null;this.end=0;this.play=0;this.sl=0;this.key=null;this.send({pk:null});twoP=false;select('net');this.say()},
 lock(c){if(c=='n'&&this.opk=='n'){SND.play('back',.8);document.querySelector('#inf p').textContent='なすびボーイは、この世にひとりだけ。';return}this.pk=c;SL.lock=1;SND.play('ok',.9);SAY.pic(c,$('#art'),-1,'pk',1300);if(c!='n'){store.d.lc=c;store.save()}this.send({pk:c});this.say();loadCh([c]).catch(()=>{});this.raw=null;this.read()},
 unpick(t){if(!this.pk||scr!='sel')return;this.pk=null;SL.lock=0;this.send({pk:null});if(t)document.querySelector('#inf p').textContent=t;this.say()},
 say(){if(scr=='sel')this.note(this.pk?this.opk?'':'けってい!　相手がえらぶのを待ってる…（もどる で えらび直し）':this.opk?'相手はもう決まった。あとは君だけ':'相手もえらんでる…');else if(scr=='res'){const c=this.cur,a=this.raw&&c&&this.raw.ag===c.i;this.note(this.ag===c.i?'相手の返事を待ってる…':a?'相手が「もう1回」と言ってる!':'')}},
 // ---- a match. the host decides everything that is decided by chance
 start(q,x){const p=q?this.cur:{a:this.pk,b:this.opk};let g;do g=Math.random()*PLACES.length|0;while(g==stI);const s={i:(this.cur?this.cur.i:0)+1,a:p.a,b:p.b,g:x?stI:g,d:1+(Math.random()*2147483000|0),r:1,w:[0,0],u:[0,0],q,...x};this.send({s});this.begin(s)},
 lag(){const a=[...this.rt].sort((x,y)=>x-y);return a.length?a[Math.min(a.length-1,a.length*.5|0)]/2:60},
 begin(s){Object.assign(this,{cur:s,F:0,R:{},rl:-1,L:[],bit:0,H:{},of:0,ofT:0,ac:[{},{}],now:[0,0],stT:0,end:0,play:0,ag:0,mn:99,gm:[],sl:s.i-1,gT:performance.now()+1500,D:cl(Math.ceil((this.lag()+25)/16.67)+1,3,18)});this.send({n:0,f:0,i:'',c:null,ag:0,sl:0,o:0,g:9});this.note('');twoP=false;const p=[s.a,s.b];SL={mode:'net',who:0,p,cur:p[this.me],cmd:0};const o={p,ctl:['p','p'],need:2,alt:0,lv:AI[1],eq:true,mode:'net',net:s};
  if(!s.q){this.key=null;versus();LASTO=o;return}LASTO=o;const id=s.i,go=()=>this.on&&this.cur.i==id&&launch(o,true);Promise.all([loadCh(p),Promise.race([prepStage(s.g),wait(4000)])]).then(go,()=>this.lost('読みこめなかった'))},
 // called at the end of launch(): the bell is ready on this side
 armed(){const s=this.cur;GSEED=s.d;G.round=s.r;G.f.forEach((f,i)=>{f.wins=s.w[i];f.gauge=s.u[i]});UI.hud();for(let i=0;i<this.D;i++)this.L.push(0);this.play=1;this.end=0;this.stT=0;this.push()},
 push(){const l=this.L.length-1,a=Math.max(0,this.L.length-NWIN);let t='';for(let i=a;i<=l;i++)t+=B32[this.L[i]>>5]+B32[this.L[i]&31];this.send({n:this.cur.i,f:l,i:t,o:this.F,g:Math.max(-9,Math.min(99,this.mn))})},
 // what the thumbs do right now. a press while the button still counts as held waits one frame, so it is never swallowed
 sample(){const I=blank();if(scr=='game'){for(const c in held)if(held[c]){const m=pmap(c);if(m)I[m[1]]=1}for(const k in pad[0])if(pad[0][k])I[k]=1;if(touch)for(const k in TP)if(TP[k])I[k]=1;for(const k in tap[0]){if(this.bit>>NB9.indexOf(k)&1)I[k]=0;else{I[k]=1;delete tap[0][k]}}if(I.l&&I.r)I.l=I.r=0}else tap[0]={};return this.bit=enc9(I)},
 // may the next frame be played?
 step(){this.read();if(!this.play)return false;const F=this.F,S=this.me;if(this.L.length<=F+this.D){const v=this.sample();while(this.L.length<=F+this.D)this.L.push(v)}
  const r=this.R[F];if(r===undefined){const n=performance.now();if(!this.stT){this.stT=n;this.mn=-1}const w=n-this.stT;if(w>700)this.note(F<2?'相手のじゅんびを待ってる…':'通信待ち…');if(n-this.lastP>45)this.push();if(w>(F<2?45e3:12e3))this.lost('相手とのつながりが切れた');return false}
  if(this.stT){this.stT=0;this.note('')}const v=[0,0];v[S]=this.L[F];v[1-S]=r;delete this.R[F];for(let s=0;s<2;s++){const up=v[s]&~this.now[s];for(let i=0;i<9;i++)if(up>>i&1)this.ac[s][NB9[i]]=1;this.now[s]=v[s]}
  this.gm.push(this.rl-F);if(this.gm.length>70)this.gm.shift();this.mn=Math.min(...this.gm);this.F++;if(this.F%2==0)this.push();return true},
 inp(f){const s=f.side,I=blank(),v=this.now[s];for(let i=0;i<9;i++)if(v>>i&1)I[NB9[i]]=1;for(const k in this.ac[s]){I[k]=1;f.old[k]=0}this.ac[s]={};f.inp=I},
 // the one who runs ahead slows down a touch, the one behind hurries, so nobody has to stop and wait
 pace(){if(!this.ofT||this.stT)return 1;const d=this.F-this.of-(performance.now()-this.ofT+this.lag())/16.67;return d>1.5?.95:d<-1.5?1.04:1},
 // different browsers may differ in the last digit of a sine. rounding every frame keeps the two fights one fight
 after(){if(!G)return;const q=v=>Math.round(v*256)/256;for(const f of G.f){f.x=q(f.x);f.y=q(f.y);f.vx=q(f.vx);f.vy=q(f.vy);f.hp=q(f.hp);f.gauge=q(f.gauge);f.gd=q(f.gd)}for(const p of G.pj){p.x=q(p.x);p.y=q(p.y);p.vx=q(p.vx);p.vy=q(p.vy)}
  if(this.F%30==0){let h=7;const m=v=>h=Math.imul(h^(v*256|0),16777619)>>>0;for(const f of G.f){for(const v of[f.x,f.y,f.vx,f.vy,f.hp,f.gauge,f.gd,f.t,f.face,f.wins,f.inv])m(+v||0);for(const c of f.st+(f.mv||''))m(c.charCodeAt(0))}m(G.pj.length);m(G.t);m(GSEED);if(this.me)this.st.c=[this.F,h];else{this.H[this.F]=h;for(const k in this.H)if(this.F-k>900)delete this.H[k]}}},
 // should never happen: start the round again from the host's score
 resync(){if(!this.play||this.end||!G||G.fin||G.over)return;if(++this.bad>4)return this.lost('通信がずれて、続けられなかった');toast('通信がずれたので、このラウンドをやり直し');this.start(1,{r:Math.min(3,G.round),w:G.f.map(f=>Math.min(1,f.wins)),u:G.f.map(f=>Math.round(cl(f.gauge,0,100)))})},
 // ---- afterwards
 done(){this.play=0;this.end=1;this.note('');this.raw=null},
 again(){this.ag=this.cur.i;this.send({ag:this.cur.i});this.say();this.raw=null;this.read()},
 resel(){this.sl=this.cur.i;this.send({sl:this.cur.i});const s=this.sl;this.pick();this.sl=0;this.send({sl:s})},
 pmenu(){for(const k in TP)TP[k]=0;show('mnu');HD('#mnu','たたかいは続いてる!','ONLINE');const b=()=>show(null);SKIN.el(G.f[this.me].ch);menu('#mnu',[{t:'つづける',f:b},{t:'操作を見る',f:()=>how(()=>this.play?this.pmenu():0)},{t:'対戦をやめる',f:title}],{back:b});$('#side').innerHTML=`<div class="sec">通信<em>NETWORK</em></div><ul><li>ボタンのおくれ<b>約 ${Math.round(this.D*16.67)} ミリ秒</b></li><li>片道の通信<b>約 ${Math.round(this.lag())} ミリ秒</b></li></ul>`},
 close(){clearInterval(this.tm);this.un&&this.un();this.un=null;const r=this.room;this.room=null;this.on=this.play=this.end=0;this.op=null;this.raw=null;GSEED=0;this.note('');if(r)try{Promise.resolve(r.leave()).catch(()=>{})}catch(e){}},
 quit(){this.tok=null;this.key=null;if(!this.on)return;if(this.op)this.send({by:1});const r=this.room;this.room=null;this.close();if(r)setTimeout(()=>{try{Promise.resolve(r.leave()).catch(()=>{})}catch(e){}},400)},
 lost(t){if(!this.on)return;this.tok=null;this.close();title();toast(t)}};
