// Real player, real parcel changes. Also catch stale iframe callbacks after an early exit.
import { player } from "./server.js";
import { supplements } from "./supplements.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const plan=load(), chapter=process.argv.find(s=>s.startsWith("--topic="))?.slice(8)??process.argv[2]??"7F";
const topics=[...plan.bridges,...plan.years.flatMap(g=>g.topics)];
const topic=topics.find(t=>t.id===chapter);
if(!topic) throw Error("Thema fehlt");
const out=".look/math/"+topic.id;
await mkdir(out,{recursive:true});
const {server,address}=await player({preview:topic.works.map(w=>w.id)});
const browser=await chromium.launch();
const errors=[];
try {
  for(const [width,height] of [[1280,800],[390,844]]){
    const p=await browser.newPage({viewport:{width,height},locale:"de",reducedMotion:width<600?"reduce":"no-preference"});
    p.setDefaultTimeout(7500);
    p.on("pageerror",e=>errors.push(e.message));
    p.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
    await p.goto(address+"#"+topic.id);
    await p.locator(".start").waitFor();
    assert.equal(await p.locator("article button").count(),topic.works.length);
    const tasks=plan.standards.prompts.filter(q=>q.topics.includes(chapter));
    const extra=supplements[chapter]??[];
    assert.equal(await p.locator(".paper li").count(),tasks.length+extra.length);
    assert.equal(await p.locator(".paper li details").count(),tasks.length+extra.length);
    assert.equal(await p.locator(".paper li small").filter({hasText:/^BW /}).count(),tasks.length);
    if(chapter==="10C"){
      const lookAhead=p.locator(".paper .preview-method");
      assert.deepEqual(await lookAhead.allTextContents(),Array(2).fill("Ausblick · Methoden aus 11D"));
      await p.emulateMedia({media:"print"});
      assert.equal(await p.locator(".paper .preview-method:visible").count(),2);
      await p.emulateMedia({media:"screen"});
    }
    for(const [i,[question,answer]] of extra.entries()){
      const item=p.locator(".paper li").nth(i);
      assert.equal(await item.locator(":scope > p").innerText(),question);
      assert.match(await item.locator("small").innerText(),/^Ascent /);
      await item.locator("summary").click();
      assert.equal(await item.locator("details p:visible").innerText(),answer);
      await p.emulateMedia({media:"print"});
      assert.ok(await item.isVisible());
      assert.equal(await item.locator("details:visible").count(),0);
      await p.emulateMedia({media:"screen"});
      await item.locator("summary").click();
    }
    if(chapter==="7J"){
      const source=p.locator(".paper .source");
      assert.match(await source.innerText(),/69,3 mm/);
      assert.match(await source.locator("a").getAttribute("href"),/^https:\/\/gaerten\.uni-hohenheim\.de\//);
      await p.emulateMedia({media:"print"});
      assert.ok(await source.isVisible());
      assert.equal(await p.locator(".paper details:visible").count(),0);
      await p.emulateMedia({media:"screen"});
    }
    if(chapter==="13F"){
      const links=p.locator(".paper .source a");
      assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(node=>node.href)),[
        "https://itl.nist.gov/div898/handbook/prc/section1/prc14.htm",
        "https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm"
      ]);
      await p.emulateMedia({media:"print"});
      assert.equal(await p.locator(".paper .source:visible").count(),2);
      await p.emulateMedia({media:"screen"});
    }
    if(topic.recall){
      assert.equal(await p.locator(".recall>p").innerText(),topic.recall.task);
      assert.equal(await p.locator(".recall details p:visible").count(),0);
      await p.locator(".recall summary").last().click();
      assert.equal(await p.locator(".recall details p:visible").innerText(),topic.recall.solution);
      await p.emulateMedia({media:"print"});
      assert.equal(await p.locator(".recall details p:visible").count(),0);
      await p.emulateMedia({media:"screen"});
      await p.locator(".recall summary").last().click();
    }
    await p.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
    await p.screenshot({path:out+"/"+width+"-playlist.png",fullPage:true});
    await p.locator(".start").click();
    for(const w of topic.works){
      await p.waitForURL("**/#"+w.id);
      const frame=p.frameLocator("iframe");
      await frame.getByRole("heading",{level:1,name:w.title,exact:true}).waitFor();
      if(["E","F"].includes(w.format)){
        await frame.locator('[aria-label="Filmzeit"]').evaluate((range,t)=>{
          range.value=t;
          range.dispatchEvent(new Event("input",{bubbles:true}));
        },w.seconds);
      } else {
        for(let i=0;i<24;i++){
          const next=frame.locator("footer .skip:visible");
          if(!await next.count()) break;
          await next.click();
        }
        await frame.locator("footer .continue:visible").click();
      }
    }
    await p.locator(".start").waitFor();
    assert.equal(await p.locator("iframe").count(),0);
    assert.ok(p.url().endsWith("#"+topic.id));
    await p.locator("article button").first().click();
    await p.locator("#leave").click();
    await p.locator(".start").waitFor();
    await p.waitForTimeout(100);
    assert.equal(await p.locator("iframe").count(),0);
    assert.deepEqual(errors,[]);
    await p.close();
    console.log(topic.id,width,topic.works.length,"Werke und Rückkehr");
  }
} finally { await browser.close();server.close(); }
