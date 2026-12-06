// Development tooling, never shipped into game/. Real browser renders only.
import { createRequire } from 'node:module';
import { mkdir, readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE ?? '/home/hatch/workspace/tools/playwright-local/node_modules/playwright');
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const remote=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8080/')&&!r.url().startsWith('data:'))remote.push(r.url());});
await mkdir('screenshots',{recursive:true});
for(const shot of JSON.parse(await readFile('shots.json','utf8'))){
 await page.goto('http://127.0.0.1:8080/'+shot.query);
 await page.waitForFunction(()=>window.pipGame);
 await page.waitForTimeout(150);
 await page.screenshot({path:'screenshots/'+shot.name,type:'jpeg',quality:88});
 const bytes=(await stat('screenshots/'+shot.name)).size;
 assert(bytes<=262144);console.log(shot.name,bytes,'bytes, 1280 × 720');
}
if(process.argv.includes('--play')){
 await page.goto('http://127.0.0.1:8080/');await page.waitForFunction(()=>window.pipGame);
 const wait=predicate=>page.waitForFunction(predicate,null,{timeout:12000});
 await page.keyboard.press('Enter');
 await page.mouse.click(1124,391);await wait(()=>window.pipGame.state.dialogue.startsWith('Locked fast'));
 await page.mouse.click(691,403);await wait(()=>window.pipGame.state.items.includes('key'));
 await page.mouse.click(920,462);await wait(()=>window.pipGame.state.items.includes('can'));
 for(let i=1;i<=3;i++){await page.mouse.click(288,211);await page.waitForFunction(n=>window.pipGame.state.owlLines===n,i);}
 await page.mouse.click(288,211);await wait(()=>window.pipGame.state.dialogue.startsWith('You brought'));
 await page.keyboard.press('1');await wait(()=>window.pipGame.state.selected==='key');
 await page.mouse.click(1124,391);await wait(()=>window.pipGame.state.scene==='glasshouse');
 await page.mouse.click(72,522);await wait(()=>window.pipGame.state.scene==='garden');
 await page.mouse.click(1124,391);await wait(()=>window.pipGame.state.scene==='glasshouse');
 await page.mouse.click(342,437);await wait(()=>window.pipGame.state.bell);
 await page.mouse.click(1057,312);await wait(()=>window.pipGame.state.latch);
 await page.keyboard.press('2');await page.mouse.click(657,359);await wait(()=>window.pipGame.state.screen==='end');
 console.log('Mouse puzzle completed; owl memory, return path, bell, latch and bloom passed.');
 await page.keyboard.press('r');await wait(()=>window.pipGame.state.screen==='play'&&window.pipGame.state.items.length===0);
 await page.keyboard.press('m');await wait(()=>window.pipGame.state.muted);
 const before=await page.evaluate(()=>window.pipGame.state.pip.x);
 await page.keyboard.down('ArrowRight');await page.waitForTimeout(300);await page.keyboard.up('ArrowRight');
 assert((await page.evaluate(()=>window.pipGame.state.pip.x))>before);
 await page.keyboard.press('e');await wait(()=>window.pipGame.state.pending===null&&window.pipGame.state.items.includes('key'));
 await page.keyboard.press('1');await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>window.pipGame.state.selected),null);
 console.log('Restart, mute, keyboard walking, nearest interaction and deselection passed.');
}
assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);console.log('No browser exceptions or external requests.');
await browser.close();
