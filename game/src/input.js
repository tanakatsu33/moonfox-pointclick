import {walkTo} from './pip.js';
import {hotspots,hitHotspot,approach} from './world.js';
import {inventoryClick,selectItem} from './inventory.js';
import {wakeAudio,mute} from './audio.js';
export function bindInput(canvas,getState,restart,start){const keys=new Set();
 const point=e=>{const b=canvas.getBoundingClientRect();return {x:(e.clientX-b.left)*1280/b.width,y:(e.clientY-b.top)*720/b.height};};
 canvas.addEventListener('pointermove',e=>{const s=getState(),p=point(e);const h=p.y<590?hitHotspot(s,p.x,p.y):null;s.hover=h?.id??null;canvas.style.cursor=s.screen==='title'||h||p.y>=655?'pointer':'default';});
 canvas.addEventListener('pointerleave',()=>{getState().hover=null;});
 canvas.addEventListener('pointerdown',e=>{canvas.focus();wakeAudio();const s=getState(),p=point(e);if(s.screen==='title'){start();return;}if(s.screen==='end'){if(p.y>530&&p.y<585)restart();return;}if(inventoryClick(s,p.x,p.y))return;if(p.y>=590)return;const h=hitHotspot(s,p.x,p.y);if(h)approach(s,h);else if(!s.blooming&&!s.unlocking){s.pending=null;walkTo(s.pip,p.x,p.y);}});
 window.addEventListener('keydown',e=>{const k=e.key.toLowerCase(),s=getState();if(['arrowup','arrowdown','arrowleft','arrowright',' ','enter'].includes(k))e.preventDefault();keys.add(k);if(e.repeat)return;if(k==='m'){s.muted=!s.muted;mute(s.muted);return;}wakeAudio();if(s.screen==='end'){if(k==='r'||k==='enter')restart();return;}if(s.screen==='title'){if(k==='enter'||k===' ')start();return;}if(k==='escape')s.selected=null;if(k==='1'&&s.items.includes('key'))selectItem(s,'key');if(k==='2'&&s.items.includes('can'))selectItem(s,'can');if(k==='e'||k==='enter'){const near=hotspots(s).sort((a,b)=>Math.abs(s.pip.x-a.walkX)-Math.abs(s.pip.x-b.walkX))[0];approach(s,near);}});
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
 return dt=>{const s=getState();if(s.screen!=='play'||s.blooming||s.unlocking)return;const dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),dy=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));if(dx||dy){s.pending=null;walkTo(s.pip,s.pip.x+dx*350*dt,s.pip.y+dy*350*dt);}};
}
