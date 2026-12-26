// ---------- the present box: whatever is earned or bought waits here until it is taken out
const GIFT={
 // everything that waits: [key, words, eggplants or 0, icon, how many]
 list(){const b=GROW.bx(),o=[],L=GROW.lv().l;if(L>b.l){let e=0;for(let l=b.l+1;l<=L;l++)e+=GROW.pay(l);o.push(['l',L-b.l>1?`レベル${b.l+1}〜${L}になった`:`レベル${L}になった`,e])}
  for(const[k,t]of[['p','「今日の影」の順位'],['b','今日のミッション ぜんぶ達成'],['d','今日のミッション'],['o','友達との対戦に勝った']]){const v=GROW.n('g'+k)-GROW.n('h'+k);if(v>0)o.push([k,t,v])}
  for(const k in GIT)for(const[g]of GDU){const v=GROW.n('c'+k+g)-GROW.n('r'+k+g);if(v>0)o.push(['i.'+k+g,`${GIT[k][0]}<s class="du">${g}戦</s>`,0,GIT[k],v])}
  for(const m in MIS)for(const q of MIS[m]){const k=m+'.'+q[0];for(let t=b.m[k]|0,T=GROW.tier(m,q)[0];t<T;t++)o.push(['m.'+k+'|'+t,GROW.word(q,t),MPAY[t]])}return o},
 // a mission's steps go out from the lowest, so taking a high one takes those under it
 take(k){const b=GROW.bx();if(k=='l')b.l=GROW.lv().l;else if(k.startsWith('i.')){const w=k.slice(2);GROW.add('r'+w,GROW.n('c'+w)-GROW.n('r'+w))}else if(k.startsWith('m.')){const[w,t]=k.slice(2).split('|');b.m[w]=Math.max(b.m[w]|0,+t+1)}else GROW.add('h'+k,GROW.n('g'+k)-GROW.n('h'+k))},
 mark(){$('#gfb').classList.toggle('new',this.list().length>0)},
 open(back=title){MYP.frame('プレゼント','PRESENTS');const all=()=>{const e=GROW.eggs(),l=this.list();if(!l.length)return;for(const g of l)this.take(g[0]);this.end(GROW.eggs()-e,l.filter(g=>g[4]).reduce((a,g)=>a+g[4],0));dr()},
  dr=()=>{const l=this.list(),y=LGL.at();$('#hub').innerHTML=`<div class="myp oth"><div class="wal gfw">${egg(GROW.eggs())}<small>もってる</small></div><div class="scw"><ul class="ms gf">${l.map(g=>`<li>${g[3]?icn(g[3][2],g[3][3]):'<s class="eg"></s>'}<span>${g[1]}</span><b>${g[3]?g[4]+'個':'＋'+g[2]}</b><button data-g="${g[0]}">受け取る</button></li>`).join('')||'<p class="nt">いまは空っぽ。レベルアップやミッションのごほうび、買ったアイテムがここに届く</p>'}</ul></div></div>`;LGL.go(y,1);menu('#mnu',[...(l.length?[{t:'ぜんぶ受け取る',s:`${l.length}件`,f:all}]:[]),{t:'ショップ',f:()=>SHOP.menu(0)},{t:'もどる',f:back}],{back})};
  SHOP.tap=e=>{const b=e.closest('[data-g]');if(!b)return;const g=this.list().find(q=>q[0]==b.dataset.g);if(!g)return;const v=GROW.eggs();this.take(g[0]);this.end(GROW.eggs()-v,g[4]||0);dr()};dr();LGL.go(0,1)},
 end(e,n){store.save();clearTimeout(this.sy);this.sy=setTimeout(()=>ACC.sync(1),1500);SND.coin(.9,1,1);buzz(30);const T=performance.now();if(T-(this.lt||-1e9)<2e3){e+=this.se;n+=this.sn}this.lt=T;this.se=e;this.sn=n;toast([e?egg(e):'',n?`アイテム ${n}個`:''].filter(Boolean).join('　')+' を受け取った',0,'mnu','gift')}};
$('#gfb').onclick=()=>{SND.play('ok',.8);GIFT.open()};
title=(old=>()=>{old();GIFT.mark()})(title);
// ---------- the face on one's own page: anybody who can be used may stand there
MYP.pick=function(){const back=()=>this.open(0);this.frame('プロフィールのキャラ','MY FACE');$('#hub').innerHTML=`<div class="shp"><div class="scw"><div class="gr pf">${HERO.filter(c=>GROW.open(c)).map(c=>`<button data-c="${c}" class="ch ${c==pfC()?'on':''}" style="--sc:${el(c)[2]};--sd:${el(c)[3]}"><div class="fc">${faceImg(c,0,190,190,.9)}</div><b>${CH[c].name}</b></button>`).join('')}</div></div></div>`;LGL.go(0,1);SHOP.tap=e=>{const b=e.closest('[data-c]');if(!b)return;store.d.pfc=b.dataset.c;store.save();SOC.push(1);ACC.sync(1);SND.play('ok',.9);back()};menu('#mnu',[{t:'もどる',f:back}],{back})};
