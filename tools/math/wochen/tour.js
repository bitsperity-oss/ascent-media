// Exercise routing through the normal player shell, the week hand-off,
// and the last two recall cards. No answer is sent along with a request.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { player } from "../server.js";
import { home,directory } from "./route.js";

const {values:{all,shots},positionals}=parseArgs({allowPositionals:true,options:{
  all:{type:"boolean"},shots:{type:"boolean"}
}});
const {address,server}=await player();
const folder=".look/math/wochen/";
if(shots)await mkdir(folder,{recursive:true});
const browser=await chromium.launch();
const weeks=await fetch(address+directory).then(res=>res.json());
const topics=await fetch(address+"catalogue").then(res=>res.json());

async function tour(width,locale,calm,key){
  const height=width===320?584:width===844?390:width<600?844:800;
  const p=await browser.newPage({viewport:{width,height},locale,reducedMotion:calm?"reduce":"no-preference",
    hasTouch:width<600});
  try{
    p.setDefaultTimeout(30000);
    const errors=[];
    p.on("pageerror",err=>errors.push(err.message));
    p.on("request",r=>{
      if(!r.url().startsWith(address)&&!r.url().startsWith("data:")&&!r.url().startsWith("blob:"))errors.push(r.url().slice(0,120));
    });
    p.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text());});
    const el=s=>p.locator(s);
    async function check(name,shot=false){
      const issues=await p.evaluate(async load=>{
        await document.fonts.ready;
        if(load)await Promise.all(Array.from(document.querySelectorAll(".weeks img"),img=>{
          img.loading="eager";return img.decode();
        }));
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const issues=[];
        if(document.documentElement.scrollWidth>innerWidth+1)issues.push("Seitenbreite");
        for(const node of document.querySelectorAll(".weeks :is(a,h2,h3,h4,p,summary)")){
          const box=node.getBoundingClientRect();
          if(!box.width||!box.height)continue;
          if(box.left<-.5||box.right>innerWidth+.5||node.scrollWidth>node.clientWidth+1)
            issues.push(node.textContent.slice(0,120));
        }
        return issues;
      },shots&&shot);
      assert.deepEqual(errors,[],key+" "+name);
      assert.deepEqual(issues,[],key+" "+name);
      if(shots&&shot)await p.screenshot({path:folder+key+"-"+name+".png",fullPage:true});
    }
    const show=async n=>{
      const w=weeks[n-1];
      await el(".wk-try h2").filter({hasText:w.title}).waitFor();
      assert.equal(p.url(),address+"#"+home(n));
      assert.equal(await el(".wk-last>p").innerText(),w.question);
      assert.deepEqual(await el(".wk-works a").evaluateAll(nodes=>nodes.map(a=>a.hash)),
        w.works.map(id=>"#"+home(n)+"/"+id));
      assert.deepEqual(await el(".wk-paper a").evaluateAll(nodes=>nodes.map(a=>a.hash)),
        w.sheets.map(s=>"#a-"+w.topic+"-"+s.no));
      assert.equal(await el(".wk-last details").evaluate(d=>d.open),false);
      return w;
    };
    await p.goto(address+"#6A");
    const dir=el('.intro a[href="#'+directory+'"]');
    await dir.click();
    await el(".wk-shelf").first().waitFor();
    assert.deepEqual(await el(".wk-line,.wk-pause").evaluateAll(nodes=>nodes.map(a=>a.hash)),weeks.map(w=>"#"+home(w.number)));
    assert.equal(await el(".wk-topic img").count(),0);
    assert.equal(await el(".wk-topic canvas").count(),12);
    await p.waitForFunction(()=>Array.from(document.querySelectorAll(".wk-topic canvas")).every(c=>
      c.getContext("2d").getImageData(c.width/2,c.height/2,1,1).data[3]>0));
    await check("jahr",true);
    await el(".wk-head .wk-go").click();
    const practical=new Set(topics.flatMap(t=>(t.paper?.fields??[]).flatMap(f=>f.works)));
    const ids=weeks.filter(w=>all||[1,2,6,18,29,36].includes(w.number)||w.works.some(id=>practical.has(id))).map(w=>w.number);
    for(const n of ids){
      if(n!==1)await p.evaluate(path=>{location.hash=path;},home(n));
      const w=await show(n);
      const download=el('.wk-return a[download="Werkstatt-6.html"]');
      const mixed=w.works.some(id=>["m06d12","m06f12","m06i13","m06l11"].includes(id));
      assert.equal(await download.count(),Number(mixed||w.number===36));
      const fields=topics.find(t=>t.id===w.topic)?.paper?.fields??[];
      const experiment=w.works.findIndex(id=>fields.some(f=>f.works.includes(id)));
      for(const field of fields){
        const included=field.works.some(id=>w.works.includes(id));
        const copy=el('.wk-pages a[href="/heft/6/'+field.edition+'"]');
        assert.equal(await copy.count(),included?1:0);
        if(included){
          const [view]=await Promise.all([p.waitForEvent("popup"),copy.click()]);
          await view.locator("#"+field.start).waitFor();
          assert.equal(await view.locator(".page").count(),2);
          assert.equal(await view.locator(".answer").count(),0);
          await view.close();
        }
      }
      await check(n,[1,6,18,29,36].includes(n)||experiment>=0);
      await el(".wk-last summary").focus();
      await p.keyboard.press("Enter");
      assert.equal(await el(".wk-last details p").innerText(),w.solution);
      if(w.sheets.length){
        await el(".wk-paper summary").first().click();
        const q=topics.find(t=>t.id===w.topic).paper.tasks[w.sheets[0].no-1];
        assert.equal(await el(".wk-paper p").first().textContent(),q.task);
      }
      await check(n+"-offen",[1,6,36].includes(n));
      if(n===1){
        const [sheet]=await Promise.all([p.waitForEvent("popup"),el(".wk-paper a").first().click()]);
        await sheet.locator("#a-6A-1").waitFor();
        assert.equal(new URL(sheet.url()).hash,"#a-6A-1");await sheet.close();
      }
      if(n===1||n===2||experiment>=0){
        const list=topics.find(t=>t.id===w.topic).works;
        if(n===1){
          await el(".wk-works a").last().click();await el("#mount iframe").waitFor();
          await el("#leave").click();await show(1);
        }
        const start=experiment>=0?experiment:n===1?0:w.works.length-1;
        await el(".wk-works a").nth(start).click();
        for(const work of w.works.slice(start)){
          const item=list.find(b=>b.id===work);
          const frame=p.frameLocator("iframe");
          await frame.getByRole("heading",{level:1,name:item.title,exact:true}).waitFor();
          assert.equal(p.url(),address+"#"+home(n)+"/"+work);
          assert.equal(await el("#leave").innerText(),"← Woche "+n);
          if(item.format==="Erklärfilm"){
            await frame.getByRole("button",{name:"Film starten",exact:true}).click();
            await frame.getByRole("slider",{name:"Filmzeit"}).evaluate((r,t)=>{
              r.value=t;r.dispatchEvent(new Event("input",{bubbles:true}));
            },item.seconds);
          }else await el("#skip").click();
        }
        await show(n);assert.equal(await p.evaluate(()=>document.activeElement?.textContent),"Zum Schluss");
      }
      for(const field of ["recall","later"]){
        if(!w[field])continue;
        const suffix=field==="later"?"danach":"karte";
        const a=el('.wk-return a[href="#'+home(n)+'/'+suffix+'"]');
        await a.click();
        await el('.try[data-topic="'+w[field]+'"] .warm-form').waitFor();
        assert.equal(await el(".warm-home>a").getAttribute("href"),"#"+home(n));
        await el(".warm-next").click();await show(n);
      }
    }
    await el(".wk-links>a").first().click();
    await el(".wk-shelf").first().waitFor();
    await p.goto(address+"#"+home(1)+"/m06a15");
    await el("#shelf .intro").waitFor();
    assert.equal(await el("iframe").count(),0);
    assert.deepEqual(errors,[]);
    console.log("Wochenplan",key,ids.length+" Wochen");
  }finally{await p.close();}
}

try{
  let ran=0;
  for(const width of [390,1280,320,844])for(const locale of ["de","en"])for(const calm of [false,true]){
    const key=width+"-"+locale+(calm?"-calm":"");
    if(positionals.length?!positionals.includes(key):width===320&&(calm||locale==="en")||width===844&&(!calm||locale==="de"))continue;
    await tour(width,locale,calm,key);ran++;
  }
  assert.ok(ran,"Bitte Fensterbreite, Sprache und Bewegungsmodus überprüfen.");
}finally{await browser.close();server.close();}
