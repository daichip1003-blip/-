// ---------- the brawl with friends. whoever types a number first keeps the room and beats the time: every tick that phone gathers what all thumbs
// do and hands the same list to everybody, so all of them play the same fight. nobody waits for a slow one, and who leaves is played by the machine
const BN={on:0,play:0,host:0,num:'',S:[],me:0,cur:0,cn:null,W:[9e3,2.5e4],
 int:NET.int,ok:c=>typeof c=='string'&&c.length==1&&(HERO.includes(c)||c=='n'),
 all(o,x){for(const s of this.S)if(s.c&&s.c!==x&&s.c.open)try{s.c.send(o)}catch(e){}},
 tell(c,o){if(c&&c.open)try{c.send(o)}catch(e){}},
 // ---- the door
 menu(){this.on=1;this.num='';twoP=false;GH.w=null;ONI=0;WEB.up();LOBBY.up();select('br')},
 picked(c){this.ch=c;if(this.num){if(this.host){this.S[0].ch=c;this.news()}else this.tell(this.cn,{t:'c',ch:c});return this.room()}this.door()},
 door(pre){let v='',busy=0;const u=NET.screen('乱闘','BRAWL',c=>{const d=/^(?:Digit|Numpad)(\d)$/.exec(c);if(d)put(d[1]);else if(c=='Backspace')put('けす');else if(c=='Enter'||c=='NumpadEnter')put('決定')}),dr=()=>u.o.textContent=v.padEnd(4,'・'),
   go=async()=>{if(busy||v.length<4)return;busy=1;const w=await this.enter(v,s=>u.n.textContent=s);busy=0;if(w&&this.on&&scr=='cod'){SND.play('back',.9);u.n.textContent=w;v='';dr()}},
   put=c=>{if(busy)return;if(c=='決定')return go();if(c=='けす')v=v.slice(0,-1);else if(v.length<4)v+=c;SND.play('move',.8);dr();if(v.length==4&&c!='けす')go()};
  document.querySelector('#cod .foot').onclick=()=>{SND.play('back',.7);this.quit();NET.menu()};
  for(const c of['1','2','3','4','5','6','7','8','9','けす','0','決定']){const b=document.createElement('button');b.textContent=c;if(c.length>1)b.className=c=='決定'?'ok':'del';b.onclick=()=>put(c);u.k.append(b)}dr();u.n.textContent='みんなで同じ4けたを打つ。最初の人が部屋主になる';
  const l=document.createElement('div');l.className='brw_l';u.k.append(l);const L=()=>{if(scr!='cod'||!l.isConnected)return;const r=LOBBY.brs().slice(0,3);l.innerHTML='';for(const q of r){const b=document.createElement('button');b.className='ok inv';b.textContent=`「${q.n}」の部屋に入る`;b.onclick=()=>{if(!busy){v=q.c.slice(1);dr();go()}};l.append(b)}};LOBBY.fn=L;L();if(pre){for(const c of pre)put(c)}},
 // the first one gets the number, the others find it taken and ring
 async enter(num,say){this.re_=0;const tok=this.tok={},L=()=>this.tok===tok&&this.on;say('つないでる…');for(let n=0;n<4;n++){const P=await WEB.up('b'+num);if(!L())return'';if(!P)return NET.cant;
   if(P!='busy'){this.host=1;this.me=0;this.num=num;this.S=[{c:null,nm:store.d.nick||'部屋主',ch:this.ch}];WEB.rm={n:()=>this.S.length-1,take:c=>this.take(c)};LOBBY.say('b'+num,0);this.room();return''}
   say('部屋が見つかった! 入ってる…');const G_=await WEB.up();if(!L())return'';if(!G_||G_=='busy')return NET.cant;const r=await this.ring(num,L);if(!L())return'';if(r===1)return'';if(r!='none'){/* one more try by itself: the first knock often only wakes the line up */if(/つながりにくい|すぐ切れた|つながらなかった/.test(r)&&!this.re_){this.re_=1;say('もう1回ためしてる…');n--;continue}this.re_=0;return r}}return'部屋に入れなかった。もう1回ためして'},
 ring(num,L){return new Promise(res=>{const P=WEB.P,c=P&&P.connect(WPRE+'b'+num,{reliable:true,serialization:'json'});let done=0;const end=v=>{if(done)return;done=1;clearTimeout(tm);WEB.miss=null;if(v!==1&&c)try{c.close()}catch(e){}res(v)},tm=setTimeout(()=>end('つながりにくい。同じWi-Fiか、テザリングにすると、つながりやすい'),this.W[0]);if(!c)return end(NET.cant);WEB.miss=()=>end('none');
   c.on('open',()=>this.tell(c,{t:'j',v:NVER,nm:store.d.nick||'ゲスト',ch:this.ch}));c.on('data',d=>{if(!d||typeof d!='object')return;if(!done){if(d.t=='no')return end(typeof d.w=='number'?['満員。4人までしか入れない','ゲームの版がちがう。みんなで開き直して','なすびボーイは、この世にひとりだけ。べつのキャラで'][d.w]||'入れなかった':'入れなかった');if(d.t=='l'&&L()){this.host=0;this.cn=c;this.num=num;this.S=[];end(1);this.hear(d);return}return}if(this.cn===c)this.hear(d)});
   c.on('close',()=>{if(!done)return end('つながったけど、すぐ切れた。もう1回ためして');if(this.cn===c)this.lost('部屋主がぬけた')});c.on('error',()=>end('つながらなかった。もう1回ためして'))})},
 // ---- the keeper hears the guests
 take(c){c.on('data',d=>{if(!d||typeof d!='object')return;const s=this.S.find(s=>s.c===c);if(d.t=='j'&&!s){const no=w=>{this.tell(c,{t:'no',w});setTimeout(()=>{try{c.close()}catch(e){}},400)};if(d.v!==NVER)return no(1);if(this.S.length>3)return no(0);const ch=this.ok(d.ch)?d.ch:'k';if(ch=='n'&&this.S.some(s=>s.ch=='n'))return no(2);this.S.push({c,nm:nickOk(d.nm)||'ゲスト',ch,q:[],at:performance.now(),v:0,rd:0});SND.play('just',.9);this.news();return}if(!s)return;s.at=performance.now();
   if(d.t=='c'&&this.ok(d.ch)&&!(d.ch=='n'&&this.S.some(o=>o!==s&&o.ch=='n'))){s.ch=d.ch;this.news()}else if(d.t=='r'&&d.i===this.cur)s.rd=d.i;else if(d.t=='i'&&typeof d.k=='string'&&d.k.length<=12&&/^([0-9a-v]{2})+$/.test(d.k)){if(d.i!==this.cur)return;for(let j=0;j<d.k.length;j+=2)s.q.push(B32.indexOf(d.k[j])*32+B32.indexOf(d.k[j+1]));if(s.q.length>90)s.q.splice(0,60)}else if(d.t=='z'&&d.i===this.cur)this.bad=1});
  const bye=()=>{const i=this.S.findIndex(s=>s.c===c);if(i<0)return;const s=this.S[i];this.S.splice(i,1);if(this.play||this.wait)toast(`${s.nm} がぬけた。CPUがかわりに戦う`);if(this.M)this.M.forEach(m=>{if(m===s)m.gone=1});this.news()};c.on('close',bye);c.on('error',bye)},
 news(){if(!this.host)return;const l=this.S.map(s=>({nm:s.nm,ch:s.ch,w:s.w||0}));this.S.forEach((s,i)=>s.c&&this.tell(s.c,{t:'l',l,me:i,p:this.play?1:0}));if(this.S.length>3)LOBBY.hush();else LOBBY.say('b'+this.num,0);this.draw()},
 // ---- a guest hears the keeper. written by another machine: checked before use
 hear(d){const I=this.int;if(d.t=='l'&&Array.isArray(d.l)&&d.l.length<5&&I(d.me,0,3)&&d.l.every(s=>s&&this.ok(s.ch))){const n=this.S.length;this.S=d.l.map(s=>({nm:nickOk(s.nm)||'ゲスト',ch:s.ch,w:I(s.w,0,999)?s.w:0}));this.sm=d.me;this.bz=d.p?1:0;if(!n)this.room();else this.draw()}
  else if(d.t=='s'&&I(d.i,1,1e6)&&d.i>this.cur&&Array.isArray(d.p)&&d.p.length==4&&d.p.every(c=>this.ok(c))&&Array.isArray(d.nm)&&d.nm.length==4&&I(d.me,0,3)&&I(d.d,1,2147483647)&&I(d.wh,0,WHL.L.length)&&I(d.st,0,BR.ST.length-1))this.begin({w:Array.isArray(d.w)&&d.w.length==4&&d.w.every(n=>I(n,0,999))?d.w:null,st:d.st,i:d.i,p:d.p,nm:d.nm.map(n=>n==='CPU'?n:nickOk(n)||'ゲスト'),me:d.me,d:d.d,wh:d.wh});
  else if(d.t=='f'&&d.i===this.cur&&typeof d.k=='string'&&d.k.length%8==0&&d.k.length<=64&&/^[0-9a-v]*$/.test(d.k)&&I(d.f,0,1e7)){if(d.f!==this.nx)return;for(let j=0;j<d.k.length;j+=8)this.Q.push(d.k.slice(j,j+8));this.nx+=d.k.length/8;if(I(d.h,0,4294967295)&&I(d.hf,0,1e7))this.H[d.hf]=d.h;if(Array.isArray(d.z)&&d.z.length==5&&d.z.every((q,i)=>Array.isArray(q)&&q.length==(i<4?9:3)&&q.every(Number.isFinite))&&I(d.zf,0,1e7))this.Z[d.zf]=d.z}},
 // ---- the room
 room(){const u=NET.screen('乱闘の部屋','ROOM');this.u=u;document.querySelector('#cod').classList.add('brr');u.o.textContent=this.num;document.querySelector('#cod .foot').onclick=()=>{SND.play('back',.7);this.quit();NET.menu()};SND.play('ok',.9);this.draw()},
 draw(){const u=this.u;if(!u||scr!='cod'||!this.num||!u.k.isConnected)return;const me=this.host?0:this.sm;u.k.innerHTML='<div class="brm"></div>';const g=u.k.firstChild;for(let i=0;i<4;i++){const s=this.S[i],e=document.createElement('div');e.style.setProperty('--pc',BR.COL[i]);e.className=s?i==me?'me':'':'no';e.innerHTML=s?`<img src="${DATA.im['b'+s.ch]}" alt=""><b></b><small>${CH[s.ch].name}</small>`:'<b>CPU</b><small>あいてる席</small>';if(s){e.querySelector('b').textContent=s.nm;if(s.w)e.insertAdjacentHTML('beforeend',`<em>${s.w|0}勝</em>`)}g.append(e)}
  const bt=(t,f,c='')=>{const b=document.createElement('button');b.className='ok inv '+c;b.textContent=t;b.onclick=f;u.k.append(b)};if(this.host)bt('はじめる',()=>this.start(),'go');bt('友達を呼ぶ',()=>this.call(u));bt('キャラ変更',()=>select('br'));u.n.textContent=this.host?this.S.length>1?'そろったら「はじめる」。空いた席はCPUが入る':`友達も「乱闘」で ${this.num} を打つと入れる。ひとりでも始められる`:this.bz?'いま試合中。終わったら入れる':'部屋主が「はじめる」を押すのを待ってる'},
 async call(u){const l=location.href.split('#')[0]+'#b'+this.num;try{if(navigator.share&&touch){await navigator.share({title:'俺格',text:`乱闘しよ。番号は ${this.num}`,url:l});return}}catch(e){if(e&&e.name=='AbortError')return}try{await navigator.clipboard.writeText(l);toast('リンクをコピーした!',1)}catch(e){u.n.textContent=l}},
 // ---- a match
 start(){if(!this.host||this.play||this.wait||performance.now()-(this.sat||-1e9)<1500)return;this.sat=performance.now();const M=this.S.slice(0,4),p=M.map(s=>s.ch),nm=M.map(s=>s.nm),r=HERO.filter(c=>!p.includes(c)).sort(()=>Math.random()-.5);while(p.length<4){p.push(r.pop());nm.push('CPU')}this.M=M;const s={i:this.cur+1,p,nm,w:[0,1,2,3].map(i=>M[i]?M[i].w||0:0),d:1+(Math.random()*2147483000|0),wh:WHL.roll(),st:BR.roll()};M.forEach((m,i)=>{m.gone=0;m.q=[];m.v=0;m.rd=0;m.at=performance.now();if(m.c)this.tell(m.c,{t:'s',...s,me:i})});this.begin({...s,me:0})},
 begin(s){this.cur=s.i;this.w0=s.w;this.n0=s.nm;NET.key=null;BR.me=s.me;this.play=0;this.wait=1;Object.assign(this,{seed:s.d,F:0,nx:0,Q:[],H:{},Z:{},bit:0,ob:'',of:0,ib:'',now:[0,0,0,0],ac:[{},{},{},{}],hd:[0,0,0],st0:0,bad:0,nz:0,zs:null});SL.lock=0;SL.mode='br';BR.ld=0;BR.start({p:s.p,ctl:['p','p','p','p'],nm:s.nm,br:1,bn:1,need:9,nofin:true,quick:true,eq:true,mode:'br',lv:AI[1],alt:0,wh:s.wh,st:s.st})},
 armed(){GSEED=this.seed;G.f.forEach(f=>f.ctl='p');this.play=1;this.wait=0;this.at0=performance.now();if(!this.host)this.tell(this.cn,{t:'r',i:this.cur})},
 // one tick for everybody, or not yet
 step(){const n=performance.now();if(this.host){if(!this.F){const w=this.M.filter(m=>m.c&&!m.gone&&m.rd!==this.cur);if(w.length&&n-this.at0<this.W[1]){NET.note('みんなの準備を待ってる…');return false}w.forEach(m=>m.gone=1);NET.note('')}
   this.hd.push(NET.sample());const v=[this.hd.shift(),0,0,0];for(let i=1;i<4;i++){const m=this.M[i];if(m&&m.c&&!m.gone){const q=m.q;if(q.length){let a=q.shift();if(q.length>5)a|=q.shift();m.v=a}else if(n-m.at>900)m.v=0;if(n-m.at>1e4){m.gone=1;toast(`${m.nm} の電波が切れた。CPUがかわりに戦う`)}v[i]=m.v}else v[i]=this.bot(G.f[i])}
   const k=v.map(x=>B32[x>>5]+B32[x&31]).join('');if(!this.ob)this.of=this.F;this.ob+=k;
   // told that somebody sees another fight: everybody is put back on the same spot at the same tick
   if(this.bad&&!this.zs&&this.F>60){this.bad=0;this.zf=this.F+1;this.zs=this.spot()}
   this.put(v);if(this.ob.length>=16||this.zs){this.all({t:'f',i:this.cur,f:this.of,k:this.ob,...(this.hh?{h:this.hh[1],hf:this.hh[0]}:{}),...(this.zs?{z:this.zs,zf:this.zf}:{})});this.ob='';this.hh=null;if(this.zs){this.Z[this.zf]=this.zs;this.zs=null}}return true}
  // fell behind (a call, another app): run after them without drawing
  let c=0;while(this.Q.length>14&&c++<10&&G&&!G.over){this.put(this.dec(this.Q.shift()));this.snd();tick();this.after()}
  if(!G||!this.play)return false;if(!this.Q.length||!this.F&&this.Q.length<4){this.st0=this.st0||n;const w=n-this.st0;if(w>700)NET.note(this.F?'部屋主の電波を待ってる…':'みんなの準備を待ってる…');if(w>15e3)this.lost('部屋主がもどってこなかった');return false}if(this.st0){this.st0=0;NET.note('')}
  this.put(this.dec(this.Q.shift()));this.snd();return true},
 snd(){const b=NET.sample();this.ib+=B32[b>>5]+B32[b&31];if(this.ib.length>=4){this.tell(this.cn,{t:'i',i:this.cur,k:this.ib});this.ib=''}},
 dec:k=>[0,1,2,3].map(i=>B32.indexOf(k[i*2])*32+B32.indexOf(k[i*2+1])),
 put(v){for(let s=0;s<4;s++){const up=v[s]&~this.now[s];for(let i=0;i<9;i++)if(up>>i&1)this.ac[s][NB9[i]]=1;this.now[s]=v[s]}this.F++},
 // the machine's thumbs work on the keeper's phone only, and leave no other trace than what is pressed
 bot(f){if(!f||f.out||f.gone||!G||G.phase!='fight')return 0;const i=f.inp,o={...f.old};f.ctl='cpu';BR.ai(f);f.ctl='p';const v=enc9(f.inp);f.inp=i;f.old=o;return v},
 inp(f){const s=f.side,I=blank(),v=this.now[s];for(let i=0;i<9;i++)if(v>>i&1)I[NB9[i]]=1;for(const k in this.ac[s]){I[k]=1;f.old[k]=0}this.ac[s]={};f.inp=I},
 pace(){if(this.host||!this.F)return 1;const n=this.Q.length;return n>7?1.08:n>4?1.02:n<2?.96:1},
 // everybody back on the same spot, and nothing left of what each phone believed before: whatever a fighter has picked up since the start is dropped
 spot(){const z=G.f.map(f=>[f.x,Math.max(f.y,-900),f.hp,f.gauge,f.lives,f.kos||0,f.face,f.kdn||0,f.dead?Math.max(1,f.dd_||0):0].map(x=>Math.round(x)));z.push([G.time|0,G.t|0,G.mt|0]);return z},
 level(z,sd){GSEED=sd;this.ac=[{},{},{},{}];G.pj=[];G.later=[];G.stop=G.slow=G.zz=G.shk=0;G.cine=null;G.lcu=-999;G.time=cl(z[4][0],0,7200);if(G.phase=='fight')G.t=z[4][1];G.mt=z[4][2];
  for(let i=1;i<BR.P.length;i++){const p=BR.P[i],m=p[3],h=BR.S.P[i];if(m){const x=Math.round(m.a*Math.sin(G.mt*m.s));p[4]=p[0]=h[0]+x;p[1]=h[1]+x}}
 BR.out();
  G.f.forEach((f,i)=>{const[x,y,hp,g,l,k,fc,kd,d]=z[i];if(f.out)return;if(l<1){f.lives=0;if(!f.dead){f.hp=0;f.dead=1;f.dd_=60;f.rk=G.f.filter((o,j)=>z[j][4]>0).length+1}return}const w=f.wins,N=new F(f.ch,f.side,f.alt,f.ctl);N.reset();
   for(const n of Object.keys(f))if(!/^(nm|kos|rk|lives|out|fal|st_|inp|op|side|ch|alt|ctl|c|skn|max)$/.test(n)){if(!(n in N))delete f[n];else if(N[n]===null||typeof N[n]!='object')f[n]=N[n]}
   f.reset();WHL.dress(f);f.wins=w;f.dead=0;f.dd_=undefined;f.gone=0;Object.assign(f,{x:cl(x,-BR.W,BR.W),y:cl(y,-1200,3e3),hp:cl(hp,0,f.max),gauge:cl(g,0,100),lives:cl(l,0,9),kos:cl(k,0,99),kdn:kd?1:0,face:fc<0?-1:1,vx:0,vy:0,m:null,mv:null,tgt:null,held:0,hby:null,fz_:0,rp:0,rsp:0,tst:0,inv:20,ice:0,bnd:0,stun:0,combo:0,hg:0,lgn:0,old:blank(),inp:blank(),buf:{a:0,k:0,g:0,s:0,q:0,u:0}});if(d>0){f.dead=1;f.hp=0;f.dd_=cl(d,1,117);f.kw='f'}f.lag=f.hp;f.ox=f.x;f.oy=f.y;f.mvId=0;f.bs=f.bs_=BR.fl(f.x,f.y);f.set('air')})},
 after(){if(!G)return;const q=v=>Math.round(v*256)/256;for(const f of G.f)for(const k of['x','y','vx','vy','hp','gauge','gd'])f[k]=q(f[k]);for(const p of G.pj)for(const k of['x','y','vx','vy'])p[k]=q(p[k]);
  const z=this.Z[this.F];if(z){delete this.Z[this.F];this.nz++;this.level(z,this.seed+this.F)}
  if(this.F%30==0){let h=7;const m=v=>h=Math.imul(h^(v*256|0),16777619)>>>0;for(const f of G.f){for(const k of['x','y','vx','vy','hp','gauge','t','face','lives','inv'])m(+f[k]||0);for(const c of f.st+(f.mv||''))m(c.charCodeAt(0))}m(G.pj.length);m(GSEED);if(this.host)this.hh=[this.F,h];else this.mh={...this.mh,[this.F]:h}}
  if(!this.host&&this.mh)for(const k in this.mh)if(this.H[k]!==undefined){if(this.H[k]!==this.mh[k]&&this.F-(this.zt||-999)>240){this.zt=this.F;this.off=(this.off||0)+1;this.tell(this.cn,{t:'z',i:this.cur})}delete this.H[k];delete this.mh[k]}else if(this.F-k>900)delete this.mh[k]},
 // ---- afterwards
 // how often each of the friends has won since the room was opened
 tw(f){const n=G&&G.opt.bn&&this.w0&&this.n0[f.side]!=='CPU'?this.w0[f.side]+(f.side==G.kow?1:0):0;return n?`<i class="tw">${n}勝</i>`:''},
 after_(){this.play=0;if(this.host&&this.M&&G&&this.wc!==this.cur){this.wc=this.cur;const m=this.M[G.kow];if(m)m.w=(m.w||0)+1}NET.note('');if(this.host){this.news();menu('#res',[{t:'もう1回',f:()=>this.start()},{t:'部屋',f:()=>this.back()},{t:'タイトル',f:title}],{row:1})}else{menu('#res',[{t:'部屋にもどる',f:()=>this.back()},{t:'タイトル',f:title}],{row:1});NET.note('部屋主が「もう1回」を押すのを待ってる…')}},
 back(){NET.note('');G=null;BR.L=BR.E=null;this.room()},
 pmenu(){for(const k in TP)TP[k]=0;show('mnu');HD('#mnu','たたかいは続いてる!','ONLINE');SKIN.el(G.f[BR.me].ch);const b=()=>show(null);menu('#mnu',[{t:'つづける',f:b},{t:'操作を見る',f:()=>how(()=>this.play?this.pmenu():0)},{t:'乱闘をやめる',f:title}],{back:b});$('#side').innerHTML=''},
 lost(t){if(!this.on)return;
  // the fight goes on without the keeper: everybody still here finishes it on their own phone, the empty seats are played by the machine
  if(G&&G.br&&this.play&&!G.over&&(G.phase=='fight'||G.phase=='ko')){this.quit();G.opt.bn=0;if(LASTO)LASTO.bn=0;for(const f of G.f){f.ctl=f.side==BR.me?'p':'cpu';f.inp=blank();f.old=blank()}NET.note('');toast(t+'。CPUがかわりに戦う');return}
  title();toast(t)},
 quit(){const c=this.cn,S=this.S;Object.assign(this,{on:0,play:0,wait:0,host:0,num:'',S:[],cn:null,M:null,tok:null,u:null});GSEED=0;NET.key=null;NET.note('');LOBBY.hush();WEB.rm=null;setTimeout(()=>{for(const x of[c,...S.map(s=>s.c)])if(x)try{x.close()}catch(e){}},200)}};
