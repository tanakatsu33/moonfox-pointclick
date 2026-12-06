import {interact} from './world.js';
import {say,SCRIPT} from './dialogue.js';
// Fixed tableaux made by advancing the same puzzle actions as a player.
// Animation time is also frozen, so any given seed and shot redraw identically.
export function stageShot(s,name){s.screen='title';if(name==='start')return;
 s.screen='play';interact(s,'key');interact(s,'can');interact(s,'owl');s.elapsed=74;s.pip.x=472;s.pip.targetX=472;
 if(name==='play')return;
 s.selected='key';interact(s,'gate');s.unlocking=false;s.gateOpen=1;s.scene='glasshouse';s.pip.x=502;s.pip.targetX=502;s.pip.y=549;s.pip.targetY=549;interact(s,'bell');s.selected='can';interact(s,'flower');s.bloom=.61;s.hover='flower';
 if(name==='over'){s.bloom=1;s.blooming=false;s.owlLines=3;s.elapsed=126;s.screen='end';s.selected=null;s.hover=null;say(s,SCRIPT.end);}
}
