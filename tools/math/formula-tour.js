// Real standalone works in the Ascent shell, the local prerequisite
// check, and the offline scene book. Optional browser arguments allow
// checking the same cases across engines without any network accesses.
import { chromium,firefox,webkit } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { player } from "./server.js";

const cases=[
  ["m07f02",108,390,844,[],{text:"n−1+n+n+1",intermediate:120}],
  ["m09h02",173.1,1280,800,["Bruch","Zähler","1. Klammer","Klammerinhalt"],
    {text:"x−2",tap:[566,159],focus:"Nenner",role:"MathMLFraction"}],
  ["m09h02",173.1,390,844,["Bruch","Nenner"],{text:"x−2",calm:true,tap:[566,159],focus:"Nenner"}],
  ["m09j04",129.2,390,844,["Binomialkoeffizient","Untere Zahl"],{text:"3",choose:true}],
  ["m10h04",68.9,568,272,["Summe","Summand"],{text:"x·P(X=x)",role:"MathMLUnderOver"}],
  ["m11f02",47.2,390,744,["Zeile 2"],{text:"4",tag:"mtable",calm:true}],
  ["m12e04",203.3,390,680,["Auswertung","Klammerinhalt"],{text:"F(t)"}],
  ["m12f04",202,320,640,["2. Integral","Untere Grenze"],{text:"3",role:"MathMLSubSup",wide:true}],
  ["m12f04",202,1280,800,["1. Integral","Differenzial"],{text:"dx",calm:true}],
  ["m09c08",null,320,680,["Exponent","Bruch","Zähler"],{text:"3",tag:"msup"}],
  ["m12d04",null,844,390,["Bruch","Nenner"],{text:"n",turn:true}],
  ["9H/9C",null,390,810,["Radikand","Basis","Klammerinhalt"],{text:"−3",tag:"mroot",primer:true}],
  ["9H/9C",null,820,700,["Wurzelexponent"],{text:"4",tag:"mroot",primer:true,calm:true}],
  ["m09j07/2/start",null,1280,800,["Binomialkoeffizient","Obere Zahl"],{text:"7",book:true,hidden:"35",choose:true}],
  ["m12d04/3/start",null,390,844,["Summe","Summand","Exponent"],{text:"2",book:true,tag:"munderover"}]
];

const [engine="chromium",...selection]=process.argv.slice(2);
const driver={chromium,webkit,firefox}[engine];
if(!driver)throw Error("Chromium, WebKit oder Firefox wählen");
const browser=await driver.launch();
const {address,server}=await player();
const path=".look/math/formel/";
await mkdir(path,{recursive:true});
try{
  let count=0;
  for(const item of cases){
    if(selection.length&&!selection.includes(item[0]))continue;
    await inspect(...item);count++;
  }
  assert.ok(count,"Keine Fälle ausgewählt");
}finally{
  await browser.close();server.close();
}

async function inspect(id,t,width,height,actions,options={}){
  const {primer,book,calm}=options;
  const lang=calm?"en":"de",touch=width<1000;
  const key=[engine,id.replaceAll("/","-"),width,lang].join("-");
  const page=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:touch,
    reducedMotion:calm?"reduce":"no-preference",deviceScaleFactor:touch?2:1});
  page.setDefaultTimeout(7500);
  const errors=[];
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text());});
  page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(address))errors.push(r.url());});
  try{
    if(book)await page.goto(new URL("../../.look/math/scenes.html#"+id,import.meta.url).href);
    else await page.goto(address+(primer?"#vorwissen/"+id:"?single&language="+lang+"#"+id));
    const host=primer||book?page:await(await page.waitForSelector("iframe")).contentFrame();
    const at=s=>host.locator(s);
    const wait=(n=3)=>host.evaluate(async n=>{
      await document.fonts.ready;
      while(n-->0)await new Promise(r=>requestAnimationFrame(r));
    },n);
    // Playwright's WebKit screenshot helper injects inline styles. The
    // package CSP forbids those. Keep the same assertions, without a PNG.
    const snap=label=>engine!=="webkit"&&page.screenshot({path:path+key+"-"+label+".png"});
    const press=async key=>{await page.keyboard.press(key);await wait();};
    const read=at(".detail-read"),still=at(book?"#active .still-open":".still-open").first();
    const seek=at('[aria-label="Filmzeit"]');
    async function seekTo(seconds){
      await seek.evaluate((el,t)=>{
        el.value=t;el.dispatchEvent(new Event("input",{bubbles:true}));
      },seconds);
      await wait();
    }
    function answer(){
      return host.evaluate(()=>Array.from(document.querySelectorAll('input:not([type="range"]),textarea,select'),
        el=>[el.value,el.checked]));
    }
    async function status(){
      await wait();
      const state=await host.evaluate(()=>{
        const el=s=>document.querySelector(s),sheet=el(".formula-sheet");
        const frame=el(".formula-board canvas"),area=el(".formula-math"),math=area.firstElementChild;
        const overflow=[sheet,...sheet.querySelectorAll("button,h3,p,.formula-leaf,.formula-page,.formula-body")]
          .filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>n.className||n.tagName);
        return {overflow,focused:sheet.contains(document.activeElement),root:math.localName,
          ns:math.namespaceURI,lang:math.getAttribute("lang"),letter:Number.parseFloat(getComputedStyle(math).fontSize),
          scroll:area.scrollWidth-area.clientWidth,keyboard:area.tabIndex===0,
          text:math.textContent.replace(/\s+/gu,""),name:el(".formula-page h3").textContent,
          shape:[frame.width,frame.height,frame.clientWidth,frame.clientHeight],
          mark:frame.getContext("2d").getImageData(9,9,1,1).data[3],number:el(".formula-count")?.innerText};
      });
      assert.deepEqual(state.overflow,[],key);
      assert.equal(state.focused,true,key);
      assert.equal(state.lang,"de");
      assert.equal(state.root,"math");
      assert.equal(state.ns,"http://www.w3.org/1998/Math/MathML");
      assert.ok(state.letter>=25.9);
      assert.equal(state.mark,255);
      assert.ok(Math.min(...state.shape)>60,key+" · Bildgröße");
      if(state.scroll>1)assert.equal(state.keyboard,true);
      if(options.hidden)assert.ok(!state.text.includes(options.hidden),key+" · Lösung bleibt verborgen");
      return state;
    }
    if(t!==null){
      await at('.film-nav button[aria-label="Film starten"]').click();
      await at('.film-nav button[aria-label="Pause"]').click();
      await seekTo(t);
    }
    await still.waitFor();
    await wait();
    const fields=await answer(),link=page.url();
    await still.click();
    await read.waitFor();
    await wait();
    const viewport=()=>host.evaluate(()=>{
      const view=document.querySelector(".detail-port");
      return [view.scrollLeft,view.scrollTop,document.querySelector(".detail-level output").textContent];
    });
    const origin=await viewport();
    await read.focus();await press("Enter");
    const start=await status();
    await snap("ganz");
    if(options.tag)assert.ok(await at("math "+options.tag).count());
    if(options.choose){
      const choice=at('math mfrac[linethickness="0"]');
      assert.match(await choice.getAttribute("aria-label"),/^Binomialkoeffizient /);
    }
    if(options.role&&engine==="chromium"){
      const session=await page.context().newCDPSession(page);
      const tree=await session.send("Page.getFrameTree");
      const frameId=tree.frameTree.childFrames[0].frame.id;
      const {nodes}=await session.send("Accessibility.getFullAXTree",{frameId});
      assert.ok(nodes.some(n=>n.role.value===options.role),key+" · "+options.role);
      await session.detach();
    }
    if(options.wide){
      assert.ok(start.scroll>10);
      await at(".formula-math").focus();
      await press("End");await wait(12);
      assert.ok(await at(".formula-math").evaluate(el=>el.scrollLeft>0));
    }
    if(options.turn){
      assert.equal(start.number,"1 von 3");
      await press("ArrowRight");
      assert.equal((await status()).number,"2 von 3");
      await at(".formula-turn button").last().click();
      assert.equal((await status()).number,"3 von 3");
      await press("ArrowLeft");await press("ArrowLeft");
      assert.equal((await status()).text,start.text);
    }
    for(const name of actions){
      const control=at(".formula-tabs").getByRole("button",{name,exact:true});
      if(touch)await control.tap();
      else{await control.focus();await press("Enter");}
      await status();
    }
    assert.equal((await status()).text,options.text,key);
    await snap("teil");
    if(actions.length){
      await at(".formula-trail").getByRole("button",{name:"Ganze Formel",exact:true}).click();
      assert.equal((await status()).text,start.text);
    }
    if(options.tap){
      const canvas=at(".formula-board canvas"),r=await canvas.boundingBox();
      const position={x:r.width*options.tap[0]/760,y:r.height*options.tap[1]/400};
      if(touch)await canvas.tap({position});else await canvas.click({position});
      assert.equal((await status()).name,options.focus);
      await snap("stelle");
    }
    if(touch)await at(".formula-exit").tap();
    else await press("Escape");
    await at(".formula-sheet").waitFor({state:"detached"});
    assert.equal(await read.evaluate(el=>document.activeElement===el),true);
    assert.deepEqual(await viewport(),origin);
    await press("Escape");
    await at(".detail").waitFor({state:"detached"});
    assert.deepEqual(await answer(),fields);
    assert.equal(page.url(),link);
    if(t!==null){
      assert.equal(Number(await seek.inputValue()),t);
      assert.equal(await at("main").getAttribute("data-playing"),"false");
    }
    if(options.intermediate){
      await seekTo(options.intermediate);
      await still.click();await wait(5);
      assert.equal(await read.count(),0,"Im Übergang gibt es keine fertige Zeile");
    }
    assert.deepEqual(errors,[]);
    console.log(key+" · "+(actions.length+1)+" Ansichten");
  }catch(error){console.error(key,errors);throw error;}
  finally{await page.close();}
}
