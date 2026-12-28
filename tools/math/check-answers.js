// An author check. Load the real field and validator definitions without
// mounting each player. Neither fixtures nor test hooks enter a work.
import { build } from "esbuild";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { load } from "../../vision/mathematik/plan.mjs";

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  extended:{type:"boolean"},help:{type:"boolean",short:"h"}
}});
if(values.help){
  console.log("npm run math:answers -- [--extended] [7F 12 m13k06 V8 …]");
  process.exit();
}
const plan=load(),ids=new Set();
const topics=[...plan.years.flatMap(t=>t.topics),...plan.bridges];
for(const key of positionals.length?positionals:["*"]){
  const found=topics.flatMap(t=>t.works.filter(w=>
    !["F","E","S"].includes(w.format)&&Object.hasOwn(plan.status.completed,w.id)&&
    (key==="*"||key===w.id||key===t.id||key===t.id.slice(0,-1))));
  if(!found.length)throw Error("Keine fertige Aufgabe für "+key);
  for(const w of found)ids.add(w.id);
}

// esbuild substitutes only the rendering boundary. Some mathematical
// instruments prepare textures at construction, so use a real canvas.
const contents=[
  'import {evaluate,checkAnswer} from "./shared/math/tasks/answer.js";',
  "globalThis.engine={evaluate,checkAnswer};globalThis.examples=new Map();",
  ...Array.from(ids,id=>{
    if(!/^m(\d\d[a-l]|v)\d\d$/.test(id))throw Error(id);
    return 'globalThis.authorId="'+id+'"; require("./src/'+id+'/main.js");';
  })
].join("\n");
const {outputFiles}=await build({
  stdin:{contents,resolveDir:fileURLToPath(new URL("../../",import.meta.url))},
  bundle:true,format:"iife",write:false,target:"es2022",loader:{".css":"empty"},
  plugins:[{name:"cases",setup({onLoad}){
    onLoad({filter:/[/\\]tasks[/\\]exercise\.js$/},()=>({
      contents:"export function exercise({steps}){globalThis.examples.set(globalThis.authorId,steps);}",loader:"js"
    }));
  }}]
});

function inspect({ids,extended}){
  const {examples,engine:{evaluate,checkAnswer}}=globalThis;
  const counts={works:0,steps:0,fields:0,answers:0,custom:0,writing:0,trials:0};
  const problems=[];
  let label="";
  function expect(pass,reason){if(!pass)problems.push(label+" · "+reason);}
  const malformed=["1/0","0/0","(","2/","0*(1/0)","0⁰","3,2,1","1..2","1 2","√(-1)","*","−"];
  const extra=["0","-0","1","x","x/0","2(-2)","()","…","g","1e500","π","tan(90°)","-9,1%","1,5 cm",
    "0,01","=","0".repeat(155),"١٢٣","１２３","1/2x","0/0+2","0*x/x","1.2e+34","1/(-3)","+","x²","!"];
  const inputs=extended?[...malformed,...extra]:malformed;
  for(const id of ids){
    label=id;
    const steps=examples.get(id);
    expect(steps?.length,"Keine Aufgaben");
    counts.works++;
    for(const [index,step] of (steps??[]).entries()){
      counts.steps++;
      const prefix=id+" · Aufgabe "+(index+1);
      label=prefix;
      const fields=step.fields;
      expect(step.title?.trim()&&step.solution?.trim(),"Titel oder Lösungsweg fehlt");
      expect(new Set(fields.map(f=>f.id)).size===fields.length,"Doppelte Feldkennung");
      expect(fields.length||step.validate,"Weder Feld noch Konstruktionsprüfung");
      if(fields.length)expect(!evaluate(fields,{}).accepted,"Leere Antwort wurde anerkannt");
      const defaults=Object.fromEntries(fields.map(f=>[f.id,Array.isArray(f.answer)?f.answer:String(f.answer??"")]));
      const blanks=Object.fromEntries(fields.map(f=>[f.id,"0"]));
      for(const field of fields){
        counts.fields++;
        const {id:name,type,options,check}=field;
        label=prefix+" · "+name;
        expect(name&&field.label?.trim(),"Kennung oder Beschriftung fehlt");
        function test(raw,other=defaults){
          counts.trials++;
          try{return checkAnswer(field,raw,{...other,[name]:raw}).state;}
          catch(error){problems.push(label+" · "+JSON.stringify(raw)+" · "+error.message);return "exception";}
        }
        const select=type==="choice"||type==="multi";
        expect(test(type==="multi"?[]:" ")==="empty","Leere Eingabe prüfen");
        if(type==="open"){
          counts.writing++;
          expect(test("Eine Begründung")==="review"&&step.criteria?.length,"Offene Antwort braucht ein Vergleichsraster");
          continue;
        }
        if(select){
          const alternatives=Object.values(options);
          expect(alternatives.length>1&&new Set(alternatives).size===alternatives.length,"Auswahl ist nicht unterscheidbar");
        }else{
          for(const raw of inputs)for(const other of extended?[defaults,blanks,{}]:[defaults]){
            const state=test(raw,other);
            if(malformed.includes(raw))expect(state!=="ok"&&state!=="review","Ungültige Eingabe akzeptiert · "+raw);
          }
        }
        // A custom answer may describe a form, a construction or another
        // field. Its positive witness belongs in the work's own tour.
        if(check){counts.custom++;continue;}
        counts.answers++;
        const expected=defaults[name];
        expect(test(expected)==="ok","Vorgabe abgelehnt");
        if(select){
          const keys=Object.keys(options);
          expect([expected].flat().every(key=>keys.includes(key)),"Vorgabe fehlt in der Auswahl");
          if(type==="choice"){
            for(const key of keys.filter(k=>k!==expected))expect(test(key)!=="ok","Andere Wahl als richtig anerkannt");
          }else{
            expect(test([...expected].reverse())==="ok","Reihenfolge der Auswahl");
            expect(test(expected.slice(1))!=="ok","Teilmenge anerkannt");
          }
        }else{
          const same="("+expected.replaceAll("-","−").replaceAll(".",",")+") + 0";
          expect(test(same)==="ok","Gleichwertige Schreibweise abgelehnt");
        }
      }
    }
  }
  return {counts,problems};
}

const browser=await chromium.launch();
try{
  const page=await browser.newPage();
  const errors=[];
  page.on("pageerror",error=>errors.push(String(error)));
  await page.route("**/*",route=>route.abort());
  await page.addScriptTag({content:outputFiles[0].text});
  const {counts:c,problems}=await page.evaluate(inspect,{ids:Array.from(ids),extended:values.extended});
  const count=(n,one,many)=>n+" "+(n===1?one:many);
  console.log([count(c.works,"Werk","Werke"),count(c.steps,"Schritt","Schritte"),
    count(c.fields,"Feld","Felder"),count(c.trials,"Prüfung","Prüfungen")].join(" · "));
  console.log([count(c.answers,"feste Antwort","feste Antworten"),count(c.custom,"eigene Prüfregel","eigene Prüfregeln"),
    count(c.writing,"offenes Textfeld","offene Textfelder")].join(" · "));
  if(problems.length||errors.length)throw Error([...new Set([...errors,...problems])].join("\n"));
}finally{await browser.close();}
