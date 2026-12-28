// Load exercise definitions in a separate author document. The actual
// answers, painting functions and clock-independent clips stay unchanged.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { load } from "../../vision/mathematik/plan.mjs";

// A draft can be checked before its review is recorded. Keep the
// default, topic and year suites restricted to accepted exercises.
export function exercises(positionals,{draft=false,plan=load()}={}){
  const ids=new Set();
  if(draft&&(!positionals.length||positionals.some(key=>!/^m(\d\d[a-l]|v)\d\d$/.test(key))))
    throw Error("Für die Werkstattprobe einzelne Aufgaben-IDs angeben");
  const topics=[...plan.years.flatMap(t=>t.topics),...plan.bridges];
  for(const key of positionals.length?positionals:["*"]){
    const found=topics.flatMap(t=>t.works.filter(w=>
      !["F","E","S"].includes(w.format)&&(draft||Object.hasOwn(plan.status.completed,w.id))&&
      (key==="*"||key===w.id||key===t.id||key===t.id.slice(0,-1))));
    if(!found.length)throw Error((draft?"Keine geplante Aufgabe für ":"Keine fertige Aufgabe für ")+key);
    for(const w of found)ids.add(w.id);
  }
  return Array.from(ids);
}

export async function exerciseSource(ids,{drawings=false}={}){
  // esbuild substitutes only the rendering boundary. Some mathematical
  // instruments prepare textures at construction, so use a real canvas.
  const contents=[
    'import {evaluate,checkAnswer} from "./shared/math/tasks/answer.js";',
    "globalThis.engine={evaluate,checkAnswer};globalThis.examples=new Map();",
    ...(drawings?[
      'import {paintShot} from "./shared/math/view/picture.js";',
      'import {drawingClip,sampleRecord} from "./tools/math/drawing-states.js";',
      'globalThis.drawing={paintShot,drawingClip,sampleRecord};'
    ]:[]),
    ...Array.from(ids,id=>{
      if(!/^m(\d\d[a-l]|v)\d\d$/.test(id))throw Error(id);
      return 'globalThis.authorId="'+id+'"; require("./src/'+id+'/main.js");';
    })
  ].join("\n");
  const {outputFiles}=await build({
    stdin:{contents,resolveDir:fileURLToPath(new URL("../../",import.meta.url))},
    bundle:true,format:"iife",write:false,target:"es2022",loader:{".css":"empty"},
    plugins:[{name:"cases",setup({onLoad}){
      // Include every optional sheet, even if a tour stops after the first.
      onLoad({filter:/[/\\]tasks[/\\]variations\.js$/},()=>({
        contents:"export function variations({sheets}){globalThis.examples.set(globalThis.authorId,sheets.flatMap(s=>s.steps));}",loader:"js"
      }));
      onLoad({filter:/[/\\]tasks[/\\]exercise\.js$/},()=>({
        contents:"export function exercise({steps}){globalThis.examples.set(globalThis.authorId,steps);}",loader:"js"
      }));
    }}]
  });
  return outputFiles[0].text;
}
