// Launch the real packages, then try the paper card with no hidden progress.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { player } from "../server.js";
import { walks } from "./walks.js";
import { later } from "./catalogue.js";
import { home,station } from "./route.js";

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  width:{type:"string",default:"390"},calm:{type:"boolean"},en:{type:"boolean"},fast:{type:"boolean"},shots:{type:"boolean"}
}});
const ids=positionals.length?positionals:Object.keys(walks);
for(const id of ids)assert.ok(Object.hasOwn(walks,id));
const width=Number(values.width),height=width===320?580:width===844?390:width<600?844:800;
const locale=values.en?"en":"de",calm=values.calm;
const key=width+"-"+locale+(calm?"-calm":"");
const out=".look/math/lernprobe";
if(values.shots)await mkdir(out,{recursive:true});
const {server,address}=await player();
const browser=await chromium.launch();
const errors=[],requests=[];
try{
  const p=await browser.newPage({viewport:{width,height},locale,reducedMotion:calm?"reduce":"no-preference",
    hasTouch:width<600});
  p.on("pageerror",error=>errors.push(String(error)));
  p.on("request",r=>requests.push(r.url()));
  p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  p.setDefaultTimeout(25000);
  const el=sel=>p.locator(sel);
  const settle=()=>p.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  const imageIsPainted=async selector=>{
    const canvas=el(selector);
    await canvas.waitFor();
    await settle();
    assert.ok(await canvas.evaluate(node=>{
      const ctx=node.getContext("2d");
      return node.width>0&&node.height>0&&ctx.getImageData(node.width/2,node.height/2,1,1).data[3]>0;
    }),p.url());
  };
  async function check(id,name){
    await settle();
    assert.deepEqual(errors,[]);
    assert.equal(await el("#error").textContent(),"",p.url());
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url());
    if(values.shots)await p.screenshot({path:out+"/"+id+"-"+key+"-"+name+".png",fullPage:true});
  }
  async function fill(field,wrong=false){
    const value=wrong?field.options?Object.keys(field.options).find(v=>![field.answer].flat().includes(v)):field.type==="pair"?"999999991 | 0":"999999991":field.answer;
    const where='input[name="warm-'+field.id+'"]';
    if(field.options){
      for(const token of [value].flat())await el(where+'[value="'+token+'"]').check();
    }else await el(where).fill(String(value).replace(".",","));
  }
  const topics=await (await p.request.get(address+"catalogue")).json();
  for(const id of ids){
    const topic=topics.find(t=>t.id===id);
    const walk=walks[id],path=home(id);
    await p.goto(address+"?language="+locale+"#"+id);
    await el(".try-link").click();
    for(const [i,step] of walk.steps.entries()){
      const here=station(id,i);
      await p.waitForURL("**#"+here);
      await el(".try-tag h2").filter({hasText:step.name}).waitFor();
      await imageIsPainted(".try-panel canvas");
      assert.equal(await el(".try-nav [aria-current]").textContent(),String(i+1));
      await check(id,"frage"+(i+1));
      const go=el(".try-go");
      assert.equal(await go.getAttribute("href"),"#"+path+"/"+(i+1)+"/"+step.id);
      if(values.fast){
        await el(".try-side>a").click();
        continue;
      }
      const w=topic.works.find(w=>w.id===step.id);
      const frame=p.frameLocator("iframe");
      const heading=frame.getByRole("heading",{level:1,name:w.title,exact:true});
      await go.click();await heading.waitFor();
      if(i===0){
        await el("#leave").click();await p.waitForURL("**#"+here);
        await go.click();await heading.waitFor();
      }
      if(w.format==="Erklärfilm"||w.format==="Staunfilm"){
        await frame.getByRole("button",{name:"Film starten",exact:true}).click();
        await frame.getByRole("slider",{name:"Filmzeit"}).evaluate((range,t)=>{
          range.value=t;range.dispatchEvent(new Event("input",{bubbles:true}));
        },w.seconds);
      }else await el("#skip").click();
    }
    await p.waitForURL("**#"+path+"/pause");
    await el(".try-rest summary").first().click();
    assert.equal(await el(".try-rest details p").first().textContent(),walk.explain);
    await check(id,"pause");
    await el(".try-rest .try-go").click();
    await p.waitForURL("**#"+path+"/karte");
    const {fields,picture,transfer,sample}=later[id]();
    await imageIsPainted(".drawing-ink");
    assert.equal(await el(".drawing-ink").getAttribute("aria-label"),picture.alt);
    assert.equal(await el(".warm-result").isVisible(),false);
    assert.equal(await el(".drawing-playback").isVisible(),false);
    await check(id,"karte");
    for(const f of fields)await fill(f);
    await el(".warm-submit").click();
    await el(".warm-result:visible").waitFor();
    await settle();
    assert.equal(await el(".warm-result h4").first().textContent(),"Selbstständig gelöst",id);
    assert.equal(await el(".warm-result p").first().textContent(),topic.paper.recall.solution);
    assert.equal(await el(".drawing-playback").isVisible(),!calm);
    if(!calm)await el(".drawing-playback input").evaluate(node=>{
      node.value=node.max;node.dispatchEvent(new Event("input",{bubbles:true}));
    });
    await settle();
    assert.equal(await el(".drawing-ink").getAttribute("aria-label"),picture.explain);
    await check(id,"nachher");
    const more=el(".warm-result details");
    assert.equal(await el(".warm-result>p").last().innerText(),transfer);
    assert.ok(!await more.locator("p").isVisible());
    await more.locator("summary").focus();
    await p.keyboard.press("Enter");
    await more.locator("p").waitFor();
    assert.equal(await more.locator("p").textContent(),sample);
    await check(id,"weiterdenken");
    if(fields[0].type==="pair"){
      await el('input[name="warm-'+fields[0].id+'"]').fill("999999991");
      await el(".warm-submit").click();
      assert.equal(await el(".field").first().getAttribute("data-check"),"syntax");
      assert.equal(await el(".warm-result").isVisible(),false);
    }
    await fill(fields[0],true);
    await el(".warm-submit").click();
    assert.equal(await el(".field").first().getAttribute("data-check"),"retry");
    assert.equal(await el(".warm-result").isVisible(),false);
    assert.equal(await more.count(),0);
    await el(".warm-controls button").filter({hasText:"Hinweis"}).click();
    assert.equal(await el(".warm-hint").innerText(),topic.paper.recall.hint);
    await check(id,"hilfe");
    await el(".warm-controls button").filter({hasText:"Lösung ansehen"}).click();
    assert.equal(await el(".warm-result h4").first().textContent(),"Lösung angesehen");
    assert.equal(await more.evaluate(node=>node.open),false);
    await el(".warm-next").click();await p.waitForURL("**#"+id);
    await p.goto(address+"#"+path+"/karte");
    await el(".warm-submit").waitFor();
    assert.equal(await el(".warm-result").isVisible(),false);
    assert.equal(await el(".warm-form input:checked").count(),0);
    assert.ok(await el(".warm-form input[type=text]").evaluateAll(nodes=>nodes.every(el=>!el.value)));
    console.log("Lernprobe",id,key,walk.steps.length,"Werke und Karte");
  }
  assert.ok(requests.every(url=>url.startsWith(address)||url.startsWith("blob:")||url.startsWith("data:")));
  assert.ok(!requests.some(url=>/999999991|warm-/.test(url)));
  assert.deepEqual(errors,[]);
}finally{
  await browser.close();server.close();
}
