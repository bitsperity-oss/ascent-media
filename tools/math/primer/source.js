import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { probes } from "./index.js";

// Select a year, target topic or individual link. The output filenames
// are derived from known keys, never from the user's raw selector.
export function links(parts){
  const found=new Set();
  for(const key of parts.length?parts:["*"]){
    const hits=Object.keys(probes).filter(name=>{
      const [id]=name.split("/");
      return key==="*"||key===name||key===id||key===id.slice(0,-1);
    });
    if(!hits.length)throw Error("Kein Einstieg für "+key);
    for(const name of hits)found.add(name);
  }
  return Array.from(found);
}
export const drawingIds=parts=>links(parts).map(key=>"vor-"+key.replace("/","-"));

export async function primerSource(){
  const contents=[
    'import {probes} from "./index.js";',
    'import {primerClip} from "./clip.js";',
    'import {drawingClip,sampleRecord} from "../drawing-states.js";',
    'import {paintShot} from "../../../shared/math/view/picture.js";',
    'globalThis.drawing={paintShot,drawingClip,sampleRecord};',
    'globalThis.examples=new Map();',
    'for(const [key,{goal,fields,picture}] of Object.entries(probes)){',
    ' const clip=primerClip(picture);',
    ' globalThis.examples.set("vor-"+key.replace("/","-"),clip?[{title:goal,fields,widget:{clip}}]:[]);',
    '}'
  ].join("\n");
  const {outputFiles}=await build({
    stdin:{contents,resolveDir:fileURLToPath(new URL(".",import.meta.url))},
    bundle:true,format:"iife",write:false,target:"es2022"
  });
  return outputFiles[0].text;
}
