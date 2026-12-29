// Play the shipped audio inside the SDK shell. No microphone or test
// credentials. Works with a local server or the exported HTML file.
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {pathToFileURL} from "node:url";
import {chromium,firefox,webkit} from "playwright";
import {player} from "../server.js";
import {attempt,proceed} from "../worksheet.js";
import {gestures} from "../../../shared/math/audio/six/gestures.js";

const [engine="chromium",...args]=process.argv.slice(2);
const offline=args.includes("--offline");
const out=".look/math/tonstudio-6/player";
await mkdir(out,{recursive:true});
const browser=await ({chromium,firefox,webkit})[engine].launch();
const {server,address}=offline?{address:pathToFileURL(".look/math/Klasse6/Klasse-6.html").href}:await player();
try{
  for(const [width,height] of [[390,844],[1280,800],[320,580],[375,780],[568,320],[844,390],[982,720]]){
    if(args.some(v=>/^\d+$/.test(v))&&!args.includes(String(width)))continue;
    const label=engine+"-"+width+(offline?"-offline":"");
    const page=await browser.newPage({viewport:{width,height},hasTouch:width<900,locale:"de",
      reducedMotion:width===320?"reduce":"no-preference"});
    page.setDefaultTimeout(12000);
    const errors=[];
    page.on("pageerror",error=>errors.push(String(error)));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(address))errors.push(r.url());});
    let frame;
    const find=selector=>frame.locator(selector);
    const press=label=>frame.getByRole("button",{name:label,exact:true}).click();
    const audit=()=>frame.evaluate(()=>{
      const track=window.track;
      return {events:window.events,decode:window.decode,plays:window.plays,time:track?.currentTime,paused:track?.paused,rate:track?.playbackRate,
        pitch:track?.preservesPitch,picture:Number(document.querySelector(".film-nav input")?.value)};
    });
    async function enter(id){
      if(page.url()==="about:blank")await page.goto(address+(offline?"":"?single")+"#"+id);
      else{
        await page.evaluate(id=>{location.hash=id;},id);
        await page.waitForFunction(()=>document.querySelector("iframe")!==window.lastWork);
      }
      frame=await (await page.waitForSelector("iframe")).contentFrame();
      await page.evaluate(()=>{window.lastWork=document.querySelector("iframe");});
      await find(".voice").waitFor();
      await frame.evaluate(()=>{
        window.plays=0;window.events=[];
        const a=HTMLMediaElement.prototype,p=AudioBufferSourceNode.prototype;
        const {start}=p,{play}=a;
        const decode=AudioContext.prototype.decodeAudioData;
        window.decode=[];
        AudioContext.prototype.decodeAudioData=async function(...args){
          window.decode.push(args[0].byteLength);
          return decode.apply(this,args);
        };
        p.start=function(...args){
          window.events.push([this.buffer.numberOfChannels,...args.slice(1)]);
          return start.apply(this,args);
        };
        a.play=function(...args){
          window.plays++;window.track=this;
          return play.apply(this,args);
        };
      });
    }
    async function layout(name,capture=true){
      await frame.evaluate(()=>document.fonts.ready);
      const issues=await frame.evaluate(()=>{
        const shown=Array.from(document.querySelectorAll(".film-options>button,.film-options summary,.utility button"))
          .map(n=>n.getBoundingClientRect()).filter(r=>r.width>0);
        const overlap=shown.filter((r,i)=>shown.some((a,j)=>j>i&&
          Math.min(a.right,r.right)>Math.max(a.left,r.left)+2&&Math.min(a.bottom,r.bottom)>Math.max(a.top,r.top)+2));
        const voice=document.querySelector(".voice");
        const visible=parseFloat(getComputedStyle(voice).fontSize)>=14&&
          voice.scrollWidth<=voice.clientWidth+1&&voice.getBoundingClientRect().height>=44;
        return [Math.max(0,document.documentElement.scrollWidth-innerWidth-1),overlap.length,visible];
      });
      if(capture&&engine!=="webkit")await page.screenshot({path:out+"/"+label+"-"+name+".png"});
      assert.deepEqual(issues,[0,0,true],label+" · "+name);
      assert.deepEqual(errors,[]);
    }
    async function sizes(state){
      if(!args.includes("--widths")||width!==390)return;
      for(const size of [320,330,348,349,360,375,376,377,380,390,426,427,462,463,488,530,531,540,700,780,981,1024,1280]){
        await page.setViewportSize({width:size,height});
        await frame.waitForFunction(w=>Math.abs(innerWidth-w)<=16,size);
        await layout(state+" "+size,false);
      }
      await page.setViewportSize({width,height});
      console.log(engine,state,"· 23 Fenster von 320 bis 1280");
    }
    await enter("m06a02");
    await layout("start");
    await sizes("Start");
    assert.equal((await audit()).plays,0);
    await press("Film starten");
    await frame.waitForFunction(()=>window.track?.currentTime>.42&&window.events.length);
    let status=await audit();
    assert.equal(status.plays,1);
    const [channels,from,length]=status.events[0],[start,end,duration]=gestures.wind;
    assert.equal(channels,2);
    assert.ok(status.decode.includes(end-start));
    assert.ok(from>=0&&length>.4&&Math.abs(from+length-duration)<.001,JSON.stringify(status));
    assert.ok(Math.abs(status.picture-status.time)<.36);
    await press("Pause");
    status=await audit();
    assert.equal(status.paused,true);
    const seek=t=>find(".film-nav input").evaluate((n,t)=>{
      n.value=t;n.dispatchEvent(new Event("input",{bubbles:true}));
    },t);
    await seek(39);
    await find(".film-nav select").selectOption("1.5");
    await press("Start");
    await frame.waitForFunction(()=>window.track?.currentTime>39.32);
    status=await audit();
    assert.equal(status.rate,1.5);
    assert.equal(status.pitch,true);
    assert.ok(Math.abs(status.picture-status.time)<.46);
    await press("Erzählstimme");
    assert.equal((await audit()).paused,true);
    await press("Ton");
    await press("Pause");
    assert.ok(await find(".voice").isDisabled());
    await press("Ton");
    await press("Erzählstimme");
    assert.equal((await audit()).paused,true);
    await press("Kinomodus");await layout("kino");
    await find(".script summary").click();
    assert.ok(await find(".spoken").count()>6);
    await layout("schrift");
    await sizes("Mitlesen");
    await press("Erzählstimme");
    await enter("m06a01");
    await press("Einstieg anhören");
    await frame.waitForFunction(()=>window.track?.currentTime>.15);
    await press("Fünfer");
    // Concurrent decodes can finish in any order. The three starts are
    // scheduled on the audio clock, independent of promise completion.
    const heard=name=>frame.waitForFunction(wanted=>window.events.some(([channels,from,length])=>
      channels===2&&from===0&&length===wanted),gestures[name][2]);
    await heard("scatter");
    status=await audit();
    assert.ok(status.paused);
    // With reduced motion the bundles move instantly, so there is no
    // delayed sound of paper sliding under them.
    const expected=width===320?["scatter","tap"]:["scatter","paper","tap"];
    assert.deepEqual(status.decode.sort((a,b)=>a-b),expected
      .map(k=>gestures[k][1]-gestures[k][0]).sort((a,b)=>a-b));
    await press("Zehner");
    await heard("scatter2");
    await enter("m06a03");await layout("frage");
    await press("Einstieg anhören");
    await frame.waitForFunction(()=>window.track?.currentTime>.15);
    await press("Stimme anhalten");
    assert.ok((await audit()).paused);
    await press("Einstieg anhören");
    await attempt(frame,{box:5});
    await frame.waitForFunction(()=>window.events.length).catch(async e=>{
      console.error(label,errors,await audit(),await find(".workpad:visible").innerText());throw e;
    });
    status=await audit();
    assert.equal(status.paused,true);
    assert.deepEqual(status.events.at(-1),[2,0,gestures.again[2]]);
    await attempt(frame,{box:4});
    await heard("check");
    await proceed(frame);await layout("weiter");
    await enter("m06a02");
    assert.equal(await find(".voice").getAttribute("aria-pressed"),"false");
    await press("Film starten");await frame.waitForFunction(()=>window.events.length);
    assert.equal((await audit()).plays,0);
    await press("Erzählstimme");
    await frame.waitForFunction(()=>window.track?.currentTime>.3);
    await press("Ton");assert.ok((await audit()).paused);
    assert.deepEqual(errors,[]);
    console.log(label,"· Sprache, Raumklang, Pause, Tempo, Rücksprung, Lesen, Antwort und Stummschalten");
    await page.close();
  }
}finally{await browser.close();server?.close();}
