import {newWorld,updateWorld,drawHotspots,score} from './world.js';
import {paintGarden,paintGlasshouse,text,box,line,star,glow,frame,paintAtmosphere,drawPouring,C} from './render.js';
import {drawPip} from './pip.js';
import {drawDialogue} from './dialogue.js';
import {drawInventory} from './inventory.js';
import {bindInput} from './input.js';
import {stageShot} from './shots.js';
const canvas=document.getElementById('game'),c=canvas.getContext('2d');
let state=newWorld();const query=new URLSearchParams(location.search),shot=query.get('shot');
if(shot)stageShot(state,shot);
function start(){state.screen='play';}
function restart(){const muted=state.muted;state=newWorld();state.muted=muted;start();}
const input=bindInput(canvas,()=>state,restart,start);
function drawHeading(){box(c,32,31,280,47,'#101d32d9',8,'#c7b77a55');text(c,state.scene==='garden'?'01  /  THE MOON GARDEN':'02  /  THE GLASSHOUSE',49,60,15,C.cream,'sans-serif');text(c,state.screen==='end'?'A WONDER, WOKEN':state.blooming?'A LITTLE KINDNESS, AT LAST':state.scene==='garden'?'A KEY, AND A KINDNESS':'LET THE MOONFLOWER DRINK',1232,58,13,C.gold,'sans-serif','right');}
function drawTitle(){const g=c.createRadialGradient(640,207,60,640,207,310);g.addColorStop(0,'#13233bcc');g.addColorStop(.65,'#13233b99');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(330,0,620,520);text(c,'A TINY POINT-AND-CLICK ADVENTURE',640,113,13,C.gold,'sans-serif','center');text(c,'PIP & THE',640,160,31,C.cream,'Georgia','center');text(c,'MOON GATE',640,221,66,C.cream,'Georgia','center');line(c,479,240,801,240,'#c7b77a88',1);star(c,640,240,6);text(c,'One night. One small fox. One act of kindness.',640,270,18,C.cream,'Georgia','center');box(c,537,292,206,39,'#234d52ee',20,'#dfc17f');text(c,'ENTER THE GARDEN  →',640,317,13,C.cream,'sans-serif','center');}
function drawEnding(){glow(c,657,341,350,'#ffe4ab22');box(c,304,85,674,228,'#102437e8',18,'#dbc18c');text(c,'A SMALL KINDNESS CAN OPEN A WHOLE SKY',641,116,12,C.gold,'sans-serif','center');text(c,'THE MOON GATE',641,165,43,C.cream,'Georgia','center');text(c,'BLOOMS',641,210,43,C.cream,'Georgia','center');line(c,405,230,876,230,'#789d91',1);const mins=Math.floor(state.elapsed/60),secs=Math.floor(state.elapsed%60).toString().padStart(2,'0');text(c,`${mins}:${secs}  ·  ${score(state)} moonbeams`,641,258,22,C.gold,'Georgia','center');text(c,`${state.bell?'✦':'·'} Fireflies awakened    ${state.owlLines>=3?'✦':'·'} Miro’s stories heard`,641,288,16,C.cream,'Georgia','center');box(c,549,548,198,32,'#214f51ee',16,'#d8c38d');text(c,'R  ·  WANDER AGAIN',648,569,13,C.cream,'sans-serif','center');}
export function paint(t){c.clearRect(0,0,1280,720);if(state.scene==='garden')paintGarden(c,state,t);else paintGlasshouse(c,state,t);paintAtmosphere(c,state,t);drawHeading();drawHotspots(c,state,t);drawPip(c,state.pip,t);drawPouring(c,state,t);if(state.screen==='title')drawTitle();if(state.screen==='end')drawEnding();drawDialogue(c,state);drawInventory(c,state);frame(c);}
let previous=performance.now();function tick(now){const dt=Math.min(.035,(now-previous)/1000);previous=now;if(!shot){input(dt);updateWorld(state,dt);}paint(shot?2.4:now/1000);requestAnimationFrame(tick);}requestAnimationFrame(tick);
// A read-only inspection hook keeps browser play-tests independent of pixel recognition.
window.pipGame={get state(){return state;},paint};
canvas.focus();
