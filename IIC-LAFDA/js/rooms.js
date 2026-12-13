/* Room transports. Each one gives net.js the same small room object:
     room.peers()  room.presence({..})  room.on(topic,fn)  room.emit(topic,data)  room.onPeers(fn)  room.leave()
   Nothing else in the game cares which transport is used. */
const Net=(()=>{
 const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.appendChild(s)});
 const clean=d=>{const o={};if(d&&typeof d==='object')for(const k of ['host','pick','ready']){const v=d[k];if(k in d)o[k]=(typeof v==='boolean'||typeof v==='number')?v:0}return o};

 /* ---- PeerJS: direct connection between the two players, no server of ours ---- */
 function peerRoom(code,host){return new Promise((resolve,reject)=>{
  if(!window.Peer)return reject({code:'PeerJS could not load'});
  const id=CFG.ROOM_PREFIX+code,me=host?'host':'guest',other=host?'guest':'host';
  const peer=host?new Peer(id,CFG.PEER):new Peer(CFG.PEER);
  let conn=null,pres={},opres=null,h={},pc=[],done=false;
  const fire=()=>pc.forEach(f=>f());
  const api={
   peers:()=>{const a=[{peer:me,kind:'viewer',presence:pres,isMe:true}];if(opres)a.push({peer:other,kind:'viewer',presence:opres,isMe:false});return a},
   presence:d=>{Object.assign(pres,d);if(conn&&conn.open)conn.send({a:'pres',data:d});fire()},
   on:(t,f)=>{(h[t]=h[t]||[]).push(f)},
   emit:(t,d)=>{if(conn&&conn.open)conn.send({a:'emit',topic:t,data:d});return Promise.resolve()},
   onPeers:f=>{pc.push(f)},
   leave:()=>{try{peer.destroy()}catch(e){}return Promise.resolve()}};
  const wire=c=>{
   c.on('open',()=>{c.send({a:'pres',data:pres});if(!host&&!done){done=true;resolve(api)}});
   c.on('data',m=>{if(!m||typeof m!=='object')return;
    if(m.a==='pres'){opres=Object.assign(opres||{},clean(m.data));fire()}
    else if(m.a==='emit'&&typeof m.topic==='string')(h[m.topic]||[]).forEach(f=>f({peer:other,data:m.data}))});
   c.on('close',()=>{if(conn===c){conn=null;opres=null;fire()}});
   c.on('error',()=>{})};
  peer.on('error',e=>{if(!done){done=true;reject({code:e.type==='peer-unavailable'?'room not found':e.type==='unavailable-id'?'code already in use':(e.type||'network')});try{peer.destroy()}catch(_){}}});
  if(host){
   /* phones drop the server link when you switch apps to share the code: register the code again */
   const back=()=>{if(!peer.destroyed&&peer.disconnected)peer.reconnect()};
   peer.on('disconnected',()=>setTimeout(back,1000));
   peer.on('open',()=>{done=true;resolve(api)});
   peer.on('connection',c=>{if(conn&&conn.open){c.on('open',()=>c.close());return}conn=c;wire(c)});
  }else{
   peer.on('open',()=>{conn=peer.connect(id,{reliable:true,serialization:'json'});wire(conn)});
   setTimeout(()=>{if(!done){done=true;reject({code:'could not connect'});try{peer.destroy()}catch(_){}}},12000);
  }})}

 /* ---- WebSocket: every message goes through your relay server (folder /server) ---- */
 function wsRoom(code){return new Promise((resolve,reject)=>{
  const url=CFG.WS_URL||((location.protocol==='https:'?'wss://':'ws://')+location.host);
  let ws;try{ws=new WebSocket(url)}catch(e){return reject({code:'bad server address'})}
  let me=null,peers=[],h={},pc=[],open=false;
  const api={
   peers:()=>peers,
   presence:d=>{if(ws.readyState===1)ws.send(JSON.stringify({a:'pres',data:d}));peers=peers.map(p=>p.isMe?{...p,presence:{...p.presence,...d}}:p)},
   on:(t,f)=>{(h[t]=h[t]||[]).push(f)},
   emit:(t,d)=>{if(ws.readyState===1)ws.send(JSON.stringify({a:'emit',topic:t,data:d}));return Promise.resolve()},
   onPeers:f=>{pc.push(f)},
   leave:()=>{try{ws.close()}catch(e){}return Promise.resolve()}};
  ws.onopen=()=>ws.send(JSON.stringify({a:'join',room:CFG.ROOM_PREFIX+code}));
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}
   if(m.a==='joined'){me=m.id;open=true;resolve(api)}
   else if(m.a==='full')reject({code:'room full'})
   else if(m.a==='peers'){peers=m.list.map(p=>({peer:p.peer,kind:'viewer',presence:clean(p.presence),isMe:p.peer===me}));pc.forEach(f=>f())}
   else if(m.a==='ev')(h[m.topic]||[]).forEach(f=>f({peer:m.peer,data:m.data}))};
  ws.onerror=()=>{if(!open)reject({code:'server not reachable'})};
  ws.onclose=()=>{if(open){peers=[];pc.forEach(f=>f())}else reject({code:'server not reachable'})};
 })}

 return{
  /* resolves true when online play can work with the chosen transport */
  async ready(){
   try{
    if(CFG.TRANSPORT==='peerjs'){if(!window.Peer)await loadScript(CFG.PEERJS_URL);return !!window.Peer}
    if(CFG.TRANSPORT==='websocket')return true;
    if(CFG.TRANSPORT==='claude')return !!(window.claude&&await window.claude.use('room'));
   }catch(e){}
   return false},
  join(code,host){
   if(CFG.TRANSPORT==='peerjs')return peerRoom(code,host);
   if(CFG.TRANSPORT==='websocket')return wsRoom(code);
   return window.claude.use('room').then(R=>R.join('fk-'+code))},
  label(){return CFG.TRANSPORT==='peerjs'?'Direct (PeerJS)':CFG.TRANSPORT==='websocket'?'Relay server':'Preview'}
 };
})();
