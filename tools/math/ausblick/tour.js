// Check the return path, shared attempts and the point at which the reveal
// becomes available, both from a local server and from one offline file.
import {strict as assert} from "node:assert";
import {parseArgs} from "node:util";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";
import {load} from "../../../vision/mathematik/plan.mjs";
import {probes} from "../primer/index.js";
import {school} from "../jahr/collect.js";
import {filename} from "../jahr/export.js";
import {player} from "../server.js";
import {submit,layout} from "../form-test.js";
import {rounds} from "./rounds.js";

const {values:{offline,shots,only},positionals}=parseArgs({allowPositionals:true,options:{
  offline:{type:"boolean"},shots:{type:"boolean"},only:{type:"string"}
}});
const {topics}=school(load());
const full=topics.find(t=>t.id==="6L").year.outlook;
const selected=full.filter(t=>!only||t.id===only);
assert.ok(selected.length);
const path=new URL("../../../.look/math/Klasse6/"+filename,import.meta.url);
const out=".look/math/ausblick";
if(shots)await mkdir(out,{recursive:true});
const {server,address}=offline?{address:path.href}:await player();
const sizes=[390,1280].flatMap(w=>["de","en"].flatMap(lang=>[true,false].map(calm=>[w,lang,calm])));
sizes.push([320,"de",false],[844,"en",true]);
const browser=await chromium.launch();
let tested=0;
try{
  for(const [width,locale,calm] of sizes){
    const key=width+"-"+locale+(calm?"-calm":"");
    if(positionals.length&&!positionals.includes(key))continue;
    tested++;
    const p=await browser.newPage({offline,locale,hasTouch:width<600,reducedMotion:calm?"reduce":"no-preference",
      viewport:{width,height:width===320?580:width===844?390:width===390?844:800}});
    const el=s=>p.locator(s);
    const errors=[];
    p.setDefaultTimeout(20000);
    p.on("pageerror",err=>errors.push(err.message));
    p.on("request",r=>{
      if(!r.url().startsWith(address)&&!r.url().startsWith("data:")&&!r.url().startsWith("blob:"))errors.push(r.url().slice(0,120));
    });
    p.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,180));});
    async function check(label,snapshot=false){
      await p.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      if(shots&&snapshot)await p.screenshot({path:out+"/"+key+"-"+label+".png",fullPage:true});
      const issues=await p.evaluate(layout);
      assert.deepEqual(errors,[],key+" "+label+" "+errors.join(" / "));
      assert.deepEqual(issues,[],key+" "+label+" "+issues.join(" / "));
      assert.equal(await el("#error").textContent(),"");
    }
    await p.goto(address+"#wochen/6/36");
    await el('.wk-return a[href="#ausblick/6"]').click();
    await el(".outlook .try-list").waitFor();
    assert.equal(await el(".outlook li").count(),full.length);
    await check("liste",true);
    for(const {id,steps} of selected){
      const jump=el('.outlook .try-jump[href="#ausblick/6/'+id+'/4"]');
      assert.equal(await jump.getAttribute("data-state"),"open");
      await jump.click();
      await el('.outlook[data-step="4"]').waitFor();
      assert.equal(await el(".outlook nav [data-state=open]").count(),4);
      assert.equal(await el(".warm-result").innerText(),"");
      await el('.warm-home a[href="#ausblick/6"]').click();
      await el('[href="#ausblick/6/'+id+'/1"]').first().click();
      const round=rounds[id];
      for(const [i,path] of steps.entries()){
        const end=!path.from,name=id+(i+1),spec=end?round:probes[path.key];
        const hash="#ausblick/6/"+id+"/"+(i+1);
        const here=el('.outlook[data-episode="'+id+'"][data-step="'+(i+1)+'"]');
        await here.waitFor();
        await check(name,end);
        assert.equal(await el(".warm-task h3").innerText(),spec.goal);
        assert.equal(await el(".warm-source").innerText(),["Science","Mathematics",...path.field.path].join(" → ")+" · MSC "+path.field.msc);
        assert.equal(await el(".drawing-ink").getAttribute("aria-label"),spec.picture.alt);
        assert.equal(await el(".warm-result").innerText(),"");
        assert.ok(!await el(".drawing-playback").isVisible());
        const answer=spec.fields.map(f=>[f.id,f.answer]);
        if(!end){
          assert.equal(await el(".warm-book").getAttribute("href"),hash+"/"+spec.source);
          if(!i){
            const q=spec.fields[0];
            const value=q.options?Object.keys(q.options)[0]:"13";
            if(q.options)await el('[name="warm-'+q.id+'"][value="'+value+'"]').check();
            else await el('[name="warm-'+q.id+'"]').fill(value);
            await el(".warm-book").click();
            await p.frameLocator("iframe").locator("h1").first().waitFor();
            assert.equal(p.url(),address+hash+"/"+spec.source);
            await el("#leave").click();
            await here.waitFor();
            if(q.options)assert.ok(await el('[name="warm-'+q.id+'"][value="'+value+'"]').isChecked());
            else assert.equal(await el('[name="warm-'+q.id+'"]').inputValue(),value);
          }
        }else{
          await p.evaluate(submit,[[spec.fields[0].id,"987"]]);
          await el(".field[data-check=retry]").first().waitFor();
          await p.getByRole("button",{name:"Hinweis",exact:true}).click();
          assert.equal(await el(".warm-hint").innerText(),spec.hint);
          await check(name+"-hilfe");
        }
        await p.evaluate(submit,answer);
        await el(".warm-result:visible").waitFor();
        assert.equal(await el(".warm-result h4").first().innerText(),!i||end?"Mit Hilfe gelöst":"Selbstständig gelöst");
        assert.equal(await el(".warm-result p").first().textContent(),spec.solution);
        if(!calm)await el(".drawing-playback:visible input").evaluate(n=>{
          n.value=n.max;n.dispatchEvent(new Event("input",{bubbles:true}));
        });
        if(end){
          await el(".warm-result summary").click();
          assert.equal(await el(".warm-result details p").textContent(),spec.sample);
        }
        await check(name+"-bild",end);
        assert.equal(await el(".drawing-ink").getAttribute("aria-label"),spec.picture.explain);
        await el(".warm-next").click();
      }
      await el(".outlook .try-list").waitFor();
      assert.equal(await jump.getAttribute("data-state"),"assisted");
      await check(id+"-rückkehr");
      if(!offline){
        const path=steps[0];
        await p.evaluate(hash=>{location.hash=hash;},"vorwissen/"+path.key);
        await el('.primer [href="#vorwissen/'+path.key+'"][aria-current]').waitFor();
        assert.equal(await el(".warm-result h4").first().innerText(),"Mit Hilfe gelöst");
        await p.evaluate(()=>{location.hash="ausblick/6";});
        await el(".outlook .try-list").waitFor();
      }
    }
    await p.reload();
    // A cold start goes straight to the transfer task. Earlier prompts
    // must not be required, marked done or shown as assisted by doing so.
    for(const {id} of selected){
      const jump=el('.outlook .try-jump[href="#ausblick/6/'+id+'/4"]');
      await jump.click();
      await el('.outlook[data-step="4"] .warm-form').waitFor();
      assert.equal(await el(".outlook nav [data-state=open]").count(),4);
      await p.evaluate(submit,rounds[id].fields.map(f=>[f.id,f.answer]));
      await el(".warm-result:visible").waitFor();
      assert.equal(await el(".outlook nav [data-state=open]").count(),3);
      assert.equal(await el(".warm-result h4").first().innerText(),"Selbstständig gelöst");
      await el(".warm-next").click();
      assert.equal(await jump.getAttribute("data-state"),"solo");
      await check(id+"-direkt");
    }
    assert.deepEqual(errors,[]);
    console.log(offline?"Datei":"Player",key,selected.length,"Runden geprüft");
    await p.close();
  }
  assert.ok(tested);
}finally{await browser.close();server?.close();}
