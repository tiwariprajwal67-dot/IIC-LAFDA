/* THE ROSTER: add or edit fighters here (colours, stats, ultimate text, faces and voices). */
/* ---- CHARACTERS: edit here. sfx:{atk:url,ult:url} plugs in custom voices later ---- */
const P=(n,c,p,s,h,v,ult,sc,sp)=>({name:n,color:c,pants:p,skin:s,hair:h,voice:v,ult,sc,speed:300,pow:1,sfx:{},special:sp||(ult=='star'?'STAR DROP':ult=='lap'?'IDEAPAD THROW':'POWER WAVE')});
const CH=[
P('PRAJWAL','#ff7a1a','#6b5a48','#e0a77a','#2b2b2b',1,'star','#ffd23f','I am a Star Boy'),
P('AAGAMAN','#1fb5a8','#2d3a4a','#c68b5e','#1d1d1d',1.15,'flag','#ff6b6b','visa lagaidim?'),
P('ANMOL','#8e5bd6','#3b3b4f','#e8b48a','#3a2a1a',.9,'tch','#c9a6ff','SSD jane Ho bhai?'),
P('ASBIN','#3aa655','#4a4a3a','#d89a6c','#111',1.3,'cig','#9bf0a8','Shikhar Ice'),
P('PRATIK','#6f8fb3','#2e3440','#e0a77a','#222',.85,'lap','#d7dde6','Aalu ko Ideapad'),
P('SHISHIR','#d94141','#33302b','#c68b5e','#2b1d14',1.1,'book','#ff9a9a','Tai Padh Logic'),
P('JUSTIN','#e3b80f','#4b3f2c','#f0c8a0','#6a4a22',1.45,'bus','#fff08a','Kerkha jane ho?'),
P('SONAM','#e2559b','#3d2f45','#e0a77a','#1a1a1a',1.5,'car','#ffb3d6','GTA 6 Khelne ma pani'),
P('KUSHAL','#2e5fd6','#2b2b2b','#d49a70','#2a1a10',.8,'wig','#8fb4ff','Subscription kinne ho sathi?'),
P('UJJWAL','#a56a3a','#3f3226','#c68b5e','#222',1,'smoke','#f0c08a','ho k!'),
P('NPC','#8a8f98','#555a62','#b8b8b8','#444',1.2,'orb','#e2e6ee')];
/* POWER RANKING: re-order this list to re-rank the fighters (first = strongest). Anyone not listed (the NPC) keeps the default stats.
   Rank sets speed, hitting power and toughness. Lower-ranked fighters get "Underdog Spirit": their power bar charges faster against higher-ranked
   opponents (+3% per rank of difference, up to +30%), so matches stay close and everyone still gets to fire their ultimate. */
const RANKING=['PRAJWAL','AAGAMAN','ASBIN','ANMOL','SONAM','PRATIK','KUSHAL','JUSTIN','SHISHIR','UJJWAL'];
const TIER=r=>r==1?['S','BOSS']:r<=3?['A','ELITE']:r<=6?['B','CONTENDER']:r<=9?['C','SCRAPPY']:['D','WILDCARD'];
CH.forEach(c=>{const r=RANKING.indexOf(c.name)+1;
 if(!r){c.rank=0;c.tier=['-','DEFAULT'];c.speed=300;c.pow=1;c.def=1;return}
 const t=(r-1)/(RANKING.length-1);
 c.rank=r;c.tier=TIER(r);c.pow=+(1.22-0.28*t).toFixed(3);c.speed=Math.round(330.0-45.0*t);c.def=+(0.9+0.16*t).toFixed(3)});
/* Fine-tune from computer-vs-computer test matches, so every fighter's real win rate follows the ranking order above (each ultimate plays a little differently). */
const TUNE={PRAJWAL:.015,AAGAMAN:-.01,ASBIN:.045,ANMOL:-.005,SONAM:.01,PRATIK:.015,KUSHAL:.01,JUSTIN:-.01};
CH.forEach(c=>{if(TUNE[c.name])c.pow=+(c.pow*(1+TUNE[c.name])).toFixed(3)});
const FACE0='assets/faces/prajwal.png',SND0='assets/sounds/prajwal-ult.mp3';
CH[0].img=new Image();CH[0].img.src=FACE0;CH[0].sfx.ult=SND0;CH[0]._a={ult:Object.assign(new Audio(SND0),{preload:'auto'})};
const FACES={1:'assets/faces/aagaman.webp',2:'assets/faces/anmol.webp',3:'assets/faces/asbin.webp',4:'assets/faces/pratik.webp',5:'assets/faces/shishir.webp',7:'assets/faces/sonam.webp',8:'assets/faces/kushal.webp',9:'assets/faces/ujjwal.webp'},SKINS={"1": "#705347", "2": "#855741", "3": "#ad7960", "4": "#b78561", "5": "#815342", "7": "#c6876b", "8": "#895d4a", "9": "#a06d58"};
for(const k in FACES){const im=new Image();im.src=FACES[k];CH[k].img=im;CH[k].skin=SKINS[k]}
CH[0].skin='#d69c73';

/* ULTIMATE SOUNDS. 'when' = 'cast' (default: starts as the ultimate is called) or 'go' (starts when the projectile / vehicle appears). */
CH[1].sfx.ult='assets/sounds/aagaman-ult.mp3';
CH[2].sfx.ult='assets/sounds/anmol-ult.mp3';
CH[3].sfx.ult='assets/sounds/asbin-ult.mp3';CH[3].when='go';
CH[4].sfx.ult='assets/sounds/pratik-ult.mp3';
CH[5].sfx.ult='assets/sounds/shishir-ult.mp3';
CH[6].sfx.ult='assets/sounds/justin-ult.mp3';CH[6].when='go';
CH[7].sfx.ult='assets/sounds/sonam-ult.mp3';
CH.forEach(c=>{if(c.sfx.ult&&!c._a)c._a={ult:Object.assign(new Audio(c.sfx.ult),{preload:'auto'})}});   /* preload so the first use is instant */
