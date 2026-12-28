// Real browser test of the optional map, local search and return paths.
// Pass a case name (for instance 390-de) to inspect one layout.
import { player } from "./server.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { strands,views } from "./guide-index.js";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";

const plan=load(),count=[...plan.years.flatMap(y=>y.topics),...plan.bridges].flatMap(t=>t.works).filter(w=>Object.hasOwn(plan.status.completed,w.id)).length;
const has=id=>plan.years.flatMap(y=>y.topics).find(t=>t.id===id)?.works.some(w=>Object.hasOwn(plan.status.completed,w.id));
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
    const loaded=grade=>p.locator('.landscape[aria-busy=false] canvas[data-level="'+(grade-6)+'"]').waitFor();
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
    assert.equal(await scale.count(),plan.years.length);
    for(const [index,{grade,question}] of plan.years.entries()){
      await scale.nth(index).click();
      await loaded(grade);
      await check();
      assert.equal(await p.locator(".year-info h2").textContent(),has(grade+"A")?question:views[index][0]);
      assert.equal(await p.locator(".scale").textContent(),(.5*2**(grade-7)).toLocaleString("de-DE")+" m");
      assert.ok((await canvas.getAttribute("aria-label")).includes(views[index][0]));
      assert.equal(await p.locator(".corners").isVisible(),grade>6);
      const offered=[grade+"A",grade+"L"].filter(has).map(id=>"#"+id);
      assert.deepEqual(await p.locator(".year-actions a").evaluateAll(els=>els.map(a=>a.hash)),offered);
      if(grade===6)assert.equal(await p.locator(".measure span").first().textContent(),"2,25 m × 1,25 m = 2,8125 m²");
      await p.locator(".scale-fact summary").click();
      assert.equal(await p.locator(".scale-fact p").innerText(),views[index][3]);
      await p.locator(".scale-fact summary").click();
      if([6,7,9,11,13].includes(grade))await shot("map"+grade);
    }
    await scale.first().click();
    await loaded(6);
    await p.evaluate(()=>{location.hash="tal/13";});
    await p.locator(".year-info small").filter({hasText:"Klasse 13"}).waitFor();
    await p.evaluate(()=>{location.hash="tal/9";});
    await loaded(9);
    for(const [i,s] of strands.entries()){
      await p.locator(".strand-nav button").nth(i).click();
      assert.deepEqual(await p.locator(".journey li a").evaluateAll(els=>els.map(a=>a.hash)),s.steps.filter(([id])=>has(id)).map(([id])=>"#"+id));
    }
    await p.locator(".strand-nav button").nth(1).click();
    await shot("strand");
    await p.locator('.journey li a[href="#7F"]').click();
    await p.locator("#shelf > h2").filter({hasText:"Buchstaben als Zahlen"}).waitFor();
    await p.locator("#find").click();
    const search=p.locator(".finder input"),results=p.locator(".matches .hit");
    await search.waitFor();
    assert.ok((await p.locator(".match-count").innerText()).includes("von "+count));
    assert.equal(await results.count(),12);
    await p.locator(".more").click();
    assert.equal(await results.count(),24);
    if(has("6A")){
      await search.fill("6A13");
      assert.equal(await results.first().getAttribute("href"),"#fund/m06a13");
      assert.match(await results.first().locator("small").innerText(),/6A13/);
    }
    await search.fill("7F");
    const pilot=plan.years.find(y=>y.grade===7).topics.find(t=>t.id==="7F");
    const playable=pilot.works.filter(w=>Object.hasOwn(plan.status.completed,w.id));
    assert.deepEqual(await results.evaluateAll(links=>links.map(a=>a.getAttribute("href"))),playable.map(w=>"#fund/"+w.id));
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
    if(has("6A")){
      await p.goto(address+"#6A13");
      await p.locator("#mount iframe").waitFor();
      assert.equal(await p.locator("#current").innerText(),"6A · Wie viel passt in den Rucksack? · 1/1");
      await p.locator("#skip").click();
      await p.waitForURL("**/#6A");
      const card=p.locator("article button").filter({hasText:"Wie viel passt in den Rucksack?"});
      await card.waitFor();
      assert.equal(await card.locator(".work-code span").innerText(),"6A13");
      await card.scrollIntoViewIfNeeded();
      await p.locator("article button img").evaluateAll(images=>Promise.all(images.filter(image=>{
        const box=image.getBoundingClientRect();
        return box.bottom>0&&box.top<innerHeight;
      }).map(image=>image.decode())));
      await shot("codes");
      await check();
    }
    await p.close();
    console.log("Jahreskarte und Suche · "+key);
  }
  assert.ok(tested);
}finally{
  await browser.close();server.close();
}
