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
 row(r,i){return`<li class="${r.me?'me':''} n${i}" style="--sc:${el(r.c)[2]};--sd:${el(r.c)[3]}"><b>${i}</b><div class="fc">${faceImg(r.c,0,130,108,.78)}</div><span>${r.n}</span><i>${this.t(r.p)}</i></li>`},
 html(){const l=this.board(),p=l.findIndex(r=>r.me)+1,s=this.st,cut=[...l.slice(0,50).map((r,i)=>[r,i+1]),...(p>50?[0,[l[p-1],p]]:[])];
  return`<div class="rk pl"><small>PLAY TIME</small><h3>プレイ時間${p?`<u>${p}<s>位</s></u>`:''}</h3><p>${!ACC.a?'アカウントを作ると、ここに載る':s=='no'?'つながらなかった。前に見た順位':'いちばん長く遊んだ人に、秘密のコードを教える'}</p><div class="scw"><ol>${cut.map(q=>q?this.row(...q):'<li class="gap">・・・</li>').join('')||`<li class="gap">${s=='go'?'よみこみ中…':'まだ誰もいない。1分遊んだら載る'}</li>`}</ol></div></div>`}});
for(const e of['pointerdown','pointermove','pointerup','keydown'])addEventListener(e,()=>{PLAY.lt=performance.now()},true);
setInterval(()=>PLAY.tick(),1000);addEventListener('pagehide',()=>store.save());
RECK.push('pl');
ACC.good=(old=>function(o){const r=old.call(this,o);if(o&&o.pl)r.pl=PLAY.ok(o.pl);return r})(ACC.good);
ACC.merge=(old=>function(a,b){const r=old.call(this,a,b);r.pl=PLAY.merge(a.pl,b.pl);return r})(ACC.merge);
ACC.swap=(old=>function(k){old.call(this,k);PLAY.reset()})(ACC.swap);
title=(old=>()=>{old();setTimeout(()=>scr=='ttl'&&PLAY.late(),2600)})(title);
// ---------- the first screen of somebody without an account. whoever has one never sees it, and whoever comes in through a friend's link goes straight to the friend
const SIGNUP={on:0,due:()=>!ACC.a&&ACC.can()&&(location.protocol!='file:'||window.SGT),
 open(){if(!this.due())return title();this.on=1;const out=()=>{this.on=0;title()},me=()=>ACC.a?out():this.open();show('mnu');SKIN.el('i');HD('#mnu','アカウントを作ろう','WELCOME');
  menu('#mnu',[{t:'新しく作る',s:'名前とパスワードを決めるだけ',f:()=>ACC.form(1,me)},{t:'ログイン',s:'もう作ってある',f:()=>ACC.form(0,me)},{t:'あとで',s:'このまま遊ぶ',f:out}],{back:out});
  $('#side').innerHTML=`<div class="sec">秘密のコード<em>SECRET</em></div><ul class="stp"><li>いちばん長く遊んだ人に、秘密のコードを教える</li><li>順位に載るのは、アカウントがある人だけ</li></ul><div class="sec">しくみ<em>ABOUT</em></div><ul class="stp"><li>記録と設定が残る。スマホをかえても続きから</li><li>電話番号もメールもいらない</li><li>名前は順位に出る。本名はやめとこう</li></ul>`;bk(out)}};
