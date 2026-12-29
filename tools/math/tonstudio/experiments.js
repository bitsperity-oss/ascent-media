// Two lessons where the audio itself is a measurement. Observe when
// the browser schedules each sample relative to the visible clock.
import assert from "node:assert/strict";
import {pathToFileURL} from "node:url";
import {chromium,firefox,webkit} from "playwright";
import {player} from "../server.js";
import {gestures} from "../../../shared/math/audio/six/gestures.js";
import {direction} from "../../../vision/mathematik/einstiege/index.js";

const [engine="chromium",mode]=process.argv.slice(2);
const offline=mode==="--offline";
const browser=await ({chromium,firefox,webkit})[engine].launch();
const {server,address}=offline?{address:pathToFileURL(".look/math/Klasse6/Klasse-6.html").href}:await player();
try{
  const errors=[];
  for(const [id,clips] of [["m06d11",[[16,19.7,1],[77,84.8,1.5]]],["m06g13",[[9,18.3,1],[35,41.4,1]]]]){
    const page=await browser.newPage({offline,locale:"de",viewport:{width:390,height:844},hasTouch:true});
    page.on("pageerror",e=>errors.push(String(e)));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    await page.goto(address+(offline?"":"?single")+"#"+id);
    const frame=await (await page.waitForSelector("iframe")).contentFrame();
    const nav=frame.locator(".film-nav");
    await nav.waitFor();
    await frame.evaluate(()=>{
      const sample=AudioBufferSourceNode.prototype;
      const {start,stop}=sample;
      const seek=document.querySelector(".film-nav input");
      const tempo=document.querySelector(".film-nav select");
      sample.start=function(at,from,length){
        if(window.heard)window.heard.push({from,length,rate:this.playbackRate.value,
          picture:+seek.value+(at-this.context.currentTime)*Number(tempo.value)});
        return start.apply(this,arguments);
      };
      sample.stop=function(){
        window.stopped++;
        return stop.apply(this,arguments);
      };
    });
    for(const [start,end,rate] of clips){
      await nav.locator("select").selectOption(String(rate));
      await nav.locator("input").evaluate((n,t)=>{
        n.value=t;n.dispatchEvent(new Event("input",{bubbles:true}));
        window.heard=[];window.stopped=0;
      },start);
      await frame.waitForFunction(t=>+document.querySelector(".film-nav input").value===t,start);
      await nav.locator(".primary.round").click();
      await frame.waitForFunction(t=>+document.querySelector(".film-nav input").value>=t,end);
      await nav.locator(".primary.round").click();
      const {heard,stopped}=await frame.evaluate(()=>({heard:window.heard,stopped:window.stopped}));
      const wanted=JSON.parse(direction(id).effects).filter(([at])=>at>=start&&at<=end);
      assert.equal(heard.length,wanted.length,JSON.stringify({id,heard}));
      for(const [i,[at,name,,,,pitch]] of wanted.entries()){
        const event=heard[i];
        assert.deepEqual([event.from,event.length],[0,gestures[name][2]]);
        assert.ok(Math.abs(event.rate-pitch)<.00001);
        // The displayed slider resolves tenths and is drawn after sound.
        assert.ok(Math.abs(event.picture-at)<.2,id+" · "+JSON.stringify({at,event}));
      }
      assert.ok(stopped>0,"Pause hält auch die ausklingenden Töne an");
      assert.deepEqual(errors,[]);
      console.log(engine,id,rate+"×",heard.length,"·",heard.map(e=>(e.picture-start).toFixed(2)).join(" "));
    }
    await page.close();
  }
}finally{await browser.close();server?.close();}
