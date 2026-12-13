/* Menu, lobby and page chrome. Talks to the game through the globals defined in game.js / net.js. */
(function(){
 const grid=$('grid'),PICK_SFX={tick:()=>snd(1100,.03,'square',0,.035),click:()=>snd(520,.07,'square',260,.07),join:()=>{snd(660,.12,'sine',0,.12);setTimeout(()=>snd(880,.18,'sine',0,.12),110)},ready:()=>snd(740,.1,'triangle',200,.1)};
 const ULT_TEXT={star:'Launches the opponent into the sky, then drops a star on them.',flag:'Raises a flag over the opponent and slams it down on them.',tch:'A teacher drags the opponent across the arena and throws them into the wall.',cig:'Throws a lit cigarette that flies straight across the screen.',lap:'Hurls a silver laptop at the opponent.',book:'Throws a spinning maths book.',bus:'A bus drives through the arena and runs them over.',car:'A neon sports car rams the opponent (wanted level included).',wig:'Throws a spinning white wig.',smoke:'Blows a growing smoke cloud at the opponent.',orb:'Fires an energy wave.'};
 const STAGES_UI=[{n:'Tower Block',img:'assets/backgrounds/tower-block.jpg'},{n:'Main Gate',img:'assets/backgrounds/main-gate.jpg'},{n:'Campus',img:'',css:'linear-gradient(#4f9be0,#dff1fb 55%,#cdbfa6 56%,#a99a82)'}];
 let prev={g:false,ready:0},lastPick=-1;

 /* ---- small helpers ---- */
 function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;$('toasts').appendChild(t);setTimeout(()=>t.remove(),3100)}
 function note(m,err){const e=$('st');e.textContent=m||'';e.classList.toggle('err',err!==undefined?!!err:/could not|not available|failed|left/i.test(m||''))}
 function uiMusic(){$('bMus').textContent='Music: '+(MUS?'on':'off')}
 function copyText(t,ok){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(ok),()=>{prompt('Copy this:',t)})}
 const invite=()=>location.origin+location.pathname+'#'+N.code.toUpperCase();
 function show(id){
  document.body.dataset.screen=id||'game';
  for(const s of document.querySelectorAll('#ui section'))s.hidden=s.id!=id;
  if(!id){$('bPause').hidden=N.mode!='cpu';$('rot').hidden=!(matchMedia('(pointer:coarse)').matches&&innerHeight>innerWidth&&!show.dismissed)}else $('rot').hidden=true;
  scrollTo(0,0)}
 Object.assign(window,{show,note,toast,uiMusic});

 /* ---- portraits and decorative strips ---- */
 function art(){buildGrid();buildStrip();spot(sp);renderLobby()}
 function buildStrip(){const s=$('strip');s.innerHTML='';CH.forEach(c=>s.appendChild(portrait(c,64)))}
 function buildGrid(){grid.innerHTML='';CH.forEach((c,i)=>{const b=document.createElement('button');b.className='ch';b.dataset.i=i;b.appendChild(portrait(c,68));const n=document.createElement('span');n.textContent=c.name;b.appendChild(n);
  b.onclick=()=>{PICK_SFX.click();pick(i)};b.onpointerenter=()=>PICK_SFX.tick();grid.appendChild(b)})}
 function pick(i){if(i===mypick)return;mypick=i;if(rm)rm.presence({pick:i});renderLobby()}

 /* spotlight on the home screen: cycles through the fighters (names and stats only; ultimates stay in the lobby) */
 let sp=0,spHover=false;
 function spot(i){sp=i;const c=CH[i],cv=$('spotCv'),s=116;cv.width=cv.height=s*2;cv.style.width=cv.style.height=s+'px';const x=cv.getContext('2d');x.scale(2,2);paint(x,c,s);
  $('spotNo').textContent='FIGHTER '+String(i+1).padStart(2,'0')+' / '+CH.length;$('spotName').textContent=c.name;
  $('spSpd').style.width=Math.round(30+70*(c.speed-285)/45)+'%';$('spPow').style.width=Math.round(30+70*(c.pow-.9)/.36)+'%';
  const e=$('spot');e.classList.remove('swap');void e.offsetWidth;e.classList.add('swap')}
 $('spot').onmouseenter=()=>spHover=true;$('spot').onmouseleave=()=>spHover=false;
 $('spot').onclick=()=>{PICK_SFX.click();N.mode='cpu';mypick=sp;toLobby()};
 setInterval(()=>{if(document.body.dataset.screen==='menu'&&!document.hidden&&!spHover)spot((sp+1)%CH.length)},3200);
 /* acknowledgement (opens the full text) */
 const ack=$('ack');$('bAck').onclick=()=>ack.showModal();$('ackX').onclick=()=>ack.close();$('ackOk').onclick=()=>ack.close();
 ack.addEventListener('click',e=>{if(e.target===ack)ack.close()});
 CH.forEach(c=>{if(c.img)c.img.addEventListener('load',art)});
 $('stagePick').innerHTML=STAGES_UI.map((s,i)=>'<button class="stage-opt" data-s="'+i+'" style="background-image:'+(s.img?'url('+s.img+')':s.css)+'"><span>'+s.n+'</span></button>').join('');
 $('stagePick').onclick=e=>{const b=e.target.closest('.stage-opt');if(!b||b.disabled)return;PICK_SFX.click();STG=+b.dataset.s;renderLobby()};
 $('difSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;PICK_SFX.click();dif=b.dataset.d;renderLobby()};

 /* ---- lobby ---- */
 function slot(el,ci,role,name,status,cls){
  el.innerHTML='';
  const cv=ci>=0?portrait(CH[ci],64):(()=>{const k=document.createElement('canvas');k.width=k.height=128;k.style.width=k.style.height='64px';k.style.borderRadius='10px';const x=k.getContext('2d');x.scale(2,2);x.fillStyle='#2a1a40';x.fillRect(0,0,64,64);x.fillStyle='rgba(255,255,255,.35)';x.font='36px Anton,Impact';x.textAlign='center';x.fillText('?',32,46);return k})();
  const w=document.createElement('div');w.className='who';
  w.innerHTML='<span class="role"></span><span class="nm"></span><span class="stt"><i class="dot '+(cls||'')+'"></i><span></span></span>';
  w.querySelector('.role').textContent=role;w.querySelector('.nm').textContent=name;w.querySelector('.stt span').textContent=status;
  el.appendChild(cv);el.appendChild(w)}
 function renderLobby(){
  const net=N.mode!='cpu',[h,g]=net?pl():[null,null],host=N.mode!='guest';
  $('roomBox').hidden=!net;$('practiceTitle').hidden=net;$('difRow').hidden=net;
  if(net){const code=N.code.toUpperCase();const t=$('codeTiles');if(t.dataset.c!==code){t.dataset.c=code;t.innerHTML=[...code].map(ch=>'<b>'+ch+'</b>').join('')}$('bShare').hidden=!navigator.share}
  const hp=host?mypick:(h?vi(h.presence.pick):0),gp=N.mode=='guest'?mypick:(g?vi(g.presence.pick):-1);
  const gReady=!!(g&&g.presence.ready);
  slot($('s1'),hp,net?'PLAYER 1 · HOST':'YOU',CH[hp].name,net?(host?'You · host':(h?'Host connected':'Connecting...')):'Ready',net&&!h&&!host?'wait':'ready');
  if(net)slot($('s2'),g?gp:-1,'PLAYER 2',g?CH[gp].name:'Waiting...',g?(host?(gReady?'Ready':'Choosing a fighter'):'You'+(gReady?' · ready':'')):'Share the room code',g?(gReady?'ready':'wait'):'wait');
  else slot($('s2'),-1,'OPPONENT','CPU','Random fighter · '+dif.toLowerCase(),'ready');
  const opp=net?(host?gp:hp):-1;
  [...grid.children].forEach((b,i)=>{b.classList.toggle('on',i==mypick);let t=b.querySelector('.tag2');if(i==opp&&opp>=0&&i!=mypick){if(!t){t=document.createElement('em');t.className='tag2';b.appendChild(t)}t.textContent=host?'P2':'P1'}else if(t)t.remove()});
  /* fighter preview */
  const c=CH[mypick],pv=$('preview');
  if(lastPick!==mypick){lastPick=mypick;const cv=$('pvCanvas'),s=104;cv.width=cv.height=s*2;cv.style.width=cv.style.height=s+'px';const x=cv.getContext('2d');x.scale(2,2);paint(x,c,s);
   $('pvName').textContent=c.name;$('pvSub').textContent=c.img?'Custom face':'Cartoon face (send a photo)';
   $('stSpd').style.width=Math.round(30+70*(c.speed-285)/45)+'%';$('stPow').style.width=Math.round(30+70*(c.pow-.9)/.36)+'%';
   $('ultName').textContent=c.special;$('ultDesc').textContent=ULT_TEXT[c.ult]||'';
   pv.classList.remove('pop');void pv.offsetWidth;pv.classList.add('pop')}
  [...$('stagePick').children].forEach(b=>{b.classList.toggle('on',+b.dataset.s===STG);b.disabled=!host});
  [...$('difSeg').children].forEach(b=>b.classList.toggle('on',b.dataset.d===dif));
  /* buttons */
  $('bReady').hidden=N.mode!='guest';$('bReady').textContent=gReady&&N.mode=='guest'?'Not ready':'I am ready';
  $('bStart').hidden=!host;$('bStart').disabled=net&&!gReady;$('bStart').textContent=net&&!g?'Waiting for a friend':net&&!gReady?'Waiting for ready':'Start fight';
  $('hint').textContent=N.mode=='host'?'Share the room code or the invite link. Your friend joins, picks a fighter and presses Ready.':N.mode=='guest'?'Pick a fighter, press Ready, then wait for the host to start the fight.':'Pick your fighter, choose a stage and a CPU level, then start.';
  /* friendly toasts when something changes in the room */
  if(host&&net){if(!!g&&!prev.g){toast('A friend joined the room!');PICK_SFX.join()}if(prev.g&&!g)toast('Your friend left the room');if(gReady&&!prev.ready){toast('Your friend is ready!');PICK_SFX.ready()}}
  prev={g:!!g,ready:gReady?1:0};
 }
 window.renderLobby=renderLobby;

 /* ---- buttons ---- */
 const code5=()=>Array.from({length:5},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.random()*31|0]).join('');
 const parseCode=v=>{v=String(v||'');const m=v.match(/#([a-zA-Z0-9]{3,12})\s*$/);return(m?m[1]:v).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12)};
 $('bCreate').onclick=()=>{PICK_SFX.click();note('Creating room...');openRoom(code5(),true)};
 $('bJoin').onclick=()=>{PICK_SFX.click();const c=parseCode($('code').value);if(c.length<3)return note('Type the room code first.',true);note('Joining room...');openRoom(c,false)};
 $('code').addEventListener('keydown',e=>{if(e.key=='Enter')$('bJoin').click()});
 $('code').addEventListener('input',e=>{const c=parseCode(e.target.value);if(c!==e.target.value.toLowerCase())e.target.value=c.toUpperCase()});
 $('bCpu').onclick=()=>{PICK_SFX.click();N.mode='cpu';mypick=mypick||0;toLobby()};
 $('bLeave').onclick=()=>{PICK_SFX.click();if(N.mode=='cpu'){show('menu');note('')}else leave('')};
 $('bReady').onclick=()=>{PICK_SFX.click();const g=pl()[1],r=g&&g.presence.ready?0:1;rm.presence({ready:r});renderLobby()};
 $('bStart').onclick=()=>{PICK_SFX.click();
  if(N.mode=='cpu'){beginMatch(mypick,Math.random()*CH.length|0);return}
  const g=pl()[1];if(!g||!g.presence.ready)return;const b=vi(g.presence.pick);
  rm.emit('start',{a:mypick,b,s:STG}).catch(()=>{});beginMatch(mypick,b)};
 $('bCopy').onclick=()=>copyText(N.code.toUpperCase(),'Room code copied');
 $('bInvite').onclick=()=>copyText(invite(),'Invite link copied');
 $('bShare').onclick=()=>navigator.share&&navigator.share({title:'IIC Lafda',text:'Join my IIC Lafda room!',url:invite()}).catch(()=>{});
 $('bMus').onclick=()=>{unlock();MUS=!MUS;uiMusic()};
 const fs=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen();else (d.documentElement.requestFullscreen||(()=>0)).call(d.documentElement)};
 $('bFs').onclick=fs;$('bFs2').onclick=fs;
 $('bPause').onclick=()=>{if(N.mode=='cpu'&&(ph=='fight'||ph=='intro'))PAUSED=!PAUSED;$('bPause').textContent=PAUSED?'Resume':'Pause'};
 $('bQuit').onclick=()=>{PAUSED=0;$('bPause').textContent='Pause';if(N.mode=='cpu')toLobby();else if(N.mode=='host'){rm.emit('back',{}).catch(()=>{});toLobby()}else leave('You left the match.')};
 $('rotX').onclick=()=>{show.dismissed=1;$('rot').hidden=true};
 /* keyboard: arrows pick a fighter, Enter confirms, while the lobby is open */
 addEventListener('keydown',e=>{
  if(document.body.dataset.screen!=='lobby'||e.target.tagName==='INPUT')return;
  const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[e.code];
  if(d){e.preventDefault();pick(Math.max(0,Math.min(CH.length-1,mypick+d)));PICK_SFX.tick()}
  else if(e.code==='Enter'&&document.activeElement.tagName!=='BUTTON'){const b=$('bStart').hidden?$('bReady'):$('bStart');if(!b.disabled)b.click()}});
 /* glow the ULT button when your power bar is full */
 setInterval(()=>{const me=F[N.mode=='guest'?1:0];$('pad').classList.toggle('ult-ready',!!(me&&ph!='menu'&&me.pw>=100))},150);

 /* ---- floating background sparks (cheap, pauses when hidden) ---- */
 (function(){const cv=$('fxc'),x=cv.getContext('2d');let w=0,h=0,ps=[];
  const size=()=>{w=cv.width=innerWidth;h=cv.height=innerHeight;ps=Array.from({length:Math.min(46,Math.round(w*h/30000))},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.6,v:.15+Math.random()*.5,a:.15+Math.random()*.45,c:Math.random()<.5?'255,210,63':'74,216,255'}))};
  size();addEventListener('resize',size);
  (function loop(){requestAnimationFrame(loop);if(document.hidden||document.body.dataset.screen==='game')return;x.clearRect(0,0,w,h);
   for(const p of ps){p.y-=p.v;p.x+=Math.sin(p.y/60)*.25;if(p.y<-8){p.y=h+8;p.x=Math.random()*w}x.fillStyle='rgba('+p.c+','+p.a+')';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}})()})();

 /* ---- start-up ---- */
 const touchy=()=>document.body.classList.toggle('touch',navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<=900);touchy();addEventListener('resize',touchy);
 $('chipF').textContent=CH.length+' fighters';art();show('menu');uiMusic();startLoop();
 CH.forEach(c=>c.img&&c.img.addEventListener('load',art));
 const q=location.hash.replace('#','');
 Net.ready().then(ok=>{
  $('netPill').className='pill '+(ok?'ok':'bad');
  $('netTxt').textContent=ok?'Online · '+Net.label():'Offline (practice only)';
  $('bCreate').disabled=!ok;$('bJoin').disabled=!ok;
  if(!ok)note('Online play could not start here. Practice mode still works.',true);
  else if(q.length>=3){$('code').value=parseCode(q).toUpperCase();note('Invite found. Press Join to enter the room.');toast('Invite link detected')}
 });
})();
