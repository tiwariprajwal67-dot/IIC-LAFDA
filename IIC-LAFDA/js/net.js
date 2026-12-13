/* Online play: the host runs the match, the guest sends inputs and draws snapshots. */
/* ---- online: host runs the game, guest sends inputs and draws snapshots ---- */
const q1=v=>Math.round(v*10)/10,num=(v,d=0)=>Number.isFinite(+v)?+v:d;
function pack(){return{p:ph,n:round,w:wins,t:q1(time),b:banner,f:F.map(f=>[q1(f.x),q1(f.y),q1(f.vy),f.dir,q1(f.hp),Math.round(f.pw),f.st,q1(f.t),f.combo,f.cT>0?1:0,f.blk?1:0]),o:projs.map(p=>[q1(p.x),q1(p.y),p.kind,p.col,Math.sign(p.vx),Math.round(p.r||0),p.life!==undefined?q1(Math.min(1,p.life/.7)):1,p.ult?1:0]),u:UV,x:UX,k:LOCK,e:N.ev.splice(0,12)}}
const ST=['idle','punch','kick','special','hit','ko','fly','drag'];
function apply(d){
 if(!d||!Array.isArray(d.f)||d.f.length!=2)return;
 ph=['intro','fight','ko','end'].includes(d.p)?d.p:ph;round=num(d.n,1);if(Array.isArray(d.w))wins=[num(d.w[0]),num(d.w[1])];time=num(d.t);banner=String(d.b||'').slice(0,12);
 d.f.forEach((a,i)=>{const f=F[i];f.tx=num(a[0]);f.ty=num(a[1]);f.vy=num(a[2]);f.dir=a[3]<0?-1:1;f.hp=num(a[4]);f.pw=num(a[5]);f.st=ST.includes(a[6])?a[6]:'idle';f.t=num(a[7]);f.combo=num(a[8]);f.cT=a[9]?1:0;f.blk=!!a[10]});
 projs=(Array.isArray(d.o)?d.o:[]).slice(0,8).map(a=>({x:num(a[0]),y:num(a[1]),kind:PK.includes(a[2])?a[2]:'orb',r:num(a[5]),fade:num(a[6],1),ult:a[7]?1:0,col:/^#[0-9a-f]{6}$/i.test(a[3])?a[3]:'#fff',vx:num(a[4])*700,rot:0}));
 UV=Array.isArray(d.u)?[num(d.u[0]),num(d.u[1]),num(d.u[2])]:0;LOCK=Number.isInteger(d.k)?d.k:-1;UX=Array.isArray(d.x)&&(d.x[0]=='f'||d.x[0]=='t')?[d.x[0],num(d.x[1]),num(d.x[2]),num(d.x[3]),num(d.x[4])]:0;
 if(Array.isArray(d.e))for(const e of d.e.slice(0,12))if(Array.isArray(e)&&['hit','txt','boom','whoosh','clang','say','block','sp','horn','dust'].includes(e[0]))fx(e[0],e[1],e[2],e[3],e[4]);
 if(ph!=lastph){pt=0;lastph=ph}
}
function gupd(dt){
 for(const f of F){f.t+=dt;f.x+=(f.tx-f.x)*.45;f.y+=(f.ty-f.y)*.45}
 for(const p of projs){p.x+=p.vx*dt;p.rot+=dt*20*Math.sign(p.vx);trail(p)}
 const I=hu();gc[0]+=I.j?1:0;gc[1]+=I.p?1:0;gc[2]+=I.k?1:0;gc[3]+=I.s?1:0;N.inp={l:I.l?1:0,r:I.r?1:0,b:I.b?1:0};fxUpd(dt)}
function netTick(dt){
 if(!rm||ph=='menu')return;N.acc+=dt;if(N.acc<.05)return;N.acc=0;
 if(N.mode=='host')rm.emit('snap',pack()).catch(()=>{});
 else if(N.mode=='guest')rm.emit('inp',{l:N.inp?N.inp.l:0,r:N.inp?N.inp.r:0,b:N.inp?N.inp.b:0,c:gc}).catch(()=>{});
}
const vi=n=>Number.isInteger(n)&&n>=0&&n<CH.length?n:0;
function pl(){const Pp=rm?rm.peers().filter(p=>p.kind=='viewer'):[];const h=Pp.find(p=>p.presence.host===true);return[h,Pp.find(p=>p!==h&&!p.isMe&&p.presence.host===false)||(N.mode=='guest'?Pp.find(p=>p.isMe):null)]}
let opening=false;
async function openRoom(code,host){
 if(opening||rm)return;opening=true;
 try{rm=await Net.join(code,host)}catch(e){return note('Could not open the room ('+(e&&e.code||'error')+').',true)}finally{opening=false}
 note('');
 N.mode=host?'host':'guest';N.code=code;mypick=0;
 rm.on('start',m=>{const h=pl()[0];if(N.mode!='guest'||!h||m.peer!=h.peer||!m.data)return;CI=[vi(m.data.a),vi(m.data.b)];STG=[0,1,2].includes(m.data.s)?m.data.s:0;wins=[0,0];round=1;gc=[0,0,0,0];F=[mk(0,CI[0]),mk(1,CI[1])];F.forEach(f=>{f.tx=f.x;f.ty=f.y});projs=[];parts=[];txts=[];UV=0;UX=0;ph='intro';lastph='';pt=0;show(null)});
 rm.on('snap',m=>{const h=pl()[0];if(N.mode=='guest'&&h&&m.peer==h.peer&&F.length)apply(m.data)});
 rm.on('inp',m=>{const g=pl()[1],d=m.data;if(N.mode=='host'&&g&&m.peer==g.peer&&d&&Array.isArray(d.c))N.gin={l:d.l?1:0,r:d.r?1:0,b:d.b?1:0,c:[0,1,2,3].map(i=>num(d.c[i]))}});
 rm.on('back',m=>{const h=pl()[0];if(N.mode=='guest'&&h&&m.peer==h.peer)toLobby()});
 rm.onPeers(()=>{renderLobby();if(ph!='menu'){const[h,g]=pl();if(N.mode=='host'&&!g)toLobby();if(N.mode=='guest'&&!h)leave('The host left the room.')}});
 rm.presence({host:!!host,pick:0,ready:host?1:0});
 toLobby();
 if(!host)setTimeout(()=>{if(N.mode=='guest'&&!pl()[0])leave('Room not found, or it is already full.')},3500);
}
function leave(msg){if(rm)rm.leave().catch(()=>{});rm=null;N.mode='cpu';ph='menu';show('menu');note(msg||'')}
function toLobby(){ph='menu';ULT=null;if(rm)rm.presence({ready:N.mode=='host'?1:0,pick:mypick});show('lobby');renderLobby()}
