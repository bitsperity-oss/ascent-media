// Browser coverage of every entry, including choice controls, moving
// pictures, scoped feedback, labels, and narrow-screen line breaks.
import assert from "node:assert/strict";
import { mkdir,writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { player } from "./server.js";
import { links } from "./primer/source.js";
import { probes } from "./primer/index.js";

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  width:{type:"string",default:"390"},calm:{type:"boolean"},png:{type:"boolean"},ink:{type:"boolean"},en:{type:"boolean"}
}});
const width=Number(values.width),height=width===320?580:width===568?320:width<600?844:800;
assert.ok(Number.isInteger(width)&&width>=300&&width<=2160);
const names=links(positionals);
const out=".look/math/probe";
if(values.png||values.ink)await mkdir(out,{recursive:true});
const {server,address}=await player();
const browser=await chromium.launch();
const lang=values.en?"en":"de",calm=values.calm;
const prefix=width+"-"+lang+(calm?"-calm":"");
const errors=[],requests=[];
let total=0,pictures=0,animations=0,fields=0;

function submit(inputs){
  const form=document.querySelector(".warm-form");
  for(const [id,value] of inputs){
    const choices=Array.from(form.querySelectorAll("[name=warm-"+id+"]"));
    if(!choices.length)throw Error(id);
    if(choices[0].type==="text"){
      choices[0].value=value;choices[0].dispatchEvent(new Event("input",{bubbles:true}));
    }else{
      for(const field of choices){
        const selected=[value].flat().includes(field.value);
        if(selected!==field.checked&&(selected||field.type==="checkbox"))field.click();
      }
    }
  }
  form.requestSubmit();
}

function layout(){
  const issue=[];
  const root=document.querySelector(".primer");
  const controls=root.querySelectorAll("button,input,legend,a,.option span,h3,p,h4,canvas,.warm-mark");
  for(const element of controls){
    const box=element.getBoundingClientRect();
    if(box.width===0||box.height===0)continue;
    if(box.left<-.5||box.right>innerWidth+.5)issue.push(element.outerHTML.slice(0,136));
    if(["P","H3","H4","LEGEND","SPAN","BUTTON","A"].includes(element.tagName)&&
      element.scrollWidth-element.clientWidth>1&&!element.classList.contains("warm-live"))issue.push(element.innerText);
  }
  if(document.documentElement.scrollWidth>innerWidth)issue.push("Seitenbreite "+document.documentElement.scrollWidth);
  return issue;
}

try{
  const p=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:width<600,
    deviceScaleFactor:width<810?2:1,reducedMotion:calm?"reduce":"no-preference"});
  p.setDefaultTimeout(16000);
  p.on("pageerror",e=>errors.push(e.message));
  p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  p.on("request",r=>requests.push(r.url()));
  const get=selector=>p.locator(selector);
  const paint=()=>p.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  const watch=async(name,phase)=>{
    const issues=await p.evaluate(layout);
    if(issues.length)errors.push(name+" "+phase+" "+issues.join(" · "));
    const base=out+"/"+prefix+"-"+name.replace("/","-")+"-"+phase;
    if(values.png)await p.screenshot({path:base+".png",fullPage:true});
    if(values.ink&&phase!=="hinweis"&&probes[name].picture){
      const data=await get(".drawing-ink").evaluate(c=>c.toDataURL());
      await writeFile(base+"-bild.png",Buffer.from(data.split(",")[1],"base64"));
    }
  };
  await p.goto(address+"?language="+lang+"#vorwissen/"+names[0]);
  for(const key of names){
    const spec=probes[key];
    const route="vorwissen/"+key;
    if(total)await p.evaluate(hash=>{location.hash=hash;},route);
    await get('.primer a[aria-current][href="#'+route+'"]').waitFor();
    await paint();
    try{
      assert.equal(await get(".warm-task h3").innerText(),spec.goal);
      assert.equal(await get(".warm-book").getAttribute("href"),"#"+route+"/"+spec.source);
      assert.equal(await get(".warm-result").innerText(),"");
      assert.equal(await get(".drawing-playback").isVisible(),false);
      assert.equal(await get(".field").count(),spec.fields.length);
      assert.equal(await get(".drawing-ink").count(),Number(!!spec.picture));
      if(spec.picture){
        pictures++;
        assert.equal(await get(".drawing-ink").getAttribute("aria-label"),spec.picture.alt);
        if(spec.picture.duration)animations++;
      }
      await watch(key,"anfang");
      const correct=spec.fields.map(f=>[f.id,f.options?f.answer:String(f.answer).replaceAll(".",",")]);
      await p.evaluate(submit,correct);
      await paint();
      assert.equal(await get(".field[data-check=ok]").count(),spec.fields.length);
      assert.equal(await get(".primer a[aria-current]").getAttribute("data-state"),"solo");
      assert.equal(await get(".warm-result p").first().textContent(),spec.solution);
      assert.equal(await get(".warm-result p").last().textContent(),spec.transfer);
      assert.equal(await get(".drawing-playback").isVisible(),!!(spec.picture?.duration&&!calm));
      if(spec.picture?.duration){
        if(!calm){
          await get(".drawing-playback input").evaluate(node=>{
            node.value=node.max;node.dispatchEvent(new Event("input",{bubbles:true}));
          });
          await paint();
        }
        assert.equal(await get(".drawing-ink").getAttribute("aria-label"),spec.picture.explain);
      }
      await watch(key,"ergebnis");
      const first=spec.fields[0];
      const alternative=first.options?Object.keys(first.options).find(v=>![first.answer].flat().includes(v)):"999999991";
      await p.evaluate(submit,[[first.id,alternative]]);
      await paint();
      assert.equal(await get(".primer a[aria-current]").getAttribute("data-state"),"practice");
      assert.equal(await get(".warm-result").isVisible(),false);
      assert.equal(await get(".drawing-playback").isVisible(),false);
      assert.equal(await get(".field").first().getAttribute("data-check"),"retry");
      await watch(key,"hinweis");
      total++;fields+=spec.fields.length;
    }catch(error){throw new Error(key+": "+error.message,{cause:error});}
  }
  assert.ok(requests.every(url=>url.startsWith(address)||url.startsWith("blob:")||url.startsWith("data:")));
  assert.ok(!requests.some(url=>/999999991|warm-/.test(url)));
  console.log(prefix+" · "+total+" Einstiege · "+fields+" Felder · "+pictures+" Bilder · "+animations+" Erklärungen");
  assert.deepEqual(errors,[]);
}finally{
  await browser.close();server.close();
}
