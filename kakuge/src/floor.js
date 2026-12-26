// ---------- the places of a fight of two (a slab with edges was tried here: it looked like an island. that belongs to the brawl)
const FLR={
 // the light of each place on whoever stands in it: what falls on them at the left end and at the right end, and what the ground throws back up.
 // faces stay bright: the light from above never goes far below 1
 K:[[[1.12,.88,.84],[.84,.94,1.16],[.74,.66,.84]],[[.97,1,1.02],[1,1.02,1],[.70,.73,.72]],[[.92,.97,1.10],[.90,.95,1.09],[.78,.85,1]],[[1.05,1,.90],[.98,.95,.90],[.70,.62,.53]],[[.90,.95,1.04],[1.14,.97,.82],[.62,.63,.68]],[[.90,.97,1.09],[.88,.95,1.08],[.62,.60,.60]],[[1.08,1.01,.90],[1.08,1.01,.90],[.92,.74,.56]],[[1.12,.98,.92],[1.04,.96,.96],[.80,.70,.70]]],
 KB:{br:[[1.10,1.03,.92],[1.02,.98,.92],[.82,.76,.68]],bc:[[.94,.97,1.10],[.98,.96,1.06],[.66,.68,.78]],bv:[[1.06,.92,.84],[1.08,.92,.82],[1.30,.68,.42]],bs:[[1.02,.97,.92],[1.14,1.0,.84],[.80,.76,.66]],bn:[[.92,.97,1.12],[.94,.97,1.10],[.84,.92,1.08]],bh:[[1.06,.97,.92],[1.02,.96,.98],[.82,.64,.50]]},
/* the colour of the air of each place, and how much of it lies on whoever is there */
 AB:{br:[.56,.47,.34,1],bc:[.27,.34,.56,1],bv:[.56,.26,.17,1],bs:[.60,.47,.35,1],bn:[.28,.38,.58,1],bh:[.40,.28,.26,1]},
 air(){if(G.br)return this.AB[BR.S.k];const g=this.K[stI][2],m=Math.max(...g);return[g[0]/m*.42,g[1]/m*.42,g[2]/m*.42,.8]},
 key(f){const L=G.br?this.KB[BR.S.k]:this.K[stI],[a,b,g]=L,W=G.br?2050:STG,u=cl(.5+f.x/W/2),m=v=>a.map((x,i)=>mix(x,b[i],v));return[m(cl(u-.28)),m(cl(u+.28)),g,this.air()]},
 // where a point of the painting is
 pt:(u,v)=>[(u-.5)*BGW,GY+(v-.885)*BGH,1],
 // the painting itself is wall and floor in one: the floor runs on to the bottom of the screen
 bg(b){const m=b*BGL*ART.at.br,T=GY-.885*BGH,c=ART.sky?m:b;quad(ART.stage,0,T+BGH/2,BGW,BGH,0,0,0,1,1,m,m,m,1,0);gl.disable(gl.BLEND);flush();gl.enable(gl.BLEND);if(CAM.y-540/CAM.z<T+676)quad(ART.sky||SKY,ART.sky?0:CAM.x*.6,T-304,BGW,1960,0,0,0,1,1,c,c,c,1,0)}};
