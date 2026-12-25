// ---------- 今日の影: one shadow a day, the same one for everybody, one fight, as often as you like. at midnight the board is empty again.
// its board is the ranking next door with another label, so it needs nothing new from the network
let DTAG='orekaku-day-1';
const DGIFT=['bolt','heal','multi','boom','jmp','echo','met','big','nasu','combo','spd','last','burn','crit'],DMOD=[null,'dark','low','ice','big','rain',null,'mate','heal'];
// three fixed marks beside the places: something to reach that does not depend on how good the others are
const DMED=[[7500,'金'],[5500,'銀'],[3000,'銅']],dmed=p=>{const i=DMED.findIndex(m=>p>=m[0]),k=i<0?3:i,n=DMED[k-1];return{m:k<3?DMED[k][1]:'',n:n?`${n[1]}メダルまで あと${(n[0]-p).toLocaleString()}点`:''}};
const DAY=Object.assign(Object.create(RANK),{l:null,st:'',at:0,bz:0,again:0,up:0,fn:null,ck:'kakuge_dy',on:0,
 // days are counted in Japan, wherever the phone is
 n:()=>Math.floor((Date.now()+9*36e5)/864e5),left:()=>{const m=1440-Math.floor(((Date.now()+9*36e5)%864e5)/6e4);return m>90?`あと${Math.round(m/60)}時間`:`あと${m}分`},
 of(n=this.n()){const k=DEEP[n*7%DEEP.length],big='gYT'.includes(k)||CH[k].twin;let mod=DMOD[n*4%DMOD.length+0];if(big&&(mod=='big'||mod=='mate'||mod=='heal'))mod='dark';return{n,k,mod,gift:DGIFT[n*5%DGIFT.length]}},
 lb(){const p=this.rk()?this.pos():0;return(p?p+'位　':'')+this.left()},
 // my note from another phone of the same account was better: it counts here too
 mine(r){if(r.i==this.n()%1000){store.d.dy={d:this.n(),p:r.p,c:r.c};store.save()}},
 tag:()=>DTAG,me(){const p=RANK.me();this.k=RANK.k;return p},
 rk(){const q=store.d.dy,n=this.n();return q&&q.d==n&&HERO.includes(q.c)?{p:q.p,c:q.c,i:n%1000}:null},
 clean(l){const i=this.n()%1000;return RANK.clean(l).filter(r=>r.i==i)},
 cache(){if(!this.l)try{this.l=JSON.parse(localStorage.getItem(this.ck)||'[]')}catch(e){this.l=[]}return this.l=this.clean(this.l)},
 row(r,i){return`<li ${r.g?`data-g="${r.k}" `:''}class="${r.me?'me':''} n${i}" style="--sc:${el(r.c)[2]};--sd:${el(r.c)[3]}"><b>${i}</b><div class="fc">${faceImg(r.c,0,130,108,.78)}</div><span>${r.n}</span><em>${CH[r.c].name}</em>${r.g?'<u class="gh">影と戦う</u>':''}<i>${r.p.toLocaleString()}</i></li>`},
 rule(d=this.of()){return[d.mod?MODS[d.mod][0]:'ふつうの場所',`力「${CB[d.gift][1]}」つき`]},
 html(){const l=this.board(),p=l.findIndex(r=>r.me)+1,s=this.st,d=this.of(),r=this.rule(d),cut=[...l.slice(0,50).map((r,i)=>[r,i+1]),...(p>50?[0,...l.slice(Math.max(50,p-2),p+1).map((r,i)=>[r,Math.max(51,p-1)+i])]:[])];
  return`<div class="rk dy"><div class="fo"><img src="${ICON[d.k]}" alt=""><div><small>TODAY　${this.left()}</small><h3>${CH[d.k].name}</h3><p>${d.mod?MODS[d.mod].join('：'):'しかけなし。真っ向勝負'}</p><p>もらえる力「${CB[d.gift][1]}」　${CB[d.gift][5]}</p><p class="pr">点のコツ：1回のコンボで大きくへらす・早く・無傷で</p></div></div><h4>今日の順位${p?`<u>${p}<s>位</s></u>`:''}</h4><div class="scw"><ol>${cut.map(q=>q?this.row(...q):'<li class="gap">・・・</li>').join('')||`<li class="gap">${s=='go'?'よみこみ中…':s=='no'?'つながらなかった。電波がもどったら順位が出る':'まだ誰もいない。1位になるなら今'}</li>`}</ol></div></div>`},
 menu(){GH.w=null;this.on=1;RUN.s=null;twoP=false;G=null;uiT=[];SEED=0;SND.music('menu');show('mnu');document.body.classList.add('hub');SKIN.el('f');HD('#mnu','今日の影','DAILY SHADOW');const q=this.rk(),dr=()=>{if(scr=='mnu'&&this.on&&document.body.classList.contains('hub')){$('#hub').innerHTML=this.html();LGL.keep()}},go=()=>select('run');this.fn=dr;this.sync();dr();LGL.go(0,1);
  menu('#mnu',[{t:q?'もう1回':'挑戦する',s:q?`今日のベスト　${q.p.toLocaleString()}点　${dmed(q.p).n||'金メダル!'}`:'1戦だけ。みんな同じ影で、点を競う',f:()=>store.d.nick?go():RANK.ask(go,()=>this.menu())},...(q?[{t:'友達に見せる',s:'今日の点を送る',f:()=>this.tell(q)}]:[]),{t:'もどる',f:title}],{back:title})},
 tell(q){const d=new Date(Date.now()+324e5),m=dmed(q.p).m;SHARE(`俺格　今日の影 ${d.getUTCMonth()+1}/${d.getUTCDate()}\n${CH[this.of().k].name}と戦って ${q.p.toLocaleString()}点${m?{金:'🥇',銀:'🥈',銅:'🥉'}[m]:''}\n${CH[q.c].name}で出した。ぬける？`)},
 start(ch,alt){const d=this.of();SEED=0;RUN.s={day:d.n,ch,alt,i:5,ab:{[d.gift]:1},duo:[],hp:null,g:50,pt:0,t:0,mx:0,log:[],kl:0,coin:0,rr:0,bo:{},sn:[],nr:1,next:{k:d.k,type:'n',mod:d.mod}};RUN.go();if(G)this.dress()},
 dress(){if(G&&RUN.s&&RUN.s.day){G.bud=0;const c=G.f[1].c;UI.name2('今日の影',c.name+(G.mod?`　${MODS[G.mod][0]}`:''))}},
 // where the points came from is written out, so the next try has something to aim at
 fin(ok){const s=RUN.s,[a,b]=G.f,sec=(G.ft||0)/60,sb=Math.min(7,Math.max(1,a.sbest||0)+!b.st_.dealt),L=[['攻撃',s.pt]];s.mx=Math.max(s.mx,a.st_.max);if(ok)L.push(['勝ち',1000],['速さ',Math.round(Math.max(0,75-sec)*30)],['残り体力',Math.round(2000*Math.max(0,a.hp)/a.max)],['スタイル '+SRK[sb],sb*150]);const p=L.reduce((t,q)=>t+q[1],0);s.pt=p;if(ok)FOEM.win(b.ch);later(()=>this.over(ok,L,p),ok?400:300)},
 over(ok,L,p){const s=RUN.s,old=store.d.dy&&store.d.dy.d==s.day?store.d.dy.p:0,rec=p>old&&s.ch!='n';if(rec)store.d.dy={d:s.day,p,c:s.ch};store.save();show('res');const R=document.querySelector('#res');R.classList.remove('ov');SND.music('menu',.5);if(rec)SND.play('gold',.9,1.1);const w=R.querySelector('.w span');w.className='';w.textContent=rec&&old?'今日の新記録!':ok?'勝った!':'負けた';
  R.querySelector('.tip').textContent=s.ch=='n'?'なすびボーイは強すぎるので、順位には入らない':ok?[old?rec?`前のベストより ＋${(p-old).toLocaleString()}点`:`今日のベスト ${old.toLocaleString()}点`:'',dmed(p).n].filter(Boolean).join('　'):`${CH[s.next.k].name}：${TIP[s.next.k]}`;
  R.querySelector('table').innerHTML=`<tr class="pt"><td colspan="3"><b class="num">${p.toLocaleString()}</b>点${(q=>q.m?`<em class="md m${q.m=='金'?1:q.m=='銀'?2:3}">${q.m}</em>`:'')(dmed(p))}</td></tr>`+(ok?L.map(q=>`<tr><td>${q[0]}</td><td>${q[1].toLocaleString()}</td><td></td></tr>`).join(''):`<tr><td>影の体力</td><td>あと${Math.max(1,Math.ceil(100*G.f[1].hp/G.f[1].max))}%</td><td class="rec"></td></tr><tr><td>勝てば</td><td>＋1,000 以上</td><td class="rec"></td></tr>`)+(old&&!ok?`<tr><td>今日のベスト</td><td>${Math.max(old,rec?p:0).toLocaleString()}</td><td class="rec">${rec?`＋${(p-old).toLocaleString()}`:''}</td></tr>`:'');
  ok||rec&&old?resArt(s.ch,s.alt,true):resFoe(s.next.k);this.done();ACC.sync(1);menu('#res',[{t:'もう1回',f:()=>this.start(s.ch,s.alt)},{t:'キャラをかえる',f:()=>select('run')},{t:'今日の順位',f:()=>this.menu()},{t:'タイトル',f:title}],{row:1})}});
{const go=RUN.go,st=RUN.start,won=RUN.won,mn=RUN.menu;RUN.start=function(c,a){return DAY.on?DAY.start(c,a):st.call(this,c,a)};RUN.won=function(ok){return this.s&&this.s.day?DAY.fin(ok):won.call(this,ok)};RUN.menu=function(v){DAY.on=0;return mn.call(this,v)};RUN.go=function(){const r=go.call(this);DAY.dress();return r}}
