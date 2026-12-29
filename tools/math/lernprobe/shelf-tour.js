// Check the overview through both real entry points. The offline exercise
// book must work with the browser's network disabled and no player running.
import assert from "node:assert/strict";
import {gestures} from "../../../shared/math/audio/six/gestures.js";
import { mkdir } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { player } from "../server.js";
import { filename,cardBook } from "./export.js";
import { walks } from "./walks.js";
import { later } from "./catalogue.js";
import { directory,home } from "./route.js";

const {values:{offline,shots},positionals}=parseArgs({allowPositionals:true,options:{
  offline:{type:"boolean"},shots:{type:"boolean"}
}});
const ids=Object.keys(walks);
const standalone=new URL("../../../.look/math/Klasse6/Lernkarten-6.html",import.meta.url).href;
const {address,server}=offline?{address:standalone}:await player();
const browser=await chromium.launch();
const out=".look/math/lernprobe/";
if(shots)await mkdir(out,{recursive:true});

async function tour(width,locale,calm,key){
  const height=width===320?590:width===844?390:width<600?844:800;
  const p=await browser.newPage({viewport:{width,height},locale,reducedMotion:calm?"reduce":"no-preference",
    offline,hasTouch:width<600});
  try{
    const errors=[];
    p.on("pageerror",err=>errors.push(err.message));
    p.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text());});
    p.on("request",r=>{
      if(!r.url().startsWith(address)&&!r.url().startsWith("data:"))errors.push(r.url().slice(0,120));
    });
    p.setDefaultTimeout(20000);
    const el=sel=>p.locator(sel);
    if(offline)await p.addInitScript(rewards=>{
      window.heard=0;
      const start=AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start=function(...args){
        start.apply(this,args);
        if(rewards.includes(args[1])&&this.buffer?.numberOfChannels===2)window.heard++;
      };
    },[gestures.check[0],gestures.check2[0],gestures.check3[0]]);
    async function check(name){
      await p.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      assert.deepEqual(errors,[],key+" "+name);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),key+" "+name);
      if(shots)await p.screenshot({path:out+(offline?"mobil-":"liste-")+key+"-"+name+".png",fullPage:true});
    }
    const root="#"+directory;
    await p.goto(address+(offline?"":"#6A"));
    if(!offline)await el('.intro a[href="#'+directory+'"]').click();
    for(const cards of offline?[true]:[false,true]){
      if(!offline&&cards)await el(".try-tabs a").last().click();
      // Both tabs have a list. A list left over from the previous route
      // does not mean the requested tab has finished rendering.
      const current=root+(cards?"/karten":"");
      if(!offline)await el('.try-tabs a[aria-current][href="'+current+'"]').waitFor();
      const anchors=el(".try-list a");
      await anchors.first().waitFor();
      if(!offline)assert.equal(await el(".try-tabs [aria-current]").getAttribute("href"),current);
      assert.deepEqual(await anchors.evaluateAll(list=>list.map(node=>node.getAttribute("href"))),
        ids.map(id=>"#"+home(id)+(cards?"/karte":"")));
      for(let i=0;i<ids.length;i++){
        const canvas=anchors.nth(i).locator("canvas");
        await canvas.scrollIntoViewIfNeeded();
        await p.waitForFunction(c=>c.getContext("2d").getImageData(c.width/2,c.height/2,1,1).data[3]>0,
          await canvas.elementHandle());
      }
      await p.evaluate(()=>window.scrollTo(0,0));
      await check(cards?"karten":"runden");
      if(!cards){
        assert.equal(await el(".try-downloads a[download]").getAttribute("download"),filename);
        await anchors.first().click();
        await el(".try-panel").waitFor();
        await el(".warm-home>a").click();await anchors.first().waitFor();
      }
    }
    const visits=offline?ids:["6K","6L"];
    for(const id of visits){
      await el('.try-list a[href="#'+home(id)+'/karte"]').click();
      await el(".warm-form").waitFor();
      const {fields,picture,sample}=later[id]();
      // The canvas is labelled by its first painted frame, after form layout.
      const figure=el(".drawing-ink[aria-label]");
      assert.equal(await figure.getAttribute("aria-label"),picture.alt);
      assert.equal(await el(".warm-result").isVisible(),false);
      if(id==="6K")await check("frage");
      if(offline){
        assert.equal(await el("a:not([href^='#'])").count(),0);
        const sound=el(".warm-home .ear");
        if(id==="6A"||id==="6D")await sound.click();
        const audible=ids.indexOf(id)>=3;
        assert.equal(await sound.getAttribute("aria-pressed"),String(audible));
        if(id==="6H"){
          await el(".drawing-tools [aria-haspopup=dialog]").click();
          await el("dialog.detail[open]").waitFor();
          await p.keyboard.press("Escape");
          await el("dialog.detail").waitFor({state:"detached"});
        }
        const previous=await p.evaluate(()=>window.heard);
        for(const f of fields){
          const sel='input[name="warm-'+f.id+'"]';
          if(f.options){
            for(const answer of [f.answer].flat())await el(sel+'[value="'+answer+'"]').check();
          }else await el(sel).fill(f.id==="share"?"25 %":String(f.answer).replace(".",","));
        }
        await el(".warm-submit").click();
        await el(".warm-result:visible").waitFor();
        assert.equal(await el(".warm-result h4").first().innerText(),"Selbstständig gelöst",id);
        await p.waitForFunction(alt=>document.querySelector(".drawing-ink").getAttribute("aria-label")===alt,picture.explain);
        assert.equal(await el(".drawing-playback").isVisible(),!calm);
        if(audible)await p.waitForFunction(count=>window.heard>count,previous);
        assert.equal(await p.evaluate(()=>window.heard),previous+Number(audible));
        if(!audible)assert.equal(previous,0);
        const follow=el(".warm-result details");
        assert.ok(!await follow.locator("p").isVisible());
        await follow.locator("summary").click();
        await follow.locator("p").waitFor();
        assert.equal(await follow.locator("p").textContent(),sample,id);
        assert.equal(await el(".warm-result h4").first().innerText(),"Selbstständig gelöst",id);
        if(id==="6L"){await sound.click();await check("erklaert");}
        await el(".warm-next").click();
      }else await el(".warm-home>a").click();
      await el(".try-list").waitFor();
    }
    await p.reload();
    await el(".try-list a").first().click();
    await el(".warm-submit").waitFor();
    if(offline)assert.equal(await el(".warm-home .ear").getAttribute("aria-pressed"),"true");
    assert.equal(await el(".warm-form input:checked").count(),0);
    assert.ok(await el(".warm-form input[type=text]").evaluateAll(nodes=>nodes.every(el=>!el.value)));
    assert.deepEqual(errors,[]);
    console.log(offline?"Offline":"Player",key,ids.length+" Themen");
  }finally{await p.close();}
}

try{
  if(!offline){
    const res=await fetch(address+"heft/6/"+filename);
    assert.ok(res.ok);
    assert.equal(res.headers.get("content-disposition"),'attachment; filename="'+filename+'"');
    assert.ok(await res.text()===await cardBook(),"Datei und Serverausgabe müssen übereinstimmen");
  }
  let ran=0;
  for(const width of [390,1280,320,844])for(const locale of ["de","en"])for(const calm of [false,true]){
    const key=width+"-"+locale+(calm?"-calm":"");
    if(positionals.length?!positionals.includes(key):width===320&&(calm||locale==="en")||width===844&&(!calm||locale==="de"))continue;
    await tour(width,locale,calm,key);ran++;
  }
  assert.ok(ran,"Bitte Fensterbreite, Sprache und Bewegungsmodus überprüfen.");
}finally{await browser.close();server?.close();}
