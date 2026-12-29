// Usage: node tools/math/jahr/library-tour.js [--shots] [--all] [390-de ...]
import assert from "node:assert/strict";
import {parseArgs} from "node:util";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";
import {load} from "../../../vision/mathematik/plan.mjs";
import {filename} from "./export.js";
import {printCatalogue} from "../heft/serve.js";
import {timetable} from "../wochen/plan.js";
import {questions} from "../entry-questions.js";

const {values:{all,shots},positionals:pick}=parseArgs({allowPositionals:true,options:{
  all:{type:"boolean"},shots:{type:"boolean"}
}});
const plan=load(),year=plan.years.find(y=>y.grade===6),weeks=timetable(plan),books=printCatalogue(plan);
books.delete("Loesungswege-6");
const file=new URL("../../../.look/math/Klasse6/"+filename,import.meta.url);
const out=".look/math/jahresdatei";
const sizes=[[390,844],[1280,800]].flatMap(([w,h])=>
  ["de","en"].flatMap(lang=>[false,true].map(calm=>[w,h,lang,calm])));
sizes.push([320,580,"de",false],[844,390,"en",true],[760,920,"de",false]);
if(shots)await mkdir(out,{recursive:true});
const browser=await chromium.launch();
let tested=0;
try{
  for(const [width,height,locale,calm] of sizes){
    const key=width+"-"+locale+(calm?"-calm":"");
    if(pick.length&&!pick.includes(key))continue;
    tested++;
    const p=await browser.newPage({offline:true,viewport:{width,height},locale,reducedMotion:calm?"reduce":"no-preference",
      hasTouch:width<600});
    try{
      const ctx=p.context(),errors=[];
      p.setDefaultTimeout(22000);
      ctx.on("weberror",e=>errors.push(e.error().message));
      ctx.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,200));});
      ctx.on("request",r=>{
        if(!/^(?:blob|data):/.test(r.url())&&r.url()!==file.href)errors.push(r.url().slice(0,120));
      });
      // Storage is intentionally unavailable, as for a file on a borrowed device.
      await p.addInitScript(()=>{
        if(window===window.top)for(const name of ["sessionStorage","localStorage"])
          Object.defineProperty(window,name,{get(){throw Error("Kein Speicher");}});
      });
      const el=sel=>p.locator(sel);
      async function visit(hash,selector){
        await p.evaluate(h=>{location.hash=h;},hash);
        await el(selector).first().waitFor();
      }
      async function fits(label,shot=false){
        const issues=await p.evaluate(async()=>{
          await document.fonts.ready;
          await new Promise(resolve=>requestAnimationFrame(resolve));
          const list=[];
          if(document.documentElement.scrollWidth>innerWidth+1)list.push("Seitenbreite");
          for(const node of document.querySelectorAll("main :is(a,h1,h2,h3,h4,p,label,summary,canvas,img,select)")){
            const b=node.getBoundingClientRect();
            if(!b.width||!b.height)continue;
            if(b.left<-.51||b.right>innerWidth+.51||node.clientWidth&&node.scrollWidth>node.clientWidth+1)
              list.push([node.tagName,node.textContent.slice(0,55),b.left,b.right,node.scrollWidth-node.clientWidth]);
          }
          for(const a of document.querySelectorAll("a[href]")){
            if(!a.getAttribute("href").startsWith("#")&&a.protocol!=="blob:")list.push(a.href.slice(0,90));
          }
          if(document.getElementById("error").textContent)list.push(document.getElementById("error").textContent);
          return list;
        });
        if(shots&&shot)await p.screenshot({path:out+"/"+key+"-"+label+".png"});
        assert.deepEqual(errors,[],key+" "+label+" "+errors.join(" / "));
        assert.deepEqual(issues,[],key+" "+label);
      }
      // The title, chapter shelf, walks, weeks and proof all refer to
      // the same twelve local pictures. Recall prompts have their own.
      async function pictures(count=12){
        const src=await el("#guide img.still").evaluateAll(async images=>{
          await Promise.all(images.map(image=>image.decode()));
          return images.map(img=>img.naturalWidth>0&&img.naturalHeight>0&&img.alt===""?img.src:null);
        });
        assert.equal(src.length,count,key+" "+p.url());
        assert.equal(new Set(src).size,count);
        assert(src.every(url=>url?.startsWith("blob:")));
        return src;
      }
      await p.goto(file.href);
      await el(".opening").waitFor();
      assert.equal(await el(".try-list a").count(),12);
      const scenes=await pictures();
      await fits("beginn",true);
      await el(".first-step>summary").click();
      await fits("beginn-offen");
      await el('.opening [href="#themen"]').click();
      await el(".shelf-title h1").waitFor();
      assert.deepEqual(await pictures(),scenes);
      await fits("themen",true);
      for(const t of year.topics){
        await visit(t.id,'.works a[href="#'+t.works[0].id+'"]');
        assert.equal(await el(".chapter>p").innerText(),questions[t.id]);
        assert.equal(await el(".works .field").count(),t.works.length);
        await el(".chapter summary").click();
        assert.equal(await el(".chapter details p").innerText(),t.scope);
        assert.deepEqual(await el(".works a").evaluateAll(links=>links.map(a=>a.hash)),t.works.map(w=>"#"+w.id));
        await el(".works img").evaluateAll(images=>Promise.all(images.map(img=>{img.loading="eager";return img.decode();})));
        await fits(t.id,["6A","6G","6I","6L"].includes(t.id));
      }
      await visit("beweis/6L",".proof");
      assert.deepEqual(await pictures(1),scenes.slice(-1));
      await fits("beweis",true);
      await visit("wochen/6",".wk-shelf");
      assert.deepEqual(await pictures(),scenes);
      await fits("jahr");
      for(const w of weeks.filter(w=>all||[1,18,26,36].includes(w.number))){
        await visit("wochen/6/"+w.number,".wk-main h2");
        await p.getByRole("heading",{name:w.title,exact:true}).first().waitFor();
        assert.deepEqual(await el(".wk-works a").evaluateAll(links=>links.map(a=>a.hash)),
          w.works.map(id=>"#wochen/6/"+w.number+"/"+id));
        assert.equal(await el(".wk-paper a").count(),w.sheets.length);
        if(w.number===36)assert.equal(await el(".wk-go").getAttribute("href"),"#beweis/6L");
        await fits("woche-"+w.number,w.number===1);
      }
      await visit("lernprobe",".try-shelf");
      assert.deepEqual(await pictures(),scenes);
      await visit("lernprobe/karten",".has-cards");
      const later=await pictures();
      assert(!later.some(url=>scenes.includes(url)));
      assert.equal(await el(".try-list a").count(),12);
      await fits("karten",true);
      await el('.try-list [href="#lernprobe/6A/karte"]').click();
      await el(".warm-form").waitFor();
      await fits("karte");
      await el('#overview [href="#werkstatt"]').click();
      await el(".workbook .try-list a").first().click();
      const answer=el('input[name="warm-amount"]');
      await answer.fill("1/4");
      await p.getByRole("button",{name:"Hinweis",exact:true}).click();
      const reference=el(".warm-reference a");
      assert.equal(await reference.getAttribute("href"),"#ansehen/6D12/1/1");
      await reference.click();
      await p.frameLocator("iframe").locator("h1").first().waitFor();
      assert.equal(await el("#leave").innerText(),"← Aufgabe");
      await el("#leave").click();
      assert.equal(await answer.inputValue(),"1/4");
      await fits("rueckkehr",true);
      await el('#overview [href="#heft"]').click();
      const links=el(".notebooks a");
      await el(".notebooks").waitFor();
      assert.equal(await links.count(),books.size);
      await fits("vorlagen",true);
      const ids=new Map(Array.from(books,([id,b])=>[b.pages[0].id+"-"+b.pages.length,id]));
      for(let i=0;i<books.size;i++){
        if(!all&&![0,4,6].includes(i))continue;
        const [q]=await Promise.all([p.waitForEvent("popup"),links.nth(i).click()]);
        try{
          await q.locator("article.page").first().waitFor();
          const info=await q.evaluate(async()=>{
            await document.fonts.ready;
            const pages=Array.from(document.querySelectorAll("article.page"),p=>p.id);
            window.print=()=>{window.printed=true;};
            document.querySelector(".printbar button").click();
            await Promise.resolve();
            return {pages,fonts:Array.from(document.fonts).map(f=>f.status),
              answers:document.querySelectorAll(".answer").length,printed:window.printed};
          });
          const id=ids.get(info.pages[0]+"-"+info.pages.length);
          assert.deepEqual(info.pages,books.get(id).pages.map(p=>p.id));
          assert.deepEqual(info.fonts,["loaded","loaded"],id);
          assert.equal(info.printed,true,id);
          assert.equal(info.answers,0,id);
          ids.delete(info.pages[0]+"-"+info.pages.length);
        }finally{await q.close();}
      }
      if(all)assert.equal(ids.size,0);
      assert.deepEqual(errors,[]);
      console.log(key,year.topics.length,"Themen",all?36:4,"Wochen",all?books.size:3,"Druckausgaben");
    }finally{await p.close();}
  }
  assert.ok(tested);
}finally{await browser.close();}
