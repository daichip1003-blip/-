// ---------- how long everybody has played: a third board of the same kind, for people with an account.
// only real fighting counts: the clock stands while nobody has touched anything for 20 seconds, in menus, in pauses and while watching
let PTAG='orekaku-play-1';const PLT0=1798243200;/* the day the counting began: nobody can have played longer than that */
const PLAY=Object.assign(Object.create(RANK),{l:null,st:'',at:0,bz:0,again:0,up:0,fn:null,ck:'kakuge_pl',hi:0,snt:0,lt:-1e9,
 // each phone counts for itself, so two phones of one account add up
 ok(o){const r={};if(o&&typeof o=='object')for(const k of Object.keys(o).slice(0,12))if(/^[0-9a-z]{6}$/.test(k)&&Number.isInteger(o[k])&&o[k]>=0&&o[k]<1e7)r[k]=o[k];return r},
 merge(a,b){const r={...(a||{})};for(const k in b||{})r[k]=Math.max(r[k]||0,b[k]);return r},
 max:()=>Math.max(0,Date.now()/1000-PLT0),
 sec(){return Math.min(this.max(),Object.values(store.d.pl||{}).reduce((s,v)=>s+v,0))|0},
 tick(){if(document.hidden||scr!='game'||!G||G.over||G.phase!='fight'||document.body.classList.contains('wat')||performance.now()-this.lt>2e4)return;const d=store.d,o=d.pl=d.pl||{},k=this.dv=this.dv||ONR.dev();o[k]=(o[k]||0)+1;if(o[k]%15==0)store.save()},
 tag:()=>PTAG,me(){const p=RANK.me();this.k=RANK.k;return p},mine(r){this.hi=r.p},
 rk(){const p=Math.max(this.sec(),this.hi);if(!ACC.a||p<60)return null;const c=store.d.lc;return{p,c:HERO.includes(c)?c:'k',i:1}},
 clean(l){const m=this.max()+900;return RANK.clean(l).filter(r=>r.p<=m)},
 reset(){this.hi=this.at=this.snt=0},
 // told to the others every five minutes of play, from the title
 late(){if(ACC.a&&this.sec()-this.snt>=300){this.snt=this.sec();this.sync(1)}},
 t:p=>p<3600?`${p/60|0}<s>分</s>`:`${p/3600|0}<s>時間</s>${p%3600/60|0}<s>分</s>`,
 row(r,i){return`<li data-k="${r.k}" class="${r.me?'me':''} n${i}" style="--sc:${el(r.c)[2]};--sd:${el(r.c)[3]}"><b>${i}</b><div class="fc">${faceImg(r.c,0,130,108,.78)}</div><span>${r.n}</span><i>${this.t(r.p)}</i></li>`},
 html(){const l=this.board(),p=l.findIndex(r=>r.me)+1,s=this.st,cut=[...l.slice(0,50).map((r,i)=>[r,i+1]),...(p>50?[0,[l[p-1],p]]:[])];
  return`<div class="rk pl"><small>PLAY TIME</small><h3>プレイ時間${p?`<u>${p}<s>位</s></u>`:''}</h3><p>${!ACC.a?'アカウントを作ると、ここに載る':s=='no'?'つながらなかった。前に見た順位':'いちばん長く遊んだ人に、秘密のコードを教える'}</p><div class="scw"><ol>${cut.map(q=>q?this.row(...q):'<li class="gap">・・・</li>').join('')||`<li class="gap">${s=='go'?'よみこみ中…':'まだ誰もいない。1分遊んだら載る'}</li>`}</ol></div></div>`}});
for(const e of['pointerdown','pointermove','pointerup','keydown'])addEventListener(e,()=>{PLAY.lt=performance.now()},true);
setInterval(()=>PLAY.tick(),1000);addEventListener('pagehide',()=>store.save());
RECK.push('pl');
ACC.good=(old=>function(o){const r=old.call(this,o);if(o&&o.pl)r.pl=PLAY.ok(o.pl);return r})(ACC.good);
ACC.merge=(old=>function(a,b){const r=old.call(this,a,b);r.pl=PLAY.merge(a.pl,b.pl);return r})(ACC.merge);
ACC.swap=(old=>function(k){old.call(this,k);PLAY.reset()})(ACC.swap);
// its own page, and a small button at the top of the title. the mark on the button stays until the page has been looked at, and comes back when my place has changed since
Object.assign(PLAY,{menu(){G=null;SND.music('menu');show('mnu');document.body.classList.add('hub');SKIN.el('p');HD('#mnu','ランキング','RANKING');const dr=()=>{if(scr!='mnu'||!document.querySelector('#hub .pl')&&dr.on)return;dr.on=1;$('#hub').innerHTML=this.html();LGL.keep();store.d.rkv=this.pos();store.save()};this.fn=dr;$('#hub').innerHTML='';this.sync();dr();LGL.go(0,1);menu('#mnu',[{t:'もどる',f:title}],{back:title})},
 mark(){$('#plb').classList.toggle('new',store.d.rkv===undefined||this.pos()!==store.d.rkv)}});
$('#plb').onclick=()=>{SND.play('ok',.8);PLAY.menu()};
title=(old=>()=>{old();PLAY.fn=()=>scr=='ttl'&&PLAY.mark();PLAY.mark();setTimeout(()=>{if(scr=='ttl'){PLAY.late();PLAY.sync()}},2600)})(title);
// ---------- the first screen of somebody without an account: the game begins once there is one. the same name and password as before open the old one again.
// only when the line is down it lets everybody through, and asks again next time
const SIGNUP={on:0,due:()=>!ACC.a&&ACC.can()&&(location.protocol!='file:'||window.SGT),
 open(then){if(then)this.then=then;if(!this.due())return this.out();this.on=1;const me=()=>ACC.a?this.out():this.open();show('mnu');SKIN.el('i');HD('#mnu','アカウントを作ろう','WELCOME');
  menu('#mnu',[{t:'登録してはじめる',s:'名前とパスワードを決めるだけ',f:()=>ACC.form(1,me)},...(this.no?[{t:'今回はこのまま遊ぶ',s:'電波が悪くて、登録できない時だけ',f:()=>this.out()}]:[])]);
  $('#side').innerHTML=`<div class="sec">秘密のコード<em>SECRET</em></div><ul class="stp"><li>いちばん長く遊んだ人に、秘密のコードを教える</li><li>順位は、タイトルの「ランキング」で見れる</li></ul><div class="sec">しくみ<em>ABOUT</em></div><ul class="stp"><li>登録は最初の1回だけ。記録と設定が残る</li><li>電話番号もメールもいらない</li><li>名前は順位に出る。本名はやめとこう</li><li>前に作った人は、同じ名前とパスワードで入れる</li></ul>`;if($('#bk'))$('#bk').hidden=true},
 out(){this.on=this.no=0;const f=this.then;this.then=null;title();f&&f()}};
ACC.make=(old=>async function(...a){try{return await old.apply(this,a)}catch(e){if(SIGNUP.on)SIGNUP.no=1;throw e}})(ACC.make);
