// Check the actual single file, all the way through the official Ascent
// frame and back. No HTTP server, browser storage or external connection.
import assert from "node:assert/strict";
import {parseArgs} from "node:util";
import {chromium,firefox,webkit} from "playwright";
import {load} from "../../../vision/mathematik/plan.mjs";
import {filename} from "./export.js";
import {workCode} from "../work-code.js";
import {yearInfo} from "../years.js";

const {values:{engine,all,phone}}=parseArgs({options:{
  engine:{type:"string",default:"chromium"},phone:{type:"boolean"},all:{type:"boolean"}
}});
const plan=load(),year=plan.years.find(y=>y.grade===6);
const works=year.topics.flatMap(t=>t.works);
const address=new URL("../../../.look/math/Klasse6/"+filename,import.meta.url).href;
const browser=await ({chromium,firefox,webkit})[engine].launch();
try{
  const p=await browser.newPage({offline:true,viewport:phone?{width:390,height:844}:{width:1280,height:800},
    reducedMotion:phone?"reduce":"no-preference",hasTouch:!!phone,locale:phone?"en":"de"});
  const errors=[];
  p.setDefaultTimeout(30000);
  p.on("pageerror",e=>errors.push(e.message));
  p.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,200));});
  p.on("request",r=>{
    if(!/^(?:blob:|data:)/.test(r.url())&&r.url()!==address)errors.push(r.url().slice(0,100));
  });
  const el=sel=>p.locator(sel),frame=p.frameLocator("iframe");
  const button=text=>frame.getByRole("button",{name:text,exact:true});
  async function check(w,hash){
    await frame.getByRole("heading",{level:1,name:w.title,exact:true}).waitFor();
    assert.equal(p.url(),address+"#"+hash);
    assert.equal(await el("iframe").count(),1);
    assert.equal(await el("iframe").getAttribute("sandbox"),"allow-scripts allow-forms allow-pointer-lock");
    assert.equal(await el("#error").textContent(),"",w.id);
    assert.deepEqual(errors,[],w.id+" "+errors.join(" / "));
  }
  async function film(w){
    await button("Film starten").click();
    const slider=frame.getByRole("slider",{name:"Filmzeit"});
    await slider.evaluate((node,seconds)=>{
      for(const value of [Math.floor(seconds/2),1,seconds]){
        node.value=value;
        node.dispatchEvent(new Event("input",{bubbles:true}));
      }
    },w.seconds);
  }
  await p.goto(address);
  await el(".opening .go").click();
  await el(".try-go").click();
  await check(works[0],"lernprobe/6A/1/"+works[0].id);
  await button("Fünfer").click();
  await button("Zehner").click();
  await frame.locator(".ear").click();
  assert.equal(await frame.locator(".ear").getAttribute("aria-pressed"),"false");
  await frame.locator("footer .continue").click();
  await el(".try-go").click();
  await check(works[1],"lernprobe/6A/2/"+works[1].id);
  assert.equal(await frame.locator(".ear").getAttribute("aria-pressed"),"false");
  await film(works[1]);
  await el('.try-nav [aria-current][href="#lernprobe/6A/3"]').waitFor();
  await el('#overview [href="#jahr"]').click();
  await el('.try-list [href="#6A"]').click();
  await el('[href="#vorwissen/6A"]').click();
  const input=el('[name="warm-left"]');
  await input.fill("16");await input.press("Enter");
  await el('.field[data-check="retry"]').waitFor();
  await el(".warm-book").click();
  await check(plan.bridges[0].works[0],"vorwissen/6A/V1/mv01");
  await el("#leave").click();
  assert.equal(await input.inputValue(),"16");
  await input.fill("17");await input.press("Enter");
  assert.equal(await el(".warm-result h4").first().innerText(),"Mit Hilfe gelöst");
  await el('#overview [href="#jahr"]').click();
  if(all){
    await el(".shelf-title a").click();
    let i=0;
    for(const t of year.topics){
      for(const w of t.works){
        await check(w,"jahr/"+w.id);
        const info=workCode(w.id)+" · "+w.title+" · "+(++i)+"/"+works.length;
        assert.equal(await el("#current").textContent(),info);
        if(["E","F"].includes(w.format))await film(w);
        else if(w===t.works.at(-1)){
          const skip=frame.locator("footer .skip:visible");
          for(let j=0;j<24&&await skip.count();j++)await skip.click();
          await frame.locator("footer .continue:visible").click();
        }else await el("#skip").click();
      }
      console.log(engine,phone?"390":"1280",t.id,i);
    }
    await el(".proof").waitFor();
    assert.equal(await el(".proof p").first().textContent(),year.proof);
    const {end}=yearInfo(year,year.topics.at(-1));
    for(const id of end.paths){
      const hash="beweis/6L/"+id;
      await el('[href="#'+hash+'"]').click();
      await check(works.find(w=>w.id===id),hash);
      await el("#leave").click();
      await el(".proof").waitFor();
    }
  }
  await el('#overview [href="#tal/6"]').click();
  await el('.painted [data-level="0"]').waitFor();
  await el('.scale-nav [href="#tal/13"]').click();
  await el('.painted [data-level="7"]').waitFor();
  await el('#overview [href="#suche"]').click();
  await el(".finder input").fill("6F14");
  await el(".hit").click();
  await check(works.find(w=>w.id==="m06f14"),"fund/m06f14");
  await el("#leave").click();
  assert.equal(await el(".finder input").inputValue(),"6F14");
  await p.reload();
  await el(".finder input").waitFor();
  assert.equal(await el(".finder input").inputValue(),"");
  assert.deepEqual(errors,[]);
  console.log(engine,phone?"390":"1280","Lernprobe, Ton, Vorwissen, Vorführung, Jahreskarte und Suche");
}finally{await browser.close();}
