// Check every voice in the actual work window, including those outside
// the common worksheet components. No instrumentation ships with a work.
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {mkdir} from "node:fs/promises";
import {pathToFileURL} from "node:url";
import {parseArgs} from "node:util";
import {chromium,firefox,webkit} from "playwright";
import {load} from "../../../vision/mathematik/plan.mjs";
import {voiceTimes} from "../../../shared/math/audio/six/speech.js";
import {player} from "../server.js";

const {values:{engine,offline,desktop},positionals:only}=parseArgs({allowPositionals:true,options:{
  engine:{type:"string",default:"chromium"},offline:{type:"boolean"},desktop:{type:"boolean"}
}});
const grade=load().years.find(year=>year.grade===6);
const works=grade.topics.flatMap(t=>t.works).filter(w=>!only.length||only.some(s=>w.id.startsWith("m06"+s)));
assert.ok(works.length);
const browser=await ({chromium,firefox,webkit})[engine].launch();
const {server,address}=offline?{address:pathToFileURL(".look/math/Klasse6/Klasse-6.html").href}:await player();
try{
  const viewport=desktop?{width:1280,height:800}:{width:320,height:580};
  const page=await browser.newPage({viewport,offline,hasTouch:!desktop,locale:desktop?"de":"en",
    reducedMotion:desktop?"no-preference":"reduce"});
  const errors=[],failures=[];
  const base=".look/math/tonstudio-6/player/";
  await mkdir(base,{recursive:true});
  page.setDefaultTimeout(15000);
  page.on("pageerror",e=>errors.push(String(e)));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,200));});
  page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(address))errors.push(r.url());});
  let films=0,questions=0,quiet=0,lines=0;
  let previous;
  for(const {id,title,format,seconds} of works){
    const src="src/"+id+"/stimme.json",has=existsSync(src);
    const script=has?JSON.parse(readFileSync(src)):[];
    const film=["E","F"].includes(format);
    if(page.url()==="about:blank")await page.goto(address+(offline?"":"?single")+"#"+id);
    else await page.evaluate(id=>{location.hash=id;},id);
    await page.frameLocator("iframe").getByRole("heading",{level:1,name:title,exact:true}).waitFor();
    const frame=await page.locator("iframe").elementHandle().then(el=>el.contentFrame());
    const el=sel=>frame.locator(sel);
    if(previous)assert.ok(previous.isDetached(),id);
    previous=frame;
    try{
      const data=await frame.evaluate(async()=>{
        await document.fonts.ready;
        const buttons=Array.from(document.querySelectorAll(".film-options>button,.film-options summary,.utility button"))
          .map(n=>n.getBoundingClientRect()).filter(r=>r.width>0);
        const overlap=buttons.some((r,i)=>buttons.some((a,j)=>j>i&&
          Math.min(a.right,r.right)>Math.max(a.left,r.left)+2&&Math.min(a.bottom,r.bottom)>Math.max(a.top,r.top)+2));
        const first=document.querySelector("main");
        const media=HTMLMediaElement.prototype,{play}=media;
        window.auditions=0;
        media.play=function(...args){
          window.auditions++;window.spoken=this;
          return play.apply(this,args);
        };
        const cue=document.querySelector(".voice-times");
        return {has:!!document.querySelector(".voice"),text:JSON.parse(first.dataset.voice||"[]"),
          timing:cue?.innerText.trim()??"",overlap,over:document.documentElement.scrollWidth-innerWidth,
          transcript:Array.from(document.querySelectorAll(".script button"),n=>[n.firstChild.textContent,n.lastChild.textContent]),
          prompt:document.querySelector("#spoken-intent")?.textContent};
      });
      assert.deepEqual(data.text,script,id);
      assert.equal(data.has,has,id);
      assert.ok(!data.overlap&&data.over<2,id+" · Bedienelemente oder Überbreite "+data.over);
      const mark=has&&film?voiceTimes(script,seconds):"";
      assert.equal(data.timing,mark,id);
      if((only.includes(id.slice(3))||["m06i14","m06k04","m06l03"].includes(id))&&engine!=="webkit")
        await page.screenshot({path:base+engine+"-"+viewport.width+"-"+id+".png"});
      if(!has){quiet++;continue;}
      if(film){
        for(const [at,,,words] of script){
          const t=Math.floor(at/60)+":"+String(Math.floor(at)%60).padStart(2,"0");
          assert.ok(data.transcript.some(([time,text])=>t===time&&text.includes(words)),id+" · Mitlesen "+at);
        }
        if(script[0][0]>0)await el(".film-nav input").evaluate((n,time)=>{
          n.value=time;n.dispatchEvent(new Event("input",{bubbles:true}));
        },script[0][0]);
      }else assert.equal(data.prompt,script[0][3],id);
      await el(film?".film-nav .primary.round":".voice").click();
      await frame.waitForFunction(t=>window.spoken?.currentTime>t+.1&&window.spoken.readyState>=2&&
        !window.spoken.paused,script[0][0]);
      const state=await frame.evaluate(()=>[window.auditions,window.spoken.duration,window.spoken.muted]);
      assert.equal(state[0],1,id);
      assert.ok(Math.abs((film?seconds:script[0][2]+.16)-state[1])<.09,id+" · Dauer "+state[1]);
      assert.equal(state[2],false,id);
      lines+=script.length;
      if(film){
        films++;
        await el(".film-nav .primary.round").click();
        assert.equal(await el(".voice-times:visible").count(),0);
      }else{
        questions++;
        // Suspending a tab while its optional question is speaking must
        // never leave the button disabled when the pupil returns.
        await frame.evaluate(()=>{
          Object.defineProperty(document,"hidden",{value:true,configurable:true});
          document.dispatchEvent(new Event("visibilitychange"));
          delete document.hidden;
          document.dispatchEvent(new Event("visibilitychange"));
        });
        assert.ok(await el(".voice").isEnabled(),id);
        assert.equal(await el(".voice").getAttribute("aria-label"),"Einstieg anhören");
      }
      assert.equal(await frame.evaluate(()=>window.spoken.paused),true,id);
    }catch(error){
      console.error(id,error.message.slice(0,280));
      failures.push(id);
      if(engine!=="webkit")await page.screenshot({path:base+engine+"-error-"+id+".png"});
    }
    if((films+questions+quiet)%20===0)console.log(id,films,questions,quiet,lines);
  }
  console.log(engine,viewport.width,offline?"offline":"lokal",{films,questions,quiet,lines});
  assert.deepEqual(errors,[]);
  assert.deepEqual(failures,[]);
  assert.equal(works.length,films+questions+quiet);
}finally{await browser.close();server?.close();}
