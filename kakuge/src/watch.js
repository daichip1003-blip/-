// ---- out of the brawl while it goes on: the buttons make room for the picture, and there is something to do: name who will be the last one.
// all of it stays on this phone, the fight itself knows nothing of it
const WT={on:0,pk:null,sk:0,
 el(){let e=$('#wt');if(!e){e=document.createElement('div');e.id='wt';$('#pad').after(e)}return e},
 off(){if(!this.on&&!this.sk)return;this.on=this.sk=0;document.body.classList.remove('wat');const e=$('#wt');if(e){e.className='';e.innerHTML=''}},
 tick(){const f=G.f[BR.me];if(!f||!f.out||G.phase!='fight'||scr!='game')return this.on&&this.off();if(this.on)return this.gone();
  this.on=1;this.pk=null;document.body.classList.add('wat');for(const k in TP)TP[k]=0;const e=this.el();
  const L=G.f.filter(o=>!o.out);e.innerHTML=`<p>${L.length>1?'勝つのはだれ？':''}</p><div></div>${BN.play?'':'<button class="rz">結果へ</button>'}`;const d=e.querySelector('div');
  if(L.length>1)for(const o of L){const b=document.createElement('button');b.className='wf';b.dataset.s=o.side;b.style.setProperty('--pc',BR.COL[o.side]);b.innerHTML=`<span>${faceImg(o.ch,o.alt,54,48,.78)}</span>`;b.onclick=()=>this.pick(o.side);d.append(b)}
  const r=e.querySelector('.rz');if(r)r.onclick=()=>this.skip();e.className='on'},
 pick(s){if(this.pk!=null||!G||G.phase!='fight'||G.f[s].out)return;this.pk=s;G.wpk=s;const e=this.el();e.querySelector('p').textContent='応援中';e.querySelectorAll('.wf').forEach(b=>b.classList.toggle('no',b.dataset.s!=s));SND.play('ok',.7)},
 // the one that was named has fallen too
 gone(){for(const b of this.el().querySelectorAll('.wf')){const o=G.f[b.dataset.s];if(o.out&&!b.classList.contains('ko')){b.classList.add('ko');if(this.pk==o.side)this.el().querySelector('p').textContent='予想は はずれ'}}},
 // alone against the machine nobody has to wait: the rest is played out unseen, up to the last blow
 skip(){if(this.sk||BN.play||!G)return;this.sk=1;const g=G;NET.note('結果へ…');const run=()=>{if(G!==g||!this.sk||scr!='game'){this.sk=0;NET.note('');return}const t=performance.now();while(G===g&&G.phase=='fight'&&performance.now()-t<14)tick();if(G!==g)return;if(G.phase=='fight')return void setTimeout(run,0);this.sk=0;NET.note('')};run()},
 tip(w){return G&&G.wpk!=null?G.wpk===w.side?'予想的中! ':'予想は はずれ。':''}};
BR.tick=(old=>function(){old.call(this);if(G&&G.br)WT.tick()})(BR.tick);
BR.leave=(old=>function(){WT.off();return old.call(this)})(BR.leave);
BR.hud=(old=>function(){WT.off();return old.call(this)})(BR.hud);
BR.res=(old=>function(){WT.off();const r=old.call(this);if(G&&G.br&&G.wpk!=null){const e=$('#res .tip');e.textContent=WT.tip(G.f[G.kow])+e.textContent}return r})(BR.res);
sfx=(old=>(...a)=>{if(!WT.sk)return old(...a)})(sfx);
