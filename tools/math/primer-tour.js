// Round trip through the real work window. Select a layout, e.g. 390-de.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { player } from "./server.js";

const pick=process.argv.slice(2);
const sizes=[[390,844],[1280,800]].flatMap(([w,h])=>
  ["de","en"].flatMap(lang=>[true,false].map(calm=>[w,h,lang,calm])));
sizes.push([320,580,"de",false],[568,320,"en",true],[820,1000,"de",false]);
const out=".look/math/probe";
await mkdir(out,{recursive:true});
const {server,address}=await player();
const browser=await chromium.launch();
let tested=0;
try{
  for(const [width,height,lang,calm] of sizes){
    const key=width+"-"+lang+(calm?"-calm":"");
    if(pick.length&&!pick.includes(key))continue;
    tested++;
    const p=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:width<600,
      deviceScaleFactor:width<810?2:1,reducedMotion:calm?"reduce":"no-preference"});
    p.setDefaultTimeout(16000);
    const get=s=>p.locator(s);
    const button=name=>p.getByRole("button",{name,exact:true});
    const shot=label=>p.screenshot({path:out+"/"+key+"-"+label+".png",fullPage:true});
    const step=get(".primer nav [aria-current]");
    const status=async state=>assert.equal(await step.getAttribute("data-state"),state,key);
    const errors=[],requests=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    p.on("request",r=>requests.push(r.url()));
    const paint=()=>p.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
    const check=async()=>{
      await paint();
      assert.equal(await get("#error").textContent(),"",key);
      assert.deepEqual(errors,[],key);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,key);
      assert.equal(await p.evaluate(()=>localStorage.length+sessionStorage.length),0,key);
    };
    const left=get("[name=warm-left]"),weight=get("[name=warm-missing]");
    const playback=get(".drawing-playback"),seek=playback.locator("input");
    const start=address+"?language="+lang;
    await p.goto(start+"#7F");
    await get(".warm").waitFor();
    assert.equal(requests.some(url=>url.includes("/primer.js")),false);
    await get(".warm").click();await left.waitFor();
    assert.equal(await get(".primer nav a").count(),3);
    assert.equal(await get(".warm-direct").getAttribute("href"),"#m07f01");
    assert.equal(await get(".warm-book").getAttribute("href"),"#vorwissen/7F/7C/m07c02");
    await status("open");await check();
    assert.equal(await button("Lösung ansehen").count(),0);
    await shot("frage");
    await get(".warm-submit").click();await status("open");
    assert.equal(await get(".field").getAttribute("data-check"),"empty");
    await left.fill("47/(1234567");await left.press("Enter");
    await status("open");
    assert.equal(await get(".field").getAttribute("data-check"),"syntax");
    await left.fill("−2");await left.press("Enter");
    await status("practice");await check();
    assert.match(await get(".field-note").innerText(),/Mitte/);
    assert.equal(await playback.isVisible(),false);
    assert.equal(await get(".warm-result").innerText(),"");
    await get(".warm-book").click();await get("#mount iframe").waitFor();
    assert.match(p.url(),/#vorwissen\/7F\/7C\/m07c02$/);
    assert.equal(await get("#leave").innerText(),"← Zur Frage");
    await get("#leave").click();await left.waitFor();
    assert.equal(await left.inputValue(),"−2");
    assert.equal(await get(".warm-task h3").evaluate(e=>e===document.activeElement),true);
    assert.match(await get(".field-note").innerText(),/Mitte/);
    await button("Hinweis").click();await get(".warm-hint").waitFor();
    await button("Lösung ansehen").click();
    await status("viewed");await check();
    assert.equal(await get(".field").getAttribute("data-check"),"");
    assert.match(await get(".warm-result").innerText(),/−8/);
    assert.equal(await playback.isVisible(),!calm);
    assert.ok(await get(".drawing-ink").evaluate(e=>{
      const r=e.getBoundingClientRect();return r.top>=-1&&r.bottom<innerHeight;
    }),"Auflösung sichtbar "+key);
    if(!calm){
      await seek.press("Home");await seek.press("ArrowRight");await paint();
      assert.equal(await seek.inputValue(),"0.01");
      await seek.press("End");await paint();
      assert.equal(await seek.inputValue(),"3.3");
    }
    await get(".drawing-tools [aria-haspopup=dialog]").click();
    await get(".detail[open]").waitFor();
    await check();await p.keyboard.press("Escape");
    await get(".detail[open]").waitFor({state:"detached"});
    await left.fill("−16/2");await paint();
    assert.equal(await playback.isVisible(),false);
    assert.equal(await get(".warm-result").isVisible(),false);
    await left.press("Enter");await status("assisted");
    await get(".warm-quiz").click();await get("#mount iframe").waitFor();
    assert.match(p.url(),/#vorwissen\/7F\/7C\/m07c06$/);
    await get("#leave").click();await left.waitFor();
    assert.equal(await left.inputValue(),"−16/2");
    await status("assisted");await check();
    await get(".warm-next").click();await weight.waitFor();
    await status("open");
    assert.equal(await get(".warm-quiz").count(),0);
    await weight.fill("8,0");await weight.press("Enter");
    await status("solo");await check();
    assert.match(await get(".warm-source").innerText(),/Science → Mathematics → Algebra/);
    if(!calm){await seek.press("End");await paint();}
    await shot("waage");
    await get(".warm-next").click();
    const length=get("[name=warm-length]");
    await length.waitFor();await status("open");
    assert.equal(await get(".warm-book").getAttribute("href"),"#vorwissen/7F/6C/m06c02");
    await length.fill("3/8 + 2/8");
    await get(".warm-book").click();await get("#mount iframe").waitFor();
    await get("#leave").click();await length.waitFor();
    assert.equal(await length.inputValue(),"3/8 + 2/8");
    await get("[name=warm-piece][value=unit]").check();
    await get(".warm-submit").click();await status("assisted");await check();
    if(!calm){await seek.press("End");await paint();}
    await shot("achtel");
    await get(".warm-next").click();await get("#mount iframe").waitFor();
    assert.match(p.url(),/#m07f01$/);
    await get("#leave").click();await get(".warm").waitFor();
    await get(".warm").click();await left.waitFor();
    await status("assisted");await check();
    await get("#valley").click();await get(".landscape").waitFor();
    await p.goBack();await left.waitFor();await status("assisted");
    await p.reload();await left.waitFor();await status("open");
    assert.equal(await left.inputValue(),"");
    await get(".warm-next").click();await weight.waitFor();await status("open");
    await get(".warm-book").click();await get("#mount iframe").waitFor();
    await get("#leave").click();await weight.waitFor();
    await status("practice");await check();
    assert.ok(requests.every(url=>url.startsWith(address)||url.startsWith("blob:")||url.startsWith("data:")));
    assert.ok(!requests.some(url=>/1234567|warm-(left|missing)/.test(url)));
    await p.close();console.log("Vorwissen · "+key);
  }
  assert.ok(tested);
}finally{
  await browser.close();server.close();
}
