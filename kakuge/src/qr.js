// ---------- a square code for the camera of a friend's phone. bytes, level L, sizes 1 to 5 (one block of data each): up to 106 letters, more than a link of ours needs
const QR=s=>{const b=[...new TextEncoder().encode(s)],V=[[19,7],[34,10],[55,15],[80,20],[108,26]].findIndex(([d])=>b.length+2<=d)+1;if(!V)return null;const[D,E]=[[19,7],[34,10],[55,15],[80,20],[108,26]][V-1],N=17+4*V;
 // data
 const bits=[],w=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)};w(4,4);w(b.length,8);b.forEach(x=>w(x,8));w(0,Math.min(4,D*8-bits.length));while(bits.length%8)bits.push(0);const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));for(let i=0;d.length<D;i++)d.push(i&1?17:236);
 // repair bytes
 const ex=[],lg=[];for(let i=0,x=1;i<255;i++){ex[i]=x;lg[x]=i;x<<=1;if(x>255)x^=285}const mul=(a,c)=>a&&c?ex[(lg[a]+lg[c])%255]:0;let g=[1];for(let i=0;i<E;i++){const n=[...g,0];g.forEach((c,j)=>n[j+1]^=mul(c,ex[i]));g=n}
 const r=[...d,...Array(E).fill(0)];for(let i=0;i<D;i++){const c=r[i];if(c)g.forEach((q,j)=>r[i+j]^=mul(q,c))}const all=[...d,...r.slice(D)];
 // the fixed parts
 const M=Array.from({length:N},()=>Array(N).fill(0)),F=Array.from({length:N},()=>Array(N).fill(0)),set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N){M[y][x]=v?1:0;F[y][x]=1}};
 for(const[a,c]of[[3,3],[N-4,3],[3,N-4]])for(let y=-4;y<5;y++)for(let x=-4;x<5;x++){const q=Math.max(Math.abs(x),Math.abs(y));set(a+x,c+y,q!=2&&q!=4)}
 if(V>1)for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)set(N-7+x,N-7+y,Math.max(Math.abs(x),Math.abs(y))!=1);for(let i=8;i<N-8;i++){set(i,6,i%2==0);set(6,i,i%2==0)}
 const form=m=>{const v=1<<3|m;let q=v<<10;for(let i=14;i>9;i--)if(q>>i&1)q^=1335<<(i-10);const f=(v<<10|q)^21522,B=i=>f>>i&1;for(let i=0;i<6;i++)set(8,i,B(i));set(8,7,B(6));set(8,8,B(7));set(7,8,B(8));for(let i=9;i<15;i++)set(14-i,8,B(i));for(let i=0;i<8;i++)set(N-1-i,8,B(i));for(let i=8;i<15;i++)set(8,N-15+i,B(i));set(8,N-8,1)};form(0);
 let k=0;for(let x=N-1;x>0;x-=2){if(x==6)x--;for(let i=0;i<N;i++)for(let j=0;j<2;j++){const X=x-j,y=(x+1&2)==0?N-1-i:i;if(!F[y][X]){M[y][X]=k<all.length*8?all[k>>3]>>(7-(k&7))&1:0;k++}}}
 // eight ways to stir it, the calmest one wins
 const H=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>((x/3|0)+(y/2|0))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2],flip=m=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&!H[m](x,y))M[y][x]^=1};
 const bad=()=>{let p=0,n=0;const L=[...M,...M[0].map((_,x)=>M.map(q=>q[x]))];for(const q of L){const t=q.join('');for(const u of t.match(/0{5,}|1{5,}/g)||[])p+=u.length-2;p+=40*(t.split(/(?=10111010000|00001011101)/).length-1)}for(let y=0;y<N;y++)for(let x=0;x<N;x++){n+=M[y][x];if(x&&y&&M[y][x]==M[y-1][x]&&M[y][x]==M[y][x-1]&&M[y][x]==M[y-1][x-1])p+=3}return p+10*Math.floor(Math.abs(n/N/N-.5)*20)};
 let best=0,bp=1e9;for(let m=0;m<8;m++){form(m);flip(m);const p=bad();if(p<bp){bp=p;best=m}flip(m)}form(best);flip(best);
 const c=document.createElement('canvas'),z=8;c.width=c.height=(N+8)*z;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#000';M.forEach((q,j)=>q.forEach((v,i)=>v&&x.fillRect((i+4)*z,(j+4)*z,z,z)));return c};
