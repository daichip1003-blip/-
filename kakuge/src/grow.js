// ---------- growing: experience, levels, eggplants (the money of this game, never bought with real money), missions, the shop and the things for a fight.
// everything is counted and only ever goes up, each phone for itself, so two phones of one account simply add up. levels, and what missions pay, are worked out
// from those counts again every time: nothing can be paid twice or get lost on the way. so do not make the tables below pay less later
const LOCKS=[...'DJQLVXWZF'],GST=100,
 // what each costs goes by strength: how often they won when everybody met everybody, some 7000 fights of the machine against itself
 GPC={J:100,L:100,D:120,Q:120,Z:120,W:150,X:180,F:180,V:200},AFF=()=>{const e=GROW.eggs();return LOCKS.filter(c=>!GROW.open(c)&&GPC[c]<=e).length};
const GIT={atk:['力だんご','攻撃力 10%アップ','sword','R'],def:['かたせんべい','受けるダメージ 10%ダウン','shield','G'],gau:['気合いサイダー','必殺ゲージ半分からスタート','gauge','Y'],xp:['まなびノート','もらえる経験値 1.5倍','up','B']},GDU=[[1,8],[3,20]];
const GMO={t:'1戦だけ',s:'影ノ十番勝負',d:'今日の影',o:'友達とタイマン',r:'みんなで乱闘'};
// ---- missions. [count, words, the four goals]. # is the goal
const GA_=[5,20,50,100],GB_=[3,10,30,100],GC_=[1,5,20,50],GD_=[10,50,200,500];
const MGEN=[['pl','#回あそぶ',GA_],['wi','#回勝つ',GB_],['c5','5ヒット以上つなげた試合 #回',GB_],['c8','8ヒット以上つなげた試合 #回',GB_],['c12','12ヒット以上つなげた試合 #回',GC_],['gu','攻撃を#回ガード',GD_],['ju','ジャストガード #回',GB_],['pu','相手のスキに#回当てる',GB_],['th','投げを#回きめる',GB_],['sk','技を#回出す',GD_],['su','超必殺を#回出す',GA_],['hv','ため攻撃を#回出す',GA_],['fk','前＋攻撃を#回出す',GA_],['up','下＋攻撃を#回出す',GA_],['aj','空中攻撃を#回出す',GA_],['dm','合計#ダメージ',[3000,15000,50000,150000]],['fu','超必殺でとどめ #回',GC_],['fs','技でとどめ #回',GC_],['fn','ふつうの攻撃でとどめ #回',GC_],['cl','1発もくらわずに#回勝つ',GC_],['qk','40秒以内に#回勝つ',GC_],['cb','体力2割以下から#回勝つ',GC_],['hf','体力を半分以上残して#回勝つ',GB_],['hc','命中率60%以上で#回勝つ',GC_],['ng','ガードなしで#回勝つ',GC_],['ns','超必殺なしで#回勝つ',GC_],['nk','技なしで#回勝つ',GC_],['wk','ちがうキャラ#人で勝つ',[2,5,10,15]],['w3','3連勝を#回',GC_],['bs','最初からいるキャラで#回勝つ',GB_]];
// what each kind of fight has of its own takes the place of what does not fit there
const MOWN={t:[['l0','「よわい」に#回勝つ',GB_],['l1','「ふつう」に#回勝つ',GB_],['l2','「つよい」に#回勝つ',GC_]],
 s:[['b5','中ボスを#回たおす',GC_],['b0','ラスボスを#回たおす',[1,3,10,30]],['el','強敵を#回たおす',GB_],['md','しかけのある場所で#回勝つ',GB_]],
 d:[['dy','ちがう日に#日勝つ',[1,10,30,100]],['m3','銅メダル以上を#回',GC_],['m2','銀メダル以上を#回',GC_],['m1','金メダルを#回',[1,3,10,30]]],
 o:[['op','ちがう相手#人と対戦',[1,3,5,10]],['fc','フルラウンドまで#回戦う',GC_]],
 r:[['ko','#人たおす',GB_],['t2','2位以内に#回入る',GB_],['nf','一度も落ちずに#回勝つ',GC_],['k3','1試合で3人たおす #回',GC_],['r1','だれも落とせなくても#回最後まであそぶ',GC_]]},
 MNOT={t:['fn','ns','nk'],s:['wk','bs','cb','nk'],d:['pl','w3','bs','nk'],o:['cl','nk'],r:['fu','fs','fn','qk','hc']};
const MIS=Object.fromEntries(Object.keys(GMO).map(m=>[m,[...MOWN[m],...MGEN.filter(g=>!MNOT[m].includes(g[0]))].slice(0,30)])),MPAY=[2,5,10,20];
// four a day out of these, the same four for everybody. nobody has to have a friend at hand for them
const MDAY=[['pl','3回あそぶ',3],['wi','2回勝つ',2],['wi','4回勝つ',4],['d.pl','今日の影と戦う',1],['d.pl','今日の影に3回挑戦',3],['d.m3','今日の影で銅メダル以上',1],['s.pl','影ノ十番勝負で3回戦う',3],['s.wi','影ノ十番勝負で4回勝つ',4],['s.b5','中ボスをたおす',1],['t.wi','1戦だけで2回勝つ',2],['t.pl','1戦だけを3回',3],['c5','5ヒット以上つなげた試合 2回',2],['c8','8ヒット以上つなげた試合 1回',1],['gu','攻撃を15回ガード',15],['ju','ジャストガード 2回',2],['pu','相手のスキに3回当てる',3],['th','投げを3回きめる',3],['sk','技を20回出す',20],['su','超必殺を3回出す',3],['hv','ため攻撃を5回出す',5],['fk','前＋攻撃を8回出す',8],['up','下＋攻撃を6回出す',6],['aj','空中攻撃を8回出す',8],['dm','合計3000ダメージ',3000],['fu','超必殺でとどめ',1],['fs','技でとどめ',1],['hf','体力を半分以上残して勝つ',1],['hc','命中率60%以上で勝つ',1],['bs','最初からいるキャラで2回勝つ',2],['qk','40秒以内に勝つ',1]];
const egg=n=>`<s class="eg"></s>${n.toLocaleString()}`;
const GROW={
 // ---- the counts
 ct(){return store.d.ct||(store.d.ct={})},
 n(k){let s=0;for(const o of Object.values(store.d.ct||{}))s+=o[k]||0;return s},
 add(k,v=1){if(!(v>0))return;const c=this.ct(),d=this.dv=this.dv||ONR.dev(),o=c[d]=c[d]||{};o[k]=(o[k]||0)+Math.round(v)},
 need:l=>80+25*(l-1),
 lv(x=this.n('xp')){let l=1;while(l<999&&x>=this.need(l))x-=this.need(l++);return{l,x,m:this.need(l)}},
 // reaching level l pays this much
 pay:l=>l<2?0:l%5?20:50,
 tier(m,q){const v=this.val(m,q[0]);let t=0;while(t<4&&v>=q[2][t])t++;return[t,v]},
 val(m,k){if(k=='wk')return HERO.filter(c=>this.n(m+'.w'+c)).length;if(k=='op')return Object.keys(ONR.sum().v).length;return this.n(m+'.'+k)},
 mis(){const b=this.bx().m;let e=0;for(const m in MIS)for(const q of MIS[m])for(let t=Math.min(b[m+'.'+q[0]]|0,this.tier(m,q)[0]);t-->0;)e+=MPAY[t];return e},
 // what has been taken out of the present box: levels up to l, steps of missions. whoever comes from before the box has had it all already
 bx(){return store.d.bx||(store.d.bx=this.had(store.d.ct))},
 had(ct){const k=store.d.ct;store.d.ct=ct||{};const m={};for(const[a,t]of this.snap())m[a]=t;const l=this.lv().l;store.d.ct=k;return{l,m}},
 eggs(){let e=GST+this.n('eg')-this.n('es')+this.mis();for(const k of'dbop')e+=Math.min(this.n('g'+k),this.n('h'+k));for(let l=Math.min(this.bx().l,this.lv().l);l>1;l--)e+=this.pay(l);return Math.max(0,e)},
 open(c){return!LOCKS.includes(c)||this.n('u'+c)>0},
 all(){return this.eggs()+GIFT.list().reduce((a,g)=>a+g[2],0)},
 have(k){return Math.max(0,this.n('b'+k)+Math.min(this.n('c'+k),this.n('r'+k))-this.n('v'+k))},
 spend(v,k){if(this.eggs()<v)return 0;this.add('es',v);this.add(k);store.save();ACC.sync(1);return 1},
 // ---- the day
 day(){const n=DAY.n();let q=store.d.dq;if(!q||q.d!=n)q=store.d.dq={d:n,n:{},c:0};return q},
 today(){let s=DAY.n()*7919+13;const r=()=>(s=s*16807%2147483647)/2147483647,l=[],k=new Set();for(let i=0;i<9;i++)r();while(l.length<4){const i=r()*MDAY.length|0,q=MDAY[i];if(l.includes(i)||k.has(q[0]))continue;k.add(q[0]);l.push(i)}return l.map(i=>MDAY[i])},
 up(m,k,v=1){if(!(v>0))return;const d=this.day().n;this.add(m+'.'+k,v);d[k]=(d[k]||0)+Math.round(v);d[m+'.'+k]=(d[m+'.'+k]||0)+Math.round(v)},
 // ---- a fight is over. S: what happened in it
 done(m,S){const T=TRK.take();if(!T||S.sec<8||!(S.dealt>0||T.act))return null;const L0=this.lv(),e0=this.all(),t0=this.snap(),W=S.win?1:0,U=(k,v)=>this.up(m,k,v),d=store.d;
  U('pl');U('wi',W);for(const c of[5,8,12])if(S.max>=c)U('c'+c);U('gu',S.guard);U('ju',S.just);U('pu',S.pun);U('th',T.th);U('sk',T.sk);U('su',T.su);U('hv',T.hv);U('fk',T.fk);U('up',T.up);U('aj',T.aj);U('dm',Math.min(S.dealt,2e4));
  const hr=T.act>5?T.hit/T.act:0;if(W){if(T.fin)U('f'+T.fin);if(S.clean)U('cl');if(S.sec<=40)U('qk');if(S.hp<=.2)U('cb');if(S.hp>=.5)U('hf');if(hr>=.6)U('hc');if(!S.guard)U('ng');if(!T.su)U('ns');if(!T.sk)U('nk');if(HERO.includes(S.ch)){this.add(m+'.w'+S.ch);if(!LOCKS.includes(S.ch))U('bs')}}
  {const w=d.wr=d.wr||{};w[m]=W?(w[m]|0)+1:0;if(w[m]&&w[m]%3==0)U('w3')}for(const k of S.own||[])U(...[].concat(k));
  // how well it was fought decides as much as who won
  const base={t:24,s:14,d:26,o:36,r:32}[m],P=[['対戦',base],['勝ち',W?Math.round(base*.7):0],['コンボ',Math.min(15,S.max)],['命中率',Math.round(hr*10)],['ガード',Math.min(8,S.guard)+Math.min(9,S.just*3)],['反撃・投げ',Math.min(8,(S.pun+T.th)*2)],['無傷',W&&S.clean?12:0]];
  let x=P.reduce((a,p)=>a+p[1],0);if(T.xp){P.push(['まなびノート',Math.round(x*.5)]);x=Math.round(x*1.5)}this.add('xp',x);let eg=0;
  // a win against a friend pays, ten times a day at the most: two friends letting each other win is no gold mine
  if(m=='o'||m=='r'&&S.net){const q=this.day().n;if(W&&(q.ow|0)<10){q.ow=(q.ow|0)+1;this.add('go',5);eg=5}}
  const dn=this.daily(),news=[];for(const[k,q]of this.snap())if(q>(t0.get(k)||0))news.push([k,q]);
  store.save();const L1=this.lv();return this.last={m,x,P,L0,L1,win:W,got:this.all()-e0,eg,dn,news}},
 snap(){const r=new Map();for(const m in MIS)for(const q of MIS[m]){const t=this.tier(m,q)[0];if(t)r.set(m+'.'+q[0],t)}return r},
 daily(){const q=this.day(),l=this.today(),o=[];l.forEach((m,i)=>{if(!(q.c>>i&1)&&(q.n[m[0]]||0)>=m[2]){q.c|=1<<i;this.add('gd',5);this.add('xp',20);o.push(m[1])}});if((q.c&15)==15&&!(q.c&16)){q.c|=16;this.add('gb',20);o.push('ぜんぶ達成!')}return o},
 // ---- the strip under a result
 strip(R,run){if(!R||scr!='res')return;$('#gx')?.remove();const e=document.createElement('div');e.id='gx';const up=R.L1.l-R.L0.l,a=R.L0.x/R.L0.m,b=up?1:R.L1.x/R.L1.m;e.innerHTML=`<b>Lv.<i>${R.L0.l}</i></b><span><u style="transform:scaleX(${a})"></u></span><em>＋${R.x}<small>経験値</small></em>${R.got?`<strong>${egg(R.got)}</strong>`:''}`;$('#res').append(e);const u=e.querySelector('u'),g=G;
  setTimeout(()=>{if(!e.isConnected)return;u.style.transform=`scaleX(${b})`;if(up)setTimeout(()=>{if(!e.isConnected)return;e.classList.add('lu');e.querySelector('i').textContent=R.L1.l;u.style.transition='none';u.style.transform='scaleX(0)';void u.offsetWidth;u.style.transition='';u.style.transform=`scaleX(${R.L1.x/R.L1.m})`;SND.play('gold',.8,1.25)},800)},500);
  if(up)toast(`レベル <b>${R.L1.l}</b> にアップ!`,0,'res');for(const t of R.dn.slice(0,3))toast(`今日のミッション <b>${t}</b>`,0,'res');for(const[k,q]of R.news.slice(0,2)){const m=k[0],w=MIS[m].find(z=>z[0]==k.slice(2));toast(`ミッション達成　<b>${this.word(w,q-1)}</b>　${egg(MPAY[q-1])}`,0,'res')}},
 word:(q,t)=>q[1].replace('#',q[2][Math.min(3,t)].toLocaleString()),
 // ---- things for a fight
 ok(){return!twoP&&!NET.on&&!BN.on&&!ONI&&!GH.w&&!DAY.on},
 left(k){return(store.d.ia||{})[k]|0},
 stock(){return Object.keys(GIT).some(k=>this.left(k)||GDU.some(g=>this.have(k+g[0])))},
 use(b){const f=G&&G.f[0];if(!f||!this.ok()||G.opt.free||G.gi_)return;G.gi_=1;const a=store.d.ia||{},T=TRK.of();for(const k in GIT)if(a[k]>0){a[k]--;if(k=='atk')f.dm=(f.dm||1)*1.1;if(k=='def')G.f[1].dm=(G.f[1].dm||1)*.9;if(k=='gau')f.gauge=Math.max(f.gauge,50);if(k=='xp')T.xp=1}store.save()},
 // after the fighter is chosen: take something along? only for those who have something
 ask(go){show('mnu');SKIN.el(SL.cur);HD('#mnu','アイテムを使う？','ITEM');const pickd=new Set(),me=()=>{const L=[];for(const k in GIT){const n=this.left(k);if(n)continue;for(const[g]of GDU){const h=this.have(k+g);if(h)L.push([k,g,h])}}
   menu('#mnu',[{t:'たたかう',s:()=>pickd.size?`${pickd.size}つ使う`:'使わずに行く',f:()=>{for(const w of pickd){const[k,g]=w.split('.');this.add('v'+k+g);(store.d.ia=store.d.ia||{})[k]=+g}store.save();M=null;go()}},...L.map(([k,g,h])=>({t:`<span class="itn">${GIT[k][0]}<s class="du">${g}戦</s></span>`,s:()=>pickd.has(k+'.'+g)?'使う':`もってる ${h}`,f:()=>{const w=k+'.'+g;if(pickd.has(w))pickd.delete(w);else{for(const z of pickd)if(z.startsWith(k+'.'))pickd.delete(z);pickd.add(w)}}})),{t:'もどる',f:()=>select(SL.mode)}],{back:()=>select(SL.mode)});
   $('#side').innerHTML=`<div class="sec">効果<em>EFFECT</em></div><ul>${Object.keys(GIT).map(k=>`<li>${GIT[k][0]}<b>${GIT[k][1]}${this.left(k)?`　あと${this.left(k)}戦`:''}</b></li>`).join('')}</ul>`};me()},
 // ---- the merging of two copies of one account
 mct(a,b){const r={};for(const o of[a||{},b||{}])for(const d in o){const t=r[d]=r[d]||{};for(const k in o[d])t[k]=Math.max(t[k]||0,o[d][k])}return r},
 gct(o){const r={};if(o&&typeof o=='object')for(const d of Object.keys(o).slice(0,12))if(/^[0-9a-z]{6}$/.test(d)&&o[d]&&typeof o[d]=='object'){r[d]={};for(const k of Object.keys(o[d]).slice(0,700))if(/^[a-zA-Z0-9.]{1,8}$/.test(k)&&Number.isInteger(o[d][k])&&o[d][k]>=0&&o[d][k]<1e9)r[d][k]=o[d][k]}return r},
 gdq(q){if(!q||!Number.isInteger(q.d)||!Number.isInteger(q.c))return;const n={};for(const k of Object.keys(q.n||{}).slice(0,200))if(/^[a-z0-9.]{1,6}$/.test(k)&&Number.isInteger(q.n[k])&&q.n[k]>=0)n[k]=q.n[k];return{d:q.d,c:q.c&31,n}},
 mdq(a,b){if(!a||!b)return a||b;if(a.d!=b.d)return a.d>b.d?a:b;const n={...a.n};for(const k in b.n)n[k]=Math.max(n[k]||0,b.n[k]);return{d:a.d,c:a.c|b.c,n}}};
// ---------- what my own fighter does, written down beside the fight. it only looks: nothing in here may change a fight
const TRK={g:null,T:null,on:()=>G&&G.mode!='sim'&&!twoP&&!WT.on&&!(G.opt&&(G.opt.free||G.opt.tr)),
 of(){if(this.g!==G){this.g=G;this.T={act:0,hit:0,th:0,sk:0,su:0,hv:0,fk:0,up:0,aj:0,fall:0,id:-1,fin:'',xp:0}}return this.T},
 me:f=>f.side==meI(),
 take(){const T=G&&this.g===G?this.of():null;if(!T||T.took)return null;T.took=1;return T},
 kind:a=>a.st=='throw'?'t':/^su/.test(a.mv||'')||a.st=='rush'?'u':/^s\d/.test(a.mv||'')?'s':'n'};
F.prototype.start=(old=>function(m,x){old.call(this,m,x);if(TRK.on()&&TRK.me(this)){const T=TRK.of();if(/^s\d$/.test(m))T.sk++;else if(/^su2?$/.test(m))T.su++;else if(T[m]!==undefined&&/^(hv|fk|up)$/.test(m))T[m]++;else if(/^aj/.test(m))T.aj++;if(this.m&&this.m.h&&!/^su/.test(m))T.act++}})(F.prototype.start);
F.prototype.set=(old=>function(s){old.call(this,s);if(s=='throw'&&TRK.on()&&TRK.me(this))TRK.of().th++})(F.prototype.set);
hurt=(old=>(a,...z)=>{const r=old(a,...z);if(r=='hit'&&TRK.on()&&TRK.me(a)){const T=TRK.of(),o=z[4];if((!o||o.px==null)&&T.id!=a.mvId){T.id=a.mvId;if(!/^su/.test(a.mv||''))T.hit++}}return r})(hurt);
ko=(old=>(a,...z)=>{if(TRK.on()&&TRK.me(a)&&!G.br)TRK.of().fin=TRK.kind(a);return old(a,...z)})(ko);
BR.fall=(old=>function(f){if(TRK.on()&&TRK.me(f))TRK.of().fall++;return old.call(this,f)})(BR.fall);
// ---- where fights end
{const sum=(a,b,win)=>({win,ch:a.ch,max:a.st_.max,guard:a.st_.guard,just:a.st_.just,pun:a.st_.pun||0,dealt:a.st_.dealt,clean:b?!b.st_.dealt:false,hp:Math.max(0,a.hp)/a.max,sec:(G.ft||G.tick)/60});
 showResult=(old=>()=>{const nt=NET.on,g=G,f=g&&!twoP&&!g.opt.free&&g.f[nt?NET.me:0],S=f&&sum(f,f.op,g.kow==f.side),lv=store.d.lv,R=S&&GROW.done(nt?'o':'t',{...S,own:nt?[...(g.round>2?['fc']:[])]:S.win&&!ONI&&!GH.w&&g.opt.mode=='cpu'&&!g.opt.shin&&!g.opt.me?['l'+lv]:[]});old();GROW.strip(R)})(showResult);
 const acc={r:null};
 RUN.start=(old=>function(...a){if(!DAY.on)acc.r=null;return old.apply(this,a)})(RUN.start);
 RUN.won=(old=>function(ok){const s=this.s,g=G;if(s&&g&&!g.bonus&&!g.gw_){g.gw_=1;const[a,b]=g.f,S=sum(a,b,!!ok),own=[];if(!s.day&&ok){if(b.c.boss)own.push(b.ch=='f'?'b0':'b5');if(s.next.type=='e')own.push('el');if(s.next.mod)own.push('md')}if(s.day&&ok&&store.d.dwd!=s.day){store.d.dwd=s.day;own.push('dy')}
   const R=GROW.done(s.day?'d':'s',{...S,own});if(R){const q=acc.r;acc.r=s.day||!q?R:{...R,L0:q.L0,x:q.x+R.x,got:q.got+R.got,dn:[...q.dn,...R.dn],news:[...q.news.filter(z=>!R.news.some(y=>y[0]==z[0])),...R.news]}}}return old.call(this,ok)})(RUN.won);
 RUN.over=(old=>function(){old.call(this);GROW.strip(acc.r);acc.r=null})(RUN.over);
 DAY.over=(old=>function(ok,L,p){const i=DMED.findIndex(m=>p>=m[0]);if(i>=0)for(let k=i;k<3;k++)GROW.up('d','m'+(k+1));GROW.daily();store.save();old.call(this,ok,L,p);GROW.strip(acc.r);acc.r=null})(DAY.over);
 BR.res=(old=>function(){const g=G,f=g&&g.br&&!g.opt.tr&&!WT.on&&g.f[this.me],T=f&&TRK.of(),win=f&&g.kow==f.side,R=f&&GROW.done('r',{...sum(f,null,win),net:!!BN.on,own:[['ko',f.kos||0],...(win&&!T.fall?['nf']:[]),...((f.rk||9)<3?['t2']:[]),...((f.kos||0)>2?['k3']:[]),...(f.kos?[]:['r1'])]});old.call(this);GROW.strip(R)})(BR.res)}
// ---- the things begin to work as the fight begins
launch=(old=>(...a)=>{old(...a);if(G&&!G.opt.run)GROW.use()})(launch);
RUN.go=(old=>function(...a){const g=G,r=old.apply(this,a),t0=performance.now(),t=()=>{if(G&&G!==g&&G.opt.run&&!G.bonus)GROW.use();else if(this.s&&performance.now()-t0<3e4&&scr!='ttl')setTimeout(t,60)};t();return r})(RUN.go);
versus=(old=>()=>{if(scr=='sel'&&SL.mode=='cpu'&&GROW.ok()&&GROW.stock())return GROW.ask(old);return old()})(versus);
RUN.start=(old=>function(c,a){if(scr=='sel'&&GROW.ok()&&GROW.stock())return GROW.ask(()=>old.call(this,c,a));return old.call(this,c,a)})(RUN.start);
// ---------- fighters that have to be opened first. in training everybody may be tried
const FREE_=()=>SL.mode=='free'||SL.mode=='br'&&BR.tr_&&!BN.on;
select=(old=>m=>{old(m);document.querySelectorAll('#slots .slot').forEach(b=>b.classList.toggle('lk',!GROW.open(b.dataset.c)));if(!FREE_()&&!GROW.open(SL.cur)){SL.cur='k';pSel();SLS.see(1)}})(select);
pSel=(old=>()=>{old();const b=$('#go'),l=!GROW.open(SL.cur);b.classList.toggle('lk',l&&!FREE_());if(!SL.wait)b.innerHTML=l&&!FREE_()?egg(GPC[SL.cur]):'決定';if(l)$('#inf .tp').insertAdjacentHTML('afterend',`<div class="lkn">${FREE_()?'お試し中。練習ではだれでも使える':'まだ使えない。練習なら試せる'}</div>`)})(pSel);
choose=(old=>()=>{const c=SL.cur;if(GROW.open(c)||FREE_()||SL.lock||SL.wait)return old();if(SL.mode=='net'||BN.on){SND.play('back',.9);const n=$('#inf .lkn');if(n){n.textContent='タイトルの「ショップ」で解放できる';n.classList.remove('sh');void n.offsetWidth;n.classList.add('sh')}return}const S=SL;SHOP.buy(c,ok=>{select(S.mode);SL.cur=ok?c:GROW.open(store.d.lc)?store.d.lc||'k':'k';pSel();SLS.see(1)})})(choose);
NET.lock=(old=>function(c){return old.call(this,GROW.open(c)?c:this.opk=='k'?'m':'k')})(NET.lock);
BN.last=(old=>()=>{const c=old();return GROW.open(c)?c:'k'})(BN.last);
// ---------- the shop
const SHOP={v:0,
 buy(c,then){const o=INFO[c],e=GROW.eggs(),ok=e>=GPC[c];show('mnu');SKIN.el(c);HD('#mnu',CH[c].name+'を解放する？','UNLOCK');menu('#mnu',[...(ok?[{t:'解放する',s:egg(GPC[c]),f:()=>{if(!GROW.spend(GPC[c],'u'+c))return;SND.play('gold',1,1.1);buzz(60);show('mnu');HD('#mnu',CH[c].name+'が仲間になった!','NEW FIGHTER');menu('#mnu',[{t:'OK',f:()=>then(1)}],{back:()=>then(1)});this.art(c,1)}}]:[...(GROW.all()>e?[{t:'プレゼントを受け取る',s:egg(GROW.all()-e)+' 届いてる',f:()=>GIFT.open(()=>this.buy(c,then))}]:[]),{t:'ミッションを見る',s:'エッグプラントをためる',f:()=>MYP.open(1)}]),{t:'もどる',f:()=>then(0)}],{back:()=>then(0)});this.art(c,0,ok?`いま ${egg(e)}`:`いま ${egg(e)}　あと ${egg(GPC[c]-e)}`)},
 art(c,nw,t){$('#side').innerHTML=`<div class="shx ${nw?'nw':''}" style="--sc:${el(c)[2]};--sd:${el(c)[3]}"><div class="im"><img src="${pic('A_'+c)}" alt=""></div><h3>${CH[c].name}</h3><p>${nw?`「${CH[c].line}」`:INFO[c].d}</p>${t?`<h4>${t}</h4>`:''}</div>`},
 menu(v=0,back=title){this.v=v;G=null;SND.music('menu');show('mnu');document.body.classList.add('hub');SKIN.el('p');HD('#mnu','ショップ','SHOP');const again=()=>this.menu(this.v,back),dr=()=>{$('#hub').innerHTML=this.html();LGL.go(0,1)};
  this.tap=e=>{const b=e.closest('[data-c],[data-i]');if(!b)return;SND.play('ok',.8);if(b.dataset.c){const c=b.dataset.c;if(GROW.open(c))return toast(CH[c].name+'は、もう使える');return this.buy(c,again)}const[k,g]=b.dataset.i.split('.'),p=GDU.find(q=>q[0]==g)[1];if(!GROW.spend(p,'c'+k+g))return void(SND.play('back',.9),toast(`エッグプラントが、あと${p-GROW.eggs()}たりない`));SND.play('gold',.6,1.4);const y=LGL.at();dr();LGL.go(y,1);toast(`<b>${GIT[k][0]}</b>（${g}戦）を買った。プレゼントに届いた`)};
  dr();menu('#mnu',[{t:'キャラ',s:()=>`${LOCKS.filter(c=>GROW.open(c)).length} / ${LOCKS.length}人`,f:()=>{this.v=0;dr()}},{t:'アイテム',s:'たたかう前に使える',f:()=>{this.v=1;dr()}},{t:'プレゼント',s:()=>{const n=GIFT.list().length;return n?n+'件 届いてる':'買ったものはここに届く'},f:()=>GIFT.open(()=>this.menu(this.v,back))},{t:'マイページ',s:'レベル・ミッション・フレンド',f:()=>MYP.open(0)},{t:'もどる',f:back}],{i:v,back})},
 html(){return`<div class="shp"><div class="wal">${egg(GROW.eggs())}<small>エッグプラント</small></div><div class="scw"><div class="gr">${this.v?Object.keys(GIT).flatMap(k=>GDU.map(([g,p])=>`<button data-i="${k}.${g}">${icn(GIT[k][2],GIT[k][3])}<b>${GIT[k][0]}<s class="du">${g}戦</s></b><p>${GIT[k][1]}</p><u>${egg(p)}</u>${GROW.have(k+g)?`<em>もってる ${GROW.have(k+g)}</em>`:''}</button>`)).join('')+'<p class="nt">使えるのは「1戦だけ」と「影ノ十番勝負」。今日の影と友達との対戦では、だれも使えない</p>':[...LOCKS].sort((a,b)=>GPC[a]-GPC[b]).map(c=>`<button data-c="${c}" class="ch ${GROW.open(c)?'ow':''}" style="--sc:${el(c)[2]};--sd:${el(c)[3]}"><div class="fc">${faceImg(c,0,190,190,.9)}</div><b>${CH[c].name}</b><u>${GROW.open(c)?'使える':egg(GPC[c])}</u></button>`).join('')}</div></div></div>`}};
RECK.push('bx','pfc','ct','dq','bio','pz','dwd');
ACC.good=(old=>function(o){const r=old.call(this,o);if(!o)return r;if(o.ct)r.ct=GROW.gct(o.ct);const B=o.bx;if(B&&Number.isInteger(B.l)&&B.l>0&&B.l<1000&&B.m&&typeof B.m=='object'){r.bx={l:B.l,m:{}};for(const k of Object.keys(B.m).slice(0,200))if(/^[a-z]\.[a-zA-Z0-9]{1,6}$/.test(k)&&Number.isInteger(B.m[k])&&B.m[k]>0&&B.m[k]<5)r.bx.m[k]=B.m[k]}if(HERO.includes(o.pfc))r.pfc=o.pfc;const q=GROW.gdq(o.dq);if(q)r.dq=q;if(o.bio)r.bio=bioOk(o.bio);for(const k of['pz','dwd'])if(Number.isInteger(o[k])&&o[k]>=0&&o[k]<1e6)r[k]=o[k];return r})(ACC.good);
ACC.merge=(old=>function(a,b){const r=old.call(this,a,b);r.ct=GROW.mct(a.ct,b.ct);{const x=a.bx||GROW.had(a.ct),y=b.bx||GROW.had(b.ct),m={...x.m};for(const k in y.m)m[k]=Math.max(m[k]||0,y.m[k]);r.bx={l:Math.max(x.l,y.l),m}}const q=GROW.mdq(a.dq,b.dq);if(q)r.dq=q;for(const k of['pz','dwd'])if(a[k]||b[k])r[k]=Math.max(a[k]||0,b[k]||0);return r})(ACC.merge);
