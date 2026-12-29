// The worksheet, its fields and the animated answers must work with a
// browser that has no network access, without a running player or storage.
import {mkdir,readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {gestures} from "../../../shared/math/audio/six/gestures.js";
import {parseArgs} from "node:util";
import {chromium} from "playwright";
import {player} from "../server.js";
import {filename,workbook} from "./export.js";
import {exercises} from "./plan.js";
import {further} from "./further.js";

const {values:{shots,all,links},positionals}=parseArgs({allowPositionals:true,options:{
  shots:{type:"boolean"},all:{type:"boolean"},links:{type:"boolean"}
}});
const local=new URL("../../../.look/math/Klasse6/"+filename,import.meta.url);
const file=await readFile(local,"utf8");
assert.ok(file===await workbook(),"Bitte zuerst npm run math:werkstatt ausführen.");
const model=exercises(),out=".look/math/werkstatt/";
if(shots)await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const letter=key=>key.split("-")[1];

async function download(){
  const {server,address}=await player();
  const p=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
  try{
    p.setDefaultTimeout(30000);
    const endpoint=address+"heft/6/"+filename;
    const delivery=await fetch(endpoint);
    assert.ok(delivery.ok);
    assert.equal(delivery.headers.get("content-disposition"),'attachment; filename="'+filename+'"');
    assert.ok(file===await delivery.text());
    for(const entry of ["wochen/6","lernprobe/karten","wochen/6/11","wochen/6/17","wochen/6/27","wochen/6/35","wochen/6/36"]){
      await p.goto(address+"#"+entry);
      const hook=p.locator('a[download="'+filename+'"]');
      await hook.waitFor();
      const [asset]=await Promise.all([p.waitForEvent("download"),hook.click()]);
      assert.equal(asset.suggestedFilename(),filename);
      assert.ok(await readFile(await asset.path(),"utf8")===file);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    console.log("Player · sieben Zugänge mit identischer Datei");
  }finally{await p.close();server.close();}
}

async function trial(key){
  const width=Number(key.split("-")[0]),calm=key.endsWith("calm");
  const height=width===320?590:width===844?390:width<600?844:800;
  const p=await browser.newPage({viewport:{width,height},locale:letter(key),
    reducedMotion:calm?"reduce":"no-preference",hasTouch:width<600,offline:true});
  p.setDefaultTimeout(30000);
  const el=sel=>p.locator(sel),errors=[];
  p.on("pageerror",err=>errors.push(String(err)));
  p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  p.on("request",r=>{if(!r.url().startsWith(local.href)&&!r.url().startsWith("data:"))errors.push(r.url().slice(0,120));});
  await p.addInitScript(rewards=>{
    window.heard=0;
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      start.apply(this,args);
      if(rewards.includes(args[2])&&this.buffer?.numberOfChannels===2)window.heard++;
    };
    for(const name of ["sessionStorage","localStorage"])Object.defineProperty(window,name,{get(){
      throw Error("Kein Speicher");
    }});
  },[gestures.check[2],gestures.check2[2],gestures.check3[2]]);
  const button=text=>p.getByRole("button",{name:text,exact:true});
  const ready=selector=>el(selector).waitFor();
  const at=hash=>ready('[data-card="'+hash+'"] .drawing-ink[aria-label]');
  async function check(name,shot=false){
    const issues=await p.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const issues=[];
      if(document.documentElement.scrollWidth>innerWidth+1)issues.push("Seitenbreite");
      for(const node of document.querySelectorAll(".workbook :is(a,button,summary,select,h2,h3,p,label,legend,canvas)")){
        const b=node.getBoundingClientRect();
        if(!b.width||!b.height)continue;
        if(b.left<-.51||b.right>innerWidth+.51||node.scrollWidth>node.clientWidth+1&&node.clientWidth>0)issues.push(node.textContent.slice(0,65));
      }
      return issues;
    });
    assert.deepEqual(errors,[],key+" "+name);
    assert.deepEqual(issues,[],key+" "+name);
    assert.equal(await el("a:not([href^='#'])").count(),0);
    if(shots&&shot)await p.screenshot({path:out+key+"-"+name+".png",fullPage:true});
  }
  async function visit(hash){
    await p.evaluate(hash=>{location.hash=hash;},hash);
    await at(hash.split("~")[0]);
  }
  const input=id=>el('input[name="warm-'+id+'"]');
  async function fill(card){
    for(const f of card.step.fields){
      if(f.options)await input(f.id).and(el('[value="'+f.answer+'"]')).check();
      else await input(f.id).fill(String(f.answer).replace(".",","));
    }
  }
  async function pass(card,assisted=false){
    const muted=await el(".ear").getAttribute("aria-pressed")==="false";
    const count=await p.evaluate(()=>window.heard);
    await fill(card);
    await el(".warm-submit").click();
    await ready(".warm-result:visible");
    assert.equal(await el(".warm-result h4").first().innerText(),assisted?"Mit Hilfe gelöst":"Selbstständig gelöst");
    await p.waitForFunction(show=>document.querySelector(".drawing-playback").hidden!==show,!calm);
    if(!muted)await p.waitForFunction(count=>window.heard>count,count);
    assert.equal(await p.evaluate(()=>window.heard),count+Number(!muted));
    assert.equal(await el(".warm-result h4+p").last().innerText(),further[card.step.idea][2]);
    assert.equal(await el(".warm-result details").evaluate(n=>n.open),false);
    await el(".warm-result summary").click();
    assert.equal(await el(".warm-result details p").innerText(),further[card.step.idea][3]);
    if(!calm)await el(".drawing-playback input").evaluate(node=>{
      node.value=node.max;node.dispatchEvent(new Event("input",{bubbles:true}));
    });
  }
  try{
    await p.goto(local.href);
    assert.deepEqual(errors,[],key+" Start · "+errors.join(" / "));
    await ready(".try-list");
    assert.equal(await el(".try-list a").count(),4);
    assert.equal(await el(".workbook nav a").count(),5);
    for(const canvas of await el(".try-list canvas").all()){
      await canvas.scrollIntoViewIfNeeded();
      await p.waitForFunction(c=>c.getContext("2d").getImageData(c.width/2,c.height/2,1,1).data[3]>0,await canvas.elementHandle());
    }
    await check("wahl",true);
    await el(".try-list a").first().click();
    await at("6D12/1/1");
    await check("auftrag",true);
    await el(".ear").click();
    await el(".warm-submit").click();
    assert.equal(await el("[data-check=empty]").count(),3);
    await input("amount").fill("1/4");
    await input("op").and(el('[value="minus"]')).check();
    await el(".warm-submit").click();
    assert.match(await el(".warm-form").innerText(),/andere Aufgabe/);
    await button("Hinweis").click();
    await button("Lösung ansehen").click();
    await check("beispiel",true);
    await el(".other a").click();
    await at("6D12/2/2");
    assert.equal(await input("amount").inputValue(),"");
    await pass(model.open("6D12/2/2").card);
    assert.equal(await p.evaluate(()=>window.heard),0);
    await el(".warm-form>a.warm-next").click();
    await at("6D12/1/1");
    assert.equal(await input("amount").inputValue(),"1/4");
    assert.equal(await el(".warm-result h4").first().innerText(),"Lösung angesehen");
    await el(".ear").click();
    await pass(model.cards[0],true);
    await el(".warm-home a").click();
    await ready(".try-list");
    await visit("R1/1/1");
    assert.equal(await el(".warm-result h4").first().innerText(),"Mit Hilfe gelöst");
    await el(".drawing-tools [aria-haspopup=dialog]").click();
    await ready("dialog[open]");
    await p.keyboard.press("Escape");
    await el("dialog[open]").waitFor({state:"detached"});
    await el(".switch select").selectOption("1");
    await at("R1/2/1");
    let runs=2;
    const selected=all?model.cards:model.cards.filter(c=>[3,8,12,14].includes(c.index));
    for(const c of selected){
      if(c.code==="6D12"&&[0,6].includes(c.index))continue;
      const hash=c.code+"/"+(c.sheet+1)+"/"+(c.index%5+1);
      await visit(hash);
      assert.equal(await el(".warm-result").isVisible(),false);
      assert.equal(await el(".drawing-playback").isVisible(),false);
      await pass(c);runs++;
      await check(c.code+"-"+c.index,[3,14].includes(c.index));
    }
    await el(".warm-form>a.warm-next").click();
    await ready(".review");
    assert.equal(await el(".review a").count(),5);
    await check("rueckblick",true);
    await p.reload();
    await ready(".review");
    assert.equal(await el(".review a[data-state=open]").count(),5);
    await visit("6D12/1/1");
    assert.equal(await input("amount").inputValue(),"");
    assert.equal(await el(".warm-result").isVisible(),false);
    assert.deepEqual(errors,[]);
    console.log("Offline",key,runs+" Fälle");
  }finally{await p.close();}
}
try{
  if(links)await download();
  for(const key of positionals.length?positionals:["390-de","1280-de-calm"])await trial(key);
}finally{await browser.close();}
