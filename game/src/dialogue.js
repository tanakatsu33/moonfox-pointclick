import {box,text,line,C} from './render.js';
export const SCRIPT={
 opening:'One night a year, the Moon Gate blooms. Tonight, I will see it.',
 key:'A brass key — still warm from the moonlight.',
 can:'A little watering can. Full of rain, and possibility.',
 locked:'Locked fast. The keyhole is shaped like a crescent.',
 owl:[
  'The gate opens for a key — and for a kindness. The moonflower is thirsty.',
  'A gardener left rain by the shed. Even small paws can carry a kindness.',
  'Listen before you hurry, little fox. Some wonders happen only once a year.'
 ],
 arrive:'Beyond the gate, a sleeping flower waits for a little kindness.',
 bloom:'Drink, little moonflower. There is a whole sky waiting for you.',
 end:'I thought I came to see a wonder. Perhaps I came to help one happen.'
};
export function say(s,line,speaker='PIP'){s.dialogue=line;s.speaker=speaker;s.dialogueAge=0;}
export function drawDialogue(c,s){box(c,28,593,1224,55,'#0c172cee',9,'#a7b59b55');text(c,s.speaker,48,626,13,C.gold,'sans-serif');line(c,110,608,110,633,'#79948b',1);text(c,s.dialogue,129,627,21,C.cream,'Georgia');}
