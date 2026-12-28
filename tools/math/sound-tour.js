// Exercise a real audio graph in an isolated work. Observe scheduling,
// never the microphone. No instrumentation ships with the classroom.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium,firefox,webkit } from "playwright";
import { player } from "./server.js";
import { attempt,proceed,selfCheck } from "./worksheet.js";

const [engine="chromium",...only]=process.argv.slice(2);
const cases=[[1280,800,"de"],[390,844,"de"],[320,580,"en",true],[844,390,"en",true],
 [568,320,"de"],[700,730,"de",true],[1920,1080,"en"]];
const out=".look/math/ton";
await mkdir(out,{recursive:true});
const browser=await ({chromium,firefox,webkit})[engine].launch();
const {server,address}=await player();
try{
  for(const [width,height,locale,calm=false] of cases){
    if(only.length&&!only.includes(String(width)))continue;
    const key=engine+"-"+width+"-"+locale;
    const page=await browser.newPage({locale,viewport:{width,height},hasTouch:width<900,
      reducedMotion:calm?"reduce":"no-preference"});
    const errors=[];
    page.setDefaultTimeout(15500);
    page.on("pageerror",error=>errors.push(String(error)));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(address))errors.push(r.url());});
    let frame;
    const at=q=>frame.locator(q);
    const press=label=>frame.getByRole("button",{name:label,exact:true}).click();
    const snapshot=async name=>{
      await frame.evaluate(async()=>{await document.fonts.ready;window.scrollTo(0,0);});
      // WebKit's screenshot helper injects inline styles, which the
      // shell blocks. Keep all layout, sound and interaction checks.
      if(engine!=="webkit")await page.screenshot({path:out+"/"+key+"-"+name+".png"});
      const [over,buttons]=await frame.evaluate(()=>{
        const shown=Array.from(document.querySelectorAll(".film-options>button,.film-options summary"))
          .map(n=>n.getBoundingClientRect()).filter(r=>r.width>0);
        const overlap=shown.filter((r,i)=>shown.some((a,j)=>j>i&&
          Math.min(a.right,r.right)>Math.max(a.left,r.left)+2&&Math.min(a.bottom,r.bottom)>Math.max(a.top,r.top)+2));
        return [document.documentElement.scrollWidth-innerWidth,overlap.length];
      });
      assert.ok(over<2,key+" · "+name+" · Überbreite "+over);
      assert.equal(buttons,0,key+" · "+name+" · Bedienelemente");
      assert.deepEqual(errors,[]);
    };
    async function enter(id){
      if(page.url()==="about:blank")await page.goto(address+"?single&language="+locale+"#"+id);
      else {
        const old=frame;
        await page.evaluate(id=>{location.hash=id;},id);
        await page.waitForFunction(()=>document.querySelector("iframe")!==window.lastWork);
        assert.ok(old.isDetached());
      }
      frame=await (await page.waitForSelector("iframe")).contentFrame();
      await page.evaluate(()=>{window.lastWork=document.querySelector("iframe");});
      await at("main .intent").waitFor();
      await frame.evaluate(()=>{
        const audit=window.audit={starts:[],stops:0};
        const p=AudioBufferSourceNode.prototype;
        const {start,stop}=p;
        p.start=function(...args){
          audit.starts.push([this.buffer.length,this.buffer.numberOfChannels,this.context.state]);
          return start.apply(this,args);
        };
        p.stop=function(...args){audit.stops++;return stop.apply(this,args);};
      });
    }
    const read=()=>frame.evaluate(()=>window.audit);
    await enter("m13l01");
    await snapshot("einstieg");
    const initial=await at(".intent").innerText();
    assert.equal(await at("main").getAttribute("data-playing"),"false");
    assert.equal((await read()).starts.length,0);
    await press("Kinomodus");await snapshot("kino");
    await press("Film starten");
    await press("Pause");
    const record=await read();
    assert.ok(record.starts.length>=1&&record.starts.every(r=>r[1]===2),key+" · Tonstart");
    assert.ok(record.stops>0,key+" · Pause");
    await at('[aria-label="Filmzeit"]').evaluate(node=>{
      node.value="58";node.dispatchEvent(new Event("input",{bubbles:true}));
    });
    await snapshot("ueberlauf");
    assert.equal((await read()).starts.length,record.starts.length,key+" · Spulen");
    if(await at(".recall-intent").isVisible()){
      await press("Worum geht’s?");
      assert.equal(await at(".intent").innerText(),initial);
      assert.equal(await at('[aria-label="Filmzeit"]').inputValue(),"58");
      await press("Worum geht’s?");
    }
    await at(".script summary").click();await snapshot("text");
    await at(".script summary").click();
    await press("Geräusche");
    await press("Start");await press("Pause");
    assert.equal((await read()).starts.length,record.starts.length,key+" · Stumm");
    await enter("m07f05");
    assert.equal(await at(".ear").getAttribute("aria-pressed"),"false");
    await press("Geräusche");
    const before=(await read()).starts.length;
    await attempt(frame,{rule:"3x+3"});
    assert.equal((await read()).starts.length,before,key+" · Fehler bleibt still");
    await attempt(frame,{rule:"6+3x"});
    const okay=await read();
    assert.equal(okay.starts.length,before+1);
    await proceed(frame);
    const input=at('[name$="-value"]:visible');
    await input.fill("18");
    await press("Worum geht’s?");
    assert.equal(await input.inputValue(),"18");
    await snapshot("zurueck");
    await enter("m07f07");
    await attempt(frame,{verdict:"no",why:"Die Summe ist das Dreifache der Mitte. Bei 100 bleibt ein Rest."});
    await selfCheck(frame);
    const self=await read();
    assert.equal(self.starts.length,2,key+" · Selbstkontrolle");
    assert.notEqual(self.starts.at(-1)[0],okay.starts.at(-1)[0]);
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(key,"· Einstieg, Kino, Zeit, Ton, Stummschalten, Aufgabe, Selbstkontrolle");
  }
}finally{await browser.close();server.close();}
