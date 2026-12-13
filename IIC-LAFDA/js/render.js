/* Drawing: stages, fighters, effects, HUD, and the main loop. */
/* ---- drawing ---- */
function T(s,x,y,sz,fill,al='center',st='#2a0f1e'){X.font=sz+'px Anton,Impact,sans-serif';X.textAlign=al;X.lineJoin='round';X.lineWidth=sz/7;X.strokeStyle=st;X.strokeText(s,x,y);X.fillStyle=fill;X.fillText(s,x,y)}
function sky(){
 let g=X.createLinearGradient(0,0,0,340);g.addColorStop(0,'#4f9be0');g.addColorStop(.6,'#a9d6f5');g.addColorStop(1,'#e8f3f6');X.fillStyle=g;X.fillRect(0,0,W,340);
 g=X.createRadialGradient(820,50,10,820,50,280);g.addColorStop(0,'rgba(255,246,214,.9)');g.addColorStop(1,'rgba(255,246,214,0)');X.fillStyle=g;X.fillRect(0,0,W,340);
 for(let i=0;i<5;i++){const cx=((tt*6+i*230)%1250)-150,cy=44+(i*37)%90;
  for(const [dx,dy,r] of [[0,0,34],[34,-8,28],[-32,4,24],[62,6,22]]){const rg=X.createRadialGradient(cx+dx,cy+dy,2,cx+dx,cy+dy,r);rg.addColorStop(0,'rgba(255,255,255,.9)');rg.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=rg;X.fillRect(cx+dx-r,cy+dy-r,r*2,r*2)}}}
function buildBG(){
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 const lin=(x0,y0,x1,y1,st)=>{const g=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,col])=>g.addColorStop(o,col));return g};
 for(let i=0;i<22;i++){const cx=i*46+rnd()*20,r=26+rnd()*20;x.fillStyle=lin(0,300-r,0,330,[[0,'#82b08a'],[1,'#5b8a68']]);x.beginPath();x.arc(cx,318,r,0,7);x.fill()}
 const bx=200,bw=560,top=70,bot=334;
 x.fillStyle=lin(bx+100,0,bx+bw-100,0,[[0,'#bccad0'],[1,'#d6dfe3']]);x.fillRect(bx+100,44,bw-200,34);
 x.fillStyle='#8f9fa8';x.fillRect(bx+94,38,bw-188,7);x.fillStyle='#eef3f5';x.fillRect(bx+94,38,bw-188,2);
 x.fillStyle=lin(bx,0,bx+bw,0,[[0,'#b3c2c9'],[.45,'#d9e1e4'],[1,'#cfd9dd']]);x.fillRect(bx,top,bw,bot-top);
 x.fillStyle='#8f9fa8';x.fillRect(bx-8,top-9,bw+16,10);x.fillStyle='#eef3f5';x.fillRect(bx-8,top-9,bw+16,2);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(bx,top+1,bw,8);
 for(let r=1;r<6;r++){const y=top+r*50-8;x.fillStyle='rgba(60,80,90,.35)';x.fillRect(bx,y,bw,3);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(bx,y+3,bw,2)}
 for(const px of [bx,bx+bw/3-6,bx+2*bw/3+6,bx+bw-16]){x.fillStyle=lin(px,0,px+16,0,[[0,'#e6edf0'],[1,'#a9b8bf']]);x.fillRect(px,top,16,bot-top)}
 const win=(wx,wy)=>{x.fillStyle='#eef3f5';x.fillRect(wx-3,wy-3,48,38);x.fillStyle=lin(0,wy,0,wy+32,[[0,'#6e8ea3'],[.5,'#2f4556'],[1,'#1a2733']]);x.fillRect(wx,wy,42,32);x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(wx+4,wy+32);x.lineTo(wx+20,wy);x.lineTo(wx+30,wy);x.lineTo(wx+14,wy+32);x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(wx-3,wy+35,48,3)};
 const ac=(ax,ay)=>{x.fillStyle='rgba(0,0,0,.22)';x.fillRect(ax+1,ay+11,14,3);x.fillStyle='#f1f4f5';x.fillRect(ax,ay,14,10);x.fillStyle='#b8c2c7';x.fillRect(ax+2,ay+6,10,2)};
 for(let r=0;r<5;r++)for(let k=0;k<3;k++){const wy=top+16+r*50;win(bx+26+k*60,wy);win(bx+bw-200+k*60,wy);if((r+k)%3==0)ac(bx+26+k*60+46,wy+8);if((r+k)%2==1)ac(bx+bw-200+k*60+46,wy+8)}
 x.fillStyle=lin(0,top,0,270,[[0,'#2a3748'],[1,'#0d131b']]);x.fillRect(430,top,100,200);
 x.fillStyle='rgba(140,170,200,.13)';for(let i=1;i<5;i++)x.fillRect(430+i*20,top,1,200);for(let j=1;j<8;j++)x.fillRect(430,top+j*25,100,1);
 x.fillStyle='rgba(255,255,255,.22)';x.fillRect(430,top,2,200);x.fillRect(528,top,2,200);
 x.fillStyle='#fff';x.beginPath();x.moveTo(462,96);x.lineTo(498,96);x.lineTo(498,124);x.quadraticCurveTo(480,142,462,124);x.fill();
 x.fillStyle='#d62839';x.beginPath();x.moveTo(465,99);x.lineTo(480,99);x.lineTo(480,118);x.lineTo(465,118);x.fill();x.fillRect(480,118,15,6);
 x.fillStyle='#2b59c3';x.fillRect(480,99,15,19);x.beginPath();x.moveTo(465,118);x.lineTo(480,118);x.lineTo(480,130);x.quadraticCurveTo(470,126,465,118);x.fill();
 x.textAlign='center';x.shadowColor='#000';x.shadowBlur=3;x.fillStyle='#f4f7f8';x.font='14px Anton,Impact,sans-serif';x.fillText('ITAHARI',480,160);
 x.font='9px Anton,Impact,sans-serif';x.fillText('INTERNATIONAL',480,173);x.fillText('COLLEGE',480,185);x.font='8px Anton,Impact,sans-serif';x.fillStyle='#cfd9de';x.fillText('TOWER BLOCK',480,238);x.shadowBlur=0;
 x.fillStyle='#10161d';x.fillRect(440,274,80,60);x.fillStyle='#e8eef0';x.fillRect(434,268,92,8);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(434,276,92,4);
 const tree=(tx,ty,r)=>{x.fillStyle=lin(tx-8,0,tx+8,0,[[0,'#3d2b1f'],[1,'#7a5a40']]);x.fillRect(tx-8,ty+r*.4,16,340-ty);
  for(let i=0;i<46;i++){const a=rnd()*6.28,d=Math.sqrt(rnd())*r,px=tx+Math.cos(a)*d*1.2,py=ty+Math.sin(a)*d*.9,rr=r*(.22+rnd()*.2);x.fillStyle=['#2b6330','#3a7d3c','#4b9448'][rnd()*3|0];x.beginPath();x.arc(px,py,rr,0,7);x.fill()}
  for(let i=0;i<22;i++){const a=rnd()*6.28,d=Math.sqrt(rnd())*r*.9,px=tx+Math.cos(a)*d*1.2+r*.12,py=ty+Math.sin(a)*d*.9-r*.14;x.fillStyle='rgba(150,215,100,.55)';x.beginPath();x.arc(px,py,r*.1+rnd()*r*.08,0,7);x.fill()}};
 tree(900,150,95);tree(50,190,70);
 x.fillStyle=lin(0,296,0,336,[[0,'#8db4b8'],[1,'#5f8a90']]);x.fillRect(0,300,W,36);x.fillStyle='#a9cbce';x.fillRect(0,298,W,3);
 for(let i=0;i<W;i+=120){x.fillStyle=lin(i,0,i+18,0,[[0,'#a9cbce'],[1,'#527d83']]);x.fillRect(i,288,18,48);x.fillStyle='#cfe0e2';x.fillRect(i-2,285,22,4)}
 x.fillStyle=lin(0,296,0,336,[[0,'#2b4636'],[1,'#17261c']]);x.fillRect(344,296,272,40);
 x.strokeStyle='#222c33';x.lineWidth=3;for(let i=0;i<=30;i++){const bxx=346+i*9;x.beginPath();x.moveTo(bxx,300);x.lineTo(bxx,336);x.stroke();x.fillStyle='#222c33';x.beginPath();x.moveTo(bxx-3,300);x.lineTo(bxx,293);x.lineTo(bxx+3,300);x.fill()}
 x.fillRect(344,308,272,3);x.fillRect(344,328,272,3);
 for(const gx of [330,616]){x.fillStyle=lin(gx,0,gx+16,0,[[0,'#a9cbce'],[1,'#527d83']]);x.fillRect(gx,284,16,52);x.fillStyle='#cfe0e2';x.fillRect(gx-2,281,20,4)}
 const sx=748;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(sx+4,274,104,48);x.fillStyle=lin(0,270,0,318,[[0,'#ffffff'],[1,'#dfe7ea']]);x.fillRect(sx,270,104,48);x.strokeStyle='#2b59c3';x.lineWidth=3;x.strokeRect(sx,270,104,48);
 x.fillStyle='#d62839';x.fillRect(sx+7,278,7,16);x.fillStyle='#2b59c3';x.fillRect(sx+14,278,7,16);x.fillStyle='#10283d';x.textAlign='left';x.font='11px Anton,Impact,sans-serif';x.fillText('ITAHARI',sx+27,290);x.font='8px Anton,Impact,sans-serif';x.fillText('INTERNATIONAL COLLEGE',sx+7,308);
 x.fillStyle=lin(0,336,0,H,[[0,'#cdbfa6'],[1,'#a99a82']]);x.fillRect(0,336,W,H-336);
 for(let r=0;r<8;r++){const y0=336+204*Math.pow(r/8,1.5),y1=336+204*Math.pow((r+1)/8,1.5),w=50+r*16;for(let xx=-(w*8)+480%w-(r%2)*w;xx<W+w;xx+=w){if(((xx/w|0)+r)%2==0){x.fillStyle='rgba(90,70,50,.12)';x.fillRect(xx,y0,w,y1-y0)}}x.fillStyle='rgba(70,55,40,.22)';x.fillRect(0,y1,W,1.5)}
 for(let i=0;i<650;i++){x.fillStyle=rnd()<.5?'rgba(60,45,30,.16)':'rgba(255,250,235,.16)';x.fillRect(rnd()*W,336+rnd()*(H-336),2,2)}
 let g=lin(0,336,0,372,[[0,'rgba(30,25,20,.4)'],[1,'rgba(30,25,20,0)']]);x.fillStyle=g;x.fillRect(0,336,W,36);
 x.fillStyle='rgba(30,40,25,.22)';x.beginPath();x.ellipse(880,352,130,15,0,0,7);x.fill();x.beginPath();x.ellipse(90,356,100,13,0,0,7);x.fill();
 x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=4;x.beginPath();x.ellipse(480,468,260,48,0,0,7);x.stroke();x.beginPath();x.ellipse(480,468,150,28,0,0,7);x.stroke();
 return c}
const IMGS=['assets/backgrounds/tower-block.jpg','assets/backgrounds/main-gate.jpg'];
const STAGES=[{n:'Tower Block',i:0,fy:400,fl:['#c4b69c','#b5a68a']},{n:'Main Gate',i:1,fy:430,fl:['#bdb09b','#aa9c86']},{n:'Campus (realistic)',i:-1}];
let STG=2,BGS={};
const PH=IMGS.map(u=>{const m=new Image();m.onload=()=>{BGS={}};m.src=u;return m});
function buildPhoto(st){
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.drawImage(PH[st.i],0,0,W,H);
 let g=x.createLinearGradient(0,0,0,130);g.addColorStop(0,'rgba(10,5,25,.5)');g.addColorStop(1,'rgba(10,5,25,0)');x.fillStyle=g;x.fillRect(0,0,W,130);
 const fy=st.fy,hh=H-fy;
 x.fillStyle=st.fl[0];x.fillRect(0,fy,W,hh);
 for(let r=0;r<8;r++){const y0=fy+hh*Math.pow(r/8,1.5),y1=fy+hh*Math.pow((r+1)/8,1.5),w=44+r*16;for(let xx=-(w*8)+480%w-(r%2)*w;xx<W+w;xx+=w){if(((xx/w|0)+r)%2==0){x.fillStyle=st.fl[1];x.fillRect(xx,y0,w,y1-y0)}}}
 g=x.createLinearGradient(0,fy,0,fy+40);g.addColorStop(0,'rgba(0,0,0,.28)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,fy,W,40);
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=4;x.beginPath();x.ellipse(480,468,260,48,0,0,7);x.stroke();x.beginPath();x.ellipse(480,468,150,28,0,0,7);x.stroke();
 return c}
function bg(){
 const st=STAGES[STG],ok=st.i>=0&&PH[st.i].complete&&PH[st.i].naturalWidth>0,key=ok?STG:'d';
 if(!BGS[key])BGS[key]=ok?buildPhoto(st):buildBG();
 if(!ok)sky();
 X.drawImage(BGS[key],0,0)}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{BGS={}});
function dF(f){
 const c=f.c,ko=f.st=='ko',at=f.st=='punch'||f.st=='kick'||f.st=='special';
 X.save();X.translate(f.x,f.y);X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=8;
 X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(0,G-f.y>0?G-f.y:0,40,9,0,0,7);X.fill();
 X.scale(f.dir,1);if(f.land>0)X.scale(1+f.land*1.2,1-f.land*1.4);if(f.st=='hit'&&f.t<.09)X.filter='brightness(2.4)';const win=ph=='end'&&wins[f.i]>wins[1-f.i];if(win)X.translate(0,-Math.abs(Math.sin(tt*5))*22);
 const air=f.y<G-2,walk=f.st=='idle'&&Math.abs(f.vx||0)>10,bob=f.st=='idle'?Math.sin(tt*7)*2.5:0;
 if(ko)X.rotate(-Math.min(1,f.t*3)*1.45);else if(f.st=='fly'){X.translate(0,-90);X.rotate(tt*9);X.translate(0,90)}else if(f.st=='drag')X.rotate(.55);else if(f.st=='hit')X.rotate(-.22);else if(at)X.rotate(.08);
 if(f.pw>=100&&!ko){X.fillStyle='rgba(255,220,80,'+(.2+.1*Math.sin(tt*10))+')';X.beginPath();X.ellipse(0,-90,72,112,0,0,7);X.fill()}
 X.lineCap='round';X.strokeStyle=c.pants;X.lineWidth=20;
 const sw=walk?Math.sin(tt*14)*16:0;
 X.beginPath();X.moveTo(-10,-62);X.lineTo(-12-sw,-6-(air?18:0));X.stroke();
 if(f.st=='kick'){const p=Math.sin(Math.PI*Math.min(1,f.t/.45));X.beginPath();X.moveTo(10,-62);X.lineTo(10+105*p,-62-18*p);X.stroke();X.fillStyle=c.skin;X.beginPath();X.arc(12+105*p,-62-18*p,11,0,7);X.fill()}
 else{X.beginPath();X.moveTo(10,-62);X.lineTo(12+sw,-6-(air?26:0));X.stroke()}
 X.strokeStyle=c.skin;X.lineWidth=14;X.beginPath();X.moveTo(-16,-118+bob);X.lineTo(-24,-84+bob);X.stroke();
 X.fillStyle=c.color;X.beginPath();X.roundRect(-27,-128+bob,54,72,14);X.fill();
 const hy=-152+bob;
 const im=c.img;if(im&&im.complete&&im.naturalWidth){X.save();X.scale(f.dir,1);const sw=66,sh=sw*im.naturalHeight/im.naturalWidth;X.drawImage(im,-sw/2,hy-sh*.56,sw,sh);X.restore()}else{
X.fillStyle=c.skin;X.beginPath();X.arc(0,hy,27,0,7);X.fill();
 X.fillStyle=c.hair;X.beginPath();X.arc(0,hy-4,27,Math.PI,0);X.fill();
 X.fillStyle='#222';X.beginPath();X.arc(9,hy+2,3.2,0,7);X.arc(19,hy+2,3.2,0,7);X.fill();
 if(f.st=='hit'||f.st=='special'||f.st=='fly'||ko){X.beginPath();X.ellipse(14,hy+14,5,6,0,0,7);X.fill()}else{X.strokeStyle='#222';X.lineWidth=3;X.beginPath();X.moveTo(9,hy+14);X.lineTo(19,hy+13);X.stroke()}}
 let ax=36,ay=-100+bob;
 if(f.st=='punch'){const p=Math.sin(Math.PI*Math.min(1,f.t/.3));ax=30+80*p;ay=-112}else if(f.st=='special'){ax=62;ay=-112}else if(f.blk){ax=34;ay=-138}else if(win){ax=30;ay=-178}
 X.strokeStyle=c.skin;X.lineWidth=14;X.beginPath();X.moveTo(16,-116+bob);X.lineTo(ax,ay);X.stroke();
 X.fillStyle=c.skin;X.beginPath();X.arc(ax,ay,10,0,7);X.fill();if(f.blk){X.strokeStyle='rgba(143,211,255,.7)';X.lineWidth=5;X.beginPath();X.arc(26,-100,66,-1.1,1.1);X.stroke()}
 X.restore();
}
function bar(x,y,w,h,v,dv,col,left){
 X.fillStyle='#240f1c';X.fillRect(x-3,y-3,w+6,h+6);
 const a=w*dv/100,b=w*v/100;
 X.fillStyle='#e23b3b';X.fillRect(left?x+w-a:x,y,a,h);
 X.fillStyle=col;X.fillRect(left?x+w-b:x,y,b,h);
}
function hud(){
 for(const f of F){
  const L=f.i==0,x=L?90:540;f.dh+=(f.hp-f.dh)*.08;{const px=L?20:880;X.save();X.beginPath();X.roundRect(px,10,60,60,10);X.clip();X.translate(px,10);paint(X,f.c,60);X.restore();X.strokeStyle='#ffe9c7';X.lineWidth=3;X.beginPath();X.roundRect(px,10,60,60,10);X.stroke()}
  bar(x,46,330,24,f.hp,f.dh,'#ffd23f',L);
  T(f.c.name+(f.i==1&&N.mode=='cpu'?' (CPU)':''),L?x:x+330,36,24,f.c.color,L?'left':'right');
  for(let r=0;r<2;r++){X.fillStyle=wins[f.i]>r?'#ffd23f':'#240f1c';X.strokeStyle='#ffe9c7';X.lineWidth=2;X.beginPath();X.arc((L?x+10:x+320)+(L?r*22:-r*22),88,7,0,7);X.fill();X.stroke()}
  const full=f.pw>=100;bar(x,H-34,330,12,f.pw,f.pw,full?'#fff2a8':f.c.sc,L);if(full){X.strokeStyle='rgba(255,242,168,'+(.5+.5*Math.sin(tt*10))+')';X.lineWidth=3;X.strokeRect(x-4,H-38,338,20)}
  T(full?'ULTIMATE READY':'POWER',L?x:x+330,H-42,16,full?'#fff2a8':'#ffe9c7',L?'left':'right');
  if(f.combo>=2&&f.cT>0)T(f.combo+' HITS',L?x:x+330,130,34,'#ffd23f',L?'left':'right');
 }
 T(Math.ceil(time),480,66,52,'#fff2a8');
}
function drawP(p){
 const k=p.kind,sg=Math.sign(p.vx||1);
 X.save();X.translate(p.x,p.y);
 if(k=='lap'){X.rotate(p.rot);X.fillStyle='#aeb4bd';X.beginPath();X.roundRect(-30,6,60,9,3);X.fill();X.fillStyle='#d3d8e0';X.beginPath();X.roundRect(-28,-32,56,40,4);X.fill();X.fillStyle='#1b2230';X.beginPath();X.roundRect(-24,-28,48,32,2);X.fill()}
 else if(k=='cig'){X.scale(sg,1);X.rotate(Math.sin(tt*18)*.18);X.fillStyle='#d98a2b';X.fillRect(-30,-4.5,16,9);X.fillStyle='#f7f4ea';X.fillRect(-14,-4.5,36,9);X.fillStyle='#ff4a1c';X.shadowColor='#ff7a1a';X.shadowBlur=14;X.fillRect(22,-4.5,7,9);X.shadowBlur=0}
 else if(k=='book'){X.rotate(p.rot);X.fillStyle='#fff';X.fillRect(-20,-17,42,34);X.fillStyle='#2d6cdf';X.fillRect(-22,-18,42,36);X.fillStyle='#1c4ba8';X.fillRect(-22,-18,8,36);X.fillStyle='#f4f7ff';X.fillRect(-9,-11,24,16);X.fillStyle='#1c2a55';X.font='9px Anton,Impact,sans-serif';X.textAlign='center';X.fillText('MATHS',3,0);X.fillStyle='#fff';X.font='11px Anton,Impact,sans-serif';X.fillText('x\u00B2+y\u00B2',4,13)}
 else if(k=='wig'){X.rotate(p.rot);X.fillStyle='#e3c9ad';X.beginPath();X.ellipse(0,9,22,9,0,0,7);X.fill();for(const [dx,dy,r,c] of [[-15,0,12,'#e8e8e8'],[0,-8,15,'#fafafa'],[15,0,12,'#e8e8e8'],[-8,6,10,'#f2f2f2'],[9,7,10,'#dcdcdc'],[0,2,11,'#ffffff']]){X.fillStyle=c;X.beginPath();X.arc(dx,dy,r,0,7);X.fill()}X.strokeStyle='#cfcfcf';X.lineWidth=2;for(let i=-2;i<=2;i++){X.beginPath();X.moveTo(i*9,4);X.lineTo(i*11,20);X.stroke()}}
 else if(k=='smoke'){const r=(p.r||30)+10,f=p.life!==undefined?Math.min(1,p.life/.7):(p.fade===undefined?1:p.fade);X.globalAlpha=.6*f;for(let i=0;i<9;i++){const a=i*2.4+tt*.6,d=r*.45;X.fillStyle=i%2?'#c9ced3':'#e6e9ec';X.beginPath();X.arc(Math.cos(a)*d,Math.sin(a)*d*.8,r*.55,0,7);X.fill()}X.fillStyle='#8d949b';X.beginPath();X.arc(0,0,r*.4,0,7);X.fill()}
 else if(k=='bus'){X.translate(0,Math.sin(tt*30)*1.5);X.save();X.scale(sg,1);
  X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(0,68,130,10,0,0,7);X.fill();
  X.fillStyle='#e8b923';X.beginPath();X.roundRect(-125,-52,250,98,14);X.fill();
  X.fillStyle='#c4202b';X.fillRect(-125,4,250,24);
  X.fillStyle='#7ec8e3';for(let i=0;i<5;i++)X.fillRect(-112+i*34,-40,26,26);
  X.beginPath();X.roundRect(62,-42,52,40,6);X.fill();
  X.fillStyle='#fff7c2';X.beginPath();X.arc(121,30,6,0,7);X.fill();
  for(const wx of [-80,70]){X.fillStyle='#1c1c1c';X.beginPath();X.arc(wx,48,20,0,7);X.fill();X.fillStyle='#8c8c8c';X.beginPath();X.arc(wx,48,8,0,7);X.fill()}
  X.restore();X.fillStyle='#fff';X.strokeStyle='#5a0d12';X.lineWidth=3;X.font='20px Anton,Impact,sans-serif';X.textAlign='center';X.strokeText('KERKHA',-10*sg,23);X.fillText('KERKHA',-10*sg,23)}
 else if(k=='car'){X.save();X.scale(sg,1);
  X.fillStyle='rgba(52,229,255,.35)';X.beginPath();X.ellipse(0,36,105,9,0,0,7);X.fill();
  X.fillStyle='#ff4fa3';X.beginPath();X.moveTo(-100,22);X.lineTo(-100,-4);X.quadraticCurveTo(-62,-10,-42,-28);X.lineTo(22,-30);X.quadraticCurveTo(55,-28,72,-8);X.lineTo(104,-2);X.lineTo(104,22);X.closePath();X.fill();
  X.fillStyle='#1b2b4a';X.beginPath();X.moveTo(-34,-6);X.lineTo(-20,-24);X.lineTo(18,-25);X.lineTo(42,-6);X.closePath();X.fill();
  X.fillStyle='#34e5ff';X.fillRect(-100,6,204,4);
  X.fillStyle='#fff7c2';X.beginPath();X.arc(100,8,5,0,7);X.fill();
  for(const wx of [-62,64]){X.fillStyle='#161616';X.beginPath();X.arc(wx,22,17,0,7);X.fill();X.fillStyle='#9aa';X.beginPath();X.arc(wx,22,7,0,7);X.fill()}
  X.restore();X.fillStyle='#fff';X.font='11px Anton,Impact,sans-serif';X.textAlign='center';X.fillText('GTA 6',-12*sg,20)}
 else{X.fillStyle=p.col;X.globalAlpha=.35;for(let i=1;i<5;i++){X.beginPath();X.arc(-sg*i*18,0,26-i*4,0,7);X.fill()}X.globalAlpha=1;X.beginPath();X.arc(0,0,30,0,7);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,0,14,0,7);X.fill()}
 X.restore()}
function drawUX(){
 if(!UX)return;const k=UX[0];
 if(k=='f'){const bx=UX[1],rise=UX[2],unf=UX[3],sw=UX[4];X.save();X.translate(bx,G);X.rotate(sw*1.45);
  const ph=250*rise;X.fillStyle='#8a8f98';X.fillRect(-4,-ph,8,ph);X.fillStyle='#d4af37';X.beginPath();X.arc(0,-ph,7,0,7);X.fill();
  const fw=190*unf,fh=112;
  if(fw>4)for(let sx=0;sx<fw;sx+=3){const w=Math.sin(tt*9+sx*.05)*6*(sx/190),y0=-ph+w+6;
   if(sx<47.5){X.fillStyle='#ce1126';X.fillRect(4+sx,y0,3.5,fh)}
   else{const th=fh/3;X.fillStyle='#00732f';X.fillRect(4+sx,y0,3.5,th+.5);X.fillStyle='#ffffff';X.fillRect(4+sx,y0+th,3.5,th+.5);X.fillStyle='#111111';X.fillRect(4+sx,y0+2*th,3.5,th+.5)}}
  X.restore()}
 else if(k=='t'){const tx=UX[1],face=UX[2]||1,pose=UX[3];X.save();X.translate(tx,G);
  X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(0,0,30,7,0,0,7);X.fill();
  X.scale(face,1);const sw=pose==2?Math.sin(tt*12)*14:0;
  X.lineCap='round';X.strokeStyle='#3b3f4a';X.lineWidth=11;X.beginPath();X.moveTo(-6,-62);X.lineTo(-8-sw,-4);X.moveTo(6,-62);X.lineTo(8+sw,-4);X.stroke();
  X.fillStyle='#101010';X.beginPath();X.roundRect(-17,-132,34,74,9);X.fill();
  X.fillStyle='#e8e8e8';X.fillRect(-4,-130,8,24);X.fillStyle='#c9302c';X.fillRect(-3,-120,6,3);
  X.strokeStyle='#101010';X.lineWidth=9;X.beginPath();X.moveTo(0,-122);if(pose==2)X.lineTo(-46,-98);else X.lineTo(pose==1?50:30,pose==1?-112:-92);X.stroke();
  X.fillStyle='#d8a67c';X.beginPath();X.arc(pose==2?-46:(pose==1?50:30),pose==2?-98:(pose==1?-112:-92),7,0,7);X.fill();
  X.fillStyle='#d8a67c';X.beginPath();X.arc(0,-152,21,0,7);X.fill();X.fillStyle='#555';X.beginPath();X.arc(0,-157,21,Math.PI,0);X.fill();
  X.strokeStyle='#222';X.lineWidth=2.5;X.strokeRect(4,-155,9,7);X.strokeRect(15,-155,9,7);X.beginPath();X.moveTo(13,-152);X.lineTo(15,-152);X.stroke();
  X.restore()}
}
function drawWanted(){const p=projs.find(q=>q.kind=='car'&&q.ult);if(!p)return;const sg=Math.sign(p.vx||1),u=(sg>0?p.x+280:W+280-p.x)/(W+560),n=Math.min(5,Math.max(1,Math.floor(u*6)));
 for(let i=0;i<5;i++){X.save();X.translate(480+(i-2)*36,212);X.fillStyle=i<n?'#ffd23f':'rgba(255,255,255,.22)';X.strokeStyle='#2a0f1e';X.lineWidth=3;X.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,d=j%2?6:14;X.lineTo(Math.cos(a)*d,Math.sin(a)*d)}X.closePath();X.fill();X.stroke();X.restore()}}
/* where the camera looks during an ultimate: the caster at wind-up, then the projectile, then the victim */
function camFocus(){const mid=(F[0].x+F[1].x)/2;if(LOCK<0||ph=='ko')return mid;const a=F[1-LOCK],o=F[LOCK],p=projs.find(q=>q.ult);
 if(p)return Math.max(Math.min(a.x,o.x)-60,Math.min(Math.max(a.x,o.x)+60,p.x+(p.fx||0)));
 return a.st=='special'&&a.t<.4?a.x*.6+o.x*.4:o.x}
function cinema(){if(CINE<.01)return;
 const g=X.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(.55*CINE)+')');X.fillStyle=g;X.fillRect(0,0,W,H);
 const b=46*CINE;X.fillStyle='#000';X.fillRect(0,0,W,b);X.fillRect(0,H-b,W,b)}
function draw(){
 X.save();if(shake>.5)X.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 X.save();if(!F.length||ZM<=1.003)CAMX=F.length?(F[0].x+F[1].x)/2:480;if(ZM>1.003&&F.length){CAMX+=(camFocus()-CAMX)*.14;const cx=Math.max(W/(2*ZM),Math.min(W-W/(2*ZM),CAMX)),cy=Math.max(H/(2*ZM),Math.min(H-H/(2*ZM),300));X.translate(W/2,H/2);X.scale(ZM,ZM);X.translate(-cx,-cy)}
 bg();if(LOCK>=0){X.fillStyle=projs.some(p=>p.kind=='car'&&p.ult)?'rgba(255,60,160,.3)':'rgba(15,10,40,.4)';X.fillRect(0,0,W,H)}
 [...F].sort((a,b)=>a.y-b.y).forEach(dF);
 for(const p of projs)drawP(p);
 if(UV){const[x,y,r]=UV;X.save();X.translate(x,y);X.rotate(tt*6);X.fillStyle='#ffd23f';X.strokeStyle='#fff';X.lineWidth=4;X.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.45:r;X.lineTo(Math.cos(a)*d,Math.sin(a)*d)}X.closePath();X.fill();X.stroke();X.restore()}
 drawUX();
 for(const q of parts){X.globalAlpha=Math.max(0,q.life*2);X.fillStyle=q.col;X.fillRect(q.x-3,q.y-3,6,6)}X.globalAlpha=1;
 for(const r of rings){X.globalAlpha=Math.max(0,r.life);X.strokeStyle='#fff';X.lineWidth=2+9*r.life;X.beginPath();X.arc(r.x,r.y,r.r,0,7);X.stroke()}X.globalAlpha=1;
 X.restore();cinema();hud();drawWanted();
 for(const t of txts){const age=t.l0-t.life,k=1+Math.max(0,.9-age*4),al=Math.max(0,Math.min(1,age*6,t.life*2.2));X.globalAlpha=al;
  let sz=78;X.font=sz+'px Anton,Impact,sans-serif';const tw=X.measureText(t.t).width;if(tw>830)sz=sz*830/tw;
  if(t.who)T(t.who+'   ULTIMATE',480,126,22,'#ffffff');
  X.save();X.translate(480+(age<.35?(Math.random()-.5)*8:0),188+(age<.35?(Math.random()-.5)*8:0));X.scale(k,k);X.shadowColor=t.col;X.shadowBlur=34;T(t.t,0,0,sz,t.col);X.restore()}X.globalAlpha=1;
 X.restore();
 if(FLASH>0){X.fillStyle='rgba(255,255,255,'+Math.min(.8,FLASH*2)+')';X.fillRect(0,0,W,H)}
 if(ph=='intro'){const u=pt<.9?pt:pt-.9,b=pt<.9?90:120;T(pt<.9?'ROUND '+round:'FIGHT!',480,270,b*(1+Math.max(0,.5-u*2.2)),'#fff')}
 if(PAUSED){X.fillStyle='rgba(15,10,40,.6)';X.fillRect(0,0,W,H);T('PAUSED',480,270,100,'#fff');T('press P to resume',480,325,30,'#ffe9c7')}
 if(ph=='ko')T(banner,480,270,130*(1+Math.max(0,.7-pt*3)),'#ff5a3c');
 if(ph=='end'){
  X.fillStyle='rgba(28,15,36,.6)';X.fillRect(0,0,W,H);
  T((wins[0]>wins[1]?F[0].c.name:F[1].c.name)+' WINS',480,260,90,'#ffd23f');
  T(N.mode=='guest'?'WAITING FOR THE HOST...':'PRESS ENTER OR TAP FOR THE LOBBY',480,340,32,'#fff');
 }
}
let ms=0;setInterval(()=>{if(!MUS||!A)return;const k=ms++%16,bs=[110,110,165,110,147,147,196,147];if(k%4==0)snd(90,.14,'sine',-50,.12);if(k%2==1)nz(.03,.035);if(k%2==0)snd(bs[k/2|0],.2,'square',0,.035)},140);
let last=performance.now();
function loop(n){const dt=Math.min(.033,(n-last)/1000);last=n;upd(dt);netTick(dt);if(ph!='menu'&&F.length)draw();for(const k in tap)delete tap[k];TC.j=TC.p=TC.k=TC.s=0;requestAnimationFrame(loop)}
function startLoop(){requestAnimationFrame(loop)}   /* called by ui.js once every script has loaded */
