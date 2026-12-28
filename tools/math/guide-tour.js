// Real browser test of the optional map, local search and return paths.
// Pass a case name (for instance 390-de) to inspect one layout.
import { player } from "./server.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { strands,views } from "./guide-index.js";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";

const plan=load(),count=[...plan.years.flatMap(y=>y.topics),...plan.bridges].flatMap(t=>t.works).filter(w=>Object.hasOwn(plan.status.completed,w.id)).length;
const chosen=process.argv.slice(2);
const sizes=[[1280,800],[390,844]].flatMap(([w,h])=>
  ["de","en"].flatMap(lang=>[false,true].map(calm=>[w,h,lang,calm])));
sizes.push([320,580,"de",false],[844,390,"en",true],[820,1000,"de",true,true]);
const out=".look/math/guide";
await mkdir(out,{recursive:true});
const {server,address}=await player();
const browser=await chromium.launch();
const errors=[];
let tested=0;
try{
  for(const [width,height,lang,calm,fallback] of sizes){
    const key=width+"-"+lang+(calm?"-calm":"");
    if(chosen.length&&!chosen.includes(key))continue;
    tested++;
    const p=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:width<600,
      reducedMotion:calm?"reduce":"no-preference"});
    p.setDefaultTimeout(16000);
    p.on("pageerror",e=>errors.push(key+" "+e.message));
    p.on("console",m=>{if(m.type()==="error")errors.push(key+" "+m.text());});
    const requests=[];
    let workers=0;
    p.on("worker",()=>workers++);
    p.on("request",r=>requests.push(r.url()));
    if(fallback)await p.addInitScript(()=>{window.Worker=undefined;window.OffscreenCanvas=undefined;});
    const check=async()=>{
      assert.equal(await p.locator("#error").textContent(),"");
      assert.deepEqual(errors,[]);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,key);
    };
    const shot=async label=>p.screenshot({path:out+"/"+key+"-"+label+".png"});
    const loaded=grade=>p.locator('.landscape[aria-busy=false] canvas[data-level="'+(grade-7)+'"]').waitFor();
    await p.goto(address+"?language="+lang+"#7F");
    await p.locator("article button").first().waitFor();
    assert.equal(requests.some(url=>/descriptions|guide(-map)?\.js/.test(url)),false);
    await shot("shelf");
    await p.locator("#valley").click();
    await loaded(7);
    await check();
    assert.equal(workers,fallback?0:1);
    const canvas=p.locator(".landscape canvas");
    const scale=p.locator(".scale-nav a");
    assert.equal(await scale.count(),7);
    for(const grade of [7,8,9,10,11,12,13]){
      if(grade!==7)await scale.nth(grade-7).click();
      await loaded(grade);
      await check();
      assert.equal(await p.locator(".year-info h2").textContent(),plan.years[grade-7].question);
      assert.equal(await p.locator(".scale").textContent(),(.5*2**(grade-7)).toLocaleString("de-DE")+" m");
      assert.ok((await canvas.getAttribute("aria-label")).includes(views[grade-7][0]));
      assert.equal(await p.locator(".corners").isVisible(),grade>7);
      assert.equal(await p.locator(".year-actions a").first().getAttribute("href"),"#"+grade+"A");
      assert.equal(await p.locator(".year-actions a").last().getAttribute("href"),"#"+grade+"L");
      await p.locator(".scale-fact summary").click();
      assert.equal(await p.locator(".scale-fact p").innerText(),views[grade-7][3]);
      await p.locator(".scale-fact summary").click();
      if([7,9,11,13].includes(grade))await shot("map"+grade);
    }
    await scale.first().click();
    await loaded(7);
    await p.evaluate(()=>{location.hash="tal/13";});
    await p.locator(".year-info small").filter({hasText:"Klasse 13"}).waitFor();
    await p.evaluate(()=>{location.hash="tal/9";});
    await loaded(9);
    for(const [i,s] of strands.entries()){
      await p.locator(".strand-nav button").nth(i).click();
      assert.deepEqual(await p.locator(".journey li a").evaluateAll(els=>els.map(a=>a.hash)),s.steps.map(([id])=>"#"+id));
    }
    await p.locator(".strand-nav button").nth(1).click();
    await shot("strand");
    await p.locator(".journey li a").first().click();
    await p.locator("#shelf > h2").filter({hasText:"Buchstaben als Zahlen"}).waitFor();
    await p.locator("#find").click();
    const search=p.locator(".finder input"),results=p.locator(".matches .hit");
    await search.waitFor();
    assert.ok((await p.locator(".match-count").innerText()).includes("von "+count));
    assert.equal(await results.count(),12);
    await p.locator(".more").click();
    assert.equal(await results.count(),24);
    await search.fill("7F");
    assert.equal(await results.count(),8);
    await p.locator('select[name="mode"]').selectOption("Leistung");
    assert.ok(await results.count()>=3);
    await p.locator('select[name="grade"]').selectOption("8");
    assert.equal(await results.count(),0);
    await p.locator(".match-status button").click();
    await search.fill("97H20");
    assert.ok(await results.count()>=2);
    await search.fill("Kiesel auf warmem Holz");
    assert.equal(await results.first().getAttribute("href"),"#fund/m07f01");
    await p.locator(".matches img").first().evaluate(img=>img.decode());
    await shot("search");
    await check();
    await results.first().click();
    await p.locator("#mount iframe").waitFor();
    assert.equal(await p.locator("#leave").innerText(),"← Suche");
    await p.locator("#leave").click();
    await search.waitFor();
    assert.equal(await search.inputValue(),"Kiesel auf warmem Holz");
    assert.ok(await results.first().evaluate(e=>e===document.activeElement));
    await p.locator(".source-theme").first().click();
    await p.locator("#shelf > h2").filter({hasText:"Buchstaben als Zahlen"}).waitFor();
    await check();
    assert.ok(requests.every(url=>url.startsWith(address)||url.startsWith("blob:")||url.startsWith("data:")));
    assert.ok(!requests.some(url=>url.includes("Kiesel")));
    await p.close();
    console.log("Jahreskarte und Suche · "+key);
  }
  assert.ok(tested);
}finally{
  await browser.close();server.close();
}
