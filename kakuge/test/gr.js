// levels, eggplants, missions, shop, items, my page
process.env.KF=require('path').join(__dirname,'..','sp.html');const h=require('./h2.js');(async()=>{const p=await h.open({width:892,height:400},{hasTouch:true,isMobile:true,deviceScaleFactor:1});let er=0;p.on('pageerror',e=>{er++;console.log('E',e.stack.slice(0,400))});setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},88e3);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);let n=0;const shot=async()=>p.screenshot({path:`gr${n++}.png`});
await E(()=>{store.d.nick='たろう';store.d.lc='k';title()});await W(500);await shot();
console.log('ミッション',await E(()=>JSON.stringify([MDAY.length,...Object.entries(MIS).map(([k,v])=>k+v.length+(new Set(v.map(q=>q[0])).size==v.length?'':'!'))])+' 最初 '+GROW.eggs()+' Lv'+GROW.lv().l));
await E(()=>{select('cpu');SL.cur='J';pSel();SLS.see(1)});await W(500);await shot();
await E(()=>choose());await W(300);await shot();await E(()=>M.items[0].f());await W(600);await shot();console.log('買った',await E(()=>GROW.eggs()+' '+GROW.open('J')+' '+GROW.open('D')));await E(()=>M.items[0].f());await W(200);console.log('選択へ',await E(()=>scr+SL.cur+SL.mode));
await E(()=>{GROW.add('eg',300);SHOP.menu(0)});await W(300);await shot();await E(()=>{M.items[1].f()});await W(200);await p.touchscreen.tap(480,130);await W(300);await E(()=>SHOP.tap(document.querySelector('[data-i="xp.3"]')));await E(()=>SHOP.tap(document.querySelector('[data-i="gau.1"]')));await W(200);await shot();await E(()=>{for(const q of GIFT.list())GIFT.take(q[0])});console.log('アイテム',await E(()=>JSON.stringify(store.d.ct)));
// a match with things
await E(()=>{ONI=0;store.d.lv=1;select('cpu');SL.cur='J';choose()});await W(400);await shot();console.log('使う？',await E(()=>scr+M.items.map(i=>i.t.replace(/<.*/,''))));await E(()=>{M.items[1].f();M.items[2].f();M.items[3]&&M.items[3].f();M.items[0].f()});await p.waitForFunction('G&&G.phase=="fight"&&scr=="game"',null,{timeout:15000});
console.log('効果',await E(()=>[G.f[0].dm,G.f[1].dm,G.f[0].gauge,JSON.stringify(store.d.ia),TRK.of().xp]+''));
const play=()=>E(()=>{const g=G;G.f[0].ctl='cpu';G.f[1].hp=300;for(let i=0;i<9000&&G===g&&!G.over;i++){tick();if(G.phase=='fight'&&G.round>1&&G.f[1].hp>400)G.f[1].hp=300}});await play();await p.waitForFunction('scr=="res"',null,{timeout:9000});await W(1800);await shot();console.log('結果',await E(()=>JSON.stringify(GROW.last)));
await E(()=>launch({...LASTO},true));console.log('再戦 効果',await E(()=>[G.f[0].dm,JSON.stringify(store.d.ia)]+''));await E(()=>title());
for(let v=0;v<3;v++){await E(v=>MYP.open(v),v);await W(300);await shot()}await E(()=>{MYP.open(1);SHOP.tap(document.querySelector('[data-m="t"]'))});await W(200);await shot();
// training lets everybody in; a run with the gauntlet
await E(()=>{title();select('free');SL.cur='F';pSel()});await W(300);await shot();await E(()=>choose());await W(300);console.log('練習',await E(()=>scr));
await E(()=>{title();DAY.on=1;DAY.start('k',0)});await p.waitForFunction('G&&G.phase=="fight"&&scr=="game"',null,{timeout:15000});await play();await p.waitForFunction('scr=="res"',null,{timeout:12000});await W(1500);await shot();console.log('今日の影',await E(()=>JSON.stringify(store.d.dq)));
console.log('errors',er);process.exit()})()
