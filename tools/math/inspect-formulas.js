// Inspect the scene book with no host or network. Work in a fresh
// drawing context per work so that no pixels leak between examples.
import assert from "node:assert/strict";
import { mkdir,writeFile,readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { build } from "esbuild";
import { chromium } from "playwright";

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  calm:{type:"boolean"},middle:{type:"boolean"},first:{type:"boolean"},last:{type:"boolean"}
}});
if([values.middle,values.first,values.last].filter(Boolean).length>1)
  throw Error("Genau eine Stelle pro Durchlauf wählen");
const book=new URL("../../.look/math/scenes.html",import.meta.url);
const out=new URL("formulas/",book);
const fraction=values.middle ? .43 : .9;
const file=(values.calm?"calm":"run")+"-"+(values.first?"first":values.last?"last":String(fraction));
await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const errors=[];
try{
  const page=await browser.newPage({locale:"de"});
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("requestfailed",req=>errors.push(req.url()));
  await page.goto(book.href);
  const {outputFiles}=await build({
    stdin:{contents:`import {paintShot} from "./shared/math/view/picture.js";
      import {formulaChoices,formulaName,formulaPart,formulaLines} from "./shared/math/models/formula-tree.js";
      import {mathElement} from "./shared/math/view/mathml.js";
      globalThis.probeMath={paintShot,formulaChoices,formulaName,formulaPart,formulaLines,mathElement};`,
      resolveDir:process.cwd()},
    bundle:true,format:"iife",write:false,target:"es2022"
  });
  await page.addScriptTag({content:outputFiles[0].text});
  const items=await page.evaluate(async()=>{
    await document.fonts.ready;
    return JSON.parse(document.getElementById("data").textContent);
  });
  const targets=items.filter(w=>!positionals.length||positionals.includes(w.id)||positionals.includes(w.topic)||
    positionals.includes(w.topic.slice(0,-1))||positionals.includes(w.primer?"primer":w.kind));
  if(!targets.length)throw Error("Keine Stellen im Szenenbuch für diese Auswahl");
  let total=0,frames=0,matched=0,expressions=0,available=0,partsCount=0;
  for(let i=0;i<targets.length;i+=7){
    const records=await page.evaluate(({list,calm,fraction,first,last})=>{
      const results=[];
      const {paintShot,formulaChoices,formulaName,formulaPart,formulaLines,mathElement}=globalThis.probeMath;
      function inspect(line,label){
        const tags={root:"msqrt",fraction:"mfrac",power:"msup",index:"msub",matrix:"mtable",
          choose:'mfrac[linethickness="0"]',sum:"munderover",integral:"msubsup",brackets:"msubsup"};
        function visit(item){
          const {kind,path,node,area}=item,name=formulaName(item);
          if(formulaPart(line,path)!==item||!area.visible||!area.complete)throw Error(label+" · Ort von "+name);
          let painted=area.node;
          while(painted?.kind==="color")painted=painted.a;
          if(node!==painted&&JSON.stringify(node)!==JSON.stringify(painted))
            throw Error(label+" · Der Ausdruck für "+name+" weicht vom Bild ab");
          const math=mathElement(item);
          if(math.localName!=="math"||math.namespaceURI!=="http://www.w3.org/1998/Math/MathML")
            throw Error(label+" · MathML fehlt");
          const required=kind==="root"&&item.children.length===2?"mroot":tags[kind];
          if(required&&!math.querySelector(required))throw Error(label+" · "+name+" fehlt");
          if(kind==="choose"&&!math.querySelector(required).getAttribute("aria-label")?.includes("Binomialkoeffizient"))
            throw Error(label+" · Auswahl und Bruch unterscheiden");
          return 1+formulaChoices(item).reduce((s,c)=>s+visit(c),0);
        }
        return visit(line);
      }
      for(const work of list){
        const {id,entries}=work;
        const instance=work.primer?globalThis.ascentPrimer(id):globalThis.ascentScenes(id,work.seconds);
        const canvas=document.createElement("canvas");
        const ctx=canvas.getContext("2d");
        const shots=[];
        for(const entry of entries){
          const {step,at,duration}=entry;
          const film=work.kind==="film";
          const phases=film?["start"]:first?["start"]:last?["erfolg"]:["start","hilfe","erfolg"];
          for(const phase of phases){
            const t=film?first?at:last?at+duration-.1:at+duration*fraction:
              phase==="start"?0:duration*(last?1:fraction);
            const {shot}=instance.view({t,calm,step,phase});
            const width=shot.width??760,height=shot.height??400;
            canvas.width=width;canvas.height=height;
            let parts;
            try{parts=instance.formulaAreas(ctx,()=>paintShot(ctx,shot,width,height),shot);}
            catch(error){throw Error([id,step,phase,t,error.message].join(" · "));}
            const lines=formulaLines(parts);
            const count=lines.reduce((n,line)=>n+inspect(line,[id,step,phase,t].join(" · ")),0);
            const assemble=part=>{
              const {node,children,box}=part;
              if(!box.every(Number.isFinite))throw Error(id+" · Ungültige Formelposition in "+step);
              const kind=node?.op??node?.kind??(node?.rows?"matrix":Array.isArray(node)?"row":"atom");
              return {kind,box:box.map(x=>+x.toFixed(3)),children:children.map(assemble)};
            };
            const rows=parts.map(part=>({node:part.node,...assemble(part)}));
            shots.push({step,phase,t:shot.t,rows,width,height,lines:lines.length,count});
          }
        }
        results.push({id,shots});
      }
      return results;
    },{list:targets.slice(i,i+7),calm:!!values.calm,fraction,first:values.first,last:values.last});
    for(const result of records){
      const n=result.shots.reduce((sum,row)=>sum+row.rows.length,0);
      total++;
      if(result.shots.some(s=>s.lines)){
        matched++;
        if(!result.id.startsWith("vor-")){
          const base=new URL("../../works/"+result.id+"/",import.meta.url);
          const [js,css]=await Promise.all(["main.js","style.css"].map(name=>readFile(new URL(name,base),"utf8")));
          assert.ok(js.includes("http://www.w3.org/1998/Math/MathML")&&css.includes(".formula-sheet"),
            result.id+" · Die Lesefassung im Werk fehlt. Wurde der Inhalt neu gebaut?");
        }
      }
      for(const row of result.shots){available+=row.lines;partsCount+=row.count;}
      frames+=result.shots.length;expressions+=n;
      await writeFile(new URL(result.id+"-"+file+".json",out),JSON.stringify(result.shots));
    }
  }
  assert.deepEqual(errors,[]);
  console.log(total+" Einträge · "+frames+" Bilder · "+expressions+" gesetzte Gruppen · "+
    matched+" Einträge mit Lesefassung · "+available+" Formeln · "+partsCount+" anwählbare Ansichten");
}finally{await browser.close();}
