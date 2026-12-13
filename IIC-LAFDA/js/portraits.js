/* Draws a fighter portrait (face photo if the character has one). */
function paint(x,c,s){
 const g=x.createLinearGradient(0,0,0,s);g.addColorStop(0,c.color);g.addColorStop(1,'#1c0f24');x.fillStyle=g;x.fillRect(0,0,s,s);
 x.fillStyle=c.color;x.beginPath();x.roundRect(s*.16,s*.72,s*.68,s*.4,s*.14);x.fill();
 const im=c.img;
 if(im&&im.complete&&im.naturalWidth){const h=s*.84,w=h*im.naturalWidth/im.naturalHeight;x.drawImage(im,(s-w)/2,s*.04,w,h)}
 else{x.fillStyle=c.skin;x.beginPath();x.arc(s/2,s*.42,s*.26,0,7);x.fill();x.fillStyle=c.hair;x.beginPath();x.arc(s/2,s*.38,s*.26,Math.PI,0);x.fill();x.fillStyle='#222';x.beginPath();x.arc(s*.43,s*.45,s*.03,0,7);x.arc(s*.57,s*.45,s*.03,0,7);x.fill();x.fillRect(s*.44,s*.55,s*.12,s*.02)}}
function portrait(c,s){const k=document.createElement('canvas');k.width=k.height=s*2;k.style.width=k.style.height=s+'px';k.style.borderRadius='10px';k.style.display='block';const x=k.getContext('2d');x.scale(2,2);paint(x,c,s);return k}
