// ---------- おまかせ: the frame runs over the pictures, slows down and stops somewhere. it only chooses, the button still decides
const DICE={t:0,put(){let b=$('#rnd');if(!b){b=document.createElement('button');b.id='rnd';b.textContent='おまかせ';b.onclick=()=>this.go();$('#sel').append(b);$('#slots').addEventListener('click',()=>{if(this.t)this.stop()},true)}},
 stop(){clearTimeout(this.t);this.t=0},
 go(){if(SL.lock||scr!='sel')return;this.stop();const l=HERO.filter(c=>c!='n'&&c!=SL.cur),to=l[Math.random()*l.length|0],L=SL;let i=0;const N=11,st=()=>{if(scr!='sel'||SL!==L||SL.lock)return;i++;let c=to;if(i<N){const m=l.filter(q=>q!=SL.cur&&q!=to);c=m[Math.random()*m.length|0]}SND.play('move',.5,.9+i*.04);if(i<N){this.mark(c);this.t=setTimeout(st,38+i*i*1.5)}else{this.t=0;SL.cur=to;pSel();SLS.see();SND.play('ok',.8,1.2);buzz(20)}};st()},
 // while it runs only the frame moves, the big picture waits for the end
 mark(c){SL.cur=c;document.querySelectorAll('#slots .slot').forEach(b=>b.classList.toggle('on',b.dataset.c==c))}};
select=(old=>m=>{DICE.stop();old(m);DICE.put()})(select);
// pressed in the middle of the run: whatever the frame stands on is what the page shows
choose=(old=>()=>{if(DICE.t){DICE.stop();pSel();SLS.see();return}old()})(choose);
