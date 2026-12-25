// ---------- the places of a fight of two. the painted place stands far back with its own horizon at the height of the eye, and the ground they
// fight on is a real slab in front of it: seen from hip height, it ends behind them and at both sides (its picture is the painted floor itself)
const FLR={vh:[.50,.395,.53,.50,.515,.50,.475,.47],E:1262,Z:1900,W:5320,Y:430,T:null,
 // the light of each place on whoever stands in it: what falls on them at the left end and at the right end, and what the ground throws back up.
 // faces stay bright: the light from above never goes far below 1
 K:[[[1.12,.88,.84],[.84,.94,1.16],[.74,.66,.84]],[[.97,1,1.02],[1,1.02,1],[.70,.73,.72]],[[.92,.97,1.10],[.90,.95,1.09],[.78,.85,1]],[[1.05,1,.90],[.98,.95,.90],[.70,.62,.53]],[[.90,.95,1.04],[1.14,.97,.82],[.62,.63,.68]],[[.90,.97,1.09],[.88,.95,1.08],[.62,.60,.60]],[[1.08,1.01,.90],[1.08,1.01,.90],[.92,.74,.56]],[[1.12,.98,.92],[1.04,.96,.96],[.80,.70,.70]]],
 KB:{br:[[1.10,1.03,.92],[1.02,.98,.92],[.82,.76,.68]],bc:[[.94,.97,1.10],[.98,.96,1.06],[.66,.68,.78]],bv:[[1.06,.92,.84],[1.08,.92,.82],[1.30,.68,.42]],bs:[[1.02,.97,.92],[1.14,1.0,.84],[.80,.76,.66]],bn:[[.92,.97,1.12],[.94,.97,1.10],[.84,.92,1.08]],bh:[[1.06,.97,.92],[1.02,.96,.98],[.82,.64,.50]]},
/* the colour of the air of each place, and how much of it lies on whoever is there */
 AB:{br:[.56,.47,.34,1],bc:[.27,.34,.56,1],bv:[.56,.26,.17,1],bs:[.60,.47,.35,1],bn:[.28,.38,.58,1],bh:[.40,.28,.26,1]},
 air(){if(G.br)return this.AB[BR.S.k];const g=this.K[stI][2],m=Math.max(...g);return[g[0]/m*.42,g[1]/m*.42,g[2]/m*.42,.8]},
 key(f){const L=G.br?this.KB[BR.S.k]:this.K[stI],[a,b,g]=L,W=G.br?2050:STG,u=cl(.5+f.x/W/2),m=v=>a.map((x,i)=>mix(x,b[i],v));return[m(cl(u-.28)),m(cl(u+.28)),g,this.air()]},
 set(i,fs){if(this.T)this.T.forEach(t=>gl.deleteTexture(t));this.T=fs&&fs[0]?fs.map(f=>tex(f,{mip:1})):null},
 // where a point of the painting is
 pt(u,v){const D=BR.D(),k=D/(D+this.Z),h=this.W*9/16;return[CAM.x+((u-.5)*this.W-CAM.x)*k,CAM.y+(GY-this.Y-CAM.y+(v-this.vh[stI])*h)*k,k]},
 bg(b){const B=BR,m=b*BGL*ART.at.br,D=B.D_=B.D(),k=D/(D+this.Z),w=this.W*k,h=w*9/16,[x,y]=this.pt(.5,0),q=w/BGW,E=this.E,Z0=-250,Z1=520;
  quad(ART.stage,x,y+h/2,w,h,0,0,0,1,1,m,m,m,1,0);gl.disable(gl.BLEND);flush();gl.enable(gl.BLEND);
  if(CAM.y-540/CAM.z<y+676*q){const c=ART.sky?m:b;quad(ART.sky||SKY,ART.sky?x:CAM.x*.6,y-304*q,w*1.15,1960*q,0,0,0,1,1,c,c,c,1,0)}
  const T=this.T;if(!T)return;const g=B.at(0,0,Z1)[1],l=m*1.16,c=[l,l,l],d=[m*.6,m*.6,m*.66],H=965;
  // the air between the slab and what lies behind
  {const X=CAM.x,w=(VW+900)/CAM.z,bot=CAM.y+560/CAM.z;for(let i=0;i<5;i++){const t=g-150+i*30;cellQ(WHITE,X,(t+bot)/2,w,bot-t,0,.012,.014,.026,.19,0)}}
  B.flat(T[0],-H,H,0,Z0,Z1,c,8,6);B.flat(T[0],-E,-H,0,Z0,Z1,c,2,6,(E-H)/H/2,0);B.flat(T[0],H,E,0,Z0,Z1,c,2,6,1,1-(E-H)/H/2);
  B.end(T[1],-E,0,-190,Z0,Z1,d);B.end(T[1],E,0,-190,Z0,Z1,d);B.wall(T[1],-E-6,0,3,-187,Z0,c,0,1,0,.834);B.wall(T[1],0,E+6,3,-187,Z0,c,0,1,.166,1);
  // the far edge stands out against the dark behind it
  {const K=D/(D+Z1);cellQ(WHITE,CAM.x-CAM.x*K,g,E*2*K,3.2,0,1,.97,.9,.34*b,1)}
  // the near edge catches the light
  const p=B.at(0,0,Z0)[1];cellQ(WHITE,CAM.x+(0-CAM.x)*D/(D+Z0),p-1,E*2*D/(D+Z0),3,0,1,.97,.9,.30*b,1)}};
