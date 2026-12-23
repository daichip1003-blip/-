// the same page opened as "#relay" inside the other edition: no game, only a door to this link's rooms.
// both directions carry the whole current state, so a lost or repeated message does no harm
function RELAY(){if(RELAY.on)return;RELAY.on=1;let port=null,em=null,ns,room=null,want=null,name=null,d=null,sd='',lp=null,busy=0,st='wait';
 const out=()=>{const l=room?room.peers().filter(p=>!p.sameTab).map(p=>p.presence).slice(0,8):[],m={kk:'up',st,name:room?name:null,l};if(port)port.postMessage(m);else if(em&&em.emit)try{Promise.resolve(em.emit(m)).catch(()=>{})}catch(e){}},
 inn=async m=>{if(!m||typeof m!='object')return;want=typeof m.name=='string'&&/^kakuge-\d{4}$/.test(m.name)?m.name:null;d=m.d&&typeof m.d=='object'?m.d:null;put();if(busy||!ns)return;busy=1;while(want!=name){if(room){try{room.leave()}catch(e){}room=null;sd=''}name=want;if(name)try{const r=await ns.join(name);if(want==name){room=r;r.onPeers(out,()=>{room=null;name=null;out()})}else r.leave()}catch(e){name=null;await new Promise(r=>setTimeout(r,900))}put();out()}busy=0},
 put=()=>{if(!room||!d||want!=name)return;const s=JSON.stringify(d);if(s==sd||s.length>3500)return;sd=s;Promise.resolve(room.presence(d)).catch(()=>{})};
 addEventListener('message',e=>{if(e.source===parent&&e.data&&e.data.kk=='port'&&e.ports[0]&&!port){port=e.ports[0];port.onmessage=q=>inn(q.data);out()}});
 (async()=>{for(let i=0;i<100&&!(window.claude&&claude.use);i++)await new Promise(r=>setTimeout(r,100));if(!window.claude)return;claude.use('embed').then(e=>{em=e;if(e&&e.onInput)e.onInput(v=>v&&v.kk=='in'&&inn(v))},()=>{});ns=await claude.use('room').catch(()=>null);st=ns?'up':'no';out();if(want)inn({name:want,d})})();
 let k=0;setInterval(()=>{if(!port&&k++%25==0)parent.postMessage({kk:'hello'},'*');if(room&&room.peers()!==lp){lp=room.peers();out()}else if(k++%50==0)out()},16)}
if(location.hash=='#relay'){RELAY();document.write('<plaintext style="display:none">')}
