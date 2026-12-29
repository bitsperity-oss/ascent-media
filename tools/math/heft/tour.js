// Real player links, real print stylesheet. Avoid the system printer dialog.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { player } from "../server.js";
import { load } from "../../../vision/mathematik/plan.mjs";
import { fieldTrips } from "./field.js";
import { printCatalogue } from "./serve.js";

const {server,address}=await player();
const browser=await chromium.launch();
const errors=[],catalogue=printCatalogue(load());
const dir=".look/math/heft";
await mkdir(dir,{recursive:true});
try{
  for(const width of [1280,390])for(const locale of ["de","en"])for(const calm of [false,true]){
    const id=width+"-"+locale+(calm?"-calm":"");
    if(process.argv.length>2&&!process.argv.slice(2).includes(id))continue;
    const context=await browser.newContext({locale,viewport:{width,height:width>500?800:844},
      hasTouch:width<500,reducedMotion:calm?"reduce":"no-preference"});
    context.on("request",r=>{if(!r.url().startsWith(address))errors.push(r.url());});
    context.on("response",r=>{if(r.status()>=400)errors.push([r.status(),r.url()]);});
    context.on("page",p=>p.on("pageerror",error=>errors.push(String(error))));
    await context.addInitScript(()=>{window.print=()=>window.printed=true;});
    const p=await context.newPage();
    let checkedGuide=false;
    const fits=async page=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+" · "+page.url());
    const deep=locale==="de"&&calm===(width===390);
    const topics=deep?"ABCDEFGHIJKL":Array.from(new Set(["A",...fieldTrips.map(t=>t.topic.at(-1))])).join("");
    for(const letter of topics){
      const topic="6"+letter;
      await p.goto(address+"#"+topic);
      const links=p.locator(".workbooks");
      const chapter=links.locator(`a[href="/heft/6/${topic}"]`);
      await chapter.waitFor();
      await links.scrollIntoViewIfNeeded();
      await fits(p);
      for(const {edition,start,guide} of fieldTrips.filter(t=>t.topic===topic)){
        const field=links.locator('a[href="/heft/6/'+edition+'"]');
        const key=links.locator('a[href="/heft/6/Loesungswege-6#'+guide+'"]');
        for(const [a,proof] of [[field,false],[key,true]]){
          const [view]=await Promise.all([p.waitForEvent("popup"),a.click()]);
          const first=view.locator("#"+(proof?guide:start));
          await first.waitFor();
          await view.evaluate(()=>document.fonts.ready);
          await fits(view);
          if(!proof){
            assert.equal(await view.locator(".page").count(),2);
            assert.equal(await view.locator(".answer").count(),0);
          }else assert.ok(await first.locator(".answer").count()>0);
          await first.evaluate(el=>el.scrollIntoView());
          await view.screenshot({path:dir+"/"+id+"-"+edition+(proof?"-weg":"")+".png"});
          if(proof&&!checkedGuide){
            const index=view.locator("#weg");
            await index.screenshot({path:dir+"/"+id+"-verzeichnis.png"});
            assert.ok(await index.locator("thead th").evaluateAll(cells=>cells.length>0&&cells.every(cell=>{
              const range=document.createRange();
              range.selectNodeContents(cell);
              return range.getClientRects().length===1;
            })),id+" · Verzeichnis");
          }
          await view.emulateMedia({media:"print"});
          if(!proof||!checkedGuide){
            const overflow=await view.locator(".page .content").evaluateAll(nodes=>
              nodes.filter(n=>n.scrollHeight>n.clientHeight+1).map(n=>n.closest(".page").id));
            assert.deepEqual(overflow,[],id+" · "+view.url());
            if(proof)checkedGuide=true;
          }
          await view.close();
        }
      }
      const images=p.locator(".paper-figure");
      assert.equal(await images.count(),({H:1,I:1,J:2})[letter]??0);
      await images.evaluateAll(nodes=>Promise.all(nodes.map(el=>el.decode())));
      if(letter==="J"){
        await images.first().scrollIntoViewIfNeeded();
        await p.screenshot({path:dir+"/"+id+"-koerper.png"});
        await p.emulateMedia({media:"print"});
        assert.equal(await links.isVisible(),false);
        assert.equal(await images.first().isVisible(),true);
        await p.emulateMedia({media:"screen"});
      }
      if(letter==="A"){
        await links.evaluate(el=>el.scrollIntoView({block:"center"}));
        await p.screenshot({path:dir+"/"+id+"-links.png"});
      }
      if(deep||letter==="J"){
        const opened=p.waitForEvent("popup");
        await chapter.click();
        const doc=await opened;
        await doc.waitForLoadState("load");
        assert.equal(doc.url(),address+"heft/6/"+topic);
        await doc.evaluate(()=>document.fonts.ready);
        await fits(doc);
        assert.equal(await doc.locator(".page").count(),catalogue.get(topic).pages.length);
        assert.equal(await doc.locator(".answer").count(),0);
        const print=doc.locator(".printbar button");
        await print.click();
        await doc.waitForFunction(()=>window.printed);
        if(letter==="J"||letter==="H"){
          const page=doc.locator(".page").nth(letter==="J"?4:1);
          await page.evaluate(el=>el.scrollIntoView());
          await doc.screenshot({path:dir+"/"+id+"-"+letter+".png"});
        }
        await doc.emulateMedia({media:"print"});
        assert.equal(await print.isVisible(),false);
        assert.ok(await doc.locator(".content").evaluateAll(nodes=>nodes.every(el=>el.clientHeight>=el.scrollHeight-1)));
        await doc.close();
      }
    }
    assert.ok(checkedGuide,id+" · Lösungswege");
    await p.goto(address+"#7F");
    await p.locator(".paper").waitFor();
    assert.equal(await p.locator(".workbooks").count(),0);
    await context.close();
    console.log("Werkheft",id,topics.length,"Themen");
  }
  assert.deepEqual(errors,[]);
}finally{
  await browser.close();
  server.close();
}
