// Launch every package through the host. The individual tours test the tasks.
// Here, class playlists must keep order even across changes of subject.
import { player } from "./server.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { yearInfo } from "./years.js";

const plan=load(), grade=Number(process.argv[2]??7),year=plan.years.find(g=>g.grade===grade);
if(!year)throw Error("Jahrgang fehlt");
const out=".look/math/jahr-"+grade;
await mkdir(out,{recursive:true});
const {topics}=year,items=topics.flatMap(t=>t.works),first=topics[0],last=topics.at(-1);
const {start}=yearInfo(year,first),{end}=yearInfo(year,last);
const widths=process.argv.slice(3).map(Number);
if(widths.some(w=>![1280,390].includes(w)))throw Error("Breite 1280 oder 390 erwartet");
const {server,address}=await player();
const browser=await chromium.launch();
const errors=[];
try {
  for(const [width,height] of [[1280,800],[390,844]]){
    if(widths.length&&!widths.includes(width))continue;
    const p=await browser.newPage({viewport:{width,height},locale:"de",reducedMotion:width<600?"reduce":"no-preference"});
    p.setDefaultTimeout(20000);
    p.on("pageerror",e=>errors.push(e.message));
    p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    const frame=p.frameLocator("iframe");
    const snap=name=>p.screenshot({path:out+"/"+width+"-"+name+".png"});
    const fits=async()=>assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+1),p.url());
    const verifyWork=async (w,hash)=>{
      await p.waitForURL("**/#"+hash);
      await frame.getByRole("heading",{level:1,name:w.title,exact:true}).waitFor();
      assert.equal(await p.locator("#error").textContent(),"");
    };
    async function finish(w){
      if(["E","F"].includes(w.format)){
        await frame.getByRole("button",{name:"Film starten",exact:true}).click();
        await frame.getByRole("slider",{name:"Filmzeit"}).evaluate((range,t)=>{
          range.value=t;range.dispatchEvent(new Event("input",{bubbles:true}));
        },w.seconds);
      }else{
        const skip=frame.locator("footer .skip:visible");
        for(let i=0;i<24&&await skip.count();i++)await skip.click();
        await frame.locator("footer .continue:visible").click();
      }
    }
    await p.goto(address+"#"+first.id);
    await p.locator(".intro").waitFor();
    assert.equal(await p.locator("#topics button").count(),12);
    assert.equal(await p.locator(".intro h2").innerText(),year.question);
    assert.equal(await p.locator(".intro nav button").count(),start.paths.length);
    assert.equal(await p.locator(".intro details p:visible").count(),0);
    await p.locator(".intro summary").click();
    assert.equal(await p.locator(".intro details p").innerText(),start.solution);
    await snap("einstieg");
    for(const [i,t] of topics.entries()){
      await p.locator("#topics button").nth(i).click();
      await p.locator("#shelf>h2").filter({hasText:t.title}).waitFor();
      assert.equal(await p.locator("#shelf>h2").innerText(),t.title);
      if(grade===6){
        const {question}=yearInfo(year,t);
        assert.ok(question.includes("?"),t.id);
        assert.equal(await p.locator("#shelf>p").innerText(),question);
        await p.locator("#shelf>details summary").click();
        assert.equal(await p.locator("#shelf>details p").innerText(),t.scope);
      }
      assert.equal(await p.locator("article button").count(),t.works.length,t.id);
      assert.equal(await p.locator(".annual").innerText(),"Jahresplaylist starten");
      assert.deepEqual((await p.locator(".requires button").allInnerTexts()).map(s=>s.split(" ")[2]),t.requires);
      await fits();
    }
    await p.locator(".annual").click();
    let pos=0;
    for(const topic of topics){
      for(const w of topic.works){
        await verifyWork(w,"jahr/"+w.id);
        assert.equal(await p.locator("#current").textContent(),topic.id+" · "+w.title+" · "+(++pos)+"/"+items.length);
        if(w===topic.works.at(-1))await finish(w);
        else await p.locator("#skip").click();
      }
      console.log(width,topic.id,pos);
    }
    await p.waitForURL("**/#beweis/"+last.id);
    const closing=p.locator(".closing");
    await closing.waitFor();
    assert.equal(await closing.locator(":scope>p").innerText(),year.proof);
    assert.equal(await closing.locator("details p:visible").count(),0);
    assert.equal(await closing.locator("nav button").count(),2);
    for(const [i,id] of end.paths.entries()){
      await closing.locator("nav button").nth(i).click();
      await verifyWork(items.find(w=>w.id===id),"beweis/"+last.id+"/"+id);
      await p.locator(i?"#skip":"#leave").click();
      await closing.waitFor();
      assert.ok(await closing.evaluate(e=>e.getBoundingClientRect().top<innerHeight));
    }
    for(const [i,text] of [end.hint,end.solution,year.zoom].entries()){
      await closing.locator("summary").nth(i).click();
      assert.equal(await closing.locator("details p").nth(i).innerText(),text);
    }
    await fits();
    await closing.evaluate(e=>e.scrollIntoView());
    await snap("jahresbeweis");
    await p.emulateMedia({media:"print"});
    assert.equal(await closing.locator("details:visible,button:visible").count(),0);
    assert.ok(await closing.locator(":scope>p").isVisible());
    await p.emulateMedia({media:"screen"});
    const next=plan.years.find(y=>y.grade===grade+1);
    if(next&&plan.status.completed[next.topics[0].works[0].id]){
      await closing.locator(".new-year").click();
      await p.locator(".intro").waitFor();
      assert.equal(await p.locator(".intro h2").innerText(),next.question);
    }else assert.equal(await closing.locator(".new-year").count(),0);
    assert.deepEqual(errors,[]);
    await p.close();
    console.log("Jahr",grade,width,pos,"Werke, Jahresbeweis, Rückwege und Druck");
  }
} finally { await browser.close();server.close(); }
