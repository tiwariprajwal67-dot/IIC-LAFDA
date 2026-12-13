/* SETTINGS - connection options. Usually the only file to touch before deploying.

   TRANSPORT decides how two players on different devices find each other:
   'peerjs'    - no server of your own. Players connect directly (WebRTC) and PeerJS's free
                 public server only introduces them. Works with Netlify alone. It can fail for
                 players on some mobile-data / strict networks (no TURN relay, see PEER below).
   'websocket' - your own small relay server (not included in this repo).
                 Most reliable, because every message goes through the server.
   'claude'    - only for previewing inside claude.ai. Ignore it.                              */
const CFG={
 TRANSPORT:'peerjs',
 PEERJS_URL:'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
 PEER:{
  debug:0,
  config:{iceServers:[
   {urls:'stun:stun.l.google.com:19302'},
   {urls:'stun:global.stun.twilio.com:3478'}
   /* For friends on mobile data add a TURN server here, for example:
      {urls:'turn:YOUR-TURN-HOST:3478',username:'USER',credential:'PASSWORD'} */
  ]}
 },
 WS_URL:'',   /* websocket mode: e.g. 'wss://iic-lafda-server.onrender.com' (empty = same host as the page) */
 ROOM_PREFIX:'iic-lafda-'
};
/* Debug overrides, for example  index.html?transport=websocket&ws=ws://localhost:3000  */
(function(){const q=new URLSearchParams(location.search);
 if(q.get('transport'))CFG.TRANSPORT=q.get('transport');
 if(q.get('ws'))CFG.WS_URL=q.get('ws');
 if(q.get('peerhost')){CFG.PEER.host=q.get('peerhost');CFG.PEER.port=+q.get('peerport')||9000;CFG.PEER.path=q.get('peerpath')||'/';CFG.PEER.secure=q.get('peersecure')==='1'}})();
