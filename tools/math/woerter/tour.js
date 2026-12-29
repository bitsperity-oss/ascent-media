// Read each definition in the real search page, then use an alias, open
// a work and return to it. Scope and search survive only in this tab.
import {strict as assert} from "node:assert";
import {parseArgs} from "node:util";
import {mkdir} from "node:fs/promises";
import {chromium,firefox,webkit} from "playwright";
import {player} from "../server.js";
import {filename} from "../jahr/export.js";
import {entries} from "./index.js";

const {values:{offline,shots,only,engine},positionals}=parseArgs({allowPositionals:true,options:{
  offline:{type:"boolean"},shots:{type:"boolean"},only:{type:"string"},engine:{type:"string",default:"chromium"}
}});
const sample=entries.filter(e=>!only||e.ids[0].startsWith("m06"+only.toLowerCase()));
assert.ok(sample.length);
const path=new URL("../../../.look/math/Klasse6/"+filename,import.meta.url);
const out=".look/math/woerter";
if(shots)await mkdir(out,{recursive:true});
const {server,address}=offline?{address:path.href}:await player();
const sizes=[[320,580,"de",false],[390,844,"de",true],[390,844,"en",false],
  [844,390,"en",true],[1280,800,"de",false],[1280,800,"en",true]];
const browser=await ({chromium,firefox,webkit})[engine].launch();
let tested=0;
try{
  for(const [width,height,locale,calm] of sizes){
    const key=width+"-"+locale+(calm?"-calm":"");
    if(positionals.length&&!positionals.includes(key))continue;
    tested++;
    const p=await browser.newPage({offline,locale,hasTouch:width<600,reducedMotion:calm?"reduce":"no-preference",
      viewport:{width,height}});
    p.setDefaultTimeout(16000);
    const el=s=>p.locator(s);
    const errors=[];
    p.on("pageerror",err=>errors.push(err.message));
    p.on("request",r=>{
      if(!r.url().startsWith(address)&&!r.url().startsWith("data:")&&!r.url().startsWith("blob:"))errors.push(r.url().slice(0,120));
    });
    p.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,180));});
    await p.goto(address+"#suche");
    const q=el(".finder input"),select=el(".word-book select"),sheet=el(".word-sheet");
    await select.waitFor();
    assert.equal(await select.locator("optgroup option").count(),entries.length);
    assert.ok(!await sheet.isVisible());
    await p.evaluate(()=>document.fonts.ready);
    const subject=sample[0];
    await select.selectOption(subject.title);
    assert.equal(await q.inputValue(),subject.title);
    assert.equal(await el(".hit").first().getAttribute("href"),"#fund/"+subject.ids[0]);
    assert.ok(!await el(".word-sheet details p").isVisible());
    await el(".word-sheet summary").click();
    assert.ok(await el(".word-sheet details p").isVisible());
    await el(".matches img").first().evaluate(img=>img.decode());
    if(shots)await p.screenshot({path:out+"/"+key+"-"+subject.ids[0]+".png"});
    const bad=await p.evaluate(list=>{
      const select=document.querySelector(".word-book select");
      const errors=[];
      for(const row of list){
        const {title,idea,question,answer,ids}=row;
        select.value=title;
        select.dispatchEvent(new Event("change",{bubbles:true}));
        const card=document.querySelector(".word-sheet");
        const lines=Array.from(card.querySelectorAll("p"),n=>n.textContent);
        const first=document.querySelector(".hit")?.hash;
        if(card.hidden||card.querySelector("h3").textContent!==title||first!=="#fund/"+ids[0]||
          lines.join("|")!==[idea,question,answer].join("|")||
          !card.querySelector("small").textContent.startsWith("Science → Mathematics → "))errors.push("Inhalt "+title);
        const detail=card.querySelector("details");
        if(detail.open)errors.push("offen "+title);
        detail.open=true;
        if(document.documentElement.scrollWidth>innerWidth||Array.from(card.querySelectorAll("p,h3,h4,summary,small"))
          .some(o=>o.scrollWidth>o.clientWidth+1))errors.push("Breite "+title);
      }
      return errors;
    },sample);
    assert.deepEqual(bad,[]);
    const query="Was bedeutet "+subject.other[0]+"?";
    await q.fill(query);
    assert.equal(await select.inputValue(),subject.title);
    assert.ok(!await el(".word-sheet details p").isVisible());
    if(!offline){
      await el('select[name="grade"]').selectOption("7");
      assert.ok(!await el(".word-book").isVisible());
      await el('select[name="grade"]').selectOption("6");
      await select.waitFor();
      assert.equal(await select.inputValue(),subject.title);
    }
    await el(".hit").first().click();
    await p.frameLocator("iframe").locator("h1").first().waitFor();
    assert.equal(p.url(),address+"#fund/"+subject.ids[0]);
    await el("#leave").click();
    await select.waitFor();
    assert.equal(await q.inputValue(),query);
    assert.equal(await select.inputValue(),subject.title);
    assert.equal(await p.evaluate(()=>document.activeElement.hash),"#fund/"+subject.ids[0]);
    await el(".match-status button").click();
    assert.ok(!await sheet.isVisible());
    assert.equal(await select.inputValue(),"");
    assert.equal(await q.inputValue(),"");
    assert.deepEqual(errors,[]);
    console.log(offline?"Datei":"Player",engine,key,sample.length,"Begriffe");
    await p.close();
  }
  assert.ok(tested);
}finally{await browser.close();server?.close();}
