/* Keyboard and touch controls. */
const K={l:['KeyA','ArrowLeft'],r:['KeyD','ArrowRight'],j:['KeyW','ArrowUp','Space'],p:['KeyF','KeyJ'],k:['KeyG','KeyK'],s:['KeyH','KeyL'],b:['KeyS','ArrowDown']};
const keys={},tap={},TC={l:0,r:0,b:0,j:0,p:0,k:0,s:0};let A;
const unlock=()=>{if(!A)A=new(window.AudioContext||window.webkitAudioContext)();if(A.state=='suspended')A.resume()};
addEventListener('keydown',e=>{unlock();if(!keys[e.code])tap[e.code]=1;keys[e.code]=1;if(e.target.tagName!='INPUT'&&(e.code.startsWith('Arrow')||e.code=='Space'))e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=0);
document.addEventListener('pointerdown',unlock);
C.addEventListener('pointerdown',()=>{tap.Enter=1});
document.querySelectorAll('#pad button').forEach(b=>{const h=b.dataset.h,t=b.dataset.t;
 b.addEventListener('pointerdown',e=>{e.preventDefault();TC[h||t]=1;if(ph=='end')tap.Enter=1});
 ['pointerup','pointerleave','pointercancel'].forEach(v=>b.addEventListener(v,()=>{if(h)TC[h]=0}))});
