// Make a local, on-demand factory for the exact lesson definitions. The
// switch is generated from trusted repository IDs. No file name, program
// or import is read from the URL or from a student's input.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { load } from "../../vision/mathematik/plan.mjs";

export function sceneCandidates({works}){
  const plan=load();
  const topics=[...plan.years.flatMap(t=>t.topics),...plan.bridges];
  const byId=new Map(topics.flatMap(t=>t.works.map(w=>[w.id,w])));
  return works.flatMap(work=>{
    const {seconds,format}=byId.get(work.id);
    // Exploration and live input need their own control surface. Keep
    // them in the work browser, outside the index of seekable drawings.
    return format==="S"?[]:[{...work,seconds}];
  });
}

export async function sceneSource(works){
  const ids=works.map(w=>w.id);
  if(!ids.length||ids.some(id=>!/^m(\d\d[a-l]|v)\d\d$/.test(id)))throw Error("Ungültige Werkliste");
  const contents=[
    'import {sceneDefinition} from "./tools/math/scene-definition.js";',
    "switch (selectedAscentId){",
    ...ids.map(id=>'case "'+id+'":require("./src/'+id+'/main.js");break;'),
    "default:throw RangeError('Unbekanntes Werk');}",
    "selectedAscentResult=sceneDefinition(selectedAscentSpec,selectedAscentSeconds);"
  ].join("\n");
  const {outputFiles}=await build({
    stdin:{contents,resolveDir:fileURLToPath(new URL("../../",import.meta.url))},
    bundle:true,format:"iife",write:false,target:"es2022",minify:true,loader:{".css":"empty"},
    plugins:[{name:"scene-factory",setup({onLoad}){
      const capture=name=>()=>({contents:"export function "+name+"(spec){selectedAscentSpec=spec}",loader:"js"});
      onLoad({filter:/[/\\]tasks[/\\]exercise\.js$/},capture("exercise"));
      onLoad({filter:/[/\\]tasks[/\\]variations\.js$/},capture("variations"));
      onLoad({filter:/[/\\]stage[/\\]film\.js$/},capture("film"));
    }}]
  });
  // Each call opens a fresh closure. Moving on drops even module-level
  // image caches. Only one optional comparison can hold a second work.
  return [
    "globalThis.ascentScenes=function(selectedAscentId,selectedAscentSeconds){",
    "  let selectedAscentSpec,selectedAscentResult;",
    '  const root=document.querySelector("main");',
    "  const {seconds,cover}=root.dataset;",
    "  root.dataset.seconds=String(selectedAscentSeconds);",
    "  try {",
    outputFiles[0].text,
    "    return selectedAscentResult;",
    "  } finally {",
    "    if(seconds===undefined)delete root.dataset.seconds;else root.dataset.seconds=seconds;",
    "    if(cover===undefined)delete root.dataset.cover;else root.dataset.cover=cover;",
    "  }",
    "};"
  ].join("\n");
}
