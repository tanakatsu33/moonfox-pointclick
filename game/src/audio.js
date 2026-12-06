// Soft, entirely synthesized sounds; audio is created only after a gesture.
let context;let muted=false;
export function mute(value){muted=value;}
export function wakeAudio(){if(!context)context=new (window.AudioContext||window.webkitAudioContext)();if(context.state==='suspended')context.resume();}
function note(frequency,delay,duration,kind='sine',volume=.09){if(muted||!context)return;const start=context.currentTime+delay,o=context.createOscillator(),g=context.createGain();o.type=kind;o.frequency.setValueAtTime(frequency,start);g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(volume,start+.015);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(context.destination);o.start(start);o.stop(start+duration+.03);}
export function sound(name){if(name==='pickup'){note(659,0,.3);note(988,.09,.5);}if(name==='owl'){note(246,0,.23);note(294,.18,.3);}if(name==='unlock'){note(110,0,.25,'triangle',.14);note(73,.08,.2,'square',.025);note(440,.3,.6);}if(name==='bell'){[1175,1760,2349].forEach((f,i)=>note(f,i*.09,1.3,'sine',.06));}if(name==='bloom'){[262,330,392,494,523,659,784,1047].forEach((f,i)=>note(f,i*.2,1.6,'sine',.07));}}
