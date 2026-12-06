import {createPip,walkTo,updatePip} from './pip.js';
import {say,SCRIPT} from './dialogue.js';
import {sound} from './audio.js';
import {box,text,star,glow,C} from './render.js';
export function newWorld(){return {screen:'title',scene:'garden',pip:createPip(),items:[],selected:null,owlLines:0,bell:false,latch:false,gateOpen:0,unlocking:false,bloom:0,blooming:false,elapsed:0,dialogue:SCRIPT.opening,speaker:'PIP',dialogueAge:0,pending:null,hover:null,muted:false};}
export function hotspots(s){return s.scene==='garden'?[
 {id:'key',name:s.items.includes('key')?'Fountain':'Brass key',x:691,y:403,r:43,walkX:727},
 {id:'owl',name:'Elder owl · Miro',x:288,y:211,r:49,walkX:310},
 {id:'can',name:s.items.includes('can')?'Garden shed':'Watering can',x:920,y:462,r:43,walkX:889},
 {id:'gate',name:s.gateOpen?'Open Moon Gate':'Moon Gate',x:1124,y:391,r:79,walkX:1082}
 ]:[
 {id:'flower',name:s.bloom===1?'Moonflower · bloomed':s.blooming?'Moonflower · blooming':'Thirsty moonflower',x:657,y:359,r:105,walkX:562},
 {id:'bell',name:'Firefly bell',x:342,y:437,r:35,walkX:368},
 {id:'latch',name:'Window latch',x:1057,y:312,r:34,walkX:1044},
 {id:'back',name:'Garden path',x:72,y:522,r:38,walkX:80}
 ];}
export function hitHotspot(s,x,y){return hotspots(s).find(h=>{const w=Math.max(90,h.name.length*7.5+24),labelY=h.y+h.r*.5+15;return Math.hypot(x-h.x,y-h.y)<h.r||(Math.abs(x-h.x)<w/2&&y>=labelY&&y<=labelY+26);});}
export function approach(s,h){if(s.blooming||s.unlocking)return;s.pending=h.id;walkTo(s.pip,h.walkX,535);if(Math.abs(s.pip.x-h.walkX)>80)say(s,`Let’s see… ${h.name.toLowerCase()}.`);}
export function interact(s,id){const selected=s.selected;
 const validUse=selected==='key'&&id==='gate'||selected==='can'&&id==='flower';
 if(selected&&!validUse){say(s,selected==='key'?'A key opens locks. This needs something gentler.':'I should save this rain for something thirsty.');return;}
 if(s.scene==='garden'){
  if(id==='key'){if(!s.items.includes('key')){s.items.push('key');say(s,SCRIPT.key);sound('pickup');}else say(s,'The fountain is humming a tune too old for words.');}
  if(id==='can'){if(!s.items.includes('can')){s.items.push('can');say(s,SCRIPT.can);sound('pickup');}else say(s,'The gardener has gone home. The rain stayed to help.');}
  if(id==='owl'){sound('owl');if(s.owlLines>=3)say(s,s.items.includes('can')?'You brought the rain. I knew those small paws were kind.':'The moon is patient, Pip. You can be, too.','MIRO');else{say(s,SCRIPT.owl[s.owlLines],'MIRO');s.owlLines++;}}
  if(id==='gate'){if(s.gateOpen){enterGlasshouse(s);}else if(selected==='key'){s.unlocking=true;s.selected=null;sound('unlock');say(s,'The crescent turns. A path opens where the night was.');}else say(s,s.items.includes('key')?'The brass key might fit. Select it from my satchel.':SCRIPT.locked);}
 }else{
  if(id==='flower'){if(selected==='can'){s.blooming=true;sound('bloom');say(s,SCRIPT.bloom);}else say(s,'Its petals are folded tight. It needs rain, not moonlight alone.');}
  if(id==='bell'){s.bell=true;sound('bell');say(s,'Wake up, little lights. The moon has saved you a dance.');}
  if(id==='latch'){s.latch=true;say(s,'The window is open just enough for the night to breathe.');}
  if(id==='back'){s.scene='garden';s.pip.x=1060;s.pip.targetX=1060;s.selected=null;say(s,'Miro is still keeping watch. Did I forget anything?');}
 }
}
function enterGlasshouse(s){s.scene='glasshouse';s.unlocking=false;s.pip.x=180;s.pip.targetX=180;s.pip.y=542;s.pip.targetY=542;say(s,SCRIPT.arrive);}
export function updateWorld(s,dt){if(s.screen!=='play')return;s.elapsed+=dt;s.dialogueAge+=dt;if(updatePip(s.pip,dt)&&s.pending){const id=s.pending;s.pending=null;interact(s,id);}if(s.unlocking){s.gateOpen=Math.min(1,s.gateOpen+dt*.9);if(s.gateOpen===1){walkTo(s.pip,1180,526);if(s.pip.x>1170)enterGlasshouse(s);}}if(s.blooming){s.bloom=Math.min(1,s.bloom+dt*.24);if(s.bloom===1){s.screen='end';s.selected=null;say(s,SCRIPT.end);}}}
export function score(s){return 500+Math.max(0,180-Math.floor(s.elapsed))*2+(s.bell?100:0)+(s.owlLines>=3?100:0);}
export function drawHotspots(c,s,t){for(const h of hotspots(s)){const hover=s.hover===h.id||s.pending===h.id,pulse=.7+.3*Math.sin(t*2+h.x);glow(c,h.x,h.y,24,`rgba(241,211,139,${.12*pulse})`);star(c,h.x+18,h.y-23,hover?8:5,C.gold);c.strokeStyle=hover?'#ffe4a9':'#aad6bc88';c.lineWidth=hover?2:1;c.beginPath();c.arc(h.x,h.y,h.r*.45,0,Math.PI*2);c.stroke();const name=h.name;const w=Math.max(90,name.length*7.5+24),y=h.y+h.r*.5+15;box(c,h.x-w/2,y,w,26,hover?'#315b5b':'#122938df',6,hover?C.gold:'#a4b99455');text(c,name,h.x,y+18,14,hover?C.gold:C.cream,'sans-serif','center');}}
