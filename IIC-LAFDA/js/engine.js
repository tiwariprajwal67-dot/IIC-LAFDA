/* Game engine: fighters, combat, ultimates, CPU opponent, round flow. */
const AT={punch:{d:.3,a:[.07,.17],r:85,dmg:6,kb:160},kick:{d:.45,a:[.14,.27],r:105,dmg:10,kb:180},special:{d:.7}};
/* ---- game state ---- */
const N={mode:'cpu',code:'',acc:0,gin:null,lc:[0,0,0,0],ev:[]};
let F=[],CI=[0,0],ph='menu',pt=0,wins=[0,0],round=1,hs=0,shake=0,time=60,parts=[],txts=[],projs=[],rings=[],CINE=0,CAMX=480,banner='',tt=0,ULT=null,UV=0,UX=0,LOCK=-1,LT=0,SLO=0,ZM=1,FLASH=0,PAUSED=0,MUS=0,dif='NORMAL',mypick=0,gc=[0,0,0,0],rm=null,RT=null,lastph='';
const mk=(i,ci)=>({i,ci,c:CH[ci],x:i?700:260,y:G,vx:0,vy:0,dir:i?-1:1,hp:100,dh:100,pw:0,st:'idle',t:0,hit:0,fired:0,stun:0,combo:0,cT:0,cd:0,rp:0,rpT:0,lm:''});
function reset(){F=[mk(0,CI[0]),mk(1,CI[1])];F.forEach(f=>{f.tx=f.x;f.ty=f.y});projs=[];parts=[];txts=[];ULT=null;UV=0;UX=0;LOCK=-1;SLO=0;rings=[];time=60;ph='intro';pt=0;banner='ROUND '+round}
function beginMatch(a,b){PAUSED=0;CI=[a,b];wins=[0,0];round=1;N.gin=null;N.lc=[0,0,0,0];reset();show(null)}
function spark(x,y,n,col){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=150+Math.random()*350;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-80,life:.4+Math.random()*.2,col})}}
function dust(x,n=6){for(let i=0;i<n;i++)parts.push({x:x+(Math.random()-.5)*40,y:G-4,vx:(Math.random()-.5)*180,vy:-30-Math.random()*60,life:.35,col:'#d2c3aa'})}
function fx(k,a,b,c,d){
 if(k=='hit'){spark(a,b,c?18:10,'#fff2a8');shake=c?11:6;snd(c?110:150,.15,'sawtooth',-80,.25)}
 else if(k=='txt'){const L=Math.min(4,Math.max(1,+c||2));txts.push({t:String(a).slice(0,40),life:L,l0:L,who:String(d||'').slice(0,16),col:/^#[0-9a-f]{6}$/i.test(b)?b:'#fff'})}
 else if(k=='boom'){spark(a,b,44,'#ffd23f');shake=22;nz(.5,.4);snd(70,.5,'sawtooth',-40,.3);rings.push({x:a,y:b,r:20,life:1},{x:a,y:b,r:4,life:.8});FLASH=Math.max(FLASH,.45);ZM=Math.max(ZM,1.42)}
 else if(k=='whoosh'){snd(200,.5,'sine',900,.15);nz(.4,.15);FLASH=.3}
 else if(k=='clang'){snd(900,.25,'square',-300,.2);spark(a,b,16,'#cfd6df')}
 else if(k=='block'){spark(a,b,7,'#8fd3ff');snd(1100,.09,'square',-500,.14)}
 else if(k=='sp'){spark(a,b,22,/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff');rings.push({x:a,y:b,r:8,life:.7})}
 else if(k=='dust'){dust(+a||0,Math.min(6,+b||1))}
 else if(k=='horn'){if(a==0){snd(220,.25,'square',0,.2);setTimeout(()=>snd(294,.4,'square',0,.2),230)}else snd(110,.7,'sawtooth',420,.16)}
 else if(k=='say'){const ch=CH[a];if(ch)say(ch,b=='ult'?'ult':'atk')}
 if(N.mode=='host'&&rm)N.ev.push([k,a,b,c,d])
}
function endRound(w){if(ph=='ko')return;LOCK=-1;SLO=1;ph='ko';pt=0;if(w>=0)wins[w]++;banner=w<0?'DRAW':'K.O.'}
/* Underdog Spirit: how much faster fighter c charges its power bar against opponent oc (1 = no bonus) */
function ug(c,oc){const rk=x=>x.rank||5.5;return 1+Math.max(0,Math.min(0.3,0.03*(rk(c)-rk(oc))))}
function hurt(f,o,dmg,kb,heavy,d){
 dmg*=f.c.pow*(o.c.def||1);
 if(o.blk&&o.st=='idle'&&LOCK<0&&(f.x-o.x)*o.dir>0){o.hp=Math.max(1,o.hp-dmg*.12);o.bk=d*kb*1.4;f.hit=1;f.pw=Math.min(100,f.pw+dmg*.5);hs=.05;fx('block',Math.round(o.x+o.dir*30),Math.round(o.y-100));return}o.hp=Math.max(0,o.hp-dmg);o.st='hit';o.t=0;o.stun=heavy?.38:.26;o.vx=d*kb;if(heavy||o.y<G)o.vy=-260;
 f.hit=1;f.pw=Math.min(100,f.pw+dmg*1.6*ug(f.c,o.c));o.pw=Math.min(100,o.pw+dmg*.7*ug(o.c,f.c));
 f.combo=(f.cT>0?f.combo:0)+1;f.cT=1.3;o.combo=0;hs=heavy?.09:.06;
 fx('hit',o.x,o.y-100,heavy?1:0);
 if(o.hp<=0){o.st='ko';o.t=0;o.vy=-520;o.vx=d*340;endRound(f.i)}
}
function atk(f,s){
 f.st=s;f.t=0;f.hit=0;f.fired=0;
 if(s=='special'){f.pw=0;fx('txt',f.c.special,f.c.sc,f.c.ult=='star'?2.6:CIN.includes(f.c.ult)?3.2:2,f.c.name);if(f.c.when!='go')fx('say',f.ci,'ult');fx('whoosh');LOCK=1-f.i;LT=0;if(CIN.includes(f.c.ult))ULT={by:f.i,k:f.c.ult,t:0,l:0,y0:G}}
 else{fx('say',f.ci,'atk');if(f.lm==s&&f.rpT>0)f.rp++;else f.rp=0;f.lm=s;f.rpT=1.1}
}
/* Prajwal's ultimate: launch into the sky, star drops, blast, land */
function ultStep(dt){
 const U=ULT,a=F[U.by],o=F[1-U.by];U.t+=dt;const t=U.t;a.t=Math.min(a.t+dt,.4);a.vx=0;
 const done=(dmg,vx,stun,h)=>{fx('boom',Math.round(o.x),Math.round(o.y-90));hurt(a,o,dmg,0,true,U.dd||a.dir);if(o.st=='hit'){o.vx=vx;o.stun=stun}a.st='idle';a.t=0;hs=h;ULT=null;LOCK=-1;UX=0;UV=0};
 if(U.k=='star'){
  if(t<.6){UV=0}
  else if(t<1.1){if(!U.l){U.l=1;U.y0=o.y;fx('whoosh')}const u=(t-.6)/.5;o.st='fly';o.vx=o.vy=0;o.y=U.y0+(260-U.y0)*(1-(1-u)*(1-u))}
  else if(t<1.7){o.y=260+Math.sin(t*18)*5;UV=[Math.round(o.x),40,Math.round(10+55*(t-1.1)/.6)]}
  else if(t<2.05){const u=(t-1.7)/.35;UV=[Math.round(o.x),Math.round(40+(o.y-95-40)*u*u),65]}
  else{done(28,a.dir*140,.7,.28);if(o.st=='hit')o.vy=700}
 }else if(U.k=='flag'){
  if(!U.l&&t>=.5){U.l=1;fx('whoosh')}
  const bx=Math.round(o.x);
  if(t<.5)UX=0;
  else if(t<1.2)UX=['f',bx,+((t-.5)/.7).toFixed(2),0,0];
  else if(t<2)UX=['f',bx,1,+((t-1.2)/.8).toFixed(2),0];
  else if(t<2.4)UX=['f',bx,1,1,+(-a.dir*(t-2)/.4).toFixed(2)];
  else done(28,a.dir*160,.6,.25);
 }else if(U.k=='tch'){
  if(!U.i){U.i=1;U.cx=o.x<480?890:70;U.dd=Math.sign(U.cx-o.x)||1;U.tx=o.x+U.dd*62;U.sp=Math.max(340,Math.abs(U.cx-o.x)/1.8)}
  if(t<.5)UX=0;
  else if(t<1){if(!U.l){U.l=1;fx('sp',Math.round(U.tx),G-80,'#cfcfcf');fx('whoosh')}UX=['t',Math.round(U.tx),-U.dd,1,0]}
  else{
   U.tx+=U.dd*U.sp*dt;o.st='drag';o.vx=o.vy=0;o.y=G;o.x=U.tx-U.dd*58;
   if((o.x-U.cx)*U.dd>=0){o.x=U.cx;fx('sp',Math.round(U.tx),G-80,'#cfcfcf');done(28,U.dd*200,.6,.25)}
   else UX=['t',Math.round(U.tx),U.dd,2,0]}
 }
}
/* ---- inputs ---- */
const DIF={EASY:[.75,.3,.7,.01],NORMAL:[.45,.5,.9,.025],HARD:[.22,.75,1.05,.05]};
function hu(){const h=c=>c.some(x=>keys[x]),t=c=>c.some(x=>tap[x]);return{l:h(K.l)||TC.l,r:h(K.r)||TC.r,b:h(K.b)||TC.b,j:t(K.j)||TC.j,p:t(K.p)||TC.p,k:t(K.k)||TC.k,s:t(K.s)||TC.s,m:1}}
function netIn(){const g=N.gin||{l:0,r:0,b:0,c:[0,0,0,0]},d=i=>g.c[i]>N.lc[i],r={l:g.l,r:g.r,b:g.b,j:d(0),p:d(1),k:d(2),s:d(3),m:1};N.lc=g.c.slice();return r}
function ai(f,o,dt){
 const [rt,ag,sp,bk]=DIF[dif],d=Math.abs(o.x-f.x),to=o.x>f.x?1:-1,r={l:0,r:0,b:0,j:0,p:0,k:0,s:0,m:sp},go=v=>{if(v>0)r.r=1;else r.l=1};
 f.th=(f.th||0)-dt;
 if(f.th<=0){f.th=rt*(.5+Math.random());const q=Math.random();f.pl=(f.pw>=100&&q<.6)?'s':d<130?(q<ag?(Math.random()<.6?'p':'k'):q<ag+.2?'back':'idle'):(q<.1?'jump':'in')}
 if(f.pl=='in')go(to);else if(f.pl=='back')go(-to);
 else if(f.pl=='jump'){r.j=1;f.pl='in'}
 else if(f.pl=='s'){r.s=1;f.pl='idle'}
 else if(f.pl=='p'||f.pl=='k'){if(d>(f.pl=='p'?75:100))go(to);else{r[f.pl]=1;f.pl='idle';f.th=rt*.6}}
 f.bt=(f.bt||0)-dt;if((o.st=='punch'||o.st=='kick')&&d<150&&f.bt<-.3&&Math.random()<bk)f.bt=.45;if(f.bt>0)r.b=1;
 return r}
const CIN=['star','flag','tch'],PK=['orb','lap','cig','book','wig','smoke','bus','car'];
function spawnProj(f){
 if(f.c.when=='go')fx('say',f.ci,'ult');
 const k=f.c.ult,d=f.dir,T={orb:[95,600,28],lap:[95,640,28],cig:[100,620,28],book:[100,610,28],wig:[100,560,28],smoke:[85,380,28],bus:[0,900,28],car:[0,1000,28]}[k]   /* every ultimate hits for the same base damage, so ranking (not luck of the ultimate) decides strength */,big=k=='bus'||k=='car';
 const p={o:f,kind:k,col:f.c.sc,rot:0,ult:1,vx:d*T[1],dmg:T[2],r:k=='smoke'?30:0};
 if(big){p.x=d>0?-280:W+280;p.y=G-(k=='bus'?56:30);p.fx=d*(k=='bus'?120:80);p.hw=55;p.big=1;fx('horn',k=='bus'?0:1)}
 else{p.x=f.x+d*60;p.y=f.y-T[0]}
 projs.push(p)}
function hitfx(p,o){const k=p.kind,x=Math.round(p.x+(p.fx||0)),y=Math.round(o.y-90);
 if(k=='lap')fx('clang',x,y);else if(k=='bus'||k=='car')fx('boom',x,y);
 else fx('sp',x,y,k=='cig'?'#ff8a3d':k=='smoke'?'#b8bec4':k=='orb'?p.col:'#ffffff')}
function trail(p){const sg=Math.sign(p.vx||1),R=Math.random;
 if(p.kind=='cig'){if(R()<.6)parts.push({x:p.x-sg*30,y:p.y+(R()-.5)*6,vx:-sg*25,vy:-30,g:-40,life:.7,col:'#cfcfcf'});if(R()<.3)parts.push({x:p.x+sg*26,y:p.y,vx:sg*60+R()*80,vy:(R()-.5)*120,g:200,life:.35,col:'#ff9a3c'})}
 if(p.kind=='smoke'&&R()<.9)parts.push({x:p.x+(R()-.5)*p.r,y:p.y+(R()-.5)*p.r*.8,vx:(R()-.5)*60,vy:-20,g:-20,life:.6,col:'#aab0b6'});
 if(p.kind=='book'&&R()<.5)parts.push({x:p.x,y:p.y+(R()-.5)*20,vx:-sg*50,vy:(R()-.5)*160,g:120,life:.9,col:'#ffffff'});
 if(p.kind=='wig'&&R()<.4)parts.push({x:p.x,y:p.y+(R()-.5)*16,vx:-sg*40,vy:(R()-.5)*100,g:80,life:.8,col:'#f4f4f4'});
 if(p.kind=='lap'&&R()<.3)parts.push({x:p.x,y:p.y,vx:-sg*30,vy:0,g:0,life:.4,col:'#cfd6df'});
 if(p.big){shake=Math.max(shake,5);if(R()<.7)dust(p.x-sg*90,1);if(p.kind=='car'&&R()<.8)parts.push({x:p.x-sg*110,y:p.y+R()*30,vx:-sg*160,vy:0,g:0,life:.45,col:R()<.5?'#34e5ff':'#ff4fa3'})}}
function fu(f,o,dt,ctl){
 const g=f.y>=G;f.t+=dt;f.cT=Math.max(0,f.cT-dt);f.land=Math.max(0,(f.land||0)-dt);f.cd=Math.max(0,f.cd-dt);f.rpT-=dt;if(f.st!='idle')f.blk=false;
 if(f.st=='ko')f.vx*=.97;
 else if(f.st=='hit'){f.stun-=dt;f.vx*=.92;if(f.stun<=0){f.st='idle';f.t=0}}
 else if(f.st=='idle'){
  if(g)f.dir=o.x>f.x?1:-1;
  const I=ctl?(f.i==1?(N.mode=='host'?netIn():ai(f,o,dt)):hu()):{l:0,r:0,j:0,p:0,k:0,s:0,m:1};
  f.blk=!!I.b&&g;f.bk=(f.bk||0)*.86;f.vx=f.blk?f.bk:((I.r?1:0)-(I.l?1:0))*f.c.speed*I.m;if(g&&Math.abs(f.vx)>60&&((f.ft=(f.ft||0)-dt)<=0)){f.ft=.17;dust(f.x-f.dir*18,2)}
  if(g&&I.j&&!f.blk){f.vy=-780;dust(f.x,5)}
  if(f.blk){}else if(I.p&&f.cd<=0)atk(f,'punch');else if(I.k&&f.cd<=0)atk(f,'kick');else if(I.s&&f.pw>=100)atk(f,'special');
 }else{
  if(g)f.vx=0;
  const a=AT[f.st];
  if(f.st=='special'){if(PK.includes(f.c.ult)&&!f.fired&&f.t>(f.c.ult=='bus'||f.c.ult=='car'?.4:.3)){f.fired=1;spawnProj(f);shake=8}}
  else if(!f.hit&&f.t>=a.a[0]&&f.t<=a.a[1]&&o.st!='ko'&&Math.abs(o.x-f.x)<a.r&&(o.x-f.x)*f.dir>-10&&Math.abs(o.y-f.y)<90)hurt(f,o,a.dmg*Math.max(.35,1-.22*f.rp),a.kb,f.st=='kick',f.dir);
  if(f.t>=a.d){f.cd=f.st=='special'?0:(f.hit?.12:(f.st=='kick'?.5:.25));f.st='idle';f.t=0}
 }
 f.vy+=2000*dt;f.y+=f.vy*dt;if(f.y>=G){if(f.vy>250&&f.st!='ko'){f.land=.14;dust(f.x)}if(f.vy>500&&f.st!='ko')fx('hit',f.x,f.y-10,1);f.y=G;f.vy=0}
 f.x=Math.max(40,Math.min(W-40,f.x+f.vx*dt));
}
function fxUpd(dt){
 if(ph=='end'&&Math.random()<.5)parts.push({x:Math.random()*W,y:-8,vx:(Math.random()-.5)*120,vy:40,g:120,life:2.4,col:['#ff4d6d','#ffd23f','#2ec4b6','#fff','#ff9f1c'][Math.random()*5|0]});
 for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g||900)*dt;q.life-=dt}parts=parts.filter(q=>q.life>0);
 for(const t of txts)t.life-=dt;txts=txts.filter(t=>t.life>0);
 for(const r of rings){r.r+=dt*1100;r.life-=dt*1.6}rings=rings.filter(r=>r.life>0);
 for(const f of F)if(f.st=='drag'){shake=Math.max(shake,3);if(Math.random()<.5)dust(f.x,1)}}
function upd(dt){
 if((tap.KeyP||tap.Escape)&&N.mode=='cpu'&&(ph=='fight'||ph=='intro'))PAUSED=!PAUSED;
 if(tap.KeyM){MUS=!MUS;uiMusic()}
 if(PAUSED&&N.mode=='cpu')return;
 tt+=dt;pt+=dt;shake*=.86;FLASH=Math.max(0,FLASH-dt);ZM+=((LOCK>=0?1.3:ph=='ko'?1.14:1)-ZM)*Math.min(1,dt*5);CINE+=((LOCK>=0?1:0)-CINE)*Math.min(1,dt*6);
 if(ph=='menu')return;
 if(N.mode=='guest'){gupd(dt);return}
 if(ph=='end'){fxUpd(dt);if(tap.Enter){if(rm)rm.emit('back');toLobby()}return}
 if(ph=='intro'){if(pt>1.5){ph='fight';pt=0}fxUpd(dt);return}
 if(hs>0){hs-=dt;return}
 if(LOCK>=0){LT+=dt;const a=F[1-LOCK];if((!ULT&&!projs.some(p=>p.ult)&&a.st!='special')||LT>6)LOCK=-1}
 if(SLO>0)SLO-=dt;const sd=(LOCK>=0?dt*.6:dt)*(SLO>0?.35:1);
 if(ULT){ultStep(sd);fxUpd(sd);return}
 if(ph=='fight'&&LOCK<0){time-=dt;if(time<=0){time=0;endRound(F[0].hp==F[1].hp?-1:F[0].hp>F[1].hp?0:1)}}
 if(ph=='ko'&&pt>2.6){if(wins[0]>=2||wins[1]>=2){ph='end';pt=0}else{round++;reset()}return}
 const ctl=ph=='fight';
 fu(F[0],F[1],sd,ctl&&LOCK<0);fu(F[1],F[0],sd,ctl&&LOCK<0);   /* nobody acts while an ultimate plays: no free hits on a frozen opponent */
 const dx=F[1].x-F[0].x;if(Math.abs(dx)<46&&F[0].st!='ko'&&F[1].st!='ko'){const p=(46-Math.abs(dx))/2*Math.sign(dx||1);F[0].x-=p;F[1].x+=p}
 for(const p of projs){p.x+=p.vx*sd;p.rot+=sd*20*Math.sign(p.vx);trail(p);
  if(p.kind=='smoke')p.r=Math.min(115,p.r+sd*45);
  if(p.life!==undefined){p.life-=sd;if(p.life<=0)p.dead=1}
  const o=F[1-p.o.i],hx=p.x+(p.fx||0);
  if(!p.decor&&o.st!='ko'&&Math.abs(hx-o.x)<(p.hw||48)+(p.r||0)*.6&&Math.abs(p.y-(o.y-90))<(p.big?130:80)+(p.r||0)*.5){
   hurt(p.o,o,p.dmg,p.big?700:520,true,Math.sign(p.vx));
   if(p.big){o.vy=-420;o.vx=Math.sign(p.vx)*620;p.ult=0;p.decor=1}
   else if(p.kind=='smoke'){p.ult=0;p.decor=1;p.life=.7}
   else p.dead=1;
   hitfx(p,o)}
  if(p.x<-320||p.x>W+320)p.dead=1}
 projs=projs.filter(p=>!p.dead);fxUpd(sd);
}
