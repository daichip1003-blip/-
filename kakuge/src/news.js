// ---------- what is new: a page of notices, the newest first. the first entry is the version this copy carries
// only things players should know about; small repairs and moved buttons are not listed and keep the version.
// numbers: 1.<something big>.<something smaller>
const NEWS=[
 {v:'1.2.2',d:'12/26',t:'プレゼントとプロフィールのキャラ',l:['もらったエッグプラントや買ったアイテムは、プレゼントに届く。受け取ると使える','マイページで、プロフィールのキャラを選べるようにした','キャラの解放は、強いキャラほど高くした（100〜200）']},
 {v:'1.2.1',d:'12/26',t:'スティックの直しと、お知らせ',l:['スティックを離しても、同じ方向に倒れたままになるバグを直した','試合が終わった画面で、ミッションを見れるようにした。クリアしたやつも出る','お知らせのページを作った。まだ見てない時は光る']},
 {v:'1.2.0',d:'12/26',t:'レベル・ミッション・ショップ・フレンド',l:['試合をすると経験値が入って、レベルが上がる。上がるとエッグプラントがもらえる','今日のミッションが毎日4つ。モードごとのミッションも30種類ずつ','ショップで、キャラの解放とアイテムの購入','かずき以降の9人はロック。エッグプラントは最初から100もらえる。練習なら全員試せる','マイページとフレンド。オンラインのフレンドを対戦にさそえる','今日の影の1〜3位に、次の日エッグプラント','Jakeの口癖を「Hello, everybody Jake here」にした']},
 {v:'1.1.1',d:'12/26',t:'アカウントとランキング',l:['最初にアカウントを作るようにした','タイトルに「ランキング」ボタン。総プレイ時間の順位が見れる','影ノ十番勝負が、途中で読み込みのまま止まるのを直した','キャラの「決定」が、1回で反応するようにした']},
 {v:'1.1.0',d:'12/26',t:'みんなで乱闘',l:['「友達と対戦」に、最大4人の乱闘を追加','練習でも、乱闘をためせる','キャラの絵をくっきりさせた']}];
const NWS={
 mark(){if(store.d.nwv=='3.1')store.d.nwv='1.2.1';/* the same notice under its first number */$('#nwb').classList.toggle('new',store.d.nwv!==NEWS[0].v)},
 open(){store.d.nwv=NEWS[0].v;store.save();MYP.frame('お知らせ','NEWS');SHOP.tap=()=>{};menu('#mnu',[{t:'バグを報告',s:'くわしい情報をコピー',f:()=>DIAG.open()},{t:'もどる',f:title}],{i:1,back:title});
  $('#hub').innerHTML=`<div class="myp oth"><div class="scw"><div class="nws">${NEWS.map((n,i)=>`<section class="${i?'':'top_'}"><h4><b>Ver ${n.v}</b>${n.t}<em>${n.d}</em></h4><ul>${n.l.map(t=>`<li>${t}</li>`).join('')}</ul></section>`).join('')}</div></div></div>`;LGL.go(0,1)}};
$('#nwb').onclick=()=>{SND.play('ok',.8);NWS.open()};
$('.logo small').onclick=e=>{e.stopPropagation();SND.play('ok',.8);NWS.open()};
title=(old=>()=>{old();$('.logo small').innerHTML=`<u>Ver ${NEWS[0].v}</u>　${BD} 更新`;NWS.mark()})(title);
// ---------- missions, seen from the result: what this fight has brought, the four of today, and those of the mode just played
const GMS={
 gl:GLIDE($('#res'),()=>document.querySelector('#gms .scw'),()=>document.querySelector('#gms .scw>*')),
 off(){$('#gms')?.remove()},
 open(R){this.off();const e=document.createElement('div');e.id='gms';e.className='myp';let v=0;const T=[['この試合・今日',()=>{const n=R.dn.filter(t=>t!='ぜんぶ達成!').map(t=>MYP.row(t,1,1,5,1)).concat(R.dn.includes('ぜんぶ達成!')?MYP.row('今日の4つ ぜんぶ達成',1,1,20,1):[],R.news.map(([k,q])=>MYP.row(GROW.word(MIS[k[0]].find(z=>z[0]==k.slice(2)),q-1),1,1,MPAY[q-1],1)));return`<h4>この試合でクリア</h4>${n.join('')||'<p class="nt">なし</p>'}<h4>今日のミッション</h4>${MYP.day()}`}],[GMO[R.m],()=>MYP.goal(R.m)],['クリアずみ',()=>MYP.gone(R.m)]],dr=()=>{e.innerHTML=`<div class="hd_">ミッション<button data-x="1">とじる</button></div><div class="tabs">${T.map((t,i)=>`<button data-v="${i}" class="${i==v?'on':''}">${t[0]}</button>`).join('')}</div><div class="scw"><ul class="ms">${T[v][1]()}</ul></div>`;this.gl.go(0,1)};
  e.onclick=q=>{q.stopPropagation();const b=q.target.closest('button');if(!b)return;SND.play('ok',.7);if(b.dataset.x)return this.off();v=+b.dataset.v;dr()};$('#res').append(e);dr()}};
GROW.strip=(old=>function(R){this.lsR=R;GMS.off();old.call(this,R);const e=$('#gx');if(!e||!R)return;const n=R.dn.length+R.news.length,b=document.createElement('button');b.innerHTML=`ミッション${n?`<s>${n}</s>`:''}`;b.onclick=q=>{q.stopPropagation();SND.play('ok',.8);GMS.open(R)};e.append(b)})(GROW.strip);
